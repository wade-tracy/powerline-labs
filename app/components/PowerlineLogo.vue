<script setup lang="ts">
// Powerline Labs logo, shown as PNGs pre-rendered by Inkscape (public/logo/).
// Chrome draws the tower's thin lines harshly at these sizes on 1x screens, so the site uses
// Inkscape's rendering instead of the SVG. The vector artwork lives in app/assets/logo/.
// To change the artwork or add a size/tone: edit scripts/render-logo.sh, run `npm run render-logo`,
// then add the new size to WIDTHS below.
//
// Each PNG is shown at its natural size, so the browser never rescales it. Chrome draws images
// on whole pixels by itself, so don't add a transform to "fix" a fractional position: that
// moves the image off the pixel grid and blurs it.

// CSS width of each rendered height (the 1x PNG's width).
const WIDTHS = {
  36: 167,
  30: 139,
} as const

type LogoHeight = keyof typeof WIDTHS

const props = withDefaults(defineProps<{ height?: LogoHeight; tone?: 'dark' | 'light' }>(), {
  height: 36,
  tone: 'dark',
})

const base = computed(() => `/logo/powerline-labs-${props.height}-${props.tone}`)
const srcset = computed(() => [1, 2, 3].map(s => `${base.value}@${s}x.png ${s}x`).join(', '))
</script>

<template>
  <img
    :src="`${base}@1x.png`"
    :srcset="srcset"
    :width="WIDTHS[props.height]"
    :height="props.height"
    alt="Powerline Labs"
    class="block shrink-0"
  >
</template>
