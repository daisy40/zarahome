<template>
  <div class="base-container">
    <slot />
  </div>
</template>

<style scoped>
.base-container {
  width: 100%;
  padding-inline: var(--space-6);
  margin-inline: auto;

  @media (--tablet-up) {
    max-width: var(--container-max-width);
    padding-inline: var(--space-18);
  }
}
</style>
