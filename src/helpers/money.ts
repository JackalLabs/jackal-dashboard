import { coinConvert, useBank } from '@stakeordie/griptape.js'
import GenericObject from '@/interfaces/IGenericObject'


export async function updateScrtBalance (store: any): Promise<void> {
  await useBank().getBalance(store.getters.getAddress)
    .then((allBalances: GenericObject) => {
      const raw = allBalances.result.filter((tkn: GenericObject) => tkn.denom === 'uscrt')[0].amount
      store.commit('updateBalance', coinConvert(raw, 6, 'human'))
    })
}
