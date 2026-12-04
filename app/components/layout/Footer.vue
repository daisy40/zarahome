<script setup lang="ts">
const navigations = [
  {
    id: 'shop',
    title: 'Магазин',
    layout: 'grid',
    links: [
      { to: '#', label: 'Спальня' },
      { to: '#', label: 'Одежда и обувь' },
      { to: '#', label: 'Гостиная' },
      { to: '#', label: 'Кухня' },
      { to: '#', label: 'Ванная комната' },
      { to: '#', label: 'Экстра' },
      { to: '#', label: 'Для детей' },
    ],
  },
  {
    id: 'help',
    title: 'Помощь',
    links: [
      { to: '#', label: 'Информация о сроках доставки' },
      { to: '#', label: 'Пользовательское соглашение' },
    ],
  },
]

const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="layout-footer">
    <BaseContainer>
      <div class="columns">
        <nav
          v-for="section in navigations"
          :key="section.id"
          class="column"
          :aria-labelledby="`footer-nav-${section.id}`"
        >
          <h2 :id="`footer-nav-${section.id}`" class="title">
            {{ section.title }}
          </h2>
          <ul class="links" :data-layout="section.layout">
            <li v-for="link in section.links" :key="link.label">
              <NuxtLink :to="link.to">
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </nav>
        <address class="column">
          <h2 class="title">
            Контакты
          </h2>
          <a href="mailto:info@zarahome.xn--p1ai" class="email">info@zarahome.рф</a>
        </address>
      </div>
      <div class="legal">
        <p class="disclaimer">
          Содержание этого сайта защищено авторским правом и является собственностью ZARAHOME. ZARAHOME стремится к доступности.
        </p>
        <Icon name="custom:zarahome" size="21" />
        <p class="copyright">
          © {{ currentYear }} ZARAHOME. Все права защищены.
        </p>
      </div>
    </BaseContainer>
  </footer>
</template>

<style scoped>
.layout-footer {
  @media (--mobile-only) {
    padding-bottom: var(--space-16);
  }

  .columns {
    display: none;

    @media (--tablet-up) {
      display: flex;
      column-gap: var(--space-15);
      column-rule: 1px solid var(--color-neutral-10);
      justify-content: space-between;
      padding-top: var(--space-6);
      padding-bottom: var(--space-11);
      border-top: 1px solid var(--color-neutral-15);
    }
  }

  .title {
    padding-block: var(--space-4);
    font-size: var(--font-size-lg);
    font-weight: var(--font-weight-semi-bold);
  }

  .column {
    display: flex;
    flex-direction: column;
  }

  .links {
    display: flex;
    flex-direction: column;
    row-gap: var(--space-1);
    color: var(--text-secondary);

    &[data-layout='grid'] {
      display: grid;
      grid-template-rows: repeat(5, min-content);
      grid-auto-flow: column;
      column-gap: var(--space-25);
    }
  }

  .email {
    color: var(--text-secondary);
    text-transform: uppercase;
  }

  .legal {
    display: none;

    @media (--mobile-up) {
      display: flex;
      flex-direction: column;
      gap: var(--space-8);
      align-items: center;
      padding-top: var(--space-11);
      padding-bottom: var(--space-8);
      font-size: var(--font-size-xs);
      text-align: center;
      border-top: 1px solid var(--color-neutral-15);
    }

    @media (--desktop-up) {
      gap: var(--space-10);
      padding-bottom: var(--space-14);
    }
  }

  .disclaimer {
    color: var(--text-secondary);
  }
}
</style>
