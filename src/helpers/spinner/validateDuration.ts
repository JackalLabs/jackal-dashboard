/**
 * All credit for this component goes to joshk and is used under MIT license
 * https://github.com/JoshK2/vue-spinners-css
 */

export default function (duration: string): boolean {
  const re = new RegExp(/^\d*\.?\d+(s|ms)$/)
  return re.test(duration)
}
