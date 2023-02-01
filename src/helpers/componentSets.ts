import BreadcrumbBar from '@/components/TopBar/BreadcrumbBar.vue'
import StoragePricingBar from '@/components/TopBar/StoragePricingBar.vue'

export const topBarComponents: { [name: string]: any } = {
  breadcrumbs: BreadcrumbBar,
  storagePricing: StoragePricingBar
}
