import { createApp } from 'vue'
import { Notification, Message } from '@arco-design/web-vue';
import App from '@/App.vue'
import { router } from '@/router'
import '@arco-design/web-vue/dist/arco.less';
import '@/assets/css/index.css'

const app = createApp(App)

app.use(router)
Notification._context = app._context;
Message._context = app._context;

app.mount('#app')
