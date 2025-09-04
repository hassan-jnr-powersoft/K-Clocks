import { createApp, nextTick } from 'vue'
import App from './App.vue'
import * as eva from 'eva-icons' // <-- important
import './css/main.css'
const app = createApp(App)

app.mixin({
  mounted() {
    nextTick(() => {
      try {
        eva.replace()
      } catch (err) {
        console.error('EVA icon replace failed:', err)
      }
    })
  },
  updated() {
    nextTick(() => {
      try {
        eva.replace()
      } catch (err) {
        console.error('EVA icon replace failed:', err)
      }
    })
  }
})

app.mount('#app')
