import type ITestnetConfig from '@/interfaces/ITestnetConfig'

export default interface IModeStructure {
  signerChain: string,
  enabledChains: string[],
  queryAddr: string,
  txAddr: string,
  keplrConfig: ITestnetConfig
}
