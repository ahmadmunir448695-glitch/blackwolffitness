<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

/**
 * Twin marquee: two slightly tilted rows of club photos that slide forever in
 * opposite directions, over a big outlined word. Hovering, focusing or touching
 * a photo stops its row and shows that photo's caption. Each photo keeps its
 * own shape (`item.ratio`, width / height), so nothing is cut off or padded.
 *
 * Each row is drawn twice and slides by exactly one copy's width, so the loop
 * never shows a seam. Rows stop while off screen, and with reduced motion they
 * become plain swipeable rows.
 */
const props = defineProps({
  items: { type: Array, required: true },
  /** Seconds a row takes per photo; the row's speed stays the same whatever its length. */
  secondsPerPhoto: { type: Number, default: 4.5 },
})

const root = ref(null)
const visible = ref(false)
let observer = null

const shape = (r) => Math.min(1.8, Math.max(0.62, r ?? 0.8))
const rows = computed(() => [
  props.items.filter((_, i) => i % 2 === 0),
  props.items.filter((_, i) => i % 2 === 1),
])

onMounted(() => {
  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver(([entry]) => { visible.value = entry.isIntersecting }, { rootMargin: '200px 0px' })
    observer.observe(root.value)
  } else visible.value = true
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <div
    ref="root"
    class="marquee relative"
    :class="{ 'is-offscreen': !visible }"
    role="region"
    aria-roledescription="gallery"
    aria-label="Club moments"
  >
    <p class="marquee__word text-outline-ember pointer-events-none absolute inset-x-0 top-1/2 m-0 -translate-y-1/2 text-center font-display font-black uppercase leading-none" aria-hidden="true">
      Champions
    </p>

    <div class="marquee__tilt">
      <div
        v-for="(row, r) in rows"
        :key="r"
        class="marquee__row"
        :class="{ 'is-reverse': r === 1 }"
        :style="{ '--dur': `${Math.max(30, row.length * secondsPerPhoto)}s` }"
      >
        <div v-for="copy in 2" :key="copy" class="marquee__set" :aria-hidden="copy === 2 ? 'true' : undefined">
          <figure
            v-for="item in row"
            :key="`${copy}-${item.src}`"
            class="tile"
            :style="{ aspectRatio: shape(item.ratio) }"
            :tabindex="copy === 1 ? 0 : -1"
          >
            <img
              :src="item.src"
              :alt="copy === 1 ? item.alt : ''"
              class="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
              draggable="false"
            />
            <figcaption class="tile__cap">
              <span class="block text-xs font-semibold text-ember">{{ item.detail }}</span>
              <span class="mt-1 block font-display text-2xl font-black uppercase leading-none text-bone">{{ item.caption }}</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
@reference "../../assets/main.css";

.marquee__word {
  font-size: clamp(5.5rem, 18vw, 15rem);
  opacity: 0.22;
}
.marquee__tilt {
  transform: rotate(-3deg);
  margin-inline: -4vw;
  padding-block: 1.5rem;
}
.marquee__row {
  display: flex;
  width: max-content;
  margin-block: 0.9rem;
  animation: marquee-slide var(--dur) linear infinite;
}
.marquee__row.is-reverse {
  animation-direction: reverse;
}
.marquee__set {
  display: flex;
  gap: 0.9rem;
  padding-right: 0.9rem;
}
/* stop a row while a photo in it is hovered, focused or touched, and every row while off screen */
.marquee__row:hover,
.marquee__row:focus-within,
.is-offscreen .marquee__row {
  animation-play-state: paused;
}
@keyframes marquee-slide {
  to { transform: translateX(-50%); }
}

.tile {
  position: relative;
  flex: none;
  margin: 0;
  height: clamp(10.5rem, 22vw, 15.5rem);
  overflow: hidden;
  border-radius: 1.1rem;
  border: 1px solid rgb(246 239 228 / 0.08);
  background: var(--color-coal);
  box-shadow: 0 24px 50px -28px rgb(0 0 0 / 0.9);
  transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.4s ease;
}
.tile:hover,
.tile:focus-visible {
  transform: scale(1.04);
  border-color: color-mix(in srgb, var(--color-ember) 60%, transparent);
  z-index: 1;
}
.tile__cap {
  position: absolute;
  inset: auto 0 0;
  padding: 2.25rem 0.9rem 0.8rem;
  background: linear-gradient(transparent, rgb(9 9 9 / 0.92));
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.tile:hover .tile__cap,
.tile:focus-visible .tile__cap {
  opacity: 1;
  transform: none;
}
/* no hover on touch screens: keep the caption showing */
@media (hover: none) {
  .tile__cap { opacity: 1; transform: none; }
}

@media (prefers-reduced-motion: reduce) {
  .marquee__tilt { transform: none; margin-inline: 0; }
  .marquee__row {
    animation: none;
    width: auto;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    scrollbar-width: none;
  }
  .marquee__set[aria-hidden='true'] { display: none; }
  .tile { scroll-snap-align: start; transition: none; }
}
</style>
