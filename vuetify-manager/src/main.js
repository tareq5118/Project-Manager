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
import router from './router';
import { createPinia } from 'pinia';

// Styles
import 'unfonts.css'

const app = createApp(App);
const pinia =createPinia();
app.use(router);
app.use(pinia);
registerPlugins(app);

app.mount('#app')
