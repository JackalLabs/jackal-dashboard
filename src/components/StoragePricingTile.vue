<template>
	<div class="box">
		<h2 class="option-name">{{ option.label }}</h2>
		<p class="description">{{ option.description }}</p>
		<div class="group">
			<ul>
				<li>
					<span class="storage"
						>{{ option.storageAmount }} {{ option.storageDenom }}</span
					>
				</li>
				<li>
					<span class="usd-price-tag">
						{{ props.option.price ? `\$${usdCost} USD` : "FREE" }}
					</span>
				</li>
				<li v-if="props.option.price">
					<span class="price-tag"> ~{{ data.jklCost }} JKL </span>
				</li>
				<!--      <li>-->
				<!--        <ul>-->
				<!--          <li class="feature" v-for="(feature, index) in option.features" :key="index" >-->
				<!--            <span>{{ feature }}</span>-->
				<!--          </li>-->
				<!--        </ul>-->
				<!--      </li>-->
			</ul>
			<template v-if="option.price === 0">
<!--        <button class="cta" @click="register">Register</button>-->
        <button disabled class="cta" @click="register">Coming Soon</button>
			</template>

			<template v-else>
				<button class="cta" @click="purchase">Select</button>
			</template>
		</div>
	</div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, type Ref, watch } from "vue"
import type { IStoragePricingOption } from "@/helpers/listOptions"
import type IPseudovuex from "@/interfaces/classes/IPseudovuex"
import type { IOracleFeed } from "jackal.js/dist/interfaces"
import { triggerLoadingEvent } from "@/helpers/eventBus"

const props = defineProps<{
	activeStore: IPseudovuex
	annual: boolean
	option: IStoragePricingOption
}>()

interface IDataStore {
	topBarElements: string[]
	feed: IOracleFeed
	jklCost: Ref<Number>
}

const data: IDataStore = {
	topBarElements: ["storagePricing"],
	feed: await props.activeStore.globalOracle.getFeed("price"),
	jklCost: ref(0)
}

const usdCost = computed(() => {
	return Math.round(
		props.option.storageAmount * props.option.price * (props.annual ? 12 : 1)
	)
})

const queryStoragePrice = async () => {
	let duration = props.annual ? 12 : 1
	const ujkl = await props.activeStore.getStoragePrice(
		props.option.storageAmount,
		duration
	)
	data.jklCost.value = Number((ujkl / 1000000).toFixed(2))
}

// watch for props.annual changes
watch(
	() => props.annual,
	() => {
		queryStoragePrice()
	}
)

onMounted(async () => {
	queryStoragePrice()
})

// const jklCost = computed(() => {
// 	return Math.round(usdCost.value / feedPrice.value)
// })
// const feedPrice = computed(() => {
// 	try {
// 		return JSON.parse(data.feed?.data)[0]?.price || 0.2
// 	} catch {
// 		return 0.2
// 	}
// })

function register() {
	alert("Coming Soon")
}

async function purchase() {
	triggerLoadingEvent("Purchasing Space")
	await props.activeStore
		.purchaseStorage(props.annual ? 12 : 1, props.option.storageAmount)
		.catch((err) => {
			console.warn(err)
			triggerLoadingEvent()
			return false
		})
	triggerLoadingEvent()
}
</script>

<style lang="scss"></style>
