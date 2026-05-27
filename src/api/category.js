import http from '@/utils/request.js';

/**
 * 分类相关 API 封装
 */
export const categoryApi = {
  /**
   * 获取分类列表
   * @returns {Promise} 返回分类列表数据
   */
  getCategoryList: () => {
    return http.request({
      url: 'category/list',
      method: 'get'
    });
  }
};