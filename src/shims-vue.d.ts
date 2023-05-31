/* eslint-disable */
import type { Leap } from '@/d/leap'

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}
declare module '*.md' {
  import type { ComponentOptions } from 'vue'

  const Component: ComponentOptions
  export default Component
}

declare module 'Leap' {
  interface JLeap extends Leap {}
}
