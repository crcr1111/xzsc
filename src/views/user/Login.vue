<template>
	<div>
		<van-cell-group>
			<van-field label="账号" placeholder="请输入账号" v-model="loginForm.name" />
			<van-field label="密码" placeholder="请输入密码" type="password" v-model="loginForm.password"></van-field>
			<van-button @click="onClickLogin" type="primary" size="normal" block>登录</van-button>
		</van-cell-group>
		<div class="goto">
			<van-button @click="onRegister">若还没有账号？点击前往注册</van-button>
		</div>
	</div>
</template>

<script>
import { getUserLocal, setUserLocal, setTokenLocal } from '@/utils/auth.js';
import { showToast } from 'vant';
import { loginAPI } from '@/api/user.js';
export default {
	data() {
		return {
			loginForm: {
				name: 'dingding', //设置默认值，仅是方便调试
				password: '123456'
			}
		};
	},

	mounted() {
		//初始赋值 ，从本地存储中获取用户名
		this.loginForm.name = getUserLocal().name;
	},

	methods: {
		//处理用户登录
		onClickLogin() {
			if (this.loginForm.name === '' || this.loginForm.password === '') {
				showToast('账号或密码不能为空');
				return;
			}

			let params = this.loginForm;
			loginAPI(params).then((result) => {
				showToast({ message: '登录成功！', duration: 1000 });
				setTokenLocal(result.data.token);
				setUserLocal(result.data.user);
				let toPath = this.$route.params.redirect || 'user';
				this.$router.replace({ path: toPath });
			}).catch((error) => {
				showToast({ message: error.message || '登录失败', duration: 2000 });
			});
		},

		// 处理用户注册
		onRegister() {
			//路由跳转到用户注册页面
			this.$router.push({ name: 'register' });
		}
	}
};
</script>

<style lang="less" scoped>
.goto {
	display: block;
	margin-top: 25px;
	text-align: center;
}
</style>
