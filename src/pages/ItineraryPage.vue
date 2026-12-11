<script setup>
import { computed } from 'vue'
import { useI18n } from '../composables/useI18n'
import { schedule } from '../data/schedule'

const { t, lang } = useI18n()

const rows = computed(() => schedule[lang.value]?.rows ?? schedule.en.rows)

const days = computed(() => {
  const grouped = []
  const byDate = new Map()

  for (const [dateLabel, time, title, notes] of rows.value) {
    let day = byDate.get(dateLabel)

    if (!day) {
      const [weekday, ...rest] = dateLabel.split(' ')
      day = {
        label: dateLabel,
        weekday: rest.length ? weekday : '',
        date: rest.length ? rest.join(' ') : dateLabel,
        featured: false,
        events: [],
      }
      byDate.set(dateLabel, day)
      grouped.push(day)
    }

    const highlight = /ceremony|trauung/i.test(title)
    if (highlight) day.featured = true

    day.events.push({ time, title, notes, highlight })
  }

  return grouped
})
</script>

<template>
  <section class="page active" id="itinerary">
    <div class="section">
      <div class="section-head">
        <div class="kicker">{{ t('itinKicker') }}</div>
        <h2>{{ t('itinTitle') }}</h2>
      </div>

      <div class="itinerary">
        <article
          v-for="day in days"
          :key="day.label"
          :class="['day', { 'is-featured': day.featured }]"
        >
          <header class="day-head">
            <div class="day-heading">
              <span v-if="day.weekday" class="day-weekday">{{ day.weekday }}</span>
              <h3 class="day-date">{{ day.date }}</h3>
            </div>
            <span class="day-rule" aria-hidden="true"></span>
          </header>

          <ol class="timeline">
            <li
              v-for="(event, index) in day.events"
              :key="index"
              :class="['event', { 'is-highlight': event.highlight }]"
            >
              <span class="event-time">{{ event.time }}</span>
              <h4 class="event-title">{{ event.title }}</h4>
              <p class="event-notes">{{ event.notes }}</p>
            </li>
          </ol>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.itinerary{max-width:1000px}
.day{padding:36px 0;border-top:1px solid var(--line)}
.day:first-child{border-top:0;padding-top:2px}

.day-head{display:flex;align-items:center;gap:18px;margin-bottom:26px}
.day-heading{display:flex;align-items:baseline;gap:12px}
.day-weekday{font-size:.62rem;letter-spacing:.2em;text-transform:uppercase;color:var(--gold)}
.day-date{font-family:var(--serif);font-weight:400;font-size:2rem;line-height:.9;margin:0}
.day-rule{flex:1;height:1px;background:var(--line)}
.is-featured .day-date{color:var(--accent)}
.is-featured .day-date::after{content:'✦';font-size:.4em;color:var(--gold);margin-left:.55em;vertical-align:middle}

.timeline{list-style:none;margin:0;padding:0;position:relative}
.timeline::before{content:'';position:absolute;left:4px;top:8px;bottom:8px;width:1px;background:var(--line)}
.event{position:relative;padding:0 0 26px 32px}
.event:last-child{padding-bottom:0}
.event::before{content:'';position:absolute;left:4px;top:5px;width:9px;height:9px;border-radius:50%;background:var(--paper);border:1.5px solid var(--gold);transform:translateX(-50%)}

.event-time{display:block;font-size:.78rem;letter-spacing:.16em;text-transform:uppercase;color:var(--gold);margin-bottom:4px}
.event-title{font-family:var(--serif);font-weight:400;font-size:1.42rem;line-height:1.15;margin:0 0 4px}
.event-notes{margin:0;max-width:62ch;color:var(--muted);font-size:.9rem;line-height:1.62}

.event.is-highlight::before{background:var(--accent);border-color:var(--accent);box-shadow:0 0 0 4px rgba(124,61,61,.12)}
.event.is-highlight .event-title{color:var(--accent)}

@media(max-width:760px){
  .day{padding:28px 0}
  .day:first-child{padding-top:0}
  .day-head{gap:12px;margin-bottom:20px}
  .day-date{font-size:1.7rem}
  .event{padding-bottom:22px}
  .event-title{font-size:1.3rem}
}
</style>
