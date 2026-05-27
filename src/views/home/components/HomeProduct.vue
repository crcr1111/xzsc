<template>
	<!-- 首页商品 -->
	<div class="goods-block">
		<van-cell :title="title" :icon="icon"></van-cell>
		<van-row type="flex" justify="center">
			<van-col span="7" class="goods_item" v-for="(item, i) in productList" :key="i" @click="goToDetail(item.product_id)">
				<van-image :src="$APIDomainName + item.pic"></van-image>
				<div class="van-ellipsis">{{ item.title }}</div>
				<div class="price">￥{{ item.price }}</div>
			</van-col>
		</van-row>
	</div>
</template>

<script>

export default {
	props:{
		productList:{
			type:Array
		},
		title:{
			type:String
		},
		icon:{
			type:String
		}
	}
	,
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
<style lang="less" scoped>
.goods-block {
	background-color: #f7f7f7;

	.van-cell {
		font-size: 16px;
		background-color: #dcdee0;
	}

	.goods_item {
		display: flex;
		flex-direction: column;
		margin: 8px;
		padding: 5px;
		background-color: white;
		border-radius: 10px;
		font-size: 14px;
		.price {
			font-size: 18px;
			color: red;
			font-weight: bold;
			text-align: right;
			padding-right: 10px;
		}
	}
}
</style>
