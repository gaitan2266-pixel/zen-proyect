//import { createI18n, useI18n } from "vue-i18n";
import { createApp } from "vue";
import App from "./App.vue";
import messages from "./i18n/messages";

/* const i18n = createI18n({
  locale: "en", // Idioma predeterminado
  fallbackLocale: "en",
  messages,
}); */

const app = createApp(App);
//app.use(i18n);
app.mount("#app");
