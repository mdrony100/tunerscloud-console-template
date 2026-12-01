import { createApp } from "vue";
import { createRouter, createWebHashHistory } from "vue-router";
import App from "./App.vue";
import "./style.css";
import routes from "./routes.js";

const router = createRouter({ history: createWebHashHistory(import.meta.env.BASE_URL), routes });
createApp(App).use(router).mount("#app");
