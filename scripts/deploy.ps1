# Vercel 自动部署脚本 (PowerShell)
# 用法: .\scripts\deploy.ps1 [production|preview]

$ErrorActionPreference = "Stop"

Write-Host "🚀 开始部署流程..." -ForegroundColor Yellow

# 检查是否在项目根目录
if (-not (Test-Path "package.json")) {
    Write-Host "❌ 错误: 请在项目根目录运行此脚本" -ForegroundColor Red
    exit 1
}

# 检查 vercel CLI
$vercelCheck = Get-Command vercel -ErrorAction SilentlyContinue
if (-not $vercelCheck) {
    Write-Host "⚠️  Vercel CLI 未安装，正在安装..." -ForegroundColor Yellow
    npm install -g vercel
}

# 获取当前分支
$BRANCH = git branch --show-current
Write-Host "📍 当前分支: $BRANCH" -ForegroundColor Green

# 检查是否有未提交的更改
$status = git status --porcelain
if ($status) {
    Write-Host "⚠️  检测到未提交的更改" -ForegroundColor Yellow
    $response = Read-Host "是否自动提交并推送? (y/n)"
    if ($response -eq 'y' -or $response -eq 'Y') {
        git add -A
        $timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
        git commit -m "deploy: auto commit before deployment $timestamp"
        git push origin $BRANCH
        Write-Host "✅ 代码已推送" -ForegroundColor Green
    } else {
        Write-Host "❌ 请先手动提交更改" -ForegroundColor Red
        exit 1
    }
}

# 确定部署环境
$ENV = if ($args[0]) { $args[0] } else { "production" }
if ($ENV -eq "production") {
    Write-Host "🚀 部署到生产环境..." -ForegroundColor Yellow
    vercel --prod --yes
} else {
    Write-Host "🔍 部署到预览环境..." -ForegroundColor Yellow
    vercel --yes
}

Write-Host "✅ 部署完成!" -ForegroundColor Green
