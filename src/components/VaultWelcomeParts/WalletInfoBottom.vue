<template>
  <div class="bottom">
    <div class="keplr">
      <svg
        width="61"
        height="61"
        viewBox="0 0 61 61"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M47.1363 0H13.8636C6.20697 0 0 6.20697 0 13.8636V47.1363C0 54.7931 6.20697 61 13.8636 61H47.1363C54.7931 61 61 54.7931 61 47.1363V13.8636C61 6.20697 54.7931 0 47.1363 0Z"
          fill="url(#paint0_linear_2265_10746)"
        />
        <path
          d="M47.1363 0H13.8636C6.20697 0 0 6.20697 0 13.8636V47.1363C0 54.7931 6.20697 61 13.8636 61H47.1363C54.7931 61 61 54.7931 61 47.1363V13.8636C61 6.20697 54.7931 0 47.1363 0Z"
          fill="url(#paint1_radial_2265_10746)"
        />
        <path
          d="M47.1363 0H13.8636C6.20697 0 0 6.20697 0 13.8636V47.1363C0 54.7931 6.20697 61 13.8636 61H47.1363C54.7931 61 61 54.7931 61 47.1363V13.8636C61 6.20697 54.7931 0 47.1363 0Z"
          fill="url(#paint2_radial_2265_10746)"
        />
        <path
          d="M47.1363 0H13.8636C6.20697 0 0 6.20697 0 13.8636V47.1363C0 54.7931 6.20697 61 13.8636 61H47.1363C54.7931 61 61 54.7931 61 47.1363V13.8636C61 6.20697 54.7931 0 47.1363 0Z"
          fill="url(#paint3_radial_2265_10746)"
        />
        <path
          d="M25.0574 46.8558V32.7065L38.8054 46.8558H46.4543V46.4877L30.64 30.3725L45.2372 15.084V14.9035H37.5388L25.0574 28.4137V14.9035H18.859V46.8558H25.0574Z"
          fill="white"
        />
        <defs>
          <linearGradient
            id="paint0_linear_2265_10746"
            x1="30.5"
            y1="0"
            x2="30.5"
            y2="61"
            gradientUnits="userSpaceOnUse"
          >
            <stop stop-color="#1FD1FF" />
            <stop offset="1" stop-color="#1BB8FF" />
          </linearGradient>
          <radialGradient
            id="paint1_radial_2265_10746"
            cx="0"
            cy="0"
            r="1"
            gradientUnits="userSpaceOnUse"
            gradientTransform="translate(2.91381 58.6887) rotate(-45.1556) scale(97.8247 99.2882)"
          >
            <stop stop-color="#232DE3" />
            <stop offset="1" stop-color="#232DE3" stop-opacity="0" />
          </radialGradient>
          <radialGradient
            id="paint2_radial_2265_10746"
            cx="0"
            cy="0"
            r="1"
            gradientUnits="userSpaceOnUse"
            gradientTransform="translate(57.7146 60.6517) rotate(-138.45) scale(61.1651 93.2597)"
          >
            <stop stop-color="#8B4DFF" />
            <stop offset="1" stop-color="#8B4DFF" stop-opacity="0" />
          </radialGradient>
          <radialGradient
            id="paint3_radial_2265_10746"
            cx="0"
            cy="0"
            r="1"
            gradientUnits="userSpaceOnUse"
            gradientTransform="translate(29.9918 0.452414) rotate(90) scale(48.0934 116.688)"
          >
            <stop stop-color="#24D5FF" />
            <stop offset="1" stop-color="#1BB8FF" stop-opacity="0" />
          </radialGradient>
        </defs>
      </svg>
      <div class="text">
        <p>Coney's Wallet</p>
        <p>jkl256...444</p>
        <p>1,234 JKL</p>
      </div>
    </div>

    <p>jackalprotocol.com</p>
  </div>
</template>

<script setup lang="ts"></script>

<style lang="scss">
  .bottom {
    display: grid;
    grid-template-columns: 3fr 1fr;
  }
  .keplr {
    display: flex;
    align-items: center;
    justify-content: flex-start;
  }
  .text {
    margin-left: 1rem;
    width: fit-content;
  }
  .text p {
    font-size: 12px;
    color: #6a6a6a;
    margin: 4px auto;
  }
  .text p:first-child {
    color: var(--clr-off-black);
    font-size: 1.2rem;
  }
</style>
