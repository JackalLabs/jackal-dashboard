<template>
  <div class="template-container">
    <!-- <TopInfoBar v-if="showTopMenu" :activeStore="props.activeStore" :components="topBarElements" /> -->
    <TopInfoBar :activeStore="props.activeStore" :components="topBarElements" />
    <div class="main-container">
      <main>
        <h1>Test Panel</h1>

        <H2>Tiles</H2>
        <ul class="tiles">
          <li class="tile box">
            <button @click="triggerProgressEvent">
              Hide/Show Progress Bar
            </button>
          </li>
          <!-- <li class="tile box"><button @click="updateShowRightMenu">Hide/Show Storage Menu</button></li> -->
          <li id="asidetoggle" class="tile box">
            <button @click="updateShowRightMenu">Hide/Show Storage Menu</button>
          </li>
          <li class="tile box">
            <button @click="triggerAlertsEvent(failureMessage, true)">
              Hide/Show Failure Alert
            </button>
          </li>
          <li class="tile box">
            <button @click="triggerAlertsEvent(successMessage, false)">
              Hide/Show Success Alert
            </button>
          </li>
        </ul>

        <h3>Tiles with random elements</h3>
        <div class="tiles">
          <div>thing1</div>
          <span>thing 2</span>
          <input type="text" />
        </div>
        <h2>Icons</h2>
        <ul class="tiles icons">
          <li
            v-for="(svgName, index) in Object.keys(fileSvgList).sort(
              sortStandard
            )"
            :key="index"
            class="tile"
          >
            <span class="text">{{ svgName }}</span>
            <span class="icon">
              <component :is="fileSvgList[svgName]" class="svg" />
            </span>
          </li>
          <li
            v-for="(svgName, index) in Object.keys(allSvgList).sort(
              sortStandard
            )"
            :key="index"
            class="tile"
          >
            {{ svgName }}
            <component :is="allSvgList[svgName]" class="svg" />
          </li>
          <!--          <li class="tile">-->
          <!--            <component-->
          <!--              v-for="(svg, index) in [...new Set(Object.values(fileSvgList))]"-->
          <!--              :key="index"-->
          <!--              :is="svg"-->
          <!--              class="svg"-->
          <!--            />-->
          <!--          </li>-->
          <!--          <li class="tile">-->
          <!--            <component-->
          <!--              v-for="(svg, index) in [...new Set(Object.values(navSvgList))]"-->
          <!--              :key="index"-->
          <!--              :is="svg"-->
          <!--              class="svg"-->
          <!--            />-->
          <!--          </li>-->
          <!--          <li class="tile">-->
          <!--            <component-->
          <!--              v-for="(svg, index) in [...new Set(Object.values(miscSvgList))]"-->
          <!--              :key="index"-->
          <!--              :is="svg"-->
          <!--              class="svg"-->
          <!--            />-->
          <!--          </li>-->
        </ul>

        <h2>Tables</h2>
        <table>
          <caption>
            Files
          </caption>
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col">Type</th>
              <th scope="col">Size</th>
              <th scope="col">Options</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">
                <span aria-hidden="true" class="icon"><DocFileIcon /></span>
                Document 1.docx
              </th>
              <td>DOCX</td>
              <td>7MB</td>
              <td>
                <button
                  aria-controls="uniqueid1"
                  aria-expanded="false"
                  class="containertoggle"
                  type="button"
                >
                  ...
                </button>
                <div id="uniqueid1" class="popup-container">
                  <ul>
                    <li>
                      <button class="undelegate" type="button">
                        <span class="icon"></span
                        ><span class="text">Undelegate</span>
                      </button>
                    </li>
                    <li>
                      <button class="redelegate" type="button">
                        <span class="icon"></span
                        ><span class="text">Redelegate</span>
                      </button>
                    </li>
                    <li>
                      <button class="delegate" type="button">
                        <span class="icon"></span
                        ><span class="text">Delegate</span>
                      </button>
                    </li>
                  </ul>
                </div>
              </td>
            </tr>
            <tr>
              <th scope="row">
                <span aria-hidden="true" class="icon"><DocFileIcon /></span>
                Document 2.docx
              </th>
              <td>DOCX</td>
              <td>7MB</td>
              <td>
                <button
                  aria-controls="uniqueid2"
                  aria-expanded="false"
                  class="containertoggle"
                  type="button"
                >
                  ...
                </button>
                <div id="uniqueid1" class="popup-container">
                  <ul>
                    <li>
                      <button class="undelegate" type="button">
                        <span class="icon"></span
                        ><span class="text">Undelegate</span>
                      </button>
                    </li>
                    <li>
                      <button class="redelegate" type="button">
                        <span class="icon"></span
                        ><span class="text">Redelegate</span>
                      </button>
                    </li>
                    <li>
                      <button class="delegate" type="button">
                        <span class="icon"></span
                        ><span class="text">Delegate</span>
                      </button>
                    </li>
                  </ul>
                </div>
              </td>
            </tr>
            <tr>
              <th scope="row">
                <span aria-hidden="true" class="icon"><DocFileIcon /></span>
                Document 3.docx
              </th>
              <td>DOCX</td>
              <td>7MB</td>
              <td>
                <button
                  aria-controls="uniqueid3"
                  aria-expanded="false"
                  class="containertoggle"
                  type="button"
                >
                  ...
                </button>
                <div id="uniqueid1" class="popup-container">
                  <ul>
                    <li>
                      <button class="undelegate" type="button">
                        <span class="icon"></span
                        ><span class="text">Undelegate</span>
                      </button>
                    </li>
                    <li>
                      <button class="redelegate" type="button">
                        <span class="icon"></span
                        ><span class="text">Redelegate</span>
                      </button>
                    </li>
                    <li>
                      <button class="delegate" type="button">
                        <span class="icon"></span
                        ><span class="text">Delegate</span>
                      </button>
                    </li>
                  </ul>
                </div>
              </td>
            </tr>
          </tbody>
        </table>

        <h2>Alerts</h2>
        <div
          id="alerts"
          :class="error && 'error'"
          class="alerts error"
          role="alert"
        >
          <h2>
            <span class="icon">{{ error ? '✖' : '✔' }}</span>
            <span class="text">{{
              error ? 'Request Failed' : 'Request Succeeded'
            }}</span>
          </h2>
          <p class="message">Request Failed</p>
          <p class="when">Just now</p>
        </div>
        <div id="alerts" :class="error && 'error'" class="alerts" role="alert">
          <h2>
            <span class="icon">{{ error ? '✖' : '✔' }}</span>
            <span class="text">{{
              error ? 'Request Failed' : 'Request Succeeded'
            }}</span>
          </h2>
          <p class="message">{{ message }}</p>
          <p>Request Complete</p>
          <p class="when">Just now</p>
        </div>
        <div
          id="alerts"
          :class="error && 'error'"
          class="alerts error"
          role="alert"
        >
          <h2>
            <span class="icon">{{ error ? '✖' : '✔' }}</span>
            <span class="text">{{
              error ? 'Request Failed' : 'Request Succeeded'
            }}</span>
          </h2>
          <p class="message">{{ message }}</p>
          <p class="hide">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book. It has survived not
            only five centuries, but also the leap into electronic typesetting,
            remaining essentially unchanged. It was popularised in the 1960s
            with the release of Letraset sheets containing Lorem Ipsum passages,
            and more recently with desktop publishing software like Aldus
            PageMaker including versions of Lorem Ipsum.
          </p>
          <p class="when">Just now</p>
        </div>
        <div id="alerts" :class="error && 'error'" class="alerts" role="alert">
          <h2>
            <span class="icon">{{ error ? '✖' : '✔' }}</span>
            <span class="text">{{
              error ? 'Request Failed' : 'Request Succeeded'
            }}</span>
          </h2>
          <p class="message">{{ message }}</p>
          <p class="hide">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book. It has survived not
            only five centuries, but also the leap into electronic typesetting,
            remaining essentially unchanged. It was popularised in the 1960s
            with the release of Letraset sheets containing Lorem Ipsum passages,
            and more recently with desktop publishing software like Aldus
            PageMaker including versions of Lorem Ipsum.
          </p>
          <p class="when">Just now</p>
        </div>

        <h2>Text</h2>
        <div class="tiles">
          <div>
            <h1>Level One</h1>
            <p>
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text
              ever since the 1500s, when an unknown printer took a galley of
              type and scrambled it to make a type specimen book. It has
              survived not only five centuries, but also the leap into
              electronic typesetting, remaining essentially unchanged. It was
              popularised in the 1960s with the release of Letraset sheets
              containing Lorem Ipsum passages, and more recently with desktop
              publishing software like Aldus PageMaker including versions of
              Lorem Ipsum.
            </p>
            <h2>Level Two</h2>
            <p>
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text
              ever since the 1500s, when an unknown printer took a galley of
              type and scrambled it to make a type specimen book. It has
              survived not only five centuries, but also the leap into
              electronic typesetting, remaining essentially unchanged. It was
              popularised in the 1960s with the release of Letraset sheets
              containing Lorem Ipsum passages, and more recently with desktop
              publishing software like Aldus PageMaker including versions of
              Lorem Ipsum.
            </p>
            <h3>Level Three</h3>
            <p>
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text
              ever since the 1500s, when an unknown printer took a galley of
              type and scrambled it to make a type specimen book. It has
              survived not only five centuries, but also the leap into
              electronic typesetting, remaining essentially unchanged. It was
              popularised in the 1960s with the release of Letraset sheets
              containing Lorem Ipsum passages, and more recently with desktop
              publishing software like Aldus PageMaker including versions of
              Lorem Ipsum.
            </p>
            <h4>Level Four</h4>
            <p>
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text
              ever since the 1500s, when an unknown printer took a galley of
              type and scrambled it to make a type specimen book. It has
              survived not only five centuries, but also the leap into
              electronic typesetting, remaining essentially unchanged. It was
              popularised in the 1960s with the release of Letraset sheets
              containing Lorem Ipsum passages, and more recently with desktop
              publishing software like Aldus PageMaker including versions of
              Lorem Ipsum.
            </p>
            <h5>Level Five</h5>
            <p>
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text
              ever since the 1500s, when an unknown printer took a galley of
              type and scrambled it to make a type specimen book. It has
              survived not only five centuries, but also the leap into
              electronic typesetting, remaining essentially unchanged. It was
              popularised in the 1960s with the release of Letraset sheets
              containing Lorem Ipsum passages, and more recently with desktop
              publishing software like Aldus PageMaker including versions of
              Lorem Ipsum.
            </p>
            <h6>Level Six</h6>
            <p>
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text
              ever since the 1500s, when an unknown printer took a galley of
              type and scrambled it to make a type specimen book. It has
              survived not only five centuries, but also the leap into
              electronic typesetting, remaining essentially unchanged. It was
              popularised in the 1960s with the release of Letraset sheets
              containing Lorem Ipsum passages, and more recently with desktop
              publishing software like Aldus PageMaker including versions of
              Lorem Ipsum.
            </p>
          </div>
          <div>
            <ul>
              <li>
                List Item
                <ul>
                  <li>List Item</li>
                  <li>List Item</li>
                  <li>List Item</li>
                </ul>
              </li>
              <li>List Item</li>
              <li>List Item</li>
            </ul>
          </div>
        </div>
      </main>
      <aside>
        <StorageMenu
          :activeStore="props.activeStore"
          :processQueuePrep="() => {}"
          :queueList="queueList"
        />
        <div class="box">
          <h2>Colors</h2>
          <ul class="colors">
            <li></li>
            <li></li>
            <li></li>
            <li></li>
            <li></li>
            <li></li>
            <li></li>
            <li></li>
            <li></li>
            <li></li>
            <li></li>
            <li></li>
            <li></li>
            <li></li>
            <li></li>
            <li></li>
            <li></li>
            <li></li>
          </ul>
        </div>
      </aside>
    </div>
    <!-- main-container -->
  </div>
</template>

<script lang="ts" setup>
  import StorageMenu from '@/components/Storage/StorageMenu.vue'
  import TopInfoBar from '@/components/TopBar/TopInfoBar.vue'
  import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
  import { triggerAlertsEvent, triggerProgressEvent } from '@/helpers/eventBus'

  import { allSvgList, fileSvgList } from '@/helpers/globals'
  import { sortStandard } from '@/helpers/util'

  import DocFileIcon from '@/assets/svg/icons/DocFileIcon.vue'

  const props = defineProps<{ activeStore: IPseudovuex }>()
  const error = false
  const message = 'this is a message'
  const queueList: string[] = []

  const failureMessage = 'This is a Failure'
  const successMessage = 'This is a Success'
  const topBarElements: string[] = ['breadcrumbs']

  function updateShowRightMenu() {
    // showRightMenu.value = !showRightMenu.value
    var testvar = document.getElementById('asidetoggle')
    var theaside = document.getElementsByTagName('aside')
    // var theasidestyle = theaside.getAttribute("style");

    const testvarstyle = ''

    if (testvarstyle == null) {
      theaside[0].classList.add('hidden')
    } else {
      theaside[0].classList.remove('hidden')
    }
  }
</script>

<style lang="scss">
  table .containertoggle:hover + .popup-container {
    background: var(--clr-box-bg);
    position: absolute;
    top: 100%;
    left: 0;
    display: block;
    padding: 1rem;
    border-radius: 0.5rem;
  }

  table .containertoggle + .popup-container ul {
    width: 100%;
    list-style-type: none;
    padding: 0;
    margin: 0;
  }

  table .containertoggle + .popup-container ul li {
    width: 100%;
  }

  table .containertoggle + .popup-container ul li + li {
    margin-top: 0.5rem;
  }

  table .containertoggle + .popup-container ul li button {
    display: block;
    width: 100%;
    padding: 0.5rem 1.5rem;
    border-radius: 0.25rem;
  }

  button.undelegate {
    background: var(--clr-brown-sandy);
    color: var(--clr-white);
  }

  button.redelegate {
    background: var(--clr-blue-royal);
    color: var(--clr-white);
  }

  button.delegate {
    background: var(--clr-teal);
    color: var(--clr-white);
  }

  h2 {
    font-size: 1.5rem;
    font-weight: bold;
    border-bottom: 1px solid white;
  }

  .app-container .hidden {
    display: none !important;
  }

  .svg {
    height: 64px;
    width: 64px;
  }

  button {
    border: none;
    background: none;
  }

  table {
    width: 100%;
  }

  td,
  th,
  td button {
    text-align: left;
    position: relative;
    padding: 0.25rem;
  }

  td div {
    display: none;
    position: absolute;
    top: 100%;
    left: 0;
    z-index: 9;
  }

  td button:hover + div,
  td div:hover {
    display: block;
  }

  table .icon {
    max-width: 2rem;
    max-height: 2rem;
  }

  table .icon svg {
    max-width: 2rem;
    max-height: 2rem;
  }

  #alerts {
    position: static !important;
    margin-top: 1rem;
  }

  #alerts:hover .hide {
    display: block !important;
  }

  .tiles.icons > * {
    flex: 0 0 auto;
    min-width: 10px;
    text-align: center;
  }

  .tiles.icons * > * {
    display: block;
  }

  .tiles.icons * > *.icon {
    margin-top: 0.5rem;
  }

  .tiles.icons * > *.icon > * {
    display: inline-block;
  }

  /* just for reference */
  ul.colors {
    margin: 0;
    padding: 0;
  }

  ul.colors li {
    display: block;
    width: 100%;
    padding: 0.5rem;
  }

  ul.colors li:nth-child(1)::before {
    content: 'clr-blue-cerulean';
    display: block;
  }

  ul.colors li:nth-child(2)::before {
    content: 'cclr-blue-royal';
  }

  ul.colors li:nth-child(3)::before {
    content: 'clr-blue-tiffany';
  }

  ul.colors li:nth-child(4)::before {
    content: 'clr-teal';
  }

  ul.colors li:nth-child(5)::before {
    content: 'brown-sandy';
  }

  ul.colors li:nth-child(6)::before {
    content: 'apple-granny-smith';
    color: var(--clr-black-fogra);
  }

  ul.colors li:nth-child(7)::before {
    content: 'cerulean-frost';
  }

  ul.colors li:nth-child(8)::before {
    content: 'clr-independence';
  }

  ul.colors li:nth-child(9)::before {
    content: 'clr-white';
    color: var(--clr-black-fogra);
  }

  ul.colors li:nth-child(10)::before {
    content: 'clr-blue-cadet';
    color: var(--clr-black-fogra);
  }

  ul.colors li:nth-child(11)::before {
    content: 'clr-gray-lavendar';
    color: var(--clr-black-fogra);
  }

  ul.colors li:nth-child(12)::before {
    content: 'clr-gray-med';
  }

  ul.colors li:nth-child(13)::before {
    content: 'clr-black-rich';
  }

  ul.colors li:nth-child(14)::before {
    content: 'clr-black-fogra';
    color: var(--clr-white);
  }

  ul.colors li:nth-child(1) {
    background: var(--clr-blue-cerulean);
  }

  ul.colors li:nth-child(2) {
    background: var(--clr-blue-royal);
  }

  ul.colors li:nth-child(3) {
    background: var(--clr-blue-tiffany);
  }

  ul.colors li:nth-child(4) {
    background: var(--clr-teal);
  }

  ul.colors li:nth-child(5) {
    background: var(--clr-brown-sandy);
  }

  ul.colors li:nth-child(6) {
    background: var(--clr-apple-granny-smith);
  }

  ul.colors li:nth-child(7) {
    background: var(--clr-cerulean-frost);
  }

  ul.colors li:nth-child(8) {
    background: var(--clr-independence);
  }

  ul.colors li:nth-child(9) {
    background: var(--clr-white);
  }

  ul.colors li:nth-child(10) {
    background: var(--clr-blue-cadet);
  }

  ul.colors li:nth-child(11) {
    background: var(--clr-gray-lavendar);
  }

  ul.colors li:nth-child(12) {
    background: var(--clr-gray-med);
  }

  ul.colors li:nth-child(13) {
    background: var(--clr-black-rich);
  }

  ul.colors li:nth-child(14) {
    background: var(--clr-black-fogra);
  }
</style>
