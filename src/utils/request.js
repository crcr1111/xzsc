/**
 * axios 封装模块
 * 用于统一处理 HTTP 请求的配置、拦截和错误处理
 */
import axios from "axios";
import {
	showLoadingToast,
	showDialog
} from 'vant';
import {
	getTokenLocal
} from "@/utils/auth.js"
/**
 * 创建 axios 实例
 * @type {AxiosInstance}
 */
const service = axios.create({
	withCredentials: true, // 跨域请求时携带 cookies
	baseURL: import.meta.env.VITE_APIDomainName, // 基础 API 地址
	timeout: 5000, // 请求超时时间（毫秒）
	headers: {
		'Content-Type': 'application/json;charset=utf-8' // 默认请求头
	}
});

/**
 * 加载提示实例
 * @type {Object|null}
 */
let toast = null;

/**
 * 请求拦截器
 * 在发送请求前做处理，如添加加载提示、token 等
 */
service.interceptors.request.use(
	(config) => {

		const token = getTokenLocal();
		if (token)
			config.headers.Authorization = token; //token的名字参见接口文档   

		// 显示加载提示
		toast = showLoadingToast({
			message: '加载中...',
			forbidClick: true,
			duration: 0 // 持续显示，直到手动关闭
		});


		return config;
	},
	(error) => {
		// 处理请求错误
		toast && toast.close(); // 隐藏加载提示
		return Promise.reject(error);
	}
);

/**
 * 响应拦截器
 * 统一处理响应数据和错误
 * 后端返回数据格式：{ code: 状态码, msg: '响应信息', data: 数据 }
 */
service.interceptors.response.use(
	(response) => {
		toast && toast.close(); // 隐藏加载提示

		const result = response.data; // 后端返回的数据

		// 检查响应状态码
		if (result.code === 1) {
			// 成功状态，返回响应数据
			return Promise.resolve(result);
		} else if (result.code === 401) {
			// Token错,需要重新登录
			showDialog({
				title: "用户需要登录！",
				message: result.msg,
			});
			return Promise.reject(new Error(result.msg || "Token错,需要重新登录"));
		} else {
			// 失败状态，显示错误信息
			showDialog({
				title: "操作失败",
				message: result.msg || "未知错误"
			});
			return Promise.reject(new Error(result.msg || "未知的响应错误"));
		}
	},
	(error) => {
		// 处理网络或其他错误
		console.error("响应出错:", error); // 控制台错误提示
		toast && toast.close(); // 隐藏加载提示

		// 显示错误信息
		showDialog({
			title: "网络错误",
			message: error.message || "请求失败，请稍后重试"
		});
		return Promise.reject(new Error(result.msg || "未知的响应错误"));
	}
);

//默认引出
export default service;