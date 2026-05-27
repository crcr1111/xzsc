import http from '@/utils/request.js';

export const couponApi = {
	getProductCoupons: (productId) => {
		return http.request({
			url: 'coupon/product',
			method: 'get',
			params: { product_id: productId }
		});
	},
	getUserCoupons: () => {
		return http.request({
			url: 'coupon/user',
			method: 'get'
		});
	},
	receiveCoupon: (couponId) => {
		return http.request({
			url: 'coupon/receive',
			method: 'post',
			data: { coupon_id: couponId }
		});
	}
};