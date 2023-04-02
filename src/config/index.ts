import type IModeStructure from '@/interfaces/IModeStructure'

import production from '@/config/mainnet'
import testnet from '@/config/testnet'
import development from '@/config/localnet'
import customnet from '@/config/customnet'

const modes: { [key: string]: IModeStructure } = {
  production,
  testnet,
  development,
  customnet
}

export default modes
