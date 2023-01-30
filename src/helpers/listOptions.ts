import TaggedIcon from '@/assets/svg/TaggedIcon.vue'
import HomeIcon from '@/assets/svg/HomeIcon.vue'
import GovernanceIcon from '@/assets/svg/GovernanceIcon.vue'

export interface IStoragePricingOption {
  label: string,
  storageAmount: number,
  storageDenom: string,
  price: number,
  priceDenom: string,
  description: string,
  features: string[]
}

export const storagePricingOptions: IStoragePricingOption[] = [
  {
    label: 'BASIC',
    storageAmount: 2,
    storageDenom: 'GB',
    price: 0,
    priceDenom: 'JKL',
    description: '2GB of storage to help you store of share a few files for a quick project.',
    features: ['Feature 1', 'Feature 2']
  },
  {
    label: 'ADVANCED',
    storageAmount: 1,
    storageDenom: 'TB',
    price: 4,
    priceDenom: 'JKL',
    description: 'Enough space for most individual users to conveniently store and share most of their documents and personal projects.',
    features: ['Feature 1', 'Feature 2', 'Feature 3']
  },
  {
    label: 'ELITE',
    storageAmount: 5,
    storageDenom: 'TB',
    price: 20,
    priceDenom: 'JKL',
    description: 'The ideal storage package for individuals needing to store and share larger media files such as videos, high-resolution photos, or audio files.',
    features: ['Feature 1', 'Feature 2', 'Feature 3', 'Feature 4']
  },
  {
    label: 'PRO',
    storageAmount: 100,
    storageDenom: 'TB',
    price: 400,
    priceDenom: 'JKL',
    description: 'The ultimate storage solution. Designed for those storing thousands of new files monthly. The 100TB package is perfect for professional photographers, videographers, digital editors, or keen amateurs looking to safeguard their work.',
    features: ['Feature 1', 'Feature 2', 'Feature 3', 'Feature 4']
  }
]

export interface INavOption {
  icon: string,
  label: string,
  desc: string
  path: string
}

export const navOptions: INavOption[] = [
  {
    icon: 'home',
    label: 'Storage',
    desc: '',
    path: '/storage'
  },
  {
    icon: 'tagged',
    label: 'Name Service',
    desc: '',
    path: '/rns'
  },
  {
    icon: 'gov',
    label: 'Governance',
    desc: '',
    path: '/governance'
  }
]
export const utilsNavOptions: INavOption[] = [
  {
    icon: 'tagged',
    label: 'Utils Home',
    desc: '',
    path: '/utils'
  },
  {
    icon: 'tagged',
    label: 'Test Panel',
    desc: '',
    path: '/utils/tests'
  },
  {
    icon: 'tagged',
    label: 'Providers',
    desc: '',
    path: '/utils/providers'
  },
]

export interface IIntegrationItem {
  title: string,
  description: string,
  svg: string
}

export const integrationItems: IIntegrationItem[] = [
  {
    title: 'Integration Title',
    description: 'Cool description of the integration',
    svg: 'tagged'
  }
]
