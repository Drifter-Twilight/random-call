import type { RouteRecordRaw } from "vue-router"

export const routes: readonly RouteRecordRaw[] = [
   {
      path: '/',
      component: () => import("@/views/Home.vue"),
   },
   {
      path: '/mode',
      component: () => import("@/views/Mode.vue"),
   },
   {
      path: '/roll/:mode',
      component: () => import("@/views/Roll.vue"),
   },
]



