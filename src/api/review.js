import http from '@/utils/request.js';

export const reviewApi = {
	getReviewList: (params) => {
		return http.request({
			url: 'review/list',
			method: 'get',
			params
		});
	},
	addReview: (params) => {
		return http.request({
			url: 'review/add',
			method: 'post',
			data: params
		});
	}
};
