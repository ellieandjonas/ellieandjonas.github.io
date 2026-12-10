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
