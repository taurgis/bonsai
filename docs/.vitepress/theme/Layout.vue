<script setup lang="ts">
import DefaultTheme from 'vitepress/theme';
import BonsaiComparison from './components/BonsaiComparison.vue';
import BonsaiTreeHero from './components/BonsaiTreeHero.vue';

const { Layout } = DefaultTheme;
</script>

<template>
  <Layout>
    <!-- Home hero stays in the layout slots the default theme already renders. -->
    <template #home-hero-image>
      <BonsaiTreeHero />
    </template>
    <template #home-hero-after>
      <BonsaiComparison />
    </template>
    <!-- Sits immediately after the GitHub social icon in the navbar. -->
    <!-- https://vitepress.dev/guide/extending-default-theme#layout-slots -->
    <template #nav-bar-content-after>
      <a
        class="bmc-nav-link"
        href="https://buymeacoffee.com/taurgis"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Buy me a coffee"
      >
        <img
          src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png"
          alt="Buy me a coffee"
        />
      </a>
    </template>
  </Layout>
</template>

<style scoped>
.bmc-nav-link {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
  margin-inline: 16px 4px;
  line-height: 0;
  border-radius: 8px;
}

.bmc-nav-link img {
  height: 32px;
  width: auto;
}

.bmc-nav-link:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}

@media (min-width: 768px) {
  .bmc-nav-link img {
    height: 40px;
  }
}
</style>
