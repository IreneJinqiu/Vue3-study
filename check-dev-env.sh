#!/bin/bash
echo "🔍 检查开发环境配置..."

# 检查关键文件
files=("package.json" ".eslintrc.js" ".prettierrc.js" ".husky/pre-commit")
for file in "${files[@]}"; do
    if [ -f "$file" ] || [ -d "$file" ]; then
        echo "✅ $file 存在"
    else
        echo "❌ $file 缺失"
    fi
done

# 检查关键依赖
deps=("eslint" "prettier" "husky" "lint-staged")
for dep in "${deps[@]}"; do
    if npm list "$dep" --depth=0 >/dev/null 2>&1; then
        echo "✅ $dep 已安装"
    else
        echo "❌ $dep 未安装"
    fi
done

# 测试命令
echo -e "\n🧪 测试命令:"
npx eslint --version && echo "✅ ESLint 可用"
npx prettier --version && echo "✅ Prettier 可用"

echo -e "\n📋 状态总结:"
if [ -f "package.json" ] && [ -d "node_modules" ] && [ -f ".eslintrc.js" ]; then
    echo "✅ 环境已配置完成，可以直接开发"
    echo "运行: npm run dev 或 npm run serve"
else
    echo "⚠️  环境不完整，可能需要重新配置"
fi