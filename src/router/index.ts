import { createRouter, createWebHashHistory } from "vue-router";
import Home from "@/views/Home.vue";
import Question from "@/views/Question.vue";

const routes = [
  {
    path: "/",
    name: "Home",
    component: Home,
  },
  {
    path: "/question",
    name: "Question",
    component: Question,
  },
  {
    path: "/exam",
    name: "Exam",
    component: Question,
  },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

export default router;
