import { RouteRecordRaw } from "vue-router";

const routes: RouteRecordRaw[] = [
  {
    path: "/",
    component: () => import("layouts/InitialLayout.vue"),
    children: [
      { path: "", component: () => import("pages/ZenDrop/MainPage.vue") },
    ],
  },
];

export default routes;
