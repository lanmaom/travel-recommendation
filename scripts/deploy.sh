#!/bin/bash
# Vercel 自动部署脚本
# 用法: ./scripts/deploy.sh [production|preview]

set -e

# 颜色输出
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${YELLOW}🚀 开始部署流程...${NC}"

# 检查是否在项目根目录
if [ ! -f "package.json" ]; then
    echo -e "${RED}❌ 错误: 请在项目根目录运行此脚本${NC}"
    exit 1
fi

# 检查 vercel CLI
if ! command -v vercel &> /dev/null; then
    echo -e "${YELLOW}⚠️  Vercel CLI 未安装，正在安装...${NC}"
    npm install -g vercel
fi

# 获取当前分支
BRANCH=$(git branch --show-current)
echo -e "${GREEN}📍 当前分支: $BRANCH${NC}"

# 检查是否有未提交的更改
if [ -n "$(git status --porcelain)" ]; then
    echo -e "${YELLOW}⚠️  检测到未提交的更改${NC}"
    read -p "是否自动提交并推送? (y/n): " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        git add -A
        git commit -m "deploy: auto commit before deployment $(date '+%Y-%m-%d %H:%M:%S')"
        git push origin $BRANCH
        echo -e "${GREEN}✅ 代码已推送${NC}"
    else
        echo -e "${RED}❌ 请先手动提交更改${NC}"
        exit 1
    fi
fi

# 确定部署环境
ENV=${1:-production}
if [ "$ENV" = "production" ]; then
    echo -e "${YELLOW}🚀 部署到生产环境...${NC}"
    vercel --prod --yes
else
    echo -e "${YELLOW}🔍 部署到预览环境...${NC}"
    vercel --yes
fi

echo -e "${GREEN}✅ 部署完成!${NC}"
