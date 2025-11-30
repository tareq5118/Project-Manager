/**
 * main.js
 *
 * Bootstraps Vuetify and other plugins then mounts the App`
 */

// Plugins
import { registerPlugins } from '@/plugins'

// Components
import App from './App.vue'
import '@mdi/font/css/materialdesignicons.css'
// Composables
import { createApp } from 'vue'
import { createPinia } from 'pinia';
import router from './router';

// Styles
import 'unfonts.css'

const app = createApp(App);
const pinia =createPinia();
app.use(pinia);
app.use(router);
registerPlugins(app);

app.mount('#app')
