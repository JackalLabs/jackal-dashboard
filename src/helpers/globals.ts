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
import GovernanceIcon from '@/assets/svg/nav/GovernanceIcon.vue'
import HomeIcon from '@/assets/svg/nav/HomeIcon.vue'
import IntegrationsIcon from '@/assets/svg/nav/IntegrationsIcon.vue'
import NameServiceIcon from '@/assets/svg/nav/NameServiceIcon.vue'
import StakingIcon from '@/assets/svg/nav/StakingIcon.vue'
import StorageIcon from '@/assets/svg/nav/StorageIcon.vue'
/** Other Icons */
import OptionsIcon from '@/assets/svg/OptionsIcon.vue'
import WalletIcon from '@/assets/svg/WalletIcon.vue'
import CancelIcon from '@/assets/svg/CancelIcon.vue'
import UploadIcon from '@/assets/svg/UploadIcon.vue'
import ListIcon from '@/assets/svg/ListIcon.vue'
import SquaresIcon from '@/assets/svg/SquaresIcon.vue'
import SortIcon from '@/assets/svg/SortIcon.vue'
import FolderIcon from '@/assets/svg/FolderIcon.vue'
/** Extra Icons */
import BlankTemplate from '@/assets/svg/BlankTemplate.vue'
import BallotIcon from '@/assets/svg/BallotIcon.vue'
import BillIcon from '@/assets/svg/BillIcon.vue'
import CollapseIcon from '@/assets/svg/CollapseIcon.vue'
import ContactIcon from '@/assets/svg/ContactIcon.vue'
import DefaultValidatorIcon from '@/assets/svg/DefaultValidatorIcon.vue'
import JackalHead from '@/assets/svg/JackalHead.vue'
import JackalLogo from '@/assets/svg/JackalLogo.vue'
import LightModeButton from '@/assets/svg/LightModeButton.vue'
import LightModeIcon from '@/assets/svg/LightModeIcon.vue'
import SharedIcon from '@/assets/svg/SharedIcon.vue'
import StarHollowIcon from '@/assets/svg/StarHollowIcon.vue'
import StarSolidIcon from '@/assets/svg/StarSolidIcon.vue'
/** Misc Icons */
import DeleteIcon from '@/assets/svg/DeleteIcon.vue'
import DownloadIcon from '@/assets/svg/DownloadIcon.vue'
import DownloadCloudIcon from '@/assets/svg/DownloadCloudIcon.vue'
import ShareIcon from '@/assets/svg/ShareIcon.vue'
import GetLinkIcon from '@/assets/svg/GetLinkIcon.vue'
import SettingsIcon from '@/assets/svg/SettingsIcon.vue'
/** End Icons */

import type ITestnetConfig from '@/interfaces/ITestnetConfig'
import ScrtLogo from '@/assets/svg/ScrtLogo.vue'
import MarketplaceIcon from '@/assets/svg/MarketplaceIcon.vue'

export const providerVersions: string[] = [
  '1.0.0-beta.1'
]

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
  gov: GovernanceIcon,
  home: HomeIcon,
  integrations: IntegrationsIcon,
  rns: NameServiceIcon,
  staking: StakingIcon,
  storage: StorageIcon
}

export const miscSvgList: { [name: string]: any } = {
  cancel: CancelIcon,
  ballot: BallotIcon,
  bill: BillIcon,
  upload: UploadIcon,
  wallet: WalletIcon,
  market: MarketplaceIcon,
  list: ListIcon,
  squares: SquaresIcon,
  sort: SortIcon,
  settings: SettingsIcon,
  folder: FolderIcon,
  delete: DeleteIcon,
  download: DownloadIcon,
  downloadCloud: DownloadCloudIcon,
  share: ShareIcon,
  link: GetLinkIcon,
  options: OptionsIcon,
  scrt: ScrtLogo,
  starHollow: StarHollowIcon,
  starSolid: StarSolidIcon
}

export const allSvgList: { [name: string]: any } = {
  ...fileSvgList,
  ...navSvgList,
  ...miscSvgList,
  blank: BlankTemplate,
  collapse: CollapseIcon,
  contact: ContactIcon,
  defaultValidator: DefaultValidatorIcon,
  jackalHead: JackalHead,
  JackalLogo: JackalLogo,
  lightModeButton: LightModeButton,
  lightModeIcon: LightModeIcon,
  shared: SharedIcon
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
