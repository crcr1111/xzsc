<template>
	<div class="product-detail">
		<!-- 商品图片轮播 -->
		<van-swipe :autoplay="3000" indicator-color="#fff">
			<van-swipe-item v-for="(pic, index) in productData.picList" :key="index">
				<img :src="$APIDomainName + pic.lg" alt="商品图片" class="swipe-image" />
			</van-swipe-item>
		</van-swipe>

		<!-- 商品基本信息 -->
		<div class="product-info">
			<h2 class="product-title">{{ productData.title }}</h2>
			<p class="product-subtitle">{{ productData.subtitle }}</p>
			<div class="product-price">
				<span class="price-symbol">¥</span>
				<span class="price-value">{{ productData.price }}</span>
			</div>
			<div class="product-promise">
				<van-tag v-for="(item, index) in productData.promise.split(' *')" :key="index" size="small" type="danger" plain>
					{{ item }}
				</van-tag>
			</div>
			<div class="product-spec">{{ productData.spec }}</div>
		</div>

		<!-- 商品规格参数 -->
		<van-collapse v-model="activeNames">
			<van-collapse-item title="商品参数" name="1">
				<div class="spec-list">
					<div class="spec-item">
						<span class="spec-label">产品名称：</span>
						<span class="spec-value">{{ productData.name }}</span>
					</div>
					<div class="spec-item">
						<span class="spec-label">操作系统：</span>
						<span class="spec-value">{{ productData.os }}</span>
					</div>
					<div class="spec-item">
						<span class="spec-label">内存：</span>
						<span class="spec-value">{{ productData.memory }}</span>
					</div>
					<div class="spec-item">
						<span class="spec-label">分辨率：</span>
						<span class="spec-value">{{ productData.resolution }}</span>
					</div>
					<div class="spec-item">
						<span class="spec-label">显卡：</span>
						<span class="spec-value">{{ productData.video_card }}</span>
					</div>
					<div class="spec-item">
						<span class="spec-label">CPU：</span>
						<span class="spec-value">{{ productData.cpu }}</span>
					</div>
					<div class="spec-item">
						<span class="spec-label">显存：</span>
						<span class="spec-value">{{ productData.video_memory }}</span>
					</div>
					<div class="spec-item">
						<span class="spec-label">分类：</span>
						<span class="spec-value">{{ productData.category }}</span>
					</div>
					<div class="spec-item">
						<span class="spec-label">存储：</span>
						<span class="spec-value">{{ productData.disk }}</span>
					</div>
					<div class="spec-item">
						<span class="spec-label">上架时间：</span>
						<span class="spec-value">{{ formatDate(productData.shelf_time) }}</span>
					</div>
				</div>
			</van-collapse-item>

			<van-collapse-item title="同系列产品" name="3">
				<div class="family-list">
					<van-cell v-for="(item, index) in productData.family.laptopList" :key="index" :title="item.spec" :value="'查看详情'" is-link @click="viewFamilyProduct(item.id)" />
				</div>
			</van-collapse-item>
		</van-collapse>

		<!-- 底部操作栏 -->
		<div class="bottom-bar">
			<div class="bar-item">
				<van-icon name="chat-o" size="24" />
				<span>客服</span>
			</div>
			<div class="bar-item">
				<van-icon name="shop-o" size="24" />
				<span>店铺</span>
			</div>
			<div class="bar-action">
				<van-stepper v-model="count" integer />

				<van-button type="warning" size="large" round @click="onClickAddShopcart">加入购物车</van-button>
			</div>
		</div>
	</div>
</template>

<script>
import { addCartAPI } from '@/api/cart.js';
import { productApi } from '@/api/product.js';
import dayjs from 'dayjs';
export default {
	name: 'ProductDetail',
	data() {
		return {
			count: 1, //
			activeNames: ['1'],
			productData: {
				id: 0,
				family_id: 0,
				title: '',
				subtitle: '',
				price: 0,
				promise: '',
				spec: '',
				name: '',
				os: '',
				memory: '',
				resolution: '',
				video_card: '',
				cpu: '',
				video_memory: '',
				category: '',
				disk: '',
				details: '',
				shelf_time: 0,
				sold_count: 0,
				is_onsale: 0,
				picList: [],
				family: {
					id: 0,
					name: '',
					laptopList: []
				}
			}
		};
	},
	mounted() {
		// 获取路由参数中的商品ID
		const id = this.$route.query.id;
		if (id) {
			this.loadProductDetail(id);
		}
	},
	methods: {
		goBack() {
			// 返回上一页
			this.$router.back();
		},
		loadProductDetail(id) {
			// 调用封装的 API 接口获取商品详情
			productApi
				.getProductDetail(id)
				.then((result) => {
					console.log('商品详情数据:', result);
					this.productData = result.data;
				})
				.catch((error) => {
					console.error('获取商品详情失败:', error);
				});
		},
		viewFamilyProduct(id) {
			// 查看同系列其他产品
			console.log('查看产品ID:', id);
			// 跳转到对应产品的详情页
			this.$router.push({
				path: `/productDetail/${id}`
			});
		},
		formatDate(timestamp) {
			// 使用 dayjs 将时间戳转换为指定格式的日期时间
			return dayjs(timestamp).format('YYYY-MM-DD HH:mm:ss');
		},
		//处理添加购物车
		async onClickAddShopcart() {
			// 1.接口参数，参见接口文档
			let params = {
				product_id: this.productData.id,
				count: this.count
			};
			//2.使用封装后的接口,注意：接口有参数
			let result = await addCartAPI(params);
			showToast(result.msg);
		}
	}
};
</script>

<style scoped>
.product-detail {
	padding-bottom: 60px; /* 为底部操作栏留出空间 */
}

.swipe-image {
	width: 100%;
	height: 300px;
	object-fit: cover;
}

.product-info {
	padding: 16px;
	background-color: #fff;
	margin-bottom: 10px;
}

.product-title {
	font-size: 18px;
	font-weight: bold;
	margin-bottom: 8px;
	color: #333;
}

.product-subtitle {
	font-size: 14px;
	color: #666;
	margin-bottom: 12px;
	line-height: 1.4;
}

.product-price {
	margin-bottom: 12px;
}

.price-symbol {
	font-size: 16px;
	color: #ff4444;
	font-weight: bold;
}

.price-value {
	font-size: 24px;
	color: #ff4444;
	font-weight: bold;
}

.product-promise {
	margin-bottom: 12px;
}

.product-spec {
	font-size: 14px;
	color: #999;
}

.spec-list {
	padding: 10px 0;
}

.spec-item {
	display: flex;
	padding: 8px 0;
	border-bottom: 1px solid #f5f5f5;
}

.spec-label {
	width: 80px;
	font-size: 14px;
	color: #999;
}

.spec-value {
	flex: 1;
	font-size: 14px;
	color: #333;
}

.product-details {
	padding: 10px 0;
}

.product-details img {
	max-width: 100%;
	height: auto;
}

.family-list {
	padding: 10px 0;
}

.bottom-bar {
	position: fixed;
	bottom: 0;
	left: 0;
	right: 0;
	display: flex;
	align-items: center;
	background-color: #fff;
	border-top: 1px solid #f0f0f0;
	padding: 8px 16px;
	z-index: 1000;
}

.bar-item {
	display: flex;
	flex-direction: column;
	align-items: center;
	margin-right: 20px;
	color: #666;
}

.bar-item span {
	font-size: 12px;
	margin-top: 4px;
}

.bar-action {
	flex: 1;
	display: flex;
	gap: 10px;
}

.bar-action .van-button {
	flex: 1;
}
</style>
