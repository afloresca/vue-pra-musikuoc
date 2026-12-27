import config from './config.json'
import { shallowRef } from 'vue'
import { useDateFormat } from '@vueuse/core'

const formatter = shallowRef(config.formatTime)

// format the time in minutes and seconds
function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = Math.floor(seconds % 60)
  return useDateFormat(minutes * 60 * 1000 + remainingSeconds * 1000, formatter.value)
}

function formatDate(date) {
  return useDateFormat(new Date(date), config.dateFormat)
}

export default {
  ...config,
  formatTime,
  formatDate
}