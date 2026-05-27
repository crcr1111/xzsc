import http from "@/utils/request";
/***** 首页(Home) 模块 *******/
//==============================================
// 获取首页数据，返回轮播数据、推荐商品、新货商品、销售排行数据。
// 访问 GET /index
// 参数名：无
export function getHomeDataAPI()
{      
    return http.request({
        url: "/index",
        method: "get"        
    });
}