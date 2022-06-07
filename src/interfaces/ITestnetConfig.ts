import { Currency } from '@/interfaces/ICurrency'

export interface TestnetConfig {
	chainId: string,
	chainName: string,
	rpc: string,
	rest: string,
	bip44: {
		coinType: number,
	},
	coinType: number,
	stakeCurrency: {
		coinDenom: string,
		coinMinimalDenom: string,
		coinDecimals: number,
	},
	bech32Config: {
		bech32PrefixAccAddr: string,
		bech32PrefixAccPub: string,
		bech32PrefixValAddr: string,
		bech32PrefixValPub: string,
		bech32PrefixConsAddr: string,
		bech32PrefixConsPub: string,
	},
	currencies: Currency[],
	feeCurrencies: Currency[],
	gasPriceStep: {
		low: number,
		average: number,
		high: number,
	},
	features: string[],
}
