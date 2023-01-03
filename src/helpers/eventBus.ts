import { ref } from "vue";
const bus = ref(new Map());

export default function useEventsBus() {

  function eventEmit(event: string, ...args: any) {
    bus.value.set(event, args);
  }

  return {
    eventEmit,
    bus
  }
}
