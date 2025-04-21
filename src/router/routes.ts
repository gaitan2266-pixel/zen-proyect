import { RouteRecordRaw } from "vue-router";
import generatedRoutes from "./auto-routing/generated-routes";

const routes: RouteRecordRaw[] = [
  /* {
    path: "/",
    component: () => import("layouts/MainLayout.vue"),
    children: [{ path: "", component: () => import("pages/IndexPage.vue") }],
  }, */

  {
    path: "/",
    component: () => import("layouts/MainLayout.vue"),
    children: [
      { path: "", component: () => import("pages/Cliente/Index.vue") }, //pages/Login.vue
    ],
  },

  {
    path: "/",
    component: () => import("layouts/MainLayout.vue"),
    children: [
      { path: "carrito", component: () => import("pages/Cliente/Carrito.vue") },
    ],
    meta: {
      requiresAuth: true,
    },
  },

  {
    path: "/",
    component: () => import("layouts/MainLayout.vue"),
    children: [
      { path: "compras", component: () => import("pages/Cliente/Compras.vue") },
    ],
    meta: {
      requiresAuth: true,
    },
  },

  {
    path: "/",
    component: () => import("layouts/MainLayout.vue"),
    children: [
      {
        path: "detalles/:id",
        name: "detalles",
        component: () => import("pages/Cliente/Detalles.vue"),
      },
    ],
  },

  {
    path: "/",
    component: () => import("layouts/MainLayout.vue"),
    children: [
      {
        path: "detalles1/:id",
        component: () => import("pages/Cliente/Detalles1.vue"),
      },
    ],
  },

  {
    path: "/",
    component: () => import("layouts/InitialLayout.vue"),
    children: [
      {
        path: "Login",
        component: () => import("pages/Administrador/Login.vue"),
      }, //pages/Index.vue
    ],
  },

  {
    path: "/",
    component: () => import("layouts/MainLayout.vue"),
    children: [
      {
        path: "vistaproducto",
        component: () => import("pages/Cliente/VistaProducto.vue"),
      }, //pages/VistaProducto.vue
    ],
  },

  {
    path: "/",
    component: () => import("layouts/AdminLayout.vue"),
    children: [
      {
        path: "NewProduct",
        component: () => import("pages/Empresa/NewProduct.vue"),
      },
    ],
    meta: {
      requiresAuth: true,
    },
  },

  {
    path: "/",
    component: () => import("layouts/MainLayout.vue"),
    children: [
      {
        path: "EditProduct",
        component: () => import("pages/Empresa/EditProduct.vue"),
      },
    ],
    meta: {
      requiresAuth: true,
    },
  },

  {
    path: "/",
    component: () => import("layouts/MainLayout.vue"),
    children: [
      {
        path: "Supermercado",
        component: () => import("pages/Cliente/Supermercado.vue"),
      },
    ],
  },

  {
    path: "/",
    component: () => import("layouts/MainLayout.vue"),
    children: [
      { path: "Moda", component: () => import("pages/Cliente/Moda.vue") },
    ],
  },

  {
    path: "/",
    component: () => import("layouts/MainLayout.vue"),
    children: [
      { path: "Ofertas", component: () => import("pages/Cliente/Ofertas.vue") },
    ],
  },

  {
    path: "/",
    component: () => import("layouts/MainLayout.vue"),
    children: [
      {
        path: "RegistroCliente",
        component: () => import("pages/Cliente/RegistroCliente.vue"),
      },
    ],
  },

  {
    path: "/",
    component: () => import("layouts/AdminLayout.vue"),
    children: [
      {
        path: "Publicaciones",
        component: () => import("pages/Empresa/Publicaciones.vue"),
      },
    ],
    meta: {
      requiresAuth: true,
    },
  },

  {
    path: "/",
    component: () => import("layouts/AdminLayout.vue"),
    children: [
      {
        path: "Principal",
        component: () => import("pages/Administrador/Principal.vue"),
      },
    ],
    meta: {
      requiresAuth: true,
    },
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: "/:catchAll(.*)*",
    component: () => import("pages/ErrorNotFound.vue"),
  },
];

export default routes;
