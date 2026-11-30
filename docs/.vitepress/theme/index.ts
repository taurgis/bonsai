import type { Theme } from 'vitepress';
import DefaultTheme from 'vitepress/theme';
import Layout from './Layout.vue';
import './custom.css';

// Layout.vue keeps the home hero injections and renders the yellow
// Buy Me a Coffee button in the navbar, after the GitHub icon.
// Both hero components are SSR-safe: markup on the server, browser APIs in onMounted.
// https://vitepress.dev/guide/extending-default-theme#layout-slots
export default {
  extends: DefaultTheme,
  Layout,
} satisfies Theme;
