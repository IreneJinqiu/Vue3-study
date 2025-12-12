// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router';
import WorkerTest from '../views/WorkerTest.vue';

const routes = [
  {
    path: '/worker-test',
    name: 'WorkerTest',
    component: WorkerTest
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
