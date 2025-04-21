/* eslint-disable */
import { createRouterLayout } from 'vue-router-layout'
import generatedRoutes from './generated-routes'

const RouterLayout = createRouterLayout(layout => {
  return import('A:\Programacion\Main Proyect\Ecommerce completo\Frontend\src\layouts/' + layout + '.vue')
})

export default [
  {
    path: '',
    component: RouterLayout,
    children: generatedRoutes
  }
]
