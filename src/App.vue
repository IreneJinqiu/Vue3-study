<!-- <script setup>
import HelloWorld from './components/HelloWorld.vue'
import TheWelcome from './components/TheWelcome.vue'
</script> -->

<template>
  <div id="app">
    <div class="demo-container">
      <WorkerDemo />
      <!-- 方法1：直接使用 Worker -->
      <WorkerTest />
      <!-- 方法2：使用组合式函数 -->
      <WorkerWithComposable />
      <!-- 方法3：性能对比 -->
      <PerformanceComparison />
    </div>
  </div>
</template>

<script setup>
import WorkerDemo from './components/WorkerDemo.vue';
import WorkerTest from './components/WorkerTest.vue';
import WorkerWithComposable from './components/WorkerWithComposable.vue';
import PerformanceComparison from './components/PerformanceComparison.vue';
</script>

<!-- <template>
  <header>
    <img alt="Vue logo" class="logo" src="./assets/logo.svg" width="125" height="125" />

    <div class="wrapper">
      <HelloWorld msg="You did it!" />
    </div>
  </header>

  <main>
    <TheWelcome />
  </main>
</template> -->

<!-- 关键注意事项
路径问题：Vue 项目中需要使用 new URL('./worker.js', import.meta.url)
模块类型：如果需要 ES 模块，添加 { type: 'module' }
开发模式：Vite 在开发模式下会自动处理 Worker
生产构建：构建时会单独打包 Worker 文件
HMR 支持：Worker 修改后可能需要手动刷新
类型支持：如果使用 TypeScript，需要添加类型声明 -->

<!-- 你可以在多个地方使用组合式函数：
PerformanceComparison.vue - 性能对比场景
WorkerWithComposable.vue - 专门展示组合式函数用法的组件
任何需要 Worker 的组件 - 通过组合式函数复用逻辑

组合式函数的优势：
✅ 逻辑复用：一次封装，多处使用
✅ 响应式集成：天然支持 Vue 3 响应式系统
✅ 类型安全（如果用 TypeScript）
✅ 生命周期管理：自动清理资源
✅ 可测试性：易于单元测试

这样设计，你的 Vue 3 项目就有了：
基础组件（WorkerTest.vue）：展示原始 Worker 用法
封装组件（WorkerWithComposable.vue）：展示最佳实践
对比组件（PerformanceComparison.vue）：展示性能差异 -->

<style scoped>
header {
  line-height: 1.5;
}

.logo {
  display: block;
  margin: 0 auto 2rem;
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }

  .logo {
    margin: 0 2rem 0 0;
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }
}

.demo-container {
  display: flex;
  flex-direction: column;
  gap: 40px;
}
</style>
