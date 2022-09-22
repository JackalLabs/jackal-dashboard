import PdfIconSvg from '@/assets/svg/icons/pdf.vue'
import TxtIconSvg from '@/assets/svg/icons/txt.vue'
import ImgIconSvg from '@/assets/svg/icons/img.vue'
import GIFIconSvg from '@/assets/svg/icons/gif.vue'
import Mp4IconSvg from '@/assets/svg/icons/mp4.vue'
import DocIconSvg from '@/assets/svg/icons/doc.vue'
import OptionsIcon from '@/assets/svg/OptionsIcon.vue'
import ZipIcon from '@/assets/svg/ZipIcon.vue'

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
  zip: ZipIcon
}
