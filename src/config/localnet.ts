import type ITestnetConfig from '@/interfaces/ITestnetConfig'

export {
  signerChain,
  enabledChains,
  queryAddr,
  txAddr,
  keplrConfig,
  mode
}

const mode: string = 'localnet'

const signerChain: string = 'canine-1'
const enabledChains: string[] = [
  signerChain
]
const queryAddr: string = 'http://localhost:8091'
const txAddr: string = 'http://localhost:26657'

const keplrConfig: ITestnetConfig = {
  chainId: 'canine-1',
  chainName: 'jackal localnet',
  rpc: 'http://localhost:26657',
  rest: 'http://localhost:1317',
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
