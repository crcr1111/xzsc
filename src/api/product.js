import http from '@/utils/request.js';

/**
 * 商品相关 API 封装
 */
export const productApi = {

	// 获取商品列表(分页,检索）
	// 访问 GET /product/page
	// 参数名  参数说明        备注
	// 页号   pageIndex 非必须
	// 页大小 pageSize     非必须
	// 搜索 keyWord           非必须
	// 分类id category_id非必须
	getProductList: (params) => {
		return http.request({
			url: 'product/page',
			method: 'get',
			params
		});
	},

	/**
	 * 获取商品详情
	 * @param {number} id - 商品 ID
	 * @returns {Promise} 返回商品详情数据
	 */
	getProductDetail: (id) => {
		return http.request({
			url: 'product/detail',
			method: 'get',
			params: {
				id
			}
		});
	}
};