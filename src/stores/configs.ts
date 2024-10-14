import { IClientSetup } from '@jackallabs/jackal.js'

export const mainnetChainID = 'jackal-1'
export const mainnet: IClientSetup = {
  chainConfig: {
    chainId: mainnetChainID,
    chainName: 'Jackal Main Net',
    // rpc: 'https://rpc.jackalprotocol.com',
    rpc: 'https://jackal-rpc.polkachu.com',
    // rest: 'https://api.jackalprotocol.com',
    rest: 'https://jackal-api.polkachu.com',
    bip44: {
      coinType: 118
    },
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
  },
  chainId: mainnetChainID,
  endpoint: 'https://jackal-rpc.polkachu.com',
  options: {},
  networks: ['jackal']
}

export const testnetChainID = 'lupulella-2'
export const testnet: IClientSetup = {
  chainConfig: {
    chainId: testnetChainID,
    chainName: 'Jackal Testnet',
    rpc: 'https://testnet-rpc.jackalprotocol.com',
    rest: 'https://testnet-api.jackalprotocol.com',
    bip44: {
      coinType: 118
    },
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
  },
  chainId: testnetChainID,
  endpoint: 'https://testnet-rpc.jackalprotocol.com',
  options: {},
  networks: ['jackaltest']
}



export const archwayChainId = 'archway-1'
export const archwayConfig = {
  chainId: archwayChainId,
  chainName: 'Archway',
  rpc: 'https://archway-rpc.polkachu.com',
  rest: 'https://archway-api.polkachu.com',
  bip44: {
    coinType: 118
  },
  stakeCurrency: {
    coinDenom: 'ARCH',
    coinMinimalDenom: 'aarch',
    coinDecimals: 18
  },
  bech32Config: {
    bech32PrefixAccAddr: 'arch',
    bech32PrefixAccPub: 'archpub',
    bech32PrefixValAddr: 'archvaloper',
    bech32PrefixValPub: 'archvaloperpub',
    bech32PrefixConsAddr: 'archvalcons',
    bech32PrefixConsPub: 'archvalconspub'
  },
  currencies: [
    {
      coinDenom: 'ARCH',
      coinMinimalDenom: 'aarch',
      coinDecimals: 18
    }
  ],
  feeCurrencies: [
    {
      coinDenom: 'ARCH',
      coinMinimalDenom: 'aarch',
      coinDecimals: 18,
      gasPriceStep: {
        low: 196000000000,
        average: 225400000000,
        high: 254800000000
      }
    }
  ],
  features: []
}
