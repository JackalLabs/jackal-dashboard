<template>
  <nav aria-label="Primary" class="app-nav">
    <div class="box">
      <div class="logo">
        <JackalLogo />
      </div>
      <ul>
        <li v-for="(item, index) in navItems" :key="index">
          <router-link :to="item.path">
            <span aria-hidden="true" class="icon">
              <component :is="navSvgList[item.icon]" />
            </span>
            <span class="text">{{ item.label }}</span>
          </router-link>
        </li>
        <li>
          <a
            href="https://astrovault.io/trade/?from=USDC.nobl&to=JKL"
            target="_blank"
          >
            <span aria-hidden="true" class="icon">
              <component :is="miscSvgList.tokens" />
            </span>
            <span class="text">Buy Tokens</span>
          </a>
        </li>
        <li>
          <router-link class="legal" to="/legal">
            <span class="text legal">Legal</span>
          </router-link>
        </li>
        <li>
          <button
            id="lighttoggle"
            aria-label="Light Mode"
            aria-pressed="false"
            @click="toggleLight"
          >
            <span class="icon">
              <LightModeIcon />
            </span>
          </button>
        </li>

        <li>
          <button id="navtoggle" aria-pressed="false" @click="toggleMenu">
            <span class="icon">
              <CollapseIcon />
            </span>
            <span class="text">Collapse</span>
          </button>
        </li>
      </ul>
    </div>
  </nav>
</template>

<script lang="ts" setup>
  import { onMounted } from 'vue'
  import type { INavOption } from '@/helpers/listOptions'
  import { navOptions } from '@/helpers/listOptions'
  import { miscSvgList, navSvgList } from '@/helpers/globals'

  import JackalLogo from '@/assets/svg/JackalLogo.vue'
  import CollapseIcon from '@/assets/svg/CollapseIcon.vue'
  import LightModeIcon from '@/assets/svg/LightModeIcon.vue'
  import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
  import { readLocalStorage, writeLocalStorage } from '@/helpers/util'

  const props = defineProps<{ activeStore: IPseudovuex }>()

  const navItems: INavOption[] = [
    {
      icon: 'home',
      label: 'Home',
      desc: '',
      path: '/'
    },
    ...navOptions
  ]

  function setMenu() {
    const ourToggle = document.getElementById('navtoggle') as HTMLElement
    const ourNav = document.getElementsByClassName('app-nav')
    if (readLocalStorage('navCollapsed') === 'true') {
      ourToggle.setAttribute('aria-pressed', 'true')
      ourNav[0].classList.add('collapse')
    } else {
      // do nothing
    }
  }

  function toggleMenu() {
    const ourToggle = document.getElementById('navtoggle') as HTMLElement
    const ourToggleState = ourToggle.getAttribute('aria-pressed')
    const ourNav = document.getElementsByClassName('app-nav')
    if (ourToggleState == 'false') {
      ourToggle.setAttribute('aria-pressed', 'true')
      ourNav[0].classList.add('collapse')
      writeLocalStorage('navCollapsed', 'true')
    } else {
      ourToggle.setAttribute('aria-pressed', 'false')
      ourNav[0].classList.remove('collapse')
      writeLocalStorage('navCollapsed', 'false')
    }
  }

  function toggleLight() {
    const ourToggle = document.getElementById('lighttoggle') as HTMLElement
    if (document.documentElement.getAttribute('curr-mode') === 'light') {
      document.documentElement.setAttribute('curr-mode', 'dark')
      ourToggle.setAttribute('aria-pressed', 'false')
      props.activeStore.setDarkMode(true)
      writeLocalStorage('lightMode', 'false')
    } else {
      document.documentElement.setAttribute('curr-mode', 'light')
      ourToggle.setAttribute('aria-pressed', 'true')
      props.activeStore.setDarkMode(false)
      writeLocalStorage('lightMode', 'true')
    }
  }

  onMounted(() => {
    if (!(readLocalStorage('lightMode') === 'true')) {
      document.documentElement.setAttribute('curr-mode', 'dark')
    } else {
      document.documentElement.setAttribute('curr-mode', 'light')
    }
    setMenu()
  })
</script>

<style lang="scss">
  // TODO - remove after airdrop
  .app-nav .box {
    /** component specific customization **/
    position: fixed;
    top: 0;
    left: 0;
    height: 100vh;
    width: 256px;
    margin: 0;
    border-radius: 0;
  }

  /*******************************/
  /********* LOGO ****************/
  /*******************************/
  .logo {
    margin: 1rem auto 0;
    width: 170px;
  }

  .logo svg {
    margin-right: 0.5rem;
    width: auto;
    height: auto;
    display: inline-block;
    margin: 0;
  }

  /*******************************/
  /* LISTS AND LINKS / BUTTONS ***/
  /*******************************/

  .app-nav ul {
    padding: 1rem 0 2rem 0;
    margin: 0;
    height: 100%;
    overflow-y: auto;
  }

  .app-nav ul li:first-child {
    margin-top: 1rem;
  }

  .app-nav a,
  .app-nav button {
    display: block;
    width: calc(100% - 2rem);
    text-align: left;
    padding: 1rem 0.5rem;
    margin: 0 0 0 1rem;
    border-radius: 0.5rem;
    //transition: 0;
    overflow: hidden;
    background: none;
    border: none;
    position: static;
    text-decoration: none;
  }

  .app-nav a .text,
  .app-nav button .text {
    font-family: 'Poppins', 'Segoe UI', Frutiger, 'Frutiger Linotype',
      'Dejavu Sans', 'Helvetica Neue', Arial, sans-serif;
  }

  .app-nav a:focus,
  .app-nav button:focus {
    position: relative;
    z-index: 9999999;
    border: none;
    box-shadow: none;
    outline: none;
    text-decoration: underline;
    text-decoration-color: currentColor;
    text-decoration-thickness: 3px;
  }

  .app-nav a:hover,
  .app-nav button:hover {
    text-decoration: underline;
    text-decoration-color: currentColor;
    text-decoration-thickness: 3px;
  }

  .app-nav .icon {
    display: inline-block;
    height: 2rem;
    width: 2rem;
    vertical-align: middle;
    margin-right: 0.5rem;
    overflow: hidden;
  }

  .app-nav .icon svg {
    width: 100%;
    height: 100%;
  }

  .app-nav a.legal,
  .app-nav button.legal {
    color: #828282;
    font-size: 0.8rem;
  }

  .app-nav ul {
    padding-bottom: 5rem;
  }

  /*******************************/
  /********* Light Mode Toggle ***********/
  /*******************************/
  #lighttoggle {
    // position: absolute;
    // bottom: 2rem;
    // width: auto;
    // transition: 0.3s;
    // outline: 2px solid #0000;
  }

  #lighttoggle .icon {
    margin: 0;
  }

  #lighttoggle svg path.moon {
    fill: none;
  }

  #lighttoggle svg path.sun {
    fill: currentColor;
  }

  #lighttoggle:hover,
  #lighttoggle:focus {
    outline: 2px solid currentColor;
  }

  [curr-mode='light'] #lighttoggle {
    background: var(--clr-white);
    color: var(--clr-app-bg);
    border-color: white;
  }

  [curr-mode='light'] #lighttoggle svg path.moon {
    fill: currentColor;
  }

  [curr-mode='light'] #lighttoggle svg path.sun {
    fill: none;
  }

  /*******************************/
  /********* COLLAPSE ***********/
  /*******************************/
  .app-nav.collapse {
    width: 5rem;
    flex: 0 0 5rem;
  }

  .app-nav.collapse .box {
    width: 5rem;
    padding: 0;
  }

  .app-nav.collapse .logo {
    width: 3.5rem;
    overflow: hidden;
    padding-left: 0.5rem;
  }

  .app-nav.collapse a,
  .app-nav.collapse button {
    white-space: nowrap;
    width: 3rem;
    text-align: center;
    margin: 0 auto;
  }

  .app-nav.collapse .text {
    height: 1px;
    width: 1px;
    padding-left: 3px;
    overflow: hidden;
    position: absolute;
  }

  .app-nav.collapse a:focus,
  .app-nav.collapse button:focus {
    outline: 2px solid var(--clr-white);
  }

  [curr-mode='light'] .app-nav.collapse a:focus,
  [curr-mode='light'] .app-nav.collapse button:focus {
    outline: 2px solid var(--clr-app-bg);
  }

  /*******************************/
  /********* Active **********/
  /*******************************/
  .app-nav a[aria-current] {
    background: #acfffd;
    color: #333;
  }

  /*******************************/
  /********* nav toggle **********/
  /*******************************/
  #navtoggle {
    position: absolute;
    left: calc(100% - 0px);
    bottom: 0.5rem;
    background: var(--clr-box-bg);
    margin: 0;
    padding: 0;
    width: auto;
    z-index: 999999;
    transition: background-color 0.2s;
    border: 1px solid var(--clr-box-border);
    border-left: none;
    border-top-left-radius: 0;
    border-bottom-left-radius: 0;
  }

  #navtoggle:hover,
  #navtoggle:focus {
    background: var(--clr-box-border);
  }

  [curr-mode='light'] #navtoggle {
    background: var(--clr-white);
    border: none;
  }

  [curr-mode='light'] #navtoggle:hover,
  [curr-mode='light'] #navtoggle:focus {
    background: var(--clr-white);
  }

  #navtoggle .icon {
    padding: 2rem 0.5rem;
    margin: 0;
    height: auto;
    width: auto;
    border-top-right-radius: 0.5rem;
    border-bottom-right-radius: 0.5rem;
  }

  #navtoggle .icon svg {
    height: 1rem;
    width: 1rem;
    transform: rotate(180deg);
  }

  .collapse #navtoggle .icon svg {
    transform: rotate(0deg);
  }

  #navtoggle .text {
    height: 1px;
    width: 1px;
    overflow: hidden;
    display: inline-block;
    position: absolute;
  }
</style>
