/**
 * All credit for this component goes to joshk and is used under MIT license
 * https://github.com/JoshK2/vue-spinners-css
 */

import GenericStringsObject from "@/interfaces/IGenericStringsObject";

export default function(propName: string, originalValue: string, modificator: number): GenericStringsObject {
  const computedStyle: GenericStringsObject = {}
  const origNum = originalValue.match(/^\d*\.?\d+/) || []
  const timeQuantityOuter = Number(origNum[0]) || 0
  const origStr = originalValue.match(/s|(ms)$/) || []
  const timeUnit = origStr[0] || ''
  const timeQuantityInner = Math.round(timeQuantityOuter * 1000 * modificator) / 1000

  computedStyle[propName] = timeQuantityInner + timeUnit
  return computedStyle
}
