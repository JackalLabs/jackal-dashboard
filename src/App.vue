<template>
  <div id="prod" ref="appRoot" :class="!data.leftMenuActive && 'no-left-menu'">
    <div class="patience" v-if="data.activeStore === null">
      <img
        class="loading-animation"
        src="./assets/images/jackal_loader_light.gif"
      />
    </div>

    <div class="main-view" v-else>
      <ProgressLinear v-if="data.processing" />

      <div class="app-container">
        <div class="app-nav">
          <LeftMenu :current="currNavPath" :toggleMenu="toggleLeftMenu" />
        </div>
        <div class="app-content">
          <div class="app-breadcrumb">
            <nav aria-label="Breadcrumb">
              
              <ul>
            
                <li><a href="#">ADD</a></li>
                <li><a href="#">the bread crumbs</a></li>
                <li><a href="#">here</a></li>
              </ul>
              <button type="button">
                <SettingsIcon/><span class="sr-only">Options</span>
              </button>
              <div class="popup" id="settingspopup">



              </div>
            </nav>
          </div><!-- /.app-breadcrumb -->
          <div class="app-content-heading">
            <h1>
              [Heading Text]
            </h1>
          </div><!-- /.app-content-heading -->
          <div class="app-main">
            <div class="app-main-left">
              <main>
                <!-- this is where stuff goes -->
                <Suspense>
          <router-view
            :activeStore="data.activeStore"
            @alerts="alertsEventListener"
            @loadStart="processingStatus(true)"
            @loadEnd="processingStatus(false)"
          />
        </Suspense>
              </main>
            </div><!-- /.app-main-left -->
              <div class="app-main-right">
                <div class="box">
          <div class="box-heading">Wallet Balances</div>
          <div class="box-content">
            <ul>
              <li>JKL</li>
              <li>SCRT</li>
            </ul>
            <p>
              Paragraph
            </p>
          </div>
        </div>

      </div>

      </div><!-- /.app-main-right -->

    </div>
  </div><!-- /.app-content -->
</div>

      



      
    
      <AlertsModule
        v-if="data.showAlerts"
        :message="data.alerts.message"
        :error="data.alerts.error"
      />
 
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, Ref, ref } from "vue";
import { useRoute } from "vue-router";

import AlertsModule from "@/components/AlertsModule.vue";
import LeftMenu from "@/components/LeftMenu.vue";
import ProgressLinear from "@/components/ProgressLinear.vue";
import Img from "@/assets/svg/icons/ImgFileIcon.vue";

import type IAlertsEvent from "@/interfaces/IAlertsEvent";
import { JackalLocalnetConfig, JackalMainnetConfig } from "@/helpers/globals";
import PStore, { getStore, setStore } from "@/pseudovuex";
import type IPseudovuex from "@/interfaces/classes/IPseudovuex";
import type IAlertsEventTest from '@/interfaces/IAlertsEventTest'
import useEventsBus from '@/helpers/eventBus'
const { bus } = useEventsBus()

import SettingsIcon from "@/assets/svg/SettingsIcon.vue";
import BreadCrumbs from "@/components/Storage/Breadcrumbs.vue";

window.addEventListener("keplr_keystorechange", () => {
  console.log("Key store in Keplr is changed. Refreshing...");
  window.location.reload();
});

interface IDataStore {
  activeStore: null | IPseudovuex;
  alerts: {
    message: string;
    error: boolean;
  };
  showAlerts: boolean;
  leftMenuActive: boolean;
  loadComplete: boolean;
  processing: boolean;
}

const data: Ref<IDataStore> = ref({
  activeStore: null,
  alerts: {
    message: "placeholder",
    error: false,
  },
  showAlerts: false,
  leftMenuActive: true,
  loadComplete: false,
  processing: false
})
const appRoot: Ref<HTMLElement | null> = ref(null)

watch(() => bus.value.get('testEvent'), (val) => {
  console.dir(val)
  const [testEventBus] = val || []
  alertsEventListener({ message: testEventBus.message, error: testEventBus.error })
})

const currNavPath = computed(() => useRoute()?.path || '/')
function processingStatus (isProcessing: boolean) {
  data.value.processing = isProcessing
}

async function initPackage() {
  if (!window.keplr) {
    await alertsEventListener({
      message: "Keplr must be installed!",
      error: true,
    });
    throw new Error("Keplr must be installed!");
  }

  await window.keplr.experimentalSuggestChain(JackalLocalnetConfig);
  // await window.keplr.experimentalSuggestChain(JackalMainnetConfig)

  setStore(
    await PStore.initStore({
      // signerChain: 'jackal-1',
      // enabledChains: ['jackal-1'],
      signerChain: "canine-1",
      enabledChains: ["canine-1"],
      queryAddr: "http://localhost:8091",
      txAddr: "http://localhost:26657",
      // queryAddr: 'http://rpc.jackalprotocol.com:9091',
      // queryAddr: 'http://grpc-web.jackalprotocol.com:8091',
      // txAddr: 'https://rpc.jackalprotocol.com'
    })
  );
  const activeStore: IPseudovuex = await getStore();
  const rnsNames = await activeStore.getRnsNames();
  activeStore.setPrimaryRns(
    rnsNames.length ? rnsNames[0] : activeStore.globalWallet.getJackalAddress()
  );
  data.value.activeStore = activeStore;

  // if (!globalWallet.checkIfInit()) {
  //   alert('New Account Detected, please click ok to initialize the account')
  //   const msg = globalRns.makeFreeRnsMsg()
  //   console.dir(await globalWallet.getProtoHandler().broadcaster([msg]))
  //   // await globalFileIo.generateInitialDirs()
  //   const existingNames = await globalRns.findExistingNames()
  //   if (existingNames.length > 1) {
  //     alert('you need to select a primary rns name! (todo)')
  //   } else {
  //     activeStore.setPrimaryRns(
  //       (await globalRns.findExistingNames())[0].name
  //     )
  //   }
  // } else {
  //   activeStore.setPrimaryRns((await globalRns.findExistingNames())[0].name)
  // }
  //
  // console.log('jkladdr')
  // console.log(globalWallet.getJackalAddress())
  // console.dir(activeStore)
  //
  // await activeStore.setUsage()
  // console.dir(activeStore.usage)

  // activeStore.setCurrDir(
  //   await globalFileIo.downloadFile(
  //     'a6fe67f38bb9e28e6ff9781ed77b529f602faa9c1a1a9c6166822096d9ba8253',
  //     globalWallet.getJackalAddress(),
  //     true
  //   )
  // )
}
function toggleLeftMenu() {
  data.value.leftMenuActive = !data.value.leftMenuActive;
}
async function alertsEventListener(alertsData: IAlertsEvent) {
  data.value.alerts = alertsData;
  data.value.showAlerts = true;

  // wait 5sec before unmounting AlertsModule
  await new Promise((resolve) => setTimeout(resolve, 5000));
  data.value.showAlerts = false;
  data.value.alerts = { message: "", error: false };
}
async function alertsEventListenerTest (alertsData: IAlertsEventTest) {
  const { message, error } = alertsData
  data.value.alerts = {message, error}
  data.value.showAlerts = alertsData.active
}

onMounted(async () => {
  // window.onload = async () => {
  await initPackage();
  data.value.loadComplete = true;
  // }
});
</script>

<style lang="scss">
/* Normalize.css
----------------------------------------------- */

article,aside,details,figcaption,figure,footer,header,hgroup,nav,section,summary{display:block;}audio,canvas,video{display:inline-block;*display:inline;*zoom:1;}audio:not([controls]){display:none;height:0;}[hidden]{display:none;}html{font-size:100%;-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;}html,button,input,select,textarea{font-family:sans-serif;}body{margin:0;}a:focus{outline:thin dotted;}a:active,a:hover{outline:0;}h1{font-size:2em;margin:0.67em 0;}h2{font-size:1.5em;margin:0.83em 0;}h3{font-size:1.17em;margin:1em 0;}h4{font-size:1em;margin:1.33em 0;}h5{font-size:0.83em;margin:1.67em 0;}h6{font-size:0.75em;margin:2.33em 0;}abbr[title]{border-bottom:1px dotted;}b,strong{font-weight:bold;}blockquote{margin:1em 40px;}dfn{font-style:italic;}mark{background:#ff0;color:#000;}p,pre{margin:1em 0;}code,kbd,pre,samp{font-family:monospace,serif;_font-family:'courier new',monospace;font-size:1em;}pre{white-space:pre;white-space:pre-wrap;word-wrap:break-word;}q{quotes:none;}q:before,q:after{content:'';content:none;}small{font-size:75%;}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline;}sup{top:-0.5em;}sub{bottom:-0.25em;}dl,menu,ol,ul{margin:1em 0;}dd{margin:0 0 0 40px;}menu,ol,ul{padding:0 0 0 40px;}nav ul,nav ol{list-style:none;list-style-image:none;}img{border:0;-ms-interpolation-mode:bicubic;}svg:not(:root){overflow:hidden;}figure{margin:0;}form{margin:0;}fieldset{border:1px solid #c0c0c0;margin:0 2px;padding:0.35em 0.625em 0.75em;}legend{border:0;padding:0;white-space:normal;*margin-left:-7px;}button,input,select,textarea{font-size:100%;margin:0;vertical-align:baseline;*vertical-align:middle;}button,input{line-height:normal;}button,html input[type="button"],input[type="reset"],input[type="submit"]{-webkit-appearance:button;cursor:pointer;*overflow:visible;}button[disabled],input[disabled]{cursor:default;}input[type="checkbox"],input[type="radio"]{box-sizing:border-box;padding:0;*height:13px;*width:13px;}input[type="search"]{-webkit-appearance:textfield;-moz-box-sizing:content-box;-webkit-box-sizing:content-box;box-sizing:content-box;}input[type="search"]::-webkit-search-cancel-button,input[type="search"]::-webkit-search-decoration{-webkit-appearance:none;}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0;}textarea{overflow:auto;vertical-align:top;}table{border-collapse:collapse;border-spacing:0;}


@font-face {
  font-family: "Poppins";
  src: local("Poppins"),
    url(./assets/fonts/Poppins/Poppins-Regular.ttf) format("truetype");
}

@font-face {
  font-family: "PoppinsSemi";
  src: local("PoppinsSemi"),
    url(./assets/fonts/Poppins/Poppins-Medium.ttf) format("truetype");
}

:root {
  // Brand colors
  --clr-black-fogra: #040d21;
  // main app bg

  --clr-left-nav-bg: #0b152c;
  // leftside nav bg

  --clr-blue-royal: #042e6d;
  --clr-blue-tiffany: #08b4b2;
  --clr-blue-tiffany-rgb: rgb(008, 180, 178);
  --clr-teal: #1b8286;
  --clr-blue-cerulean: #3f57b3;
  --clr-brown-sandy: #f09e58;
  --clr-cerulean-frost: #859cc2;
  --clr-apple-granny-smith: #82e09b;
  --clr-independence: #3b4e6f;
  --clr-black-rich: #0c3a3b;
  --clr-gray-lavendar: #c0c5ce;
  --clr-blue-cadet: #a5b2c8;
  --clr-white: #fcfcfc;
  --clr-gray-med: #757b87;
  // https://contrast-grid.eightshapes.com/?version=1.1.0&background-colors=&foreground-colors=%23040D21%2C%20Rich%20Black%20FOGRA%0D%0A%23042E6D%2C%20Royal%20Dark%20Blue%0D%0A%233B4E6F%2C%20Independence%0D%0A%233F57B3%2C%20Cerulean%20Blue%0D%0A%23859CC2%2C%20Cerulean%20Frost%0D%0A%23A5B2C8%2C%20Cadet%20Blue%0D%0A%23C0C5CE%2C%20Lavendar%20Gray%0D%0A%23FFFFFF%2C%20White%0D%0A%23FCFCFC%2C%20Whiteish%20%0D%0A%230C3A3B%2C%20Rich%20Black%0D%0A%231B8286%2C%20Teal%0D%0A%2308B4B2%2C%20Tiffany%20Blue%0D%0A%2382E09B%2C%20Granny%20Smith%20Apple%0D%0A%23F09E58%2C%20Sandy%20Brown%0D%0A&es-color-form__tile-size=compact&es-color-form__show-contrast=aaa&es-color-form__show-contrast=aa&es-color-form__show-contrast=aa18&es-color-form__show-contrast=dnp
}

.sr-only {
	position: absolute;
	width: 1px;
	height: 1px;
	padding: 0;
	margin: -1px;
	overflow: hidden;
	clip: rect(0,0,0,0);
	white-space: nowrap;
	border-width: 0;
}

.app-container,
.app-container * {
  font-family: sans-serif;
  box-sizing: border-box;
  font-size: 1rem;
  line-height: 1;
  text-decoration: none;
  color: inherit;
}

.app-container {
  white-space: nowrap;
  background:var(--clr-black-fogra);
  color:var(--clr-white);
  height:100vh;
  width:100vw;
  a, button {
    &:focus, &:hover {
      outline:2px solid var(--clr-white);
      border:2px solid var(--clr-black-fogra)
    }
  }
}
[curr-mode="light"] .app-container {
  color:var(--clr-black-fogra);
  background:var(--clr-white);
}

  .app-nav {
    display: inline-block;
    vertical-align: top;
    width: 16rem;
    height:100vh;
    background:var(--clr-left-nav-bg);
    .logo-lockup {
      text-align: center;
      span {
        display: inline-block;
        vertical-align: middle;
      }
    }
  }
  [curr-mode="light"] .app-nav {
    background:inherit;
    color:inherit;
    box-shadow:5px 0px 15px #ccc;
  }

  .app-content {
    display: inline-block;
    width: calc(100% - 16rem - 4px);
    padding:5rem 0 0 10%;
  }

  nav[aria-label="Breadcrumb"] {
    background:var(--clr-left-nav-bg);
    width:auto;
    display:inline-block;
    padding:.5em 1em;
    border-radius: .5em;
    ul {
      padding:0;
      margin:0;
      display: inline-block;
      width: auto;

      li {
        display: inline-block;
        & + li::before {
          content:" > ";
        }
        a {margin-right:6px}
      }
    }

    button {
      display: inline-block;
      border: none;
      background: none;
      margin-left: 3rem;
    }
  }
  .app-content-heading {
    h1 {
      font-size: 2rem;
    
    }
  }

  .app-main {
    display: flex;
    
  }

  .app-main .app-main-left {
    flex: 1 1 100%;
    padding-right:10vw;
  }
    
    ul.tiles {
      width: 100%;
      text-align:left;
      padding:0;

      li {
        display: inline-block;
        width: 31%;
        & + li {
          margin-left: 2%;
        }

        a {
          display: block;
          padding: 0;
          text-align: center;
          background: rgba(0, 0, 0, 0.3);
          width: 100%;
          border-radius: 14px;
          span {
            display: block;
            margin:0;
            text-align:left;
          }
        }
      }
   
  }
  nav[aria-label="Breadcrumb"]{
    ul, li, a, button {display:inline-block;vertical-align:middle;}


    button {
      background:var(--clr-blue-cadet);
      line-height: 1;
      border-radius: 4px;
      svg {width:1em; vertical-align: middle;}
      svg path {
      fill:var(--clr-black-fogra);
      
      }
    }
  }
  [curr-mode="light"] nav[aria-label="Breadcrumb"]{
    color:inherit;
    background:var(--clr-gray-lavendar);
  }

  .app-main-right {
    flex: 1 1 256px;
    margin:0 1em 0 0;
    h2,
    h3,
    p,
    a {
      display: block;
      padding: 0.5rem;
    }
    .box {
      background:var(--clr-left-nav-bg);
      padding:1rem;
      margin-left:1rem;
      border-radius: 14px;
    }
  }
  [curr-mode="light"] .app-main-right .box {
    background:var(--clr-gray-lavendar);
    color:inherit;
    box-shadow:5px 0 5px #eeeeee;
  }


</style>
