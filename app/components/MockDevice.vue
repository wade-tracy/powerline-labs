<script setup lang="ts">
// A small illustrative screen (a browser window or a phone) built from rows of simple shapes.
// Each shape is described once and drawn twice: as an outline in the wireframe layer and filled in the color layer.
type Kind = 'pipeline' | 'chat' | 'app' | 'phone'

const props = withDefaults(
  defineProps<{
    kind: Kind
    /** How full it gets, 0 to 100. */
    max?: number
  }>(),
  { max: 100 },
)

interface Item {
  w: string
  h: string
  r: string
  grow: number
  /** Fill in the color layer. */
  cbg: string
  /** Fill and border in the wireframe layer. */
  wbg: string
  wbd: string
  /** Label shown only in the color layer. */
  t: string
  fg: string
}

interface Row {
  h: string
  items: Item[]
  cbg: string
  cbd: string
  wbd: string
  r: string
  pad: string
  jc: string
}

interface RowOptions {
  bg?: string
  bd?: string
  r?: number
  jc?: string
}

const ACCENT = '#2563EB'
const TINT = '#E4EEFD'
const INK = '#1D4ED8'
const NO_BORDER = '1px solid transparent'
const base = { grow: 0, t: '', fg: 'transparent' }

/** A line of text or a solid shape: a grey bar in the wireframe. */
const bar = (w: string, h: number, c: string, r?: number): Item => ({ ...base, w, h: `${h}px`, r: `${r ?? h / 2}px`, cbg: c, wbg: '#CBD5E1', wbd: NO_BORDER })
/** A container or control: an outline in the wireframe. */
const box = (w: string, h: number, c: string, r?: number): Item => ({ ...base, w, h: `${h}px`, r: `${r ?? 6}px`, cbg: c, wbg: 'transparent', wbd: '1px solid #94A3B8' })
/** A real label in the color layer, a grey bar in the wireframe. */
const text = (w: string, t: string, fg: string): Item => ({ ...base, w, h: '7px', r: '4px', cbg: 'transparent', wbg: '#CBD5E1', wbd: NO_BORDER, t, fg })
/** Flexible space that pushes later items to the right. */
const gap = (): Item => ({ ...base, w: '0px', h: '1px', r: '0px', grow: 1, cbg: 'transparent', wbg: 'transparent', wbd: NO_BORDER })

const row = (h: number, items: Item[], o: RowOptions = {}): Row => ({
  h: `${h}px`,
  items,
  cbg: o.bg ?? 'transparent',
  cbd: o.bg ? (o.bd ?? '#E2E8F0') : 'transparent',
  wbd: o.bg ? '#94A3B8' : 'transparent',
  r: `${o.r ?? 6}px`,
  pad: o.bg ? '0 8px' : '0',
  jc: o.jc ?? 'flex-start',
})

const white: RowOptions = { bg: '#FFFFFF' }

const kinds: Record<Kind, { label: string; rows: Row[] }> = {
  pipeline: {
    label: 'A build pipeline: issue picked up, tests written, quality gates passed, paused for a human decision, then a draft pull request',
    rows: [
      row(20, [box('9px', 9, '#16A34A', 9), text('50%', 'Issue picked up', '#0F172A')], white),
      row(20, [box('9px', 9, '#16A34A', 9), text('55%', 'Tests written first', '#0F172A')], white),
      row(20, [box('9px', 9, '#16A34A', 9), text('60%', 'Quality gates passed', '#0F172A')], white),
      row(20, [box('9px', 9, '#F5C518', 9), text('75%', 'Decision needed: paused for you', '#8A6508')], { bg: '#FDF0C8', bd: '#F3D878' }),
      row(20, [box('9px', 9, '#FFFFFF', 9), text('50%', 'Draft pull request', '#475569')], white),
    ],
  },
  chat: {
    label: 'An AI assistant using a product through its tools',
    rows: [
      row(22, [box('58%', 22, ACCENT, 10)], { jc: 'flex-end' }),
      row(18, [box('9px', 9, ACCENT, 3), text('50%', 'Look up customer', INK)], { bg: TINT, bd: TINT }),
      row(18, [box('9px', 9, ACCENT, 3), text('45%', 'Schedule job', INK)], { bg: TINT, bd: TINT }),
      row(30, [box('72%', 30, '#FFFFFF', 10)]),
      row(20, [bar('40%', 5, '#CBD5E1'), gap(), box('11px', 11, ACCENT, 11)], white),
    ],
  },
  app: {
    label: 'A web app dashboard',
    rows: [
      row(14, [bar('32%', 8, '#0F172A'), gap(), box('44px', 14, ACCENT, 7)]),
      row(30, [box('31%', 30, '#FFFFFF'), gap(), box('31%', 30, '#FFFFFF'), gap(), box('31%', 30, TINT)]),
      row(20, [box('8px', 8, '#16A34A', 8), bar('45%', 5, '#475569'), gap(), bar('16%', 5, '#94A3B8')], white),
      row(20, [box('8px', 8, '#F5C518', 8), bar('38%', 5, '#475569'), gap(), bar('16%', 5, '#94A3B8')], white),
      row(20, [box('8px', 8, '#16A34A', 8), bar('50%', 5, '#475569'), gap(), bar('16%', 5, '#94A3B8')], white),
    ],
  },
  phone: {
    label: 'A phone app',
    rows: [
      row(12, [bar('40%', 7, '#0F172A'), gap(), box('12px', 12, ACCENT, 12)]),
      row(10, [bar('55%', 9, '#0F172A')]),
      row(40, [bar('60%', 6, INK)], { bg: TINT, bd: TINT, r: 8 }),
      row(24, [box('10px', 10, '#FFFFFF', 10), bar('46%', 5, '#475569'), gap(), box('12px', 12, '#60A5FA', 12)], white),
      row(24, [box('10px', 10, '#FFFFFF', 10), bar('38%', 5, '#475569'), gap(), box('12px', 12, '#4ADE80', 12)], white),
      row(24, [box('10px', 10, '#FFFFFF', 10), bar('50%', 5, '#475569'), gap(), box('12px', 12, '#FFD54F', 12)], white),
      row(24, [box('10px', 10, '#FFFFFF', 10), bar('34%', 5, '#475569'), gap(), box('12px', 12, '#60A5FA', 12)], white),
      row(24, [bar('40%', 5, '#FFFFFF')], { bg: ACCENT, bd: ACCENT, jc: 'center' }),
    ],
  },
}

const spec = computed(() => kinds[props.kind])
const isWindow = computed(() => props.kind !== 'phone')
const frame = computed(() =>
  isWindow.value
    ? { width: '280px', height: '176px', radius: '10px', inner: '6px', pad: '8px 10px' }
    : { width: '132px', height: '270px', radius: '22px', inner: '17px', pad: '20px 8px 8px' },
)
</script>

<template>
  <ScrollFill
    :label="spec.label"
    :max="max"
    class="mock shrink-0"
    :style="{ width: frame.width, height: frame.height }"
  >
    <template #wire>
      <div class="mock__shell mock__shell--wire" :style="{ borderRadius: frame.radius }">
        <div class="mock__screen mock__screen--wire" :style="{ borderRadius: frame.inner }">
          <div v-if="isWindow" class="mock__bar mock__bar--wire">
            <span v-for="n in 3" :key="n" class="mock__dot mock__dot--wire" />
          </div>
          <div class="mock__rows" :style="{ padding: frame.pad }">
            <div
              v-for="(r, i) in spec.rows"
              :key="i"
              class="mock__row"
              :style="{ height: r.h, border: `1px solid ${r.wbd}`, borderRadius: r.r, padding: r.pad, justifyContent: r.jc }"
            >
              <span
                v-for="(it, j) in r.items"
                :key="j"
                class="mock__item"
                :style="{ width: it.w, height: it.h, flexGrow: it.grow, borderRadius: it.r, background: it.wbg, border: it.wbd }"
              />
            </div>
          </div>
        </div>
      </div>
    </template>

    <template #color>
      <div class="mock__shell mock__shell--color" :style="{ borderRadius: frame.radius }">
        <div class="mock__screen mock__screen--color" :style="{ borderRadius: frame.inner }">
          <div v-if="isWindow" class="mock__bar mock__bar--color">
            <span v-for="n in 3" :key="n" class="mock__dot mock__dot--color" />
          </div>
          <div class="mock__rows" :style="{ padding: frame.pad }">
            <div
              v-for="(r, i) in spec.rows"
              :key="i"
              class="mock__row"
              :style="{ height: r.h, border: `1px solid ${r.cbd}`, borderRadius: r.r, padding: r.pad, background: r.cbg, justifyContent: r.jc }"
            >
              <span
                v-for="(it, j) in r.items"
                :key="j"
                class="mock__item mock__item--color"
                :style="{ width: it.w, height: it.h, flexGrow: it.grow, borderRadius: it.r, background: it.cbg, color: it.fg }"
              >{{ it.t }}</span>
            </div>
          </div>
        </div>
      </div>
    </template>
  </ScrollFill>
</template>

<style>
.mock {
  font-family: var(--font-sans);
}

.mock__shell {
  height: 100%;
  box-sizing: border-box;
}

.mock__shell--wire {
  border: 1.5px solid #64748b;
  padding: 3.5px;
}

.mock__shell--color {
  border: 5px solid #0f172a;
  background: #0f172a;
}

.mock__screen {
  height: 100%;
  box-sizing: border-box;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.mock__screen--wire {
  border: 1px solid #94a3b8;
}

.mock__screen--color {
  background: #f1f5f9;
}

.mock__bar {
  height: 16px;
  flex-shrink: 0;
  box-sizing: border-box;
  padding: 0 8px;
  display: flex;
  align-items: center;
  gap: 4px;
}

.mock__bar--wire {
  border-bottom: 1px solid #94a3b8;
}

.mock__bar--color {
  background: #fff;
  border-bottom: 1px solid #e2e8f0;
}

.mock__dot {
  width: 6px;
  height: 6px;
  box-sizing: border-box;
  border-radius: 9999px;
}

.mock__dot--wire {
  border: 1px solid #94a3b8;
}

.mock__dot--color {
  background: #cbd5e1;
}

.mock__rows {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.mock__row {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 6px;
}

.mock__item {
  flex-shrink: 0;
  box-sizing: border-box;
}

.mock__item--color {
  display: flex;
  align-items: center;
  white-space: nowrap;
  font-size: 8px;
  font-weight: 600;
  line-height: 1;
}
</style>
