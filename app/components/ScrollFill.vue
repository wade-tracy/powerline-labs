<script setup lang="ts">
// Two stacked drawings of the same thing: a wireframe underneath and a color version on top.
// The color layer is clipped from the bottom, and the clip opens as the page scrolls, so the drawing "fills in" downward.
const props = withDefaults(
  defineProps<{
    /** Text alternative for the whole illustration. */
    label: string
    /** How full it gets, 0 to 100. Below 100 it stops part-way. */
    max?: number
    anchor?: 'enter' | 'initial'
  }>(),
  { max: 100, anchor: 'enter' },
)

const root = ref<HTMLElement | null>(null)
useScrollFill(root, { max: props.max, anchor: props.anchor })
</script>

<template>
  <div ref="root" role="img" :aria-label="label" class="scroll-fill">
    <div aria-hidden="true" class="scroll-fill__layer">
      <slot name="wire" />
    </div>
    <div aria-hidden="true" class="scroll-fill__layer scroll-fill__color">
      <slot name="color" />
    </div>
  </div>
</template>

<style>
.scroll-fill {
  position: relative;
  --fill: 0%;
}

.scroll-fill__layer {
  position: absolute;
  inset: 0;
}

.scroll-fill__color {
  clip-path: inset(0 0 calc(100% - var(--fill)) 0);
}
</style>
