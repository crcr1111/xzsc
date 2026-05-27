<template>
	<div class="product-container">
		<!-- 搜索栏 -->
		<div class="search-bar">
			<van-search
				v-model="searchKey"
				placeholder="请输入商品名称"
				show-action
				@search="onSearch"
				@cancel="onSearchCancel"
			/>
		</div>
		<van-row>
			<!-- 左侧分类 -->
			<van-col span="6" class="category-sidebar">
				<van-sticky :offset-top="46">
					<van-sidebar v-model="activeKey">
						<van-sidebar-item 
							v-for="(item, index) in categoryList" 
							:key="item.id"
							:title="item.name" 
							@click="onClickLeftMenus(index, item.id)" 
						/>
					</van-sidebar>
				</van-sticky>
			</van-col>
			
			<!-- 右侧商品列表 -->
			<van-col span="18" class="product-content">
				<!-- 下拉刷新 -->
				<van-pull-refresh v-model="refreshing" @refresh="onRefresh">
					<!-- 上拉加载列表 -->
					<van-list
						v-model="loading"
						:finished="finished"
						finished-text="没有更多了"
						@load="onLoad"
					>
						<!-- 空状态 -->
						<van-empty 
							v-if="productList.length === 0 && !loading" 
							description="暂无商品" 
						/>
						
						<!-- 商品卡片列表 -->
						<van-card
							v-for="item in productList"
							:key="item.id"
							:price="item.price"
							:desc="item.spec"
							:title="item.title"
							:thumb="getImageUrl(item.pic)"
							@click="onDetail(item.id)"
						/>
					</van-list>
				</van-pull-refresh>
			</van-col>
		</van-row>
	</div>
</template>

<script>
import { productApi } from '@/api/product.js';
import { categoryApi } from '@/api/category.js';

export default {
	name: 'ProductList',
	data() {
		return {
			productList: [],       // 当前分类商品列表
			categoryList: [],      // 分类列表
			category_id: null,     // 当前选中分类ID
			activeKey: 0,          // 侧边栏选中索引
			loading: false,        // 加载状态
			finished: false,       // 是否已加载全部
			refreshing: false,     // 是否正在刷新
			pageIndex: 1,          // 当前页码
			pageSize: 10,          // 每页数量
			pageTotal: 0,          // 总页数
			searchKey: ''          // 搜索关键字
		};
	},

	async created() {
		try {
			// 获取分类列表
			const categoryResult = await categoryApi.getCategoryList();
			this.categoryList = categoryResult.data || [];
			
			// 处理分类列表为空的情况
			if (this.categoryList.length === 0) {
				return;
			}
			
			// 默认选中第一个分类
			this.category_id = this.categoryList[0].id;
			await this.getProductList();
			
		} catch (error) {
			console.error('加载分类失败:', error);
		}
	},

	methods: {
		// 获取图片完整路径
		getImageUrl(imgPath) {
			return `${this.$APIDomainName}${imgPath}`;
		},

		// 获取当前分类的商品列表
		async getProductList(isRefresh = false) {
			try {
				// 如果是刷新，重置加载状态
				if (isRefresh) {
					this.loading = true;
				}
				
				const params = {
					pageIndex: this.pageIndex,
					pageSize: this.pageSize
				};
				// 有搜索关键字时，搜索全部商品，不限制分类
				if (this.searchKey) {
					params.keyWord = this.searchKey;
				} else {
					params.category_id = this.category_id;
				}
				const result = await productApi.getProductList(params);
				
				// 保存分页信息
				this.pageTotal = result.pageTotal || 0;
				
				if (isRefresh) {
					// 刷新：替换列表
					this.productList = result.data || [];
				} else {
					// 加载更多：追加列表
					this.productList = [...this.productList, ...(result.data || [])];
				}
				
				// 判断是否已加载全部
				this.finished = this.pageIndex >= this.pageTotal;
				
			} catch (error) {
				console.error('加载商品列表失败:', error);
			} finally {
				this.loading = false;
				this.refreshing = false;
			}
		},

		// 下拉刷新
		async onRefresh() {
			this.pageIndex = 1;
			this.finished = false;
			await this.getProductList(true);
		},

		// 上拉加载更多
		async onLoad() {
			if (this.finished || this.loading) return;
			
			this.pageIndex++;
			await this.getProductList();
		},

		// 点击左侧菜单
		async onClickLeftMenus(index, category_id) {
			// 避免重复点击
			if (this.category_id === category_id) return;
			
			this.activeKey = index;
			this.category_id = category_id;
			
			// 重置分页状态
			this.pageIndex = 1;
			this.finished = false;
			this.productList = [];
			
			await this.getProductList();
		},

		// 搜索
		async onSearch() {
			this.pageIndex = 1;
			this.finished = false;
			this.productList = [];
			await this.getProductList();
		},

		// 取消搜索
		async onSearchCancel() {
			this.searchKey = '';
			this.pageIndex = 1;
			this.finished = false;
			this.productList = [];
			await this.getProductList();
		},

		// 跳转到商品详情
		onDetail(id) {
			this.$router.push({
				name: 'productDetail',
				query: { id }
			});
		}
	}
};
</script>

<style lang="less" scoped>
.product-container {
	height: calc(100vh - 46px);
	display: flex;
	flex-direction: column;
}

.search-bar {
	padding: 8px;
	background-color: #fff;
	border-bottom: 1px solid #f0f0f0;
}

.category-sidebar {
	height: 100%;
	background-color: #f5f5f5;
}

.product-content {
	height: 100%;
	overflow-y: auto;
	background-color: #fff;
}

.van-sidebar {
	width: 100%;
	height: 100%;
}

.van-sidebar-item {
	padding: 12px 8px;
	font-size: 14px;
}

.van-card {
	font-size: 14px;
	margin: 8px;
	border-radius: 8px;
	
	.van-card__content {
		justify-content: space-between;
		
		.van-card__price {
			color: #f44;
			font-weight: bold;
		}
	}
}
</style>