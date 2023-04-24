import {
	FileIo,
	FolderHandler,
	GovHandler,
	RnsHandler,
	StorageHandler,
	AbciHandler,
	WalletHandler,
	OracleHandler
} from "jackal.js"

import type {
	IAbciHandler,
	IFileIo,
	IFileUploadHandler,
	IFolderHandler,
	IGovHandler,
	IOracleHandler,
	IRnsHandler,
	IStorageHandler,
	IWalletHandler,
	IStoragePaymentInfo,
	IWalletConfig,
	IPayData
} from "jackal.js"
import { Buffer } from "buffer"
window.Buffer = Buffer

import type {
	IFileMetaHashMap,
	IRnsBidHashMap,
	IRnsExpandedForSaleHashMap,
	IRnsOwnedHashMap,
	IStakingValidatorStakedMap
} from "jackal.js/dist/interfaces"
import type IPseudovuex from "@/interfaces/classes/IPseudovuex"
import type ICoin from "@/interfaces/ICoin"
import type IRnsBidItem from "@/interfaces/IRnsBidItem"
import type IRnsForSaleItem from "@/interfaces/IRnsForSaleItem"
import type IUploadQueue from "@/interfaces/IUploadQueue"

import { triggerAlertsEvent, triggerLoadingEvent } from "@/helpers/eventBus"
import { providerVersions } from "@/helpers/globals"
import { readLocalStorage } from '@/helpers/util'

/* eslint prefer-const: 0 */
export let activeStore: IPseudovuex | null = null
export function getStore(): Promise<IPseudovuex> {
	return new Promise((resolve, reject) => {
		try {
			while (activeStore == null) {
				continue
			}
			resolve(activeStore)
		} catch (err) {
			reject(err)
		}
	})
	// return activeStore
}
export function setStore(store: IPseudovuex) {
	activeStore = store
}

export default class PStore implements IPseudovuex {
	readonly globalWallet: IWalletHandler
	readonly globalFileIo: IFileIo
	readonly globalOracle: IOracleHandler
	readonly globalRns: IRnsHandler
	readonly globalStorage: IStorageHandler
	readonly globalGov: IGovHandler
	readonly globalAbci: IAbciHandler
	currDir?: IFolderHandler
	private primaryRns: string
	uploadQueue: IUploadQueue
	private downloads: { [key: string]: File }
	usage: IStoragePaymentInfo
	darkMode: boolean
	storageBillsAnnually: boolean
	validators: {
		allDelegator: IStakingValidatorStakedMap,
		allActive: IStakingValidatorStakedMap,
		allInactive: IStakingValidatorStakedMap,
		rewards: { [key: string]: number }
	}

	private constructor(
		w: IWalletHandler,
		f: IFileIo,
		o: IOracleHandler,
		r: IRnsHandler,
		s: IStorageHandler,
		g: IGovHandler,
		a: IAbciHandler
	) {
		this.globalWallet = w
		this.globalFileIo = f
		this.globalOracle = o
		this.globalRns = r
		this.globalStorage = s
		this.globalGov = g
		this.globalAbci = a
		this.primaryRns = ""
		this.uploadQueue = {}
		this.downloads = {}
		this.usage = { spaceAvailable: 0, spaceUsed: 0, address: "" }
		this.darkMode = !(readLocalStorage('lightMode') === 'true')
		this.storageBillsAnnually = true
		this.validators = {
			allDelegator: {},
			allActive: {},
			allInactive: {},
			rewards: {}
		}
	}

	static async initStore(walletConfig: IWalletConfig) {
		const wallet = await WalletHandler.trackWallet(walletConfig).catch(
			(err) => {
				throw err
			}
		)
		const gF = await FileIo.trackIo(wallet, providerVersions)
		const gO = await OracleHandler.trackOracle(wallet)
		const gR = await RnsHandler.trackRns(wallet)
		const gS = await StorageHandler.trackStorage(wallet)
		const gG = await GovHandler.trackGov(wallet)
		const gA = await AbciHandler.trackAbci(wallet)
		return new PStore(wallet, gF, gO, gR, gS, gG, gA)
	}

	/**
	 * Setters
	 */
	async setCurrentFolder(dirPath: string, dest: string): Promise<void> {
		console.log("dirPath")
		console.dir(dirPath)
		console.log("dest")
		console.dir(dest)
		const hexTarget = await WalletHandler.getAbitraryMerkle(dirPath, dest)
		if (!this.globalFileIo || !this.globalWallet)
			throw new Error("No globalFileIo or globalWallet set!")
		this.currDir = (await this.globalFileIo.downloadFile(
			{
				hexAddress: hexTarget,
				owner: this.globalWallet.getJackalAddress(),
				isFolder: true
			},
			{ track: 0 }
		)) as IFolderHandler
	}

	async setUsage(): Promise<void> {
		const result = await this.globalStorage.getStoragePaymentInfo(
			this.globalWallet.getJackalAddress()
		)
		this.usage = result || { spaceAvailable: 0, spaceUsed: 0, address: "" }
	}

	setStorageBilling(annual: boolean): void {
		this.storageBillsAnnually = annual
	}

	async purchaseStorage(duration: number, tBytes: number): Promise<boolean> {
		const myAddress = this.globalWallet.getJackalAddress()
		const payData = await this.globalStorage.getPayData(myAddress)
		console.info("purchaseStorage() payData")
		console.dir(payData)
		console.log(this.globalWallet.getSigner())
		// console.log('Actual Cost:', await this.globalStorage.getStorageJklPrice(tBytes, duration))

		let respCode = -1
		let respErr = ""
		if (payData.timeRemaining > 0) {
			// if (payData.bytes >= (tBytes * 1000000000000 * 3)) {
			//   triggerAlertsEvent('Cannot downgrade until current plan expires', true)
			//   return false
			// }
			const upgradeResp = await this.globalStorage
				.upgradeStorage(myAddress, duration, tBytes)
				.catch((err) => {
					throw err
				})
			console.info("purchaseStorage() upgradeResp")
			console.dir(upgradeResp)
			respCode = upgradeResp.code
			respErr = upgradeResp.rawLog || ""
		} else {
			const buyResp = await this.globalStorage
				.buyStorage(myAddress, duration, tBytes)
				.catch((err) => {
					throw err
				})
			console.info("purchaseStorage() buyResp")
			console.error(buyResp)
			respCode = buyResp.code
			respErr = buyResp.rawLog || ""
		}
		switch (respCode) {
			case 0:
				triggerAlertsEvent("Storage Successfully Purchased", false)
				return true
			case 5:
				triggerAlertsEvent("Insufficient Funds", true)
				return false
			default:
				triggerAlertsEvent(`Unexpected Error\nCode - ${respCode}\n${respErr}`, true)
				return false
		}
	}

	cacheCompletedDownload(file: File): void {
		this.downloads[file.name] = file
	}

	setPrimaryRns(newPrimary?: string): void {
		this.primaryRns = newPrimary || this.globalWallet.getJackalAddress()
	}

	setCurrDir(newDir: any): void {
		this.currDir = newDir
	}

	addToQueue(toAdd: IUploadQueue): void {
		console.dir(toAdd)
		this.uploadQueue = { ...this.uploadQueue, ...toAdd }
	}

	removeFromQueue(toRemove: string): void {
		delete this.uploadQueue[toRemove]
	}

	resetQueue(): void {
		this.uploadQueue = {}
	}

	addQueueToExistingChildren(): void {
		if (!this.currDir) throw new Error("No currDir")
		const queueMeta: IFileMetaHashMap = {}
		for (let name of Object.keys(this.uploadQueue)) {
			queueMeta[name] = (this.uploadQueue[name] as IFileUploadHandler).getMeta()
		}
		this.currDir.addChildFiles(queueMeta)
	}

	async addAndOpenFolder(follow: boolean): Promise<void> {
		if (!this.currDir) throw new Error("No currDir")
		const name = (prompt("Enter New Folder Name") as string) || ""
		if (!name) {
			console.warn("Folder Creation Cancelled")
			return
		}
		triggerLoadingEvent("Creating Folder")
		const newDir = await FolderHandler.trackNewFolder(
			this.currDir.makeChildDirInfo(name)
		)
		this.currDir.addChildDirs([name])
		const readyToBroadcast = await this.globalFileIo.rawUploadFolders(
			{ newDir, parentDir: this.currDir },
			this.globalWallet.getJackalAddress()
		)
		triggerLoadingEvent("Pushing Folder To Protocol", true)
		await this.globalWallet
			.getProtoHandler()
			.debugBroadcaster(readyToBroadcast, {})
			.catch((err) => {
				console.warn(err)
				triggerLoadingEvent()
			})
		if (follow) {
			this.currDir = newDir
		}
		triggerLoadingEvent()
	}

	async removeFolder(dirName: string, parentPath: string): Promise<void> {
		if (!this.currDir) throw new Error("No currDir")

		triggerLoadingEvent("Deleting Folder")
		await this.globalFileIo.deleteTargets( 
			[{ location: parentPath, name: dirName }],
			this.currDir
		)
			.catch((err) => {
			console.warn(err);
			triggerLoadingEvent()
		})

		// Remove the folder from the current directory's child directories
		this.currDir.removeChildDirs([dirName])
		// Broadcast the folder deletion
		const readyToBroadcast = await this.globalFileIo.rawDeleteTargets(
			[{ location: parentPath, name: dirName }],
			this.currDir
		)
		
		triggerLoadingEvent("Pushing Folder Deletion To Protocol", true)
		await this.globalWallet
			.getProtoHandler()
			.debugBroadcaster(readyToBroadcast, {})
			.catch((err) => {
				console.warn(err)
				triggerLoadingEvent()
			})

		triggerLoadingEvent()
	}

	setDarkMode(toggle: boolean): void {
		this.darkMode = toggle
	}

	async refreshMyStakingRewards(): Promise<void> {
		const myValidators = {...this.validators.allDelegator}
		console.log(myValidators)

		const data = await Promise.all(
			Object.keys(myValidators)
				.map(async (addr) => await this.globalGov.getCondensedRewards(addr))
		)
		const acc: { [key: string]: number } = {}
		const names: string[] = Object.keys(myValidators)
		console.log(data)
		console.log(names)
		for (let i = 0; i < names.length; i++) {
			acc[names[i]] = data[i]
		}
		this.validators.rewards = {...acc}
	}

	async refreshDelegatorValidators(): Promise<void> {
		const myValidators = await this.globalGov.getStakedValidatorDetailsMap()
		this.validators.allDelegator = myValidators
		await this.refreshMyStakingRewards()
	}
	async refreshActiveValidators(): Promise<void> {
		this.validators.allActive = await this.globalGov.getMergedValidatorDetailsStakedMap('BONDED')
	}
	async refreshInactiveValidators(): Promise<void> {
		this.validators.allInactive = await this.globalGov.getInactiveMergedValidatorDetailsStakedMap()
	}

	/**
	 * Getters
	 */
	getPrimaryRns(): string {
		return this.primaryRns
	}

	getFileParent(): string {
		if (!this.currDir) throw new Error("No currDir")
		return `${this.currDir.getWhereAmI()}/${this.currDir.getWhoAmI()}`
	}

	getChildDirs(): string[] {
		return this.currDir?.getChildDirs() || []
	}

	getCompletedDownload(name: string): File | null {
		return this.downloads[name] || null
	}

	async getJklPrice (): Promise<number> {
		return await this.globalOracle
			.getFeed('jklprice')
			.then((resp) => {
				return Number(JSON.parse(resp.data).price)
			})
			.catch((err) => {
				throw err
			})

	}
	async getStoragePrice(space: number, duration: number): Promise<number> {
		return await this.globalStorage
			.getStorageJklPrice(space, duration)
			.catch((err) => {
				throw err
			})
	}

	async getJackalBalance(): Promise<string> {
		const res: ICoin = await this.globalWallet.getJackalBalance()
		return (Number(res.amount) / 1000000).toLocaleString(undefined, {
			maximumFractionDigits: 3
		})
	}

	async rnsToBech32(rns: string): Promise<string> {
		return (await this.globalRns.findMatchingAddress(rns)) || ""
	}

	getStorageBilling(): boolean {
		return this.storageBillsAnnually
	}
	async getCurrentStorageLevel(): Promise<IPayData> {
		return await this.globalStorage.getPayData(
			this.globalWallet.getJackalAddress()
		)
	}

	async getSingleBid(index: string): Promise<IRnsBidItem> {
		return (await this.globalRns.findSingleBid(index)) || ""
	}

	async getAllBids(): Promise<IRnsBidHashMap> {
		return await this.globalRns.findAllBids()
	}

	async getSingleForSaleRnsName(rnsName: string): Promise<IRnsForSaleItem> {
		return (await this.globalRns.findSingleForSaleName(rnsName)) || ""
	}

	async getAllForSaleRnsNames(): Promise<IRnsExpandedForSaleHashMap> {
		return await this.globalRns.findExpandedForSaleNames()
	}

	async getAllOwnedRnsNames(): Promise<IRnsOwnedHashMap> {
		return await this.globalRns.findExistingNames()
	}

	getOneValidatorReward(address: string): number {
		return this.validators.rewards[address]
	}
	getAllMyRewards(): { [key: string]: number } {
		return this.validators.rewards
	}

	getDelegatorValidators(): IStakingValidatorStakedMap {
		return this.validators.allDelegator
	}
	getActiveValidators(): IStakingValidatorStakedMap {
		return this.validators.allActive
	}
	getInactiveValidators(): IStakingValidatorStakedMap {
		return this.validators.allInactive
	}
	getAllValidators(): IStakingValidatorStakedMap {
		return {
			...this.validators.allActive,
			...this.validators.allInactive
		}
	}
}
