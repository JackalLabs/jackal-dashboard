import type ITestnetConfig from '@/interfaces/ITestnetConfig'

export {
  signerChain,
  enabledChains,
  queryAddr,
  txAddr,
  keplrConfig,
  mode
}

const mode: string = 'customnet'

const signerChain: string = 'caninec-1'
const enabledChains: string[] = [
  signerChain
]
const queryAddr: string = 'https://grpc.sally.thepodocasts.com'
const txAddr: string = 'https://rpc.sally.thepodocasts.com'

const keplrConfig: ITestnetConfig = {
  chainId: 'caninec-1',
  chainName: 'jackal customnet',
  rpc: 'https://rpc.sally.thepodocasts.com',
  rest: 'https://api.sally.thepodocasts.com',
  bip44: {
    coinType: 118
  },
  coinType: 118,
  stakeCurrency: {
    coinDenom: 'JKL',
    coinMinimalDenom: 'ujkl',
    coinDecimals: 6
  },
  bech32Config: {
    bech32PrefixAccAddr: 'jkl',
    bech32PrefixAccPub: 'jklpub',
    bech32PrefixValAddr: 'jklvaloper',
    bech32PrefixValPub: 'jklvaloperpub',
    bech32PrefixConsAddr: 'jklvalcons',
    bech32PrefixConsPub: 'jklvalconspub'
  },
  currencies: [
    {
      coinDenom: 'JKL',
      coinMinimalDenom: 'ujkl',
      coinDecimals: 6
    }
  ],
  feeCurrencies: [
    {
      coinDenom: 'JKL',
      coinMinimalDenom: 'ujkl',
      coinDecimals: 6,
      gasPriceStep: {
        low: 0.002,
        average: 0.002,
        high: 0.02
      }
    }
  ],
  features: []
}
