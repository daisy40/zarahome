<script setup lang="ts">
const cards = [
  { title: 'Задайте его нам', description: 'Напишите в наш Telegram', iconName: 'custom:telegram' },
  { title: 'Наши статьи в Дзен', description: 'Все самое полезное для вас мы собрали тут', iconName: 'custom:dzen' },
  { title: 'Присоединяйтесь', description: 'Наше сообщество с радостью вас приймет', iconName: 'custom:vk' },
] as const
</script>

<template>
  <BaseContainer>
    <section class="sections-social">
      <div class="header">
        <h2 class="title">
          Не нашли ответ на свой вопрос?
        </h2>
        <p class="description">
          Мы всегда готовы прийти на помощь
        </p>
      </div>
      <ul class="cards" role="list">
        <li v-for="card in cards" :key="card.title">
          <CardsSocial
            :title="card.title"
            :description="card.description"
            :icon-name="card.iconName"
          />
        </li>
      </ul>
    </section>
  </BaseContainer>
</template>

<style scoped>
.sections-social {
  display: flex;
  flex-direction: column;
  gap: var(--space-11);

  .header {
    display: flex;
    flex-direction: column;
    gap: var(--space-5);
    align-self: flex-end;
  }

  .title {
    font-size: var(--font-size-5xl);
    font-weight: var(--font-weight-light);
  }

  .description {
    color: var(--text-secondary);
  }

  .cards {
    display: flex;
    flex-direction: column;
    gap: var(--space-11);
    max-width: 25.94rem;
    margin-inline: auto;

    @media (--tablet-up) {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: var(--space-6);
      max-width: none;
      margin-inline: 0;
    }
  }
}
</style>
