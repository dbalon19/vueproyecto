import Vue from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import vuetify from './plugins/vuetify'
import './Firebase' // Inicializar Firebase

Vue.config.productionTip = false

const app = new Vue({
  router,
  store,
  vuetify,
  render: h => h(App)
}).$mount('#app')

// Exponer el store globalmente en desarrollo para helper scripts
if (process.env.NODE_ENV === 'development') {
  window.$store = store
  window.$app = app
  console.log('💡 Modo desarrollo: Store disponible en window.$store')
  console.log('💡 Para agregar datos iniciales, importa: /src/helpers/initFirebaseData.js')
}
