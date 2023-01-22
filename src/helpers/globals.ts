/** File Icons */
import PdfIconSvg from '@/assets/svg/icons/PdfFileIcon.vue'
import TxtIconSvg from '@/assets/svg/icons/TxtFileIcon.vue'
import ImgIconSvg from '@/assets/svg/icons/ImgFileIcon.vue'
import GIFIconSvg from '@/assets/svg/icons/GifFileIcon.vue'
import Mp4IconSvg from '@/assets/svg/icons/Mp4FileIcon.vue'
import DocIconSvg from '@/assets/svg/icons/DocFileIcon.vue'
import ZipIcon from '@/assets/svg/icons/ZipFileIcon.vue'
import FallBackIcon from '@/assets/svg/icons/FallbackFileIcon.vue'
/** Nav Icons */
import HomeIcon from '@/assets/svg/HomeIcon.vue'
import TaggedIcon from '@/assets/svg/TaggedIcon.vue'
import GovernanceIcon from '@/assets/svg/GovernanceIcon.vue'
import SettingsIcon from '@/assets/svg/SettingsIcon.vue'
/** Other Icons */
import OptionsIcon from '@/assets/svg/OptionsIcon.vue'
import WalletIcon from '@/assets/svg/WalletIcon.vue'
import CancelIcon from '@/assets/svg/CancelIcon.vue'
import UploadIcon from '@/assets/svg/UploadIcon.vue'
import ListIcon from '@/assets/svg/ListIcon.vue'
import SquaresIcon from '@/assets/svg/SquaresIcon.vue'
import SortIcon from '@/assets/svg/SortIcon.vue'
import FolderIcon from '@/assets/svg/FolderIcon.vue'

import type ITestnetConfig from '@/interfaces/ITestnetConfig'
import DeleteIcon from '@/assets/svg/DeleteIcon.vue'
import DownloadIcon from '@/assets/svg/DownloadIcon.vue'
import ShareIcon from '@/assets/svg/ShareIcon.vue'
import GetLinkIcon from '@/assets/svg/GetLinkIcon.vue'

export const fileSvgList: { [name: string]: any } = {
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
  zip: ZipIcon,
  fallback: FallBackIcon,
  folder: FolderIcon
}
export const navSvgList: { [name: string]: any } = {
  home: HomeIcon,
  tagged: TaggedIcon,
  gov: GovernanceIcon,
  settings: SettingsIcon
}

export const miscSvgList: { [name: string]: any } = {
  cancel: CancelIcon,
  upload: UploadIcon,
  wallet: WalletIcon,
  list: ListIcon,
  squares: SquaresIcon,
  sort: SortIcon,
  settings: SettingsIcon,
  folder: FolderIcon,
  delete: DeleteIcon,
  download: DownloadIcon,
  share: ShareIcon,
  link: GetLinkIcon,
  options: OptionsIcon,

}

/**
 * Keplr Config
 */
export const JackalMainnetConfig: ITestnetConfig = {
  chainId: 'jackal-1',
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
      coinDecimals: 6,
      gasPriceStep: {
        low: 0.1,
        average: 0.25,
        high: 0.4
      }
    }
  ],
  features: []
}
export const JackalTestnetConfig: ITestnetConfig = {
  chainId: 'lupulella-2',
  chainName: 'Jackal Testnet II',
  rpc: 'https://testnet-rpc.jackalprotocol.com',
  rest: 'https://testnet-api.jackalprotocol.com',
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
        low: 0.1,
        average: 0.25,
        high: 0.4
      }
    }
  ],
  features: []
}
export const JackalLocalnetConfig: ITestnetConfig = {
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
        low: 0.1,
        average: 0.25,
        high: 0.4
      }
    }
  ],
  features: []
}
