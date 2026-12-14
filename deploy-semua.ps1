param(
  [string]$Message = "",
  [switch]$IncludeGas
)

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

if (-not $Message) {
  $Message = "Revisi & auto-deploy " + (Get-Date -Format "yyyy-MM-dd HH:mm")
}

$DeploymentId = "AKfycbxrc7fyGHsmmA97CYyUz879QHhMRBBpL1VWAp4a5akpwjQNNi2Vdg2FTfDAsLIFA7M1"

Write-Host "=== [1/3] Build & Minify Aset Frontend (src/ -> assets/) ===" -ForegroundColor Cyan
& npx.cmd --yes esbuild src/styles.css --minify --outfile=assets/app.min.css
if ($LASTEXITCODE -ne 0) { exit 1 }
& npx.cmd --yes esbuild src/app.js --minify --outfile=assets/app.min.js
if ($LASTEXITCODE -ne 0) { exit 1 }

Write-Host "=== [2/3] Verifikasi sintaks backend & frontend ===" -ForegroundColor Cyan
node -e "const fs = require('fs'); const vm = require('vm'); new vm.Script(fs.readFileSync('api/rpc.js','utf8'), {filename:'api/rpc.js'}); new vm.Script(fs.readFileSync('src/app.js','utf8'), {filename:'src/app.js'}); new vm.Script(fs.readFileSync('assets/app.min.js','utf8'), {filename:'assets/app.min.js'}); console.log('SYNTAX_OK');"
if ($LASTEXITCODE -ne 0) {
  Write-Error "Verifikasi sintaks gagal. Deploy dibatalkan."
  exit 1
}

if ($IncludeGas) {
  Write-Host "=== [Opsional] Push kode backend GAS ===" -ForegroundColor Cyan
  & clasp.cmd push --force
  if ($LASTEXITCODE -ne 0) { exit 1 }
  & clasp.cmd update-deployment $DeploymentId -d $Message
  if ($LASTEXITCODE -ne 0) { exit 1 }
}

Write-Host "=== [3/3] Commit & Push ke GitHub (memicu auto-deploy Vercel) ===" -ForegroundColor Cyan
$changes = git status --porcelain
if ($changes) {
  git add .
  if ($LASTEXITCODE -ne 0) { exit 1 }
  git commit -m $Message
  if ($LASTEXITCODE -ne 0) { exit 1 }
  git push origin main
  if ($LASTEXITCODE -ne 0) { exit 1 }
  Write-Host "Push ke GitHub berhasil! Vercel otomatis melakukan build & deploy ke:" -ForegroundColor Green
  Write-Host "https://formbanpdmntt.my.id" -ForegroundColor Green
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

Write-Host "Selesai! GitHub dan Vercel tersinkron." -ForegroundColor Green
