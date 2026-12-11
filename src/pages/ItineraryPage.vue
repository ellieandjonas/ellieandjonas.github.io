<script setup>
import { computed } from 'vue'
import { useI18n } from '../composables/useI18n'
import { schedule } from '../data/schedule'

const { t, lang } = useI18n()

const rows = computed(() => schedule[lang.value]?.rows ?? schedule.en.rows)
</script>

<template>
  <section class="page active" id="itinerary">
    <div class="section">
      <div class="section-head">
        <div class="kicker">{{ t('itinKicker') }}</div>
        <h2>{{ t('itinTitle') }}</h2>
      </div>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>{{ t('thDate') }}</th>
              <th>{{ t('thTime') }}</th>
              <th>{{ t('thWhat') }}</th>
              <th>{{ t('thNotes') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(row, index) in rows" :key="index">
              <td>{{ row[0] }}</td>
              <td class="time">{{ row[1] }}</td>
              <td><strong>{{ row[2] }}</strong></td>
              <td>{{ row[3] }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>

<style scoped>
.table-wrap{overflow:auto;border:1px solid var(--line)}
table{width:100%;min-width:900px;border-collapse:collapse}
th,td{text-align:left;padding:15px 16px;border-bottom:1px solid var(--line);vertical-align:top}
th{background:#eee7dc;font-size:.68rem;letter-spacing:.14em;text-transform:uppercase;color:#5f584f}
td.time{width:120px;font-family:var(--serif);font-size:1.15rem;white-space:nowrap}
tr:last-child td{border-bottom:0}
.day-divider td{background:#ebe3d6;font-family:var(--serif);font-size:1.3rem}
</style>
