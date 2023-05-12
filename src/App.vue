<template>
    <div
        id="prod"
        ref="appRoot"
        :class="!data.leftMenuActive && 'no-left-menu'"
    >
        <div v-if="data.activeStore === null" class="patience">
            <img
                class="loading-animation"
                src="./assets/images/jackal_loader_dark.gif"
            />
            <h1>Loading...</h1>
        </div>
        <div v-else class="app-container">
            <ProgressLinear v-if="data.processing" />
            <LeftMenu
                v-if="mainNavSet"
                :activeStore="data.activeStore"
                :current="currNavPath"
            />
            <UtilsLeftMenu v-else :current="currNavPath" />
            <div class="app-body">
                <Suspense>
                    <router-view
                        :activeStore="data.activeStore"
                        @alerts="alertsEventListener"
                        @loadEnd="processingStatus(false)"
                        @loadStart="processingStatus(true)"
                    />
                </Suspense>
            </div>
            <LoadingModule
                v-if="data.showLoading"
                :activeStore="data.activeStore"
                :message="data.loading.message"
                :runRight="data.loading.runRight"
            />
        </div>
        <AlertsModule
            v-if="data.showAlerts"
            :error="data.alerts.error"
            :message="data.alerts.message"
        />
    </div>
    <!-- #prod -->
</template>

<script lang="ts" setup>
    import type { Ref } from 'vue'
    import { computed, onMounted, ref, watch } from 'vue'
    import { useRoute } from 'vue-router'

    import AlertsModule from '@/components/AlertsModule.vue'
    import LoadingModule from '@/components/LoadingModule.vue'
    import LeftMenu from '@/components/LeftMenu.vue'
    import ProgressLinear from '@/components/ProgressLinear.vue'

    import type IAlertsEvent from '@/interfaces/IAlertsEvent'
    import PStore, { getStore, setStore } from '@/pseudovuex'
    import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
    import useEventsBus from '@/helpers/eventBus'
    import UtilsLeftMenu from '@/components/UtilsLeftMenu.vue'
    import type ILoadingEvent from '@/interfaces/ILoadingEvent'
    import { readLocalStorage, setDelay } from '@/helpers/util'
    import config from '@/config'

    const { bus } = useEventsBus()

    window.addEventListener('keplr_keystorechange', () => {
        console.log('Key store in Keplr is changed. Refreshing...')
        window.location.reload()
    })

    interface IDataStore {
        activeStore: null | IPseudovuex
        alerts: {
            message: string
            error: boolean
        }
        showAlerts: boolean
        loading: {
            message: string
            runRight: boolean
        }
        showLoading: boolean
        leftMenuActive: boolean
        loadComplete: boolean
        processing: boolean
    }

    const data: Ref<IDataStore> = ref({
        activeStore: null,
        alerts: {
            message: 'placeholder',
            error: false
        },
        showAlerts: false,
        loading: {
            message: '',
            runRight: false
        },
        showLoading: false,
        leftMenuActive: true,
        loadComplete: false,
        processing: false
    })
    const appRoot: Ref<HTMLElement | null> = ref(null)

    const mainNavSet = computed(() => !currNavPath.value.match(/utils/))

    watch(
        () => bus.value.get('alerts'),
        (val: IAlertsEvent[]) => {
            const [alertsEventBus] = val || []
            alertsEventListener(alertsEventBus)
        }
    )
    watch(
        () => bus.value.get('loading'),
        (val: ILoadingEvent[]) => {
            const [loadingEventBus] = val || []
            loadingEventListener(loadingEventBus)
        }
    )
    watch(
        () => bus.value.get('progress'),
        () => {
            data.value.processing = !data.value.processing
        }
    )

    const currNavPath = computed(() => useRoute()?.path || '/')

    function processingStatus(isProcessing: boolean) {
        data.value.processing = isProcessing
    }

    async function initPackage() {
        if (!window.keplr) {
            await alertsEventListener({
                message: 'Keplr must be installed!',
                error: true
            })
            throw new Error('Keplr must be installed!')
        }
        const deployMode: string = import.meta.env.MODE
        console.log(deployMode)
        const { keplrConfig, signerChain, enabledChains, queryAddr, txAddr } =
            config[deployMode]

        // await window.keplr.experimentalSuggestChain(keplrConfig)
        //   .catch(err => {
        //     console.error(err)
        //   })
        await window.leap.experimentalSuggestChain(keplrConfig).catch((err) => {
            console.error(err)
        })
        const createdStore = await PStore.initStore({
            selectedWallet: 'leap',
            signerChain,
            enabledChains,
            queryAddr,
            txAddr
        }).catch((err) => {
            throw err
        })
        setStore(createdStore)
        const activeStore: IPseudovuex = await getStore()
        const rnsNames = await activeStore.getAllOwnedRnsNames()
        activeStore.setPrimaryRns(
            rnsNames.free?.name || activeStore.globalWallet.getJackalAddress()
        )
        data.value.activeStore = activeStore
    }

    async function alertsEventListener(alertsData: IAlertsEvent) {
        data.value.alerts = alertsData
        data.value.showAlerts = true

        // wait 5sec before unmounting AlertsModule
        await setDelay(5000)
        data.value.showAlerts = false
        data.value.alerts = { message: '', error: false }
    }

    async function loadingEventListener(loadingData: ILoadingEvent | null) {
        if (loadingData) {
            data.value.loading = loadingData
            data.value.showLoading = true
        } else {
            data.value.showLoading = false
            data.value.loading = { message: '', runRight: false }
        }
    }

    function loadLocalStores() {
        if (!data.value.activeStore) {
            return
        } else {
            if (readLocalStorage('defaultRns')) {
                data.value.activeStore.setPrimaryRns(
                    readLocalStorage('defaultRns') || ''
                )
            }
            if (readLocalStorage('defaultProvider')) {
                data.value.activeStore.globalFileIo.forceProvider({
                    address: '',
                    ip: readLocalStorage('defaultProvider') || '',
                    totalspace: '',
                    burnedContracts: '',
                    creator: '',
                    keybaseIdentity: '',
                    authClaimers: []
                })
            }
        }
    }

    onMounted(async () => {
        while (!window) {}
        await initPackage().catch((err) => {
            console.warn('App initPackage() critical error')
            console.error(err)
            alert(err)
        })
        loadLocalStores()
        data.value.loadComplete = true
    })
</script>

<style lang="scss">
    @import '@/assets/css/jackal.scss';
</style>
