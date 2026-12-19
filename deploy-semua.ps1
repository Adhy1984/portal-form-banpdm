param(
  [string]$Message = "",
  [switch]$IncludeGas,
  [switch]$SkipGitHub
)

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

if (-not $Message) {
  $Message = "Revisi & auto-deploy " + (Get-Date -Format "yyyy-MM-dd HH:mm")
}

$DeploymentId = "AKfycbxrc7fyGHsmmA97CYyUz879QHhMRBBpL1VWAp4a5akpwjQNNi2Vdg2FTfDAsLIFA7M1"

function Invoke-Checked {
  param([string]$Command, [string[]]$Arguments)
  & $Command @Arguments
  if ($LASTEXITCODE -ne 0) {
    throw "Perintah gagal (exit $LASTEXITCODE): $Command $($Arguments -join ' ')"
  }
}

function Get-CommandPath {
  param([string]$Name)
  $cmd = Get-Command $Name -ErrorAction SilentlyContinue
  if (-not $cmd) { throw "Perintah '$Name' tidak ditemukan. Pasang CLI yang diperlukan dan buka ulang terminal." }
  return $cmd.Source
}

if ($IncludeGas) {
  $claspCredentialPath = Join-Path $HOME ".clasprc.json"
  if (-not (Test-Path $claspCredentialPath)) {
    throw "Autentikasi GAS belum tersedia. Jalankan 'clasp login' sekali, lalu ulangi deploy."
  }
  $claspPath = Get-CommandPath "clasp.cmd"
}

if (-not $SkipGitHub) {
  $gitPath = Get-CommandPath "git.exe"
  $remoteUrl = (& $gitPath remote get-url origin).Trim()
  if ($LASTEXITCODE -ne 0 -or -not $remoteUrl) {
    throw "Remote Git 'origin' belum dikonfigurasi atau tidak dapat dibaca."
  }
  $activeBranch = (& $gitPath branch --show-current).Trim()
  if ($LASTEXITCODE -ne 0 -or -not $activeBranch) {
    throw "Tidak dapat menentukan branch Git aktif. Jalankan pipeline dari branch production yang benar."
  }
  if (-not (Test-Path (Join-Path $PSScriptRoot ".vercel\project.json"))) {
    Write-Warning "Vercel project belum terhubung lokal; deploy web tetap melalui integrasi GitHub -> Vercel."
  }
  Write-Host "Git remote: $remoteUrl | branch: $activeBranch" -ForegroundColor DarkCyan
}

$totalSteps = 2 + $(if ($IncludeGas) { 1 } else { 0 }) + $(if (-not $SkipGitHub) { 1 } else { 0 })
$step = 1

Write-Host "=== [$step/$totalSteps] Build & Minify Aset Frontend (src/ -> assets/) ===" -ForegroundColor Cyan
$npxPath = Get-CommandPath "npx.cmd"
Invoke-Checked $npxPath @("--yes", "esbuild", "src/styles.css", "--minify", "--outfile=assets/app.min.css")
Invoke-Checked $npxPath @("--yes", "esbuild", "src/app.js", "--minify", "--outfile=assets/app.min.js")
$step++

Write-Host "=== [$step/$totalSteps] Verifikasi sintaks backend & frontend ===" -ForegroundColor Cyan
$nodePath = Get-CommandPath "node.exe"
Invoke-Checked $nodePath @("-e", "const fs=require('fs'),vm=require('vm'); for(const f of ['api/rpc.js','src/app.js','assets/app.min.js']) new vm.Script(fs.readFileSync(f,'utf8'),{filename:f}); console.log('SYNTAX_OK')")
$step++

if ($IncludeGas) {
  Write-Host "=== [$step/$totalSteps] Push backend ke Google Apps Script ===" -ForegroundColor Cyan
  Invoke-Checked $claspPath @("push", "--force")
  Invoke-Checked $claspPath @("update-deployment", $DeploymentId, "-d", $Message)
  $step++
}

if (-not $SkipGitHub) {
  Write-Host "=== [$step/$totalSteps] Commit & Push ke GitHub (memicu deployment Vercel) ===" -ForegroundColor Cyan
  $changes = @(& $gitPath status --porcelain)
  if ($LASTEXITCODE -ne 0) { throw "Tidak dapat membaca status Git." }

  if ($changes.Count -gt 0) {
    # Stage all repository changes, including new files; never amend/overwrite existing commits.
    Invoke-Checked $gitPath @("add", "--all")
    Invoke-Checked $gitPath @("commit", "-m", $Message)
    Invoke-Checked $gitPath @("push", "origin", $activeBranch)
    Write-Host "Push ke GitHub berhasil untuk branch '$activeBranch'! Vercel akan deploy otomatis ke https://formbanpdmntt.my.id." -ForegroundColor Green
  } else {
    $ahead = (& $gitPath rev-list --count "origin/$activeBranch..HEAD" 2>$null)
    if ($LASTEXITCODE -eq 0 -and $ahead -and [int]$ahead -gt 0) {
      Invoke-Checked $gitPath @("push", "origin", $activeBranch)
      Write-Host "Push commit tertunda ke GitHub berhasil untuk branch '$activeBranch'! Vercel akan deploy otomatis." -ForegroundColor Green
    } else {
      Write-Host "Tidak ada perubahan Git baru untuk di-push." -ForegroundColor Yellow
    }
  }
}

Write-Host "Selesai. Lihat output tiap layanan untuk memastikan deployment aktif." -ForegroundColor Green
