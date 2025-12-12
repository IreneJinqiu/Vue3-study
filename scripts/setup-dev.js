// scripts/setup-dev.js
import { execSync } from "child_process";
import { readFileSync, existsSync } from "fs";
import path from "path";

// 需要批准的包列表
const ALLOWED_PACKAGES = [
  "esbuild",
  "@esbuild/darwin-x64",
  "@esbuild/linux-x64",
  "@esbuild/win32-x64",
  "@esbuild/darwin-arm64",
  "@esbuild/linux-arm64",
];

console.log("🔧 设置开发环境...");

try {
  // 检查是否使用 pnpm
  const packageJson = JSON.parse(readFileSync("package.json", "utf8"));
  const isPnpm =
    packageJson.packageManager?.includes("pnpm") ||
    existsSync("pnpm-lock.yaml");

  if (!isPnpm) {
    console.log("📦 使用 npm/yarn，无需特殊处理");
    process.exit(0);
  }

  console.log("📦 检测到使用 pnpm，处理构建脚本...");

  // 方法1：使用 approve-builds
  console.log("✅ 批准必要的构建脚本...");
  ALLOWED_PACKAGES.forEach((pkg) => {
    try {
      execSync(`pnpm approve-builds --package ${pkg}`, { stdio: "inherit" });
    } catch (error) {
      console.log(`⚠️  无法批准 ${pkg}: ${error.message}`);
    }
  });

  // 方法2：重新安装
  console.log("🔄 重新安装依赖...");
  execSync("pnpm install", { stdio: "inherit" });

  console.log("🎉 开发环境设置完成！");
} catch (error) {
  console.error("❌ 设置失败:", error.message);
  process.exit(1);
}
