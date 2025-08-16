import { createApp, h } from 'vue';
import { createInertiaApp } from '@inertiajs/vue3';
import { createPinia } from 'pinia';

// This function will be called by Inertia to resolve page components.  It uses Vite's
// dynamic import mechanism to load the appropriate Vue file from the Pages directory.
const resolvePageComponent = (name) => {
  const pages = import.meta.glob('./Pages/**/*.vue');
  return pages[`./Pages/${name}.vue`];
};

createInertiaApp({
  title: (title) => (title ? `${title} – Lumière Jewelry` : 'Lumière Jewelry'),
  resolve: (name) => resolvePageComponent(name),
  setup({ el, App, props, plugin }) {
    const pinia = createPinia();
    const app = createApp({ render: () => h(App, props) });
    app.use(plugin);
    app.use(pinia);
    app.mount(el);
  },
});