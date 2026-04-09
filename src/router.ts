/**
 * Vue Router configuration
 *
 * @author lvdaxianerplus
 * @date 2026-04-09
 */

import { createRouter, createWebHistory } from 'vue-router'
import Preview from './views/Preview.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'preview',
      component: Preview
    }
  ]
})

export default router
