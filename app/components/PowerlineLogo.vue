<script setup lang="ts">
// Powerline Labs logo (tower + wordmark), drawn inline from app/assets/logo/powerline-labs-lockup.svg.
// That file is a cleaned copy of the designer's export SVG-01.svg: cropped to the artwork, and filled
// with currentColor, so set the colour with a text-* class.
//
// Note: Chrome on Apple Silicon Macs can render the tower's thin lines jaggedly on 1x external
// monitors with hardware acceleration on. That's a browser rendering issue, not the artwork.
import lockupSvg from '~/assets/logo/powerline-labs-lockup.svg?raw'

const props = withDefaults(defineProps<{ height?: number }>(), {
  height: 36,
})
</script>

<template>
  <span
    class="powerline-logo inline-flex shrink-0"
    :style="{ height: `${props.height}px` }"
    role="img"
    aria-label="Powerline Labs"
    v-html="lockupSvg"
  />
</template>

<style scoped>
.powerline-logo :deep(svg) {
  display: block;
  height: 100%;
  width: auto;
}
</style>
