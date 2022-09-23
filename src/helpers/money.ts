// import { coinConvert, useBank, BankBalanceResponse } from '@stakeordie/griptape.js'
// import store from '../store'
//
// export const updateBalance = async (walletAddress:string) => {
//   try {
//     const allBalances = await useBank().getBalance(walletAddress) as BankBalanceResponse
//     const rawBalance = allBalances.result.filter((tkn: { denom: string; }) => tkn.denom === 'uscrt')[0].amount
//     const convert = coinConvert(rawBalance, 6, 'human')
//     store.commit('updateBalance', convert)
//   } catch (err) {
//     console.log(err, 'Get balance failed')
//     return 'N/A'
//   }
// }
