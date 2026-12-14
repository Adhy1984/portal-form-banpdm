param(
  [string]$Message = ""
)

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

if (-not $Message) {
  $Message = "Revisi & auto-deploy " + (Get-Date -Format "yyyy-MM-dd HH:mm")
}

$DeploymentId = "AKfycbxrc7fyGHsmmA97CYyUz879QHhMRBBpL1VWAp4a5akpwjQNNi2Vdg2FTfDAsLIFA7M1"

Write-Host "=== [1/4] Verifikasi sintaks file lokal ===" -ForegroundColor Cyan
node -e "const fs = require('fs'); const vm = require('vm'); new vm.Script(fs.readFileSync('api/rpc.js','utf8'), {filename:'api/rpc.js'}); new vm.Script(fs.readFileSync('setup.gs','utf8')); new vm.Script(fs.readFileSync('code.gs','utf8')); const html = fs.readFileSync('index.html','utf8'); const m = html.match(/<script>([\s\S]*?)<\/script>/); if(!m) throw new Error('Script tag tidak ditemukan'); new vm.Script(m[1]); console.log('SYNTAX_OK');"
if ($LASTEXITCODE -ne 0) {
  Write-Error "Verifikasi sintaks gagal. Deploy dibatalkan."
  exit 1
}

Write-Host "=== [2/4] Push kode ke Google Apps Script ===" -ForegroundColor Cyan
& clasp.cmd push --force
if ($LASTEXITCODE -ne 0) {
  Write-Error "clasp push gagal. Pastikan sudah login clasp."
  exit 1
}

Write-Host "=== [3/4] Update deployment Web App Google Apps Script ===" -ForegroundColor Cyan
& clasp.cmd update-deployment $DeploymentId -d $Message
if ($LASTEXITCODE -ne 0) {
  Write-Error "clasp update-deployment gagal."
  exit 1
}

Write-Host "=== [4/4] Commit & Push ke GitHub (memicu auto-deploy Vercel) ===" -ForegroundColor Cyan
$changes = git status --porcelain
if ($changes) {
  git add .
  if ($LASTEXITCODE -ne 0) { exit 1 }
  git commit -m $Message
  if ($LASTEXITCODE -ne 0) { exit 1 }
  git push origin main
  if ($LASTEXITCODE -ne 0) { exit 1 }
  Write-Host "Push ke GitHub berhasil! Vercel otomatis melakukan build & deploy ke:" -ForegroundColor Green
  Write-Host "https://portal-form-banpdm.vercel.app" -ForegroundColor Green
} else {
  $ahead = git rev-list --count "origin/main..HEAD" 2>$null
  if ($ahead -and [int]$ahead -gt 0) {
    git push origin main
    if ($LASTEXITCODE -ne 0) { exit 1 }
    Write-Host "Push commit tertunda ke GitHub berhasil! Vercel otomatis deploy." -ForegroundColor Green
  } else {
    Write-Host "Tidak ada perubahan Git baru untuk di-push." -ForegroundColor Yellow
  }
}

Write-Host "Selesai! Apps Script, GitHub, dan Vercel tersinkron." -ForegroundColor Green
