import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './assets/style/index.scss'
import './assets/font/iconfont.css'
import footer from './views/footer/index.vue'
const app = createApp(App)
app.component('Footer', footer)
app.use(router)
app.mount('#app')
