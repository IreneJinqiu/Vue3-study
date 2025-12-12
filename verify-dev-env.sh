#!/bin/bash
echo "🔍 完整环境验证..."

# 1. 检查所有配置文件
echo "📁 配置文件检查:"
config_files=(
    "package.json"
    ".eslintrc.js"
    ".prettierrc.js"
    ".eslintignore"
    ".prettierignore"
    ".stylelintrc.js"
    ".husky/pre-commit"
)

for file in "${config_files[@]}"; do
    if [ -f "$file" ] || [ -d "$file" ]; then
        echo "  ✅ $file"
    else
        echo "  ❌ $file (缺失)"
    fi
done

# 2. 检查所有依赖
echo -e "\n📦 依赖检查:"
deps=(
    "eslint"
    "prettier"
    "husky"
    "lint-staged"
    "eslint-plugin-vue"
    "eslint-config-prettier"
    "eslint-plugin-prettier"
)

for dep in "${deps[@]}"; do
    if npm list "$dep" --depth=0 >/dev/null 2>&1; then
        echo "  ✅ $dep"
    else
        echo "  ❌ $dep"
    fi
done

# 3. 检查 TypeScript 相关（如果适用）
if [ -f "tsconfig.json" ]; then
    echo -e "\n📘 TypeScript 相关:"
    ts_deps=("@typescript-eslint/parser" "@typescript-eslint/eslint-plugin")
    for dep in "${ts_deps[@]}"; do
        if npm list "$dep" --depth=0 >/dev/null 2>&1; then
            echo "  ✅ $dep"
        else
            echo "  ❌ $dep"
        fi
    done
fi

# 4. 测试命令可用性
echo -e "\n⚙️  命令测试:"
commands=("eslint --version" "prettier --version" "npx lint-staged --help")
for cmd in "${commands[@]}"; do
    if $cmd >/dev/null 2>&1; then
        echo "  ✅ ${cmd%% *} 可用"
    else
        echo "  ❌ ${cmd%% *} 不可用"
    fi
done

# 5. 总结
echo -e "\n🎯 环境状态:"
if [ -f ".eslintrc.js" ] && npm list lint-staged --depth=0 >/dev/null 2>&1; then
    echo "✅ 开发环境已配置完成！"
    echo ""
    echo "接下来可以:"
    echo "1. 运行开发服务器: npm run dev"
    echo "2. 测试代码检查: npm run lint"
    echo "3. 测试 Git 提交: git add . && git commit -m 'test'"
else
    echo "⚠️  环境仍需配置"
    echo "运行修复脚本或重新运行 setup-dev.sh"
fi
