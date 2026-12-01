<script setup lang="ts">
const { title, description, iconName } = defineProps<{
  title: string
  description: string
  iconName: string
}>()
</script>

<template>
  <article class="cards-social">
    <Icon class="external-icon" name="custom:external-link" />
    <Icon :name="iconName" size="40" />
    <h3 class="title">
      {{ title }}
    </h3>
    <p class="description">
      {{ description }}
    </p>
  </article>
</template>

<style scoped>
.cards-social {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  align-items: center;
  padding-block: var(--space-12);
  padding-inline: var(--space-6);
  text-align: center;
  transition: box-shadow var(--duration-base) ease;

  .external-icon {
    position: absolute;
    top: var(--space-2);
    right: var(--space-2);
    color: var(--color-neutral-30);
    opacity: 0;
  }

  &:hover {
    box-shadow: var(--shadow-base);

    .external-icon {
      opacity: 1;
    }
  }

  .title {
    font-size: var(--font-size-3xl);
  }

  .description {
    color: var(--text-secondary);
  }
}
</style>
