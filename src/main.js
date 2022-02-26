import { createApp } from 'vue';
import App from './App.vue';
import { gripApp, getKeplrAccountProvider
// @ts-ignore
 } from '@stakeordie/griptape.js';
const restUrl = 'https://api.pulsar.griptapejs.com/';
const provider = getKeplrAccountProvider();
function runApp() {
    createApp(App).mount('#app');
}
gripApp(restUrl, provider, runApp);
//# sourceMappingURL=main.js.map