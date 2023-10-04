import type { Ref } from 'vue'
import { ref } from 'vue'
import type { IStaggeredTracker } from '@jackallabs/jackal.js'

export const downloadProgress: Ref<{ [key: string]: { track: number } }> = ref(
  {}
)
export const uploadTracker: Ref<{ [key: string]: IStaggeredTracker }> = ref({})
