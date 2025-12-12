#!/bin/bash
 
# setup-dev-safe.sh - 安全版本，添加超时和恢复机制
 
set -e
echo "🚀 开始配置 Vue3 项目开发环境..."
 
# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'
 
info() { echo -e "${GREEN}[INFO]${NC} $1"; }
warn() { echo -e "${YELLOW}[WARN]${NC} $1"; }
error() { echo -e "${RED}[ERROR]${NC} $1"; }
 
# 超时函数
with_timeout() {
    local timeout=$1
    local cmd="$2"
    
    # 启动命令在后台运行
    eval "$cmd" &
    local pid=$!
    
    # 等待命令完成或超时
    local counter=0
    while kill -0 $pid 2>/dev/null; do
        if [ $counter -ge $timeout ]; then
            warn "操作超时，正在终止进程..."
            kill -9 $pid 2>/dev/null
            return 1
        fi
        sleep 1
        ((counter++))
    done
    wait $pid
    return $?
}
 
# 1. 检查环境
info "检查运行环境..."
if ! grep -q Microsoft /proc/version; then
    warn "不在 WSL 环境中运行，某些功能可能受限"
fi
 
# 2. 检查磁盘空间
info "检查磁盘空间..."
df -h / | tail -1
 
# 3. 安装项目依赖（带超时）
info "安装项目依赖..."
with_timeout 300 "npm install" || {
    warn "npm install 超时，尝试清理后继续..."
    npm cache clean --force
    npm install --verbose
}
 
# 4. 分批次安装开发依赖
info "分批安装开发依赖..."
 
# 第一组：基础工具
info "安装 ESLint 相关..."
npm install --save-dev eslint eslint-plugin-vue --no-fund --no-audit
 
# 第二组：Prettier
info "安装 Prettier 相关..."
npm install --save-dev prettier eslint-config-prettier eslint-plugin-prettier --no-fund --no-audit
 
# 第三组：Stylelint
info "安装 Stylelint 相关..."
npm install --save-dev stylelint stylelint-config-standard stylelint-config-recommended-vue postcss-html --no-fund --no-audit
 
# 第四组：Git 工具
info "安装 Git 钩子工具..."
npm install --save-dev husky lint-staged --no-fund --no-audit
 
# 5. 配置 Git 钩子（可选）
if [ -d ".git" ]; then
    info "配置 Husky..."
    npx husky-init && npm install
else
    warn "未发现 Git 仓库，跳过 Husky 配置"
fi
 
info "配置完成！"