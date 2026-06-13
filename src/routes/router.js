import { createWebHistory, createRouter } from "vue-router";

import List from "../pages/category/List.vue";
import Add from "../pages/category/Add.vue";
import Edit from "../pages/category/Edit.vue";

import BlogList from "../pages/blog/List.vue";
import BlogAdd from "../pages/blog/Add.vue";
import BlogEdit from "../pages/blog/Edit.vue";
import ProductList from "../pages/product/List.vue";
import ProductAdd from "../pages/product/Add.vue";
import ProductEdit from "../pages/product/Edit.vue";

const routes = [
  {
    path: "/",
    component: List,
  },
  {
    path: "/add",
    component: Add,
  },
  {
    path: "/edit/:id",
    name: "edit",
    component: Edit,
  },
  {
    path: "/blog-list",
    component: BlogList,
  },
  {
    path: "/blog-add",
    component: BlogAdd,
  },
  {
    path: "/blog-edit/:id",
    name: "blog-edit",
    component: BlogEdit,
  },
  {
    path: "/product-list",
    component: ProductList,
  },
  {
    path: "/product-add",
    component: ProductAdd,
  },
  {
    path: "/product-edit/:id",
    name: "product-edit",
    component: ProductEdit,
  },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});
