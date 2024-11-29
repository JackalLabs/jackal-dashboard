// /** File Icons */
// import PdfIconSvg from '@/assets/svg/icons/PdfFileIcon.vue'
// import TxtIconSvg from '@/assets/svg/icons/TxtFileIcon.vue'
// import ImgIconSvg from '@/assets/svg/icons/ImgFileIcon.vue'
// import GIFIconSvg from '@/assets/svg/icons/GifFileIcon.vue'
// import Mp4IconSvg from '@/assets/svg/icons/Mp4FileIcon.vue'
// import DocIconSvg from '@/assets/svg/icons/DocFileIcon.vue'
// import ZipIcon from '@/assets/svg/icons/ZipFileIcon.vue'
// import FallBackIcon from '@/assets/svg/icons/FallbackFileIcon.vue'
// /** Nav Icons */
// import GovernanceIcon from '@/assets/svg/nav/GovernanceIcon.vue'
// import HomeIcon from '@/assets/svg/nav/HomeIcon.vue'
// import IntegrationsIcon from '@/assets/svg/nav/IntegrationsIcon.vue'
// import NameServiceIcon from '@/assets/svg/nav/NameServiceIcon.vue'
// import StakingIcon from '@/assets/svg/nav/StakingIcon.vue'
// import StorageIcon from '@/assets/svg/nav/StorageIcon.vue'
// /** Other Icons */
// import OptionsIcon from '@/assets/svg/OptionsIcon.vue'
// import WalletIcon from '@/assets/svg/WalletIcon.vue'
// import CancelIcon from '@/assets/svg/CancelIcon.vue'
// import UploadIcon from '@/assets/svg/UploadIcon.vue'
// import ListIcon from '@/assets/svg/ListIcon.vue'
// import SquaresIcon from '@/assets/svg/SquaresIcon.vue'
// import SortIcon from '@/assets/svg/SortIcon.vue'
// import FolderIcon from '@/assets/svg/FolderIcon.vue'
// /** Extra Icons */
// import BlankTemplate from '@/assets/svg/BlankTemplate.vue'
// import BallotIcon from '@/assets/svg/BallotIcon.vue'
// import BillIcon from '@/assets/svg/BillIcon.vue'
// import CollapseIcon from '@/assets/svg/CollapseIcon.vue'
// import ContactIcon from '@/assets/svg/ContactIcon.vue'
// import DefaultValidatorIcon from '@/assets/svg/DefaultValidatorIcon.vue'
// import JackalHead from '@/assets/svg/JackalHead.vue'
// import JackalLogo from '@/assets/svg/JackalLogo.vue'
// import LightModeButton from '@/assets/svg/LightModeButton.vue'
// import LightModeIcon from '@/assets/svg/LightModeIcon.vue'
// import SharedIcon from '@/assets/svg/SharedIcon.vue'
// import StarHollowIcon from '@/assets/svg/StarHollowIcon.vue'
// import StarSolidIcon from '@/assets/svg/StarSolidIcon.vue'
// /** Misc Icons */
// import DeleteIcon from '@/assets/svg/DeleteIcon.vue'
// import DownloadIcon from '@/assets/svg/DownloadIcon.vue'
// import DownloadCloudIcon from '@/assets/svg/DownloadCloudIcon.vue'
// import ShareIcon from '@/assets/svg/ShareIcon.vue'
// import GetLinkIcon from '@/assets/svg/GetLinkIcon.vue'
// import SettingsIcon from '@/assets/svg/SettingsIcon.vue'
// import ScrtLogo from '@/assets/svg/ScrtLogo.vue'
// import MarketplaceIcon from '@/assets/svg/MarketplaceIcon.vue'
// import TokensIcon from '@/assets/svg/TokensIcon.vue'
// import VaultIcon from '@/assets/svg/VaultIcon.vue'

import type { Window as KeplrWindow } from '@keplr-wallet/types'

import ImgIcon from '@/assets/svg/file-icons/ImgIcon.vue'
import FolderIcon from '@/assets/svg/file-icons/FolderIcon.vue'
import VideoIcon from '@/assets/svg/file-icons/VideoIcon.vue'
import DocumentIcon from '@/assets/svg/file-icons/DocumentIcon.vue'
import AudioIcon from '@/assets/svg/file-icons/AudioIcon.vue'
import ZipIcon from '@/assets/svg/file-icons/ZipIcon.vue'

declare global {
  interface Window extends KeplrWindow {}
}

export const providerVersions: string[] = ['1.1.x']

export const version: string = '4.0.0'

export const propStatusMap: { [key: string]: string } = {
  '-1': 'UNRECOGNIZED',
  '0': 'UNSPECIFIED',
  '1': 'DEPOSIT',
  '2': 'VOTING',
  '3': 'PASSED',
  '4': 'VETO',
  '5': 'FAILED'
}

export const validatorStatusMap: { [key: string]: string } = {
  '0': 'UNSPECIFIED',
  '1': 'Inactive',
  '2': 'Unbonding',
  '3': 'Active'
}

export const fileSvgList: { [name: string]: any } = {
  // pdf: PdfIconSvg,
  // plain: TxtIconSvg,
  jpg: ImgIcon,
  png: ImgIcon,
  svg: ImgIcon,
  webp: ImgIcon,
  jpeg: ImgIcon,
  gif: ImgIcon,
  mp4: VideoIcon,
  html: DocumentIcon,
  sh: DocumentIcon,
  txt: DocumentIcon,
  doc: DocumentIcon,
  zip: ZipIcon,
  fallback: DocumentIcon,
  folder: FolderIcon,
  aiff: AudioIcon,
  mp3: AudioIcon,
  wav: AudioIcon,
  mpeg: AudioIcon
}
// export const navSvgList: { [name: string]: any } = {
//   gov: GovernanceIcon,
//   home: HomeIcon,
//   integrations: IntegrationsIcon,
//   rns: NameServiceIcon,
//   staking: StakingIcon,
//   storage: StorageIcon
// }

// export const miscSvgList: { [name: string]: any } = {
//   cancel: CancelIcon,
//   ballot: BallotIcon,
//   bill: BillIcon,
//   upload: UploadIcon,
//   wallet: WalletIcon,
//   market: MarketplaceIcon,
//   list: ListIcon,
//   squares: SquaresIcon,
//   sort: SortIcon,
//   settings: SettingsIcon,
//   folder: FolderIcon,
//   delete: DeleteIcon,
//   download: DownloadIcon,
//   downloadCloud: DownloadCloudIcon,
//   share: ShareIcon,
//   link: GetLinkIcon,
//   options: OptionsIcon,
//   scrt: ScrtLogo,
//   starHollow: StarHollowIcon,
//   starSolid: StarSolidIcon,
//   tokens: TokensIcon,
//   vault: VaultIcon
// }

// export const allSvgList: { [name: string]: any } = {
//   ...fileSvgList,
//   ...navSvgList,
//   ...miscSvgList,
//   blank: BlankTemplate,
//   collapse: CollapseIcon,
//   contact: ContactIcon,
//   defaultValidator: DefaultValidatorIcon,
//   jackalHead: JackalHead,
//   JackalLogo: JackalLogo,
//   lightModeButton: LightModeButton,
//   lightModeIcon: LightModeIcon,
//   shared: SharedIcon
// }
