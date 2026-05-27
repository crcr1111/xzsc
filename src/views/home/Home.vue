<template>
	<div>
		<!-- 轮播 -->
		<van-swipe :autoplay="4000">
			<van-swipe-item v-for="item in carouselItems" :key="item.id" @click="goToDetail(item.product_id)">
				<img :src="$APIDomainName + item.img" width="100%" />
			</van-swipe-item>
		</van-swipe>

		<!-- 宫格-首页快捷入口  建议数据不要在模板代码中写死 -->
		<van-grid clickable :icon-size="60" :gutter="0" style="background-color: #ffffff">
			<van-grid-item icon="/images/menu1.png" text="新闻资讯" to="/working"></van-grid-item>
			<van-grid-item icon="/images/menu2.png" text="图片分享" to="/working"></van-grid-item>
			<van-grid-item icon="/images/menu3.png" text="商品购买" to="/product"></van-grid-item>
			<van-grid-item icon="/images/menu4.png" text="留言反馈" to="/working"></van-grid-item>
			<van-grid-item icon="/images/menu5.png" text="视频专区" to="/working"></van-grid-item>
			<van-grid-item icon="/images/menu6.png" text="联系我们" to="/working"></van-grid-item>
		</van-grid>

		<!-- 首页推荐 -->
		<HomeProduct :productList="recommendedItems" title="首页推荐" icon="gift-o" />

		<!-- 最新上架 -->
		<HomeProduct :productList="newArrialItems" title="最新上架" icon="like-o" />

		<!-- 热销单品 -->
		<HomeProduct :productList="topSaleItems" title="热销单品" icon="star-o" />
	</div>
</template>

<script>
//导入封装后的接口
import { getHomeDataAPI } from '@/api/home.js';
import HomeProduct from './components/HomeProduct.vue';

export default {
	components: {
		HomeProduct
	},
	data() {
		return {
			carouselItems: [],
			recommendedItems: [],
			newArrialItems: [],
			topSaleItems: []
		};
	},
	created() {
		//调用接口，获取首页轮播项数据
		getHomeDataAPI()
			.then((result) => {
				console.log(result);
				this.carouselItems = result.data.carouselItems; //轮播数据
				this.recommendedItems = result.data.recommendedItems; //推荐项
				this.newArrialItems = result.data.newArrialItems; //最新上架
				this.topSaleItems = result.data.topSaleItems; //热销单品
			})
			.catch(() => {});
	},
	methods: {
		// 跳转到商品详情页
		goToDetail(id) {
			this.$router.push({
				path: `/productDetail`,
				query: { id: id }
			});
		}
	}
};
</script>

<!-- less为样式预编译的一种语言 -->
<style lang="less" scoped></style>
