<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useDisplay, useTheme } from 'vuetify'
import { mdiArrowUp, mdiChevronDown, mdiMapMarkerPath } from '@mdi/js'
import BranchMark from './components/BranchMark.vue'
import GameEmblem from './components/GameEmblem.vue'
import RuneField from './components/RuneField.vue'
import StarField from './components/StarField.vue'
import { consoles } from './data/releases'
import { eras, sideStories } from './data/timeline'
import { pages } from './pages'

// 'story' is the official timeline, split into eras. 'release' is every game in the order it
// came out, split into console sections. Both share this layout.
const props = defineProps({ page: { type: String, default: 'story' } })
const isStory = props.page === 'story'
const sections = isStory ? eras : consoles
const otherPage = isStory
  ? { href: pages.release.path, label: 'Release order' }
  : { href: pages.story.path, label: 'Story order' }
const hero = isStory
  ? {
      eyebrow: 'The official chronology',
      title: 'Timeline',
      lede: 'From the skies of Skyloft to the floating islands of Tears of the Kingdom. One story, split into three after Ocarina of Time. Scroll to follow it from the beginning.',
      start: 'Begin the journey',
    }
  : {
      eyebrow: 'Every game as it came out',
      title: 'Release Order',
      lede: 'From the NES in 1986 to the Nintendo Switch 2, in the order each game first came out, grouped by the console it launched on. Remakes and remasters appear where they landed.',
      start: 'Start in 1986',
    }

const theme = useTheme()
const { mdAndUp } = useDisplay()

const activeEraId = ref(sections[0].id)
const activeEra = computed(() => sections.find((e) => e.id === activeEraId.value))
const sectionRefs = ref([])
const heroRef = ref(null)
// True once the title section has mostly scrolled away. It blurs the starry background and
// shows the current-era indicators, which stay hidden while you're still at the title.
const pastHero = ref(false)
let observer
let heroObserver

// Switch the Vuetify theme to whichever era section crosses the middle of the screen.
const setEra = (id) => {
  if (id === activeEraId.value) return
  activeEraId.value = id
  theme.change(id)
}

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e) => setEra(e.target.dataset.era))
    },
    { rootMargin: '-50% 0px -50% 0px' },
  )
  // Refs can briefly be null during a hot reload, so skip anything that isn't mounted.
  sectionRefs.value.filter(Boolean).forEach((el) => observer.observe(el))

  // The root is the bottom half of the screen, so the hero stops intersecting it
  // once its bottom edge rises past the middle.
  heroObserver = new IntersectionObserver(
    ([entry]) => {
      pastHero.value = !entry.isIntersecting
      // Back at the title, always show the first era's colors. A jump to the top
      // (Home key, fast scroll) can skip every section, leaving a later era's theme.
      if (entry.isIntersecting) setEra(sections[0].id)
    },
    { rootMargin: '-50% 0px 0px 0px' },
  )
  if (heroRef.value) heroObserver.observe(heroRef.value)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  heroObserver?.disconnect()
})

// Jump instead of animating when the visitor prefers reduced motion.
const scrollBehavior = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'

const scrollTo = (id) =>
  document.getElementById(`era-${id}`)?.scrollIntoView({ behavior: scrollBehavior(), block: 'start' })

const branches = eras.slice(1, 4)
const branchIds = new Set(branches.map((b) => b.id))
// The "Choose a path" shortcut only makes sense while reading one of the three branches.
const inBranch = computed(() => pastHero.value && branchIds.has(activeEraId.value))

// Both shortcuts move keyboard focus to where they land, since the button that was
// clicked fades away once you get there.
const heroTitleRef = ref(null)
const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: scrollBehavior() })
  heroTitleRef.value?.focus({ preventScroll: true })
}
const scrollToSplit = () => {
  const split = document.getElementById('split')
  split?.scrollIntoView({ behavior: scrollBehavior(), block: 'center' })
  split?.querySelector('.split__card')?.focus({ preventScroll: true })
}
</script>

<template>
  <v-app>
    <!-- One glow layer per era; they cross-fade as the active era changes. -->
    <div class="ambient" aria-hidden="true">
      <div
        v-for="era in sections"
        :key="era.id"
        class="ambient__layer"
        :class="{ 'ambient__layer--on': era.id === activeEraId }"
        :style="{
          background: `radial-gradient(ellipse at 20% 10%, ${era.colors.glow}55, transparent 55%),
                       radial-gradient(ellipse at 85% 90%, ${era.colors.secondary}22, transparent 50%)`,
        }"
      />
    </div>

    <!-- Stars sit behind the drifting patterns; both blur once you're into the timeline. -->
    <div class="backdrop" :class="{ 'backdrop--blurred': pastHero }" aria-hidden="true">
      <StarField />
      <RuneField />
    </div>

    <v-app-bar flat density="comfortable" class="app-bar">
      <v-app-bar-title class="brand">Hyrule Chronicle</v-app-bar-title>
      <template #append>
        <v-fade-transition>
          <v-chip
            v-if="pastHero"
            color="primary"
            variant="tonal"
            class="mr-2 era-chip"
            :prepend-icon="mdiMapMarkerPath"
          >
            {{ activeEra.title }}
          </v-chip>
        </v-fade-transition>
        <!-- The other page. A plain link, since each page is its own prerendered file. -->
        <v-btn :href="otherPage.href" variant="text" class="page-link">{{ otherPage.label }}</v-btn>
      </template>
    </v-app-bar>

    <!-- Era jump list, fixed on the right on wider screens. -->
    <nav
      v-if="mdAndUp"
      class="era-nav"
      :class="{ 'era-nav--dense': sections.length > 12 }"
      :aria-label="isStory ? 'Eras' : 'Consoles'"
    >
      <button
        v-for="era in sections"
        :key="era.id"
        class="era-nav__item"
        :class="{ 'era-nav__item--on': pastHero && era.id === activeEraId }"
        :aria-current="pastHero && era.id === activeEraId ? 'true' : undefined"
        :style="{ '--dot': era.colors.primary }"
        @click="scrollTo(era.id)"
      >
        <span class="era-nav__label">{{ era.title }}</span>
        <span class="era-nav__dot" />
      </button>
    </nav>

    <!-- Floating shortcuts, shown once you're past the title. -->
    <nav class="quick-nav" aria-label="Page shortcuts">
      <v-fade-transition>
        <v-btn
          v-if="inBranch"
          class="quick-nav__btn quick-nav__btn--path"
          rounded="pill"
          variant="elevated"
          color="surface"
          :icon="!mdAndUp"
          :aria-label="mdAndUp ? undefined : 'Choose a path'"
          @click="scrollToSplit"
        >
          <BranchMark class="quick-nav__mark" />
          <span v-if="mdAndUp" class="ml-2">Choose a path</span>
        </v-btn>
      </v-fade-transition>
      <v-fade-transition>
        <v-btn
          v-if="pastHero"
          class="quick-nav__btn quick-nav__btn--top"
          :icon="mdiArrowUp"
          variant="elevated"
          color="surface"
          aria-label="Back to top"
          @click="scrollToTop"
        />
      </v-fade-transition>
    </nav>

    <v-main>
      <section ref="heroRef" class="hero">
        <v-container class="text-center">
          <p class="eyebrow text-secondary">{{ hero.eyebrow }}</p>
          <h1 ref="heroTitleRef" class="hero__title" tabindex="-1">The Legend of Zelda<br />{{ hero.title }}</h1>
          <p class="hero__lede">{{ hero.lede }}</p>
          <v-btn
            color="primary"
            variant="tonal"
            size="large"
            :append-icon="mdiChevronDown"
            class="mt-6"
            @click="scrollTo(sections[0].id)"
          >
            {{ hero.start }}
          </v-btn>
        </v-container>
      </section>

      <section
        v-for="era in sections"
        :id="`era-${era.id}`"
        :key="era.id"
        ref="sectionRefs"
        :data-era="era.id"
        class="era"
      >
        <v-container class="era__container">
          <header class="era__header text-center">
            <p class="eyebrow text-secondary">{{ era.subtitle }}</p>
            <h2 class="era__title">{{ era.title }}</h2>
            <p class="era__blurb">{{ era.blurb }}</p>
          </header>

          <v-timeline
            :side="mdAndUp ? undefined : 'end'"
            :align="mdAndUp ? 'center' : 'start'"
            line-color="primary"
            line-thickness="2"
            truncate-line="both"
          >
            <v-timeline-item
              v-for="(game, i) in era.games"
              :key="game.slug"
              :dot-color="game.type === 'event' ? 'secondary' : 'primary'"
              :fill-dot="true"
              :size="game.type === 'event' || game.kind ? 'x-small' : 'small'"
            >
              <template v-if="mdAndUp" #opposite>
                <div v-if="game.type === 'event'" class="event-when" :class="i % 2 ? 'text-left' : 'text-right'">
                  {{ game.when }}
                </div>
                <div v-else class="year" :class="i % 2 ? 'text-left' : 'text-right'">
                  <span class="text-secondary">{{ game.year }}</span>
                  <div class="platform">{{ isStory ? game.platform : game.released }}</div>
                </div>
              </template>

              <!-- A story event between games: compact, no artwork. -->
              <v-card v-if="game.type === 'event'" class="event-card" rounded="lg" variant="outlined">
                <v-card-item>
                  <div class="event-card__label text-secondary">Between games</div>
                  <v-card-title class="event-card__title">{{ game.title }}</v-card-title>
                  <v-card-subtitle v-if="!mdAndUp">{{ game.when }}</v-card-subtitle>
                </v-card-item>
                <v-card-text class="event-card__text">{{ game.summary }}</v-card-text>
              </v-card>

              <!-- A remake or remaster (release-order page): text only, no artwork. -->
              <v-card v-else-if="game.kind" class="remake-card" rounded="lg" variant="outlined">
                <v-card-item>
                  <div class="event-card__label text-secondary">{{ game.label }}</div>
                  <v-card-title class="event-card__title">{{ game.title }}</v-card-title>
                  <v-card-subtitle v-if="!mdAndUp">{{ game.released }}</v-card-subtitle>
                </v-card-item>
                <v-card-text class="event-card__text">{{ game.summary }}</v-card-text>
              </v-card>

              <v-card v-else class="game-card" rounded="lg" elevation="8">
                <GameEmblem :game="game" :colors="era.colors" />
                <v-card-item>
                  <v-card-title class="game-card__title">{{ game.title }}</v-card-title>
                  <v-card-subtitle v-if="!mdAndUp">
                    {{ isStory ? `${game.year} · ${game.platform}` : game.released }}
                  </v-card-subtitle>
                  <div v-if="game.also" class="game-card__also text-secondary">{{ game.also }}</div>
                </v-card-item>
                <v-card-text class="game-card__text">{{ game.summary }}</v-card-text>
              </v-card>
            </v-timeline-item>
          </v-timeline>

          <!-- The split after Ocarina of Time. -->
          <div v-if="era.id === 'myth'" id="split" class="split">
            <BranchMark class="split__icon" />
            <h3 class="split__title">The timeline splits into three</h3>
            <p class="split__hint">Choose a path to follow its story</p>
            <v-row class="mt-2" justify="center">
              <v-col v-for="b in branches" :key="b.id" cols="12" sm="4">
                <v-card
                  variant="outlined"
                  rounded="lg"
                  class="split__card"
                  role="button"
                  tabindex="0"
                  :style="{ borderColor: b.colors.primary, '--branch': b.colors.primary }"
                  @click="scrollTo(b.id)"
                  @keydown.enter.prevent="scrollTo(b.id)"
                  @keydown.space.prevent="scrollTo(b.id)"
                >
                  <v-card-title :style="{ color: b.colors.primary }">{{ b.title }}</v-card-title>
                  <v-card-subtitle>{{ b.subtitle }}</v-card-subtitle>
                </v-card>
              </v-col>
            </v-row>
          </div>
        </v-container>
      </section>

      <section class="coda">
        <v-container class="text-center">
          <template v-if="isStory">
            <p class="eyebrow text-secondary">Outside the main line</p>
            <h2 class="era__title">Side stories</h2>
            <v-row justify="center" class="mt-4">
              <v-col v-for="s in sideStories" :key="s.title" cols="12" sm="6" md="5">
                <v-card rounded="lg" variant="tonal" color="primary" class="h-100">
                  <v-card-title class="text-wrap">{{ s.title }}</v-card-title>
                  <v-card-subtitle>{{ s.year }}</v-card-subtitle>
                  <v-card-text class="text-medium-emphasis">{{ s.note }}</v-card-text>
                </v-card>
              </v-col>
            </v-row>
          </template>
          <template v-else>
            <p class="eyebrow text-secondary">Want the story instead?</p>
            <h2 class="era__title">See the official timeline</h2>
            <v-btn :href="pages.story.path" color="primary" variant="tonal" size="large" class="mt-6">
              Story order
            </v-btn>
          </template>
          <p class="footnote">
            <template v-if="isStory">A fan-made chronology based on Nintendo's published timeline.</template>
            <template v-else>
              Dates are each release's first date anywhere. Ports, re-releases and enhanced editions, like the Nintendo Switch 2 Editions of Breath of the Wild and Tears of the Kingdom, aren't listed.
            </template>
            The Legend of Zelda is a trademark of Nintendo; this site is not affiliated with or
            endorsed by Nintendo.
          </p>
        </v-container>
      </section>
    </v-main>
  </v-app>
</template>
