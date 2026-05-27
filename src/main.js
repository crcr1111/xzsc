import { createApp } from 'vue'
import App from './App.vue'

// 导入路由
import router from './router'

// 导入 Vant 全局
import Vant from 'vant';
import 'vant/lib/index.css'; 


// 创建应用 +  use(router) 挂载路由
const app = createApp(App)
app.use(router) // 关键：注册路由

// 注册 Vant
app.use(Vant);

// 定义全局变量
app.config.globalProperties.$APIDomainName = import.meta.env.VITE_APIDomainName

app.mount('#app')

