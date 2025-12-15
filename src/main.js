import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";

// Bootstrap
import 'bootstrap'
import 'bootstrap/dist/css/bootstrap.min.css';

// JQuery
import jQuery from "jquery";
window.$ = jQuery;

// Font Awesome
import "@fortawesome/fontawesome-free/css/all.css";
import "@fortawesome/fontawesome-free/js/all.js";

// Clean Blog
import "@/assets/css/clean-blog.css";
import "@/assets/js/clean-blog.js";

createApp(App).use(router).mount("#app");
