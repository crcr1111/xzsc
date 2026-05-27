// src/router/index.js
// 1. 导入路由核心方法
import {
	createRouter,
	createWebHistory
} from 'vue-router'

// 每个路由都需要映射到一个组件。
const routes = [{
		path: "/",
		redirect: "/home",
		meta: {
			title: "首页"
		}
	},
	// 首页
	{
		path: "/home",
		component: () => import("@/views/home/Home.vue"),
		name: "home",
		meta: {
			title: "首页",
		}
	},
	{
		path: "/product", //注意路由名、路径值 及对应的vue文件名
		component: () => import("@/views/product/ProductList.vue"),
		name: "product",
		meta: {
			title: "商品"
		},
	},
	{
		path: "/productDetail",
		name: "productDetail",
		component: () => import('@/views/product/ProductDetail.vue'),
		meta: {
			title: "商品详情"
		},
	},
	{
		path: "/shopcart",
		component: () => import("@/views/shopcart/Shopcart.vue"),
		name: "shopcart",
		meta: {
			title: "购物车",
			requireAuth: true
		},
	},
	// 创建订单页面
	{
		path: "/order/create",
		component: () => import("@/views/order/orderCreate.vue"),
		name: "orderCreate",
		meta: {
			title: "新建订单",
		},
	},

	{
		path: "/user/addressList",
		component: () => import("@/views/address/addressList.vue"),
		name: "addressList",
		meta: {
			title: "收货地址列表",
			requireAuth: true
		}
	},
	{
		path: "/address/addressEdit",
		component: () => import("@/views/address/AddressEdit.vue"),
		name: "addressEdit",
		meta: {
			title: "收货地址",
			requireAuth: true
		},
	},
	{
		path: "/order/list",
		component: () => import("@/views/order/orderList.vue"),
		name: "orderList",
		meta: {
			title: "我的订单",
			requireAuth: true
		},
	},
	{
		path: "/order/detail",
		component: () => import("@/views/order/orderDetail.vue"),
		name: "orderDetail",
		meta: {
			title: "收订单详情",
			requireAuth: true
		},
	},
	{
		path: "/user",
		component: () => import("@/views/user/User.vue"),
		name: "user",
		meta: {
			title: "我的"
		}
	},
	{
		path: "/login",
		component: () => import("@/views/user/Login.vue"),
		name: "login",
		meta: {
			title: "登录"
		}
	},
	{
		path: "/register",
		component: () => import("@/views/user/Register.vue"),
		name: "register",
		meta: {
			title: "用户注册"
		}
	},

	{
		path: "/ruser/profile",
		component: () => import("@/views/user/Profile.vue"),
		name: "profile",
		meta: {
			title: "个人资料",
			requireAuth: true,
		}
	},
	{
		path: "/user/updatePwd",
		component: () => import("@/views/user/UpdatePwd.vue"),
		name: "updatePwd",
		meta: {
			title: "修改密码"
		}
	},
	{
		path: "/working",
		component: () => import("@/views/Working.vue"),
		name: "working",
		meta: {
			title: "努力中...."
		},
	},
	{
		path: "/:pathMatch(.*)",
		name: "notFound",
		component: () => import('@/views/NotFound.vue'),
		meta: {
			title: "导航页面不存在"
		},
	},
]


// 4. 创建路由实例
const router = createRouter({
	// 路由模式：createWebHistory 是 history 模式（无#）
	// 替代方案：createWebHashHistory（带#，兼容老旧浏览器）
	history: createWebHistory(import.meta.env.BASE_URL),
	routes
})

// 路由全局导航守卫
import {
	showConfirmDialog
} from 'vant';
import {
	getTokenLocal
} from "@/utils/auth.js"
router.beforeEach((to, from, next) => {
	if (to.name === 'login') { // 路由条状到login的，直接放行
		console.log(`${from.name}跳转到login`); // 控制台调试输出
		next(); // 路由继续往下跳转
		return;
	}

	if (!to.meta.requireAuth) { // 路由不需要验证的，直接放行
		console.log(`${from.name}跳转到${to.name},目的路由不需要用户认证`); // 控制台调试输出
		next();
		return;
	}

	// 路由需要验证的   
	const token = getTokenLocal();
	if (!token) { // 如果token不存在的，则跳转登录login
		console.log(`${from.name}跳转到${to.name},目的路由需要用户认证，Token不存在！强制跳转到login`); // 控制台调试输出
		showConfirmDialog({
			message: "没有Token,需要重新登录吗?",
		}).then(() => {
			// 需要登录，则跳转到登录login，并传递参数(登录后跳转的路由)
			next({
				name: 'login',
				query: {
					redirect: to.path
				}
			});
		}).catch(() => {
			// 不需要登录，跳转到首页            
			router.push({
				name: "home"
			});
		});
		return;
	}
	console.log(`${from.name}跳转到${to.name},目的路由需要用户认证，Token也存在！`); // 控制台调试输出
	// 其余情况，则路由放行
	next(); //
});






// 5. 导出路由
export default router