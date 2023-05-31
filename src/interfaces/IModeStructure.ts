import type IChainConfig from '@/interfaces/IChainConfig'

export default interface IModeStructure {
  signerChain: string
  enabledChains: string[]
  queryAddr: string
  txAddr: string
  chainConfig: IChainConfig
}

