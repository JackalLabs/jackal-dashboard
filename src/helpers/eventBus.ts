import { ref } from 'vue'

const bus = ref(new Map())

export default function useEventsBus() {
  function eventEmit(event: string, ...args: any) {
    bus.value.set(event, args)
  }

  return {
    eventEmit,
    bus
  }
}

export function triggerErrorAlertEvent(message: string) {
  bus.value.set('alerts', [{ message, error: true }])
}
export function triggerSuccessAlertEvent(message: string) {
  bus.value.set('alerts', [{ message, error: false }])
}

export function triggerAlertsEvent(message: string, error: boolean) {
  bus.value.set('alerts', [{ message, error }])
}

export function triggerLoadingEvent(message?: string, runRight?: boolean) {
  bus.value.set('loading', message ? [{ message, runRight: !!runRight }] : null)
}

export function triggerProgressEvent() {
  bus.value.set('progress', null)
}
