/* eslint-disable */
function ZenDrop_MainPage() {
  return import(
    /* webpackChunkName: "ZenDrop-MainPage" */ 'pages/ZenDrop/MainPage.vue'
  )
}

export default [
  {
    name: 'ZenDrop-MainPage',
    path: 'ZenDrop/MainPage',
    component: ZenDrop_MainPage,
  },
]
