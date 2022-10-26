import PdfIconSvg from '@/assets/svg/icons/pdf.vue'
import TxtIconSvg from '@/assets/svg/icons/txt.vue'
import ImgIconSvg from '@/assets/svg/icons/img.vue'
import GIFIconSvg from '@/assets/svg/icons/gif.vue'
import Mp4IconSvg from '@/assets/svg/icons/mp4.vue'
import DocIconSvg from '@/assets/svg/icons/doc.vue'
import FallBackIcon from '@/assets/svg/icons/fallback.vue'
import OptionsIcon from '@/assets/svg/OptionsIcon.vue'
import ZipIcon from '@/assets/svg/ZipIcon.vue'
import { TestnetConfig } from '@/interfaces/ITestnetConfig'

export const svgMasterList: { [name: string]: any } = {
  pdf: PdfIconSvg,
  plain: TxtIconSvg,
  jpg: ImgIconSvg,
  png: ImgIconSvg,
  svg: ImgIconSvg,
  webp: ImgIconSvg,
  jpeg: ImgIconSvg,
  gif: GIFIconSvg,
  mp4: Mp4IconSvg,
  html: DocIconSvg,
  sh: DocIconSvg,
  optionsIcon: OptionsIcon,
  zip: ZipIcon,
  fallback: FallBackIcon
}

/**
 * Keplr Config
 */
export const secretTestnetConfig: TestnetConfig = {
  chainId: 'pulsar-2',
  chainName: 'Secret | Pulsar-2',
  rpc: 'https://testnet-rpc.roninventures.io',
  rest: 'https://testnet-api.roninventures.io',
  bip44: {
    coinType: 529
  },
  coinType: 529,
  stakeCurrency: {
    coinDenom: 'SCRT',
    coinMinimalDenom: 'uscrt',
    coinDecimals: 6
  },
  bech32Config: {
    bech32PrefixAccAddr: 'secret',
    bech32PrefixAccPub: 'secretpub',
    bech32PrefixValAddr: 'secretvaloper',
    bech32PrefixValPub: 'secretvaloperpub',
    bech32PrefixConsAddr: 'secretvalcons',
    bech32PrefixConsPub: 'secretvalconspub'
  },
  currencies: [
    {
      coinDenom: 'SCRT',
      coinMinimalDenom: 'uscrt',
      coinDecimals: 6
    }
  ],
  feeCurrencies: [
    {
      coinDenom: 'SCRT',
      coinMinimalDenom: 'uscrt',
      coinDecimals: 6
    }
  ],
  gasPriceStep: {
    low: 0.1,
    average: 0.25,
    high: 0.4
  },
  features: ['secretwasm']
}

export const JackalMainnetConfig: TestnetConfig = {
  chainId: 'canine-1',
  chainName: 'Jackal Mainnet',
  rpc: 'https://rpc.jackalprotocol.com',
  rest: 'https://api.jackalprotocol.com',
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
      coinDecimals: 6
    }
  ],
  gasPriceStep: {
    low: 0.1,
    average: 0.25,
    high: 0.4
  },
  features: []
}
export const JackalLocalnetConfig: TestnetConfig = {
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
      coinDecimals: 6
    }
  ],
  gasPriceStep: {
    low: 0.1,
    average: 0.25,
    high: 0.4
  },
  features: []
}
