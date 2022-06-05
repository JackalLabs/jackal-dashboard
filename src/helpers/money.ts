import {coinConvert, useBank} from '@stakeordie/griptape.js'
import { useStore } from 'vuex'
import GenericObject from '@/interfaces/IGenericObject'


export async function updateScrtBalance () {
  const Store = useStore()
  const value = await useBank().getBalance(Store.getters.getAddress)
    .then((allBalances: GenericObject) => {
      const raw = allBalances.result.filter((tkn: GenericObject) => tkn.denom === 'uscrt')[0].amount
      Store.commit('updateBalance', coinConvert(raw, 6, 'human'))
    })
}
