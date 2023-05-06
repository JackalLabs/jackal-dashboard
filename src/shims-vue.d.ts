/* eslint-disable */
import type { Leap } from '@/d/leap'

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}
declare module 'vue3-markdown-it'

declare module 'Leap' {
  interface JLeap extends Leap {}
}
