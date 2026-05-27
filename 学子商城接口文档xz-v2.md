---
title: xz-v2 v1.0.0
language_tabs:
  - shell: Shell
  - http: HTTP
  - javascript: JavaScript
  - ruby: Ruby
  - python: Python
  - php: PHP
  - java: Java
  - go: Go
toc_footers: []
includes: []
search: true
highlight_theme: darkula
headingLevel: 2

---

# xz-v2

> v1.0.0

学子商城项目的后端接口

# 购物车

## POST /cart/add

POST /cart/add

添加购物车

> Body 请求参数

```yaml
type: object
properties:
  product_id:
    type: string
    description: 商品id
    example: "12"
  count:
    type: string
    description: 数量
    example: "2"
required:
  - product_id
  - count

```

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|authorization|header|string|true|用户Token|
|body|body|object|false|none|
|» product_id|body|string|true|商品id|
|» count|body|string|true|数量|

> 返回示例

> 成功

```json
{
  "code": 1,
  "msg": "添加成功 "
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|成功|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|说明|
|---|---|---|---|---|
|» code|integer|true|none|1 - 请求成功  401 -需要token认证   -1 -请求失败 ，失败信息参见msg|
|» msg|string|true|none|none|

## GET /cart/updatecount?id=3&count=5

GET /cart/updatecount

修改购物车项购买数量

> Body 请求参数

```yaml
type: object
properties: {}

```

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|id|query|string|true|项流水号|
|count|query|string|true|数量|
|authorization|header|string|true|用户Token|
|body|body|object|false|none|

> 返回示例

> 成功

```json
{
  "code": 1,
  "msg": "更新成功"
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|成功|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|说明|
|---|---|---|---|---|
|» code|integer|true|none|1 - 请求成功  401 -需要token认证   -1 -请求失败 ，失败信息参见msg|
|» msg|string|true|none|none|

## GET /cart/list

GET /cart/list

获取当前用户购物车列表的所有记录

> Body 请求参数

```yaml
type: object
properties: {}

```

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|authorization|header|string|true|用户Token|
|body|body|object|false|none|

> 返回示例

> 成功

```json
{
  "code": 1,
  "msg": "购物车查询成功",
  "data": [
    {
      "id": 1,
      "product_id": 1,
      "name": "AppleMacBook Air",
      "title": "Apple MacBook Air 13.3英寸笔记本 银色(Core i5 处理器/8GB内存/128GB SSD闪存 MMGF2CH/A)",
      "spec": "双核i5/8GB内存/128GB闪存",
      "price": 6988,
      "count": 1,
      "pic": "img/product/md/57b12a31N8f4f75a3.jpg"
    },
    {
      "id": 2,
      "product_id": 2,
      "name": "AppleMacBook Air",
      "title": "Apple MacBook Air 13.3英寸笔记本 银色(Core i5 处理器/8GB内存/256GB SSD闪存 MMGG2CH/A)",
      "spec": "双核i5/8GB内存/256GB闪存",
      "price": 8268,
      "count": 2,
      "pic": "img/product/md/57b12a31N8f4f75a3.jpg"
    }
  ]
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|成功|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|说明|
|---|---|---|---|---|
|» code|integer|true|none|1 - 请求成功  401 -需要token认证   -1 -请求失败 ，失败信息参见msg|
|» msg|string|true|none|none|
|» data|[object]|true|none|none|
|»» id|integer|true|none|none|
|»» product_id|integer|true|none|none|
|»» name|string|true|none|none|
|»» title|string|true|none|none|
|»» spec|string|true|none|none|
|»» price|integer|true|none|none|
|»» count|integer|true|none|none|
|»» pic|string|true|none|none|

## GET /cart/updatechecked?id=3&is_checked=0

GET /cart/updatechecked

购物车项修改是否勾选值

> Body 请求参数

```yaml
type: object
properties: {}

```

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|id|query|string|true|项编号|
|is_checked|query|string|true|是否勾选值|
|authorization|header|string|true|none|
|body|body|object|false|none|

> 返回示例

> 成功

```json
{
  "code": 1,
  "msg": "更新成功"
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|成功|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|说明|
|---|---|---|---|---|
|» code|integer|true|none|1 - 请求成功  401 -需要token认证   -1 -请求失败 ，失败信息参见msg|
|» msg|string|true|none|none|

## GET /cart/delete?ids=5,6,7

GET /cart/delete

删除购物车

> Body 请求参数

```yaml
type: object
properties: {}

```

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|ids|query|string|true|要删除的购物车项编号(流水号)，多个编号，用","分割"|
|authorization|header|string|true|用户Token|
|body|body|object|false|none|

> 返回示例

> 成功

```json
{
  "code": 1,
  "msg": "删除成功 ：ids=5,6,7"
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|成功|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|说明|
|---|---|---|---|---|
|» code|integer|true|none|1 - 请求成功  401 -需要token认证   -1 -请求失败 ，失败信息参见msg|
|» msg|string|true|none|none|

## GET /cart/listchecked

GET /cart/listchecked

获取当前用户购物车列表所有勾选商品记录

> Body 请求参数

```yaml
type: object
properties: {}

```

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|authorization|header|string|true|用户Token|
|body|body|object|false|none|

> 返回示例

> 成功

```json
{
  "code": 1,
  "msg": "购物车查询成功",
  "data": [
    {
      "id": 1,
      "user_id": 1,
      "product_id": 1,
      "count": 1,
      "name": "AppleMacBook Air",
      "title": "Apple MacBook Air 13.3英寸笔记本 银色(Core i5 处理器/8GB内存/128GB SSD闪存 MMGF2CH/A)",
      "price": 6988,
      "pic": "img/product/md/57b12a31N8f4f75a3.jpg",
      "spec": "双核i5/8GB内存/128GB闪存",
      "is_checked": 1
    },
    {
      "id": 2,
      "user_id": 1,
      "product_id": 2,
      "count": 2,
      "name": "AppleMacBook Air",
      "title": "Apple MacBook Air 13.3英寸笔记本 银色(Core i5 处理器/8GB内存/256GB SSD闪存 MMGG2CH/A)",
      "price": 8268,
      "pic": "img/product/md/57b12a31N8f4f75a3.jpg",
      "spec": "双核i5/8GB内存/256GB闪存",
      "is_checked": 1
    },
    {
      "id": 4,
      "user_id": 1,
      "product_id": 13,
      "count": 2,
      "name": "华硕(ASUS)13.3英寸RX310UQ金属超极本 学生 商务",
      "title": "华硕(ASUS)13.3英寸RX310UQ金属超极本 学生 商务手提轻薄便携超薄笔记本电脑 玫瑰金 13.3英寸I3-7100U/4G/128G固态",
      "price": 4299,
      "pic": "img/product/md/57b12a31N8f4f75a3.jpg",
      "spec": "13.3英寸I3-7100U/4G/128G固态",
      "is_checked": 1
    }
  ]
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|成功|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|说明|
|---|---|---|---|---|
|» code|integer|true|none|1 - 请求成功  401 -需要token认证   -1 -请求失败 ，失败信息参见msg|
|» msg|string|true|none|none|
|» data|[object]|true|none|none|
|»» id|integer|true|none|none|
|»» user_id|integer|true|none|none|
|»» product_id|integer|true|none|none|
|»» count|integer|true|none|none|
|»» name|string|true|none|none|
|»» title|string|true|none|none|
|»» price|integer|true|none|none|
|»» pic|string|true|none|none|
|»» spec|string|true|none|none|
|»» is_checked|integer|true|none|none|

# 商品

## GET /product/page

GET /product/page

获取商品列表(分页,检索）

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|pageIndex|query|string|false|页码，默认是1|
|pageSize|query|string|false|页大小，默认是很大的整数|
|keyWord|query|string|false|搜索关键字，默认是""|
|category_id|query|string|false|分类id|

> 返回示例

> 成功

```json
{
  "code": 1,
  "msg": "获取成功",
  "recordTotal": 46,
  "pageIndex": 1,
  "pageSize": 10,
  "pageTotal": 5,
  "data": [
    {
      "id": 1,
      "family_id": 1,
      "title": "Apple MacBook Air 13.3英寸笔记本 银色(Core i5 处理器/8GB内存/128GB SSD闪存 MMGF2CH/A)",
      "subtitle": "5月焕新季，领券买新机！神券满6000减600！一体成型金属机身，纤薄轻巧，长达12小时续航",
      "price": 6988,
      "promise": "*退货补运费 *30天无忧退货 *48小时快速退款 *72小时发货",
      "spec": "双核i5/8GB内存/128GB闪存",
      "name": "AppleMacBook Air",
      "os": "MacOS",
      "memory": "8G",
      "resolution": "1920*1080",
      "video_card": "集成显卡",
      "cpu": "Intel i5低功耗版",
      "video_memory": "其它",
      "category": "轻薄本",
      "disk": "128G固态",
      "details": "<div class=\"content_tpl\"> <div class=\"formwork\">   <div class=\"formwork_img\"><br></div><div class=\"formwork_img\">    <img alt=\"\" class=\"\" src=\"img/product/detail/57b15612N81dc489d.jpg\">   </div>  </div>  <div class=\"formwork\">   <div class=\"formwork_img\">    <img alt=\"\" class=\"\" src=\"//img20.360buyimg.com/vc/jfs/t2683/60/4222930118/169462/233c7678/57b15616N1e285f09.jpg\">   </div>  </div>  <div class=\"formwork\">   <div class=\"formwork_text\">    技术规格请前往 www.apple.com/cn/macbook-air/specs.html 查看完整内容。</div></div></div>",
      "shelf_time": 150123456789,
      "sold_count": 2968,
      "is_onsale": 1,
      "pic": "img/product/md/57b12a31N8f4f75a3.jpg"
    },
    {
      "id": 2,
      "family_id": 1,
      "title": "Apple MacBook Air 13.3英寸笔记本 银色(Core i5 处理器/8GB内存/256GB SSD闪存 MMGG2CH/A)",
      "subtitle": "5月焕新季，领券买新机！神券满8000减800！一体成型金属机身，纤薄轻巧，长达12小时续航",
      "price": 8268,
      "promise": "*退货补运费 *30天无忧退货 *48小时快速退款 *72小时发货",
      "spec": "双核i5/8GB内存/256GB闪存",
      "name": "AppleMacBook Air",
      "os": "MacOS",
      "memory": "8G",
      "resolution": "1920*1080",
      "video_card": "集成显卡",
      "cpu": "Intel i5低功耗版",
      "video_memory": "其它",
      "category": "轻薄本",
      "disk": "256G固态",
      "details": "<div class=\"content_tpl\"> <div class=\"formwork\">   <div class=\"formwork_img\"><br></div><div class=\"formwork_img\">    <img alt=\"\" class=\"\" src=\"img/product/detail/57b15612N81dc489d.jpg\">   </div>  </div>  <div class=\"formwork\">   <div class=\"formwork_img\">    <img alt=\"\" class=\"\" src=\"//img20.360buyimg.com/vc/jfs/t2683/60/4222930118/169462/233c7678/57b15616N1e285f09.jpg\">   </div>  </div>  <div class=\"formwork\">   <div class=\"formwork_text\">    技术规格请前往 www.apple.com/cn/macbook-air/specs.html 查看完整内容。</div></div></div>",
      "shelf_time": 150223456789,
      "sold_count": 1922,
      "is_onsale": 0,
      "pic": "img/product/md/57b12a31N8f4f75a3.jpg"
    },
    {
      "id": 3,
      "family_id": 1,
      "title": "Apple MacBook Air 13.3英寸笔记本电脑 银色(Core i7 处理器/8GB内存/128GB SSD闪存 Z0TA0002L)",
      "subtitle": "i7处理器在此！依旧纤薄轻盈，续航持久，能胜任更多高强度工作，办公利器！",
      "price": 7488,
      "promise": "*退货补运费 *30天无忧退货 *48小时快速退款 *72小时发货",
      "spec": "定制款：双核i7/8G内存/128G闪存",
      "name": "AppleMacBook Air",
      "os": "MacOS",
      "memory": "8G",
      "resolution": "1920*1080",
      "video_card": "集成显卡",
      "cpu": "Intel i7低功耗版",
      "video_memory": "其它",
      "category": "轻薄本",
      "disk": "128G固态",
      "details": "<div class=\"content_tpl\"><div class=\"formwork\"><div class=\"formwork_img\"><img class=\"\" src=\"//img20.360buyimg.com/vc/jfs/t3034/151/748569500/226790/d6cd86a2/57b15612N81dc489d.jpg\"></div></div><div class=\"formwork\"><div class=\"formwork_img\"><img class=\"\" src=\"//img20.360buyimg.com/vc/jfs/t2683/60/4222930118/169462/233c7678/57b15616N1e285f09.jpg\"></div></div><div class=\"formwork\"><div class=\"formwork_text\">技术规格 请前往 www.apple.com/cn/macbook-air/specs.html 查看完整内容。</div></div></div>",
      "shelf_time": 150323456789,
      "sold_count": 733,
      "is_onsale": 0,
      "pic": "img/product/md/57b12a31N8f4f75a3.jpg"
    },
    {
      "id": 4,
      "family_id": 1,
      "title": "Apple MacBook Air 13.3英寸笔记本电脑 银色(Core i7 处理器/8GB内存/256GB SSD闪存 Z0TA0002L)",
      "subtitle": "i7处理器在此！依旧纤薄轻盈，续航持久，能胜任更多高强度工作，办公利器！",
      "price": 7888,
      "promise": "*退货补运费 *30天无忧退货 *48小时快速退款 *72小时发货",
      "spec": "定制款：双核i7/8G内存/256G闪存",
      "name": "AppleMacBook Air",
      "os": "MacOS",
      "memory": "8G",
      "resolution": "1920*1080",
      "video_card": "集成显卡",
      "cpu": "Intel i7低功耗版",
      "video_memory": "其它",
      "category": "轻薄本",
      "disk": "256G固态",
      "details": "<div class=\"content_tpl\"><div class=\"formwork\"><div class=\"formwork_img\"><img class=\"\" src=\"//img20.360buyimg.com/vc/jfs/t3034/151/748569500/226790/d6cd86a2/57b15612N81dc489d.jpg\"></div></div><div class=\"formwork\"><div class=\"formwork_img\"><img class=\"\" src=\"//img20.360buyimg.com/vc/jfs/t2683/60/4222930118/169462/233c7678/57b15616N1e285f09.jpg\"></div></div><div class=\"formwork\"><div class=\"formwork_text\">技术规格 请前往 www.apple.com/cn/macbook-air/specs.html 查看完整内容。</div></div></div>",
      "shelf_time": 150323456789,
      "sold_count": 105,
      "is_onsale": 0,
      "pic": "img/product/md/57b12a31N8f4f75a3.jpg"
    },
    {
      "id": 5,
      "family_id": 2,
      "title": "小米(MI)Air 13.3英寸全金属超轻薄笔记本(i5-6200U 8G 256G PCIE固态 940MX独显 FHD WIN10)银",
      "subtitle": "【i5 独立显卡】全高清窄边框 8G内存 256G固态硬盘 支持SSD硬盘扩容 薄至14.8mm 轻至1.28kg！AKG扬声器！",
      "price": 4999,
      "promise": "*退货补运费 *30天无忧退货 *48小时快速退款 *72小时发货",
      "spec": "【13.3英寸】I5-6200U 8G 256G",
      "name": "小米Air",
      "os": "Windows 10",
      "memory": "8G",
      "resolution": "全高清屏(1920*1080)",
      "video_card": "入门级游戏独立显卡",
      "cpu": "Intel i5低功耗版",
      "video_memory": "1G",
      "category": "轻薄本",
      "disk": "256G固态",
      "details": "<div class=\"content_tpl\"><div class=\"formwork\"><div class=\"formwork_img\"><img class=\"\" src=\"img/product/detail/5886e317Nbc52a580.jpg\"></div></div><div class=\"formwork\"><div class=\"formwork_img\"><img class=\"\" src=\"img/product/detail/586f747eNfdc5f737.jpg\"></div></div><div class=\"formwork\"><div class=\"formwork_img\"><img class=\"\" src=\"img/product/detail/586f7483N695168a2.jpg\"></div></div><div class=\"formwork\"><div class=\"formwork_img\"><img class=\"\" src=\"img/product/detail/586f7486Nf809b915.jpg\"></div></div><div class=\"formwork\"><div class=\"formwork_img\"><img class=\"\" src=\"img/product/detail/586f748bN28dbcbb2.jpg\"></div></div><div class=\"formwork\"><div class=\"formwork_img\"><img class=\"\" src=\"img/product/detail/586f748fNd2861229.jpg\"></div></div><div class=\"formwork\"><div class=\"formwork_img\"><img class=\"\" src=\"img/product/detail/586f7493N5a3758af.jpg\"></div></div><div class=\"formwork\"><div class=\"formwork_img\"><img class=\"\" src=\"img/product/detail/586f7497N20aac53e.jpg\"></div></div><div class=\"formwork\"><div clas",
      "shelf_time": 154123456789,
      "sold_count": 1527,
      "is_onsale": 1,
      "pic": "img/product/md/57e3b072N661cd00d.jpg"
    },
    {
      "id": 6,
      "family_id": 2,
      "title": "小米(MI)Air 12.5英寸全金属超轻薄笔记本(Core M-7Y30 4G 128G固态硬盘 全高清屏 背光键盘 Win10)银",
      "subtitle": "【FHD窄边框】第七代处理器 128G SSD支持M.2接口SSD硬盘扩容 薄至12.9mm 轻至1.07kg！AKG扬声器！",
      "price": 3599,
      "promise": "*退货补运费 *30天无忧退货 *48小时快速退款 *72小时发货",
      "spec": "【12.5银色】 M-7Y30 4G 128G",
      "name": "小米Air",
      "os": "Windows 10",
      "memory": "4G",
      "resolution": "全高清屏(1920*1080)",
      "video_card": "集成显卡",
      "cpu": "Intel CoreM",
      "video_memory": "其它",
      "category": "轻薄本",
      "disk": "128G固态",
      "details": "<div class=\"content_tpl\"><div class=\"formwork\"><div class=\"formwork_img\"><img class=\"\" src=\"img/product/detail/5886e317Nbc52a580.jpg\"></div></div><div class=\"formwork\"><div class=\"formwork_img\"><img class=\"\" src=\"img/product/detail/586f747eNfdc5f737.jpg\"></div></div><div class=\"formwork\"><div class=\"formwork_img\"><img class=\"\" src=\"img/product/detail/586f7483N695168a2.jpg\"></div></div><div class=\"formwork\"><div class=\"formwork_img\"><img class=\"\" src=\"img/product/detail/586f7486Nf809b915.jpg\"></div></div><div class=\"formwork\"><div class=\"formwork_img\"><img class=\"\" src=\"img/product/detail/586f748bN28dbcbb2.jpg\"></div></div><div class=\"formwork\"><div class=\"formwork_img\"><img class=\"\" src=\"img/product/detail/586f748fNd2861229.jpg\"></div></div><div class=\"formwork\"><div class=\"formwork_img\"><img class=\"\" src=\"img/product/detail/586f7493N5a3758af.jpg\"></div></div><div class=\"formwork\"><div class=\"formwork_img\"><img class=\"\" src=\"img/product/detail/586f7497N20aac53e.jpg\"></div></div><div class=\"formwork\"><div clas",
      "shelf_time": 153123456789,
      "sold_count": 115,
      "is_onsale": 0,
      "pic": "img/product/md/57e3b072N661cd00d.jpg"
    },
    {
      "id": 7,
      "family_id": 2,
      "title": "小米(MI)Air 12.5英寸全金属超轻薄笔记本(Core M-7Y30 4G 128G固态硬盘 全高清屏 背光键盘 Win10)金",
      "subtitle": "【FHD窄边框】第七代处理器 128G SSD支持M.2接口SSD硬盘扩容 薄至12.9mm 轻至1.07kg！AKG扬声器！",
      "price": 3599,
      "promise": "*退货补运费 *30天无忧退货 *48小时快速退款 *72小时发货",
      "spec": "【12.5金色】 M-7Y30 4G 128G",
      "name": "小米Air",
      "os": "Windows 10",
      "memory": "4G",
      "resolution": "全高清屏(1920*1080)",
      "video_card": "集成显卡",
      "cpu": "Intel CoreM",
      "video_memory": "其它",
      "category": "轻薄本",
      "disk": "128G固态",
      "details": "<div class=\"content_tpl\"><div class=\"formwork\"><div class=\"formwork_img\"><img class=\"\" src=\"img/product/detail/5886e317Nbc52a580.jpg\"></div></div><div class=\"formwork\"><div class=\"formwork_img\"><img class=\"\" src=\"img/product/detail/586f747eNfdc5f737.jpg\"></div></div><div class=\"formwork\"><div class=\"formwork_img\"><img class=\"\" src=\"img/product/detail/586f7483N695168a2.jpg\"></div></div><div class=\"formwork\"><div class=\"formwork_img\"><img class=\"\" src=\"img/product/detail/586f7486Nf809b915.jpg\"></div></div><div class=\"formwork\"><div class=\"formwork_img\"><img class=\"\" src=\"img/product/detail/586f748bN28dbcbb2.jpg\"></div></div><div class=\"formwork\"><div class=\"formwork_img\"><img class=\"\" src=\"img/product/detail/586f748fNd2861229.jpg\"></div></div><div class=\"formwork\"><div class=\"formwork_img\"><img class=\"\" src=\"img/product/detail/586f7493N5a3758af.jpg\"></div></div><div class=\"formwork\"><div class=\"formwork_img\"><img class=\"\" src=\"img/product/detail/586f7497N20aac53e.jpg\"></div></div><div class=\"formwork\"><div clas",
      "shelf_time": 156123456789,
      "sold_count": 812,
      "is_onsale": 1,
      "pic": "img/product/md/57e3b072N661cd00d.jpg"
    },
    {
      "id": 8,
      "family_id": 2,
      "title": "小米(MI)Air 12.5英寸全金属超轻薄笔记本(Core M-6Y30 4G 128G SSD固态硬盘 全高清屏 WIN10) 银",
      "subtitle": "【FHD窄边框】库存紧张 128G固态硬盘 支持M.2接口SSD硬盘扩容 薄至12.9mm 轻至1.07kg！",
      "price": 3499,
      "promise": " *退货补运费 *30天无忧退货 *48小时快速退款 *72小时发货",
      "spec": "【12.5英寸】M-6Y30 4G 128G",
      "name": "小米Air",
      "os": "Windows 10",
      "memory": "4G",
      "resolution": "全高清屏(1920*1080)",
      "video_card": "集成显卡",
      "cpu": "Intel CoreM",
      "video_memory": "其它",
      "category": "轻薄本",
      "disk": "128G固态",
      "details": "<div class=\"content_tpl\"><div class=\"formwork\"><div class=\"formwork_img\"><img class=\"\" src=\"img/product/detail/5886e317Nbc52a580.jpg\"></div></div><div class=\"formwork\"><div class=\"formwork_img\"><img class=\"\" src=\"img/product/detail/586f747eNfdc5f737.jpg\"></div></div><div class=\"formwork\"><div class=\"formwork_img\"><img class=\"\" src=\"img/product/detail/586f7483N695168a2.jpg\"></div></div><div class=\"formwork\"><div class=\"formwork_img\"><img class=\"\" src=\"img/product/detail/586f7486Nf809b915.jpg\"></div></div><div class=\"formwork\"><div class=\"formwork_img\"><img class=\"\" src=\"img/product/detail/586f748bN28dbcbb2.jpg\"></div></div><div class=\"formwork\"><div class=\"formwork_img\"><img class=\"\" src=\"img/product/detail/586f748fNd2861229.jpg\"></div></div><div class=\"formwork\"><div class=\"formwork_img\"><img class=\"\" src=\"img/product/detail/586f7493N5a3758af.jpg\"></div></div><div class=\"formwork\"><div class=\"formwork_img\"><img class=\"\" src=\"img/product/detail/586f7497N20aac53e.jpg\"></div></div><div class=\"formwork\"><div clas",
      "shelf_time": 157123456789,
      "sold_count": 1081,
      "is_onsale": 0,
      "pic": "img/product/md/57e3b072N661cd00d.jpg"
    },
    {
      "id": 9,
      "family_id": 3,
      "title": "联想(ThinkPad)轻薄系列E480c(20H3A00GCD)14英寸笔记本(i3-6006U 4G 500G 2G独显 Win10)黑色",
      "subtitle": "2017年经典款新！精致小黑！22.3mm轻薄体验，180度开合灵活耐用，高效稳健办公最长可达5小时！",
      "price": 3499,
      "promise": " *退货补运费 *30天无忧退货 *48小时快速退款",
      "spec": "【E480C-2017新】i3 4G 500G独显",
      "name": "ThinkPadE480c",
      "os": "Windows10",
      "memory": "4G",
      "resolution": "标准屏(1366×768)",
      "video_card": "入门级游戏独立显卡",
      "cpu": "Intel i3",
      "video_memory": "2G",
      "category": "常规笔记本",
      "disk": "500G",
      "details": "<div class=\"content_tpl\"><div class=\"formwork\"><div class=\"formwork_img\"><img class=\"\" src=\"img/product/detail/58745160N7de01df6.jpg\"></div></div></div>",
      "shelf_time": 150423456789,
      "sold_count": 1461,
      "is_onsale": 1,
      "pic": "img/product/md/584b5678Nbc9f1e70.jpg"
    },
    {
      "id": 10,
      "family_id": 3,
      "title": "联想(ThinkPad)轻薄系列E480c(20H3A000CD)14英寸笔记本(i5-6200U 4G 500G 2G独显 Win10)黑色",
      "subtitle": "2017年经典款新！精致小黑！22.3mm轻薄体验，180度开合灵活耐用，高效稳健办公最长可达5小时！",
      "price": 4499,
      "promise": " *退货补运费 *30天无忧退货 *48小时快速退款",
      "spec": "【E480C-2017新】i5 4G 500G",
      "name": "ThinkPadE480c",
      "os": "Windows10",
      "memory": "4G",
      "resolution": "标准屏(1366×768)",
      "video_card": "入门级游戏独立显卡",
      "cpu": "Intel i5低功耗版",
      "video_memory": "2G",
      "category": "常规笔记本",
      "disk": "500G",
      "details": "<div class=\"content_tpl\"><div class=\"formwork\"><div class=\"formwork_img\"><img class=\"\" src=\"img/product/detail/58745160N7de01df6.jpg\"></div></div></div>",
      "shelf_time": 151423456789,
      "sold_count": 733,
      "is_onsale": 0,
      "pic": "img/product/md/584b5678Nbc9f1e70.jpg"
    }
  ]
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|成功|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|说明|
|---|---|---|---|---|
|» code|integer|true|none|1成功  -1失败|
|» msg|string|true|none|none|
|» recordTotal|integer|true|none|none|
|» pageIndex|integer|true|none|none|
|» pageSize|integer|true|none|none|
|» pageTotal|integer|true|none|none|
|» data|[object]|true|none|none|
|»» id|integer|true|none|none|
|»» family_id|integer|true|none|none|
|»» title|string|true|none|none|
|»» subtitle|string|true|none|none|
|»» price|integer|true|none|none|
|»» promise|string|true|none|none|
|»» spec|string|true|none|none|
|»» name|string|true|none|none|
|»» os|string|true|none|none|
|»» memory|string|true|none|none|
|»» resolution|string|true|none|none|
|»» video_card|string|true|none|none|
|»» cpu|string|true|none|none|
|»» video_memory|string|true|none|none|
|»» category|string|true|none|none|
|»» disk|string|true|none|none|
|»» details|string|true|none|none|
|»» shelf_time|integer|true|none|none|
|»» sold_count|integer|true|none|none|
|»» is_onsale|integer|true|none|none|
|»» pic|string|true|none|none|

## GET /product/delete

GET /product/delete

删除单个商品

> Body 请求参数

```yaml
type: object
properties: {}

```

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|id|query|string|true|商品id|
|authorization|header|string|true|用户Token|
|body|body|object|false|none|

> 返回示例

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|成功|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|说明|
|---|---|---|---|---|
|» code|integer|true|none|1 - 请求成功  401 -需要token认证   -1 -请求失败 ，失败信息参见msg|
|» msg|string|true|none|none|

## GET /product/detail?id=1

GET /product/detail

根据商品编号获取对应的商品详情

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|id|query|string|true|商品id|

> 返回示例

> 成功

```json
{
  "code": 1,
  "msg": "获取成功",
  "data": {
    "id": 1,
    "family_id": 1,
    "title": "Apple MacBook Air 13.3英寸笔记本 银色(Core i5 处理器/8GB内存/128GB SSD闪存 MMGF2CH/A)",
    "subtitle": "5月焕新季，领券买新机！神券满6000减600！一体成型金属机身，纤薄轻巧，长达12小时续航",
    "price": 6988,
    "promise": "*退货补运费 *30天无忧退货 *48小时快速退款 *72小时发货",
    "spec": "双核i5/8GB内存/128GB闪存",
    "name": "AppleMacBook Air",
    "os": "MacOS",
    "memory": "8G",
    "resolution": "1920*1080",
    "video_card": "集成显卡",
    "cpu": "Intel i5低功耗版",
    "video_memory": "其它",
    "category": "轻薄本",
    "disk": "128G固态",
    "details": "<div class=\"content_tpl\"> <div class=\"formwork\">   <div class=\"formwork_img\"><br></div><div class=\"formwork_img\">    <img alt=\"\" class=\"\" src=\"img/product/detail/57b15612N81dc489d.jpg\">   </div>  </div>  <div class=\"formwork\">   <div class=\"formwork_img\">    <img alt=\"\" class=\"\" src=\"//img20.360buyimg.com/vc/jfs/t2683/60/4222930118/169462/233c7678/57b15616N1e285f09.jpg\">   </div>  </div>  <div class=\"formwork\">   <div class=\"formwork_text\">    技术规格请前往 www.apple.com/cn/macbook-air/specs.html 查看完整内容。</div></div></div>",
    "shelf_time": 150123456789,
    "sold_count": 2968,
    "is_onsale": 1,
    "picList": [
      {
        "id": 1,
        "laptop_id": 1,
        "sm": "img/product/sm/57b12a31N8f4f75a3.jpg",
        "md": "img/product/md/57b12a31N8f4f75a3.jpg",
        "lg": "img/product/lg/57b12a31N8f4f75a3.jpg"
      },
      {
        "id": 2,
        "laptop_id": 1,
        "sm": "img/product/sm/57ad359dNd4a6f130.jpg",
        "md": "img/product/md/57ad359dNd4a6f130.jpg",
        "lg": "img/product/lg/57ad359dNd4a6f130.jpg"
      },
      {
        "id": 3,
        "laptop_id": 1,
        "sm": "img/product/sm/57ad8846N64ac3c79.jpg",
        "md": "img/product/md/57ad8846N64ac3c79.jpg",
        "lg": "img/product/lg/57ad8846N64ac3c79.jpg"
      }
    ],
    "family": {
      "id": 1,
      "name": "AppleMacBookAir",
      "laptopList": [
        {
          "id": 1,
          "spec": "双核i5/8GB内存/128GB闪存"
        },
        {
          "id": 2,
          "spec": "双核i5/8GB内存/256GB闪存"
        },
        {
          "id": 3,
          "spec": "定制款：双核i7/8G内存/128G闪存"
        },
        {
          "id": 4,
          "spec": "定制款：双核i7/8G内存/256G闪存"
        }
      ]
    }
  }
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|成功|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|说明|
|---|---|---|---|---|
|» code|integer|true|none|1 - 请求成功   -1 -请求失败 ，失败信息参见msg|
|» msg|string|true|none|none|
|» data|object|true|none|none|
|»» id|integer|true|none|none|
|»» family_id|integer|true|none|none|
|»» title|string|true|none|none|
|»» subtitle|string|true|none|none|
|»» price|integer|true|none|none|
|»» promise|string|true|none|none|
|»» spec|string|true|none|none|
|»» name|string|true|none|none|
|»» os|string|true|none|none|
|»» memory|string|true|none|none|
|»» resolution|string|true|none|none|
|»» video_card|string|true|none|none|
|»» cpu|string|true|none|none|
|»» video_memory|string|true|none|none|
|»» category|string|true|none|none|
|»» disk|string|true|none|none|
|»» details|string|true|none|none|
|»» shelf_time|integer|true|none|none|
|»» sold_count|integer|true|none|none|
|»» is_onsale|integer|true|none|none|
|»» picList|[object]|true|none|none|
|»»» id|integer|true|none|none|
|»»» laptop_id|integer|true|none|none|
|»»» sm|string|true|none|none|
|»»» md|string|true|none|none|
|»»» lg|string|true|none|none|
|»» family|object|true|none|none|
|»»» id|integer|true|none|none|
|»»» name|string|true|none|none|
|»»» laptopList|[object]|true|none|none|
|»»»» id|integer|true|none|none|
|»»»» spec|string|true|none|none|

## POST /product/update

POST /product/update

商品修改 / 新增商品 ,如果id不空则修改，id空则新增.

> Body 请求参数

```yaml
type: object
properties:
  id:
    type: string
    description: 商品id
  name:
    type: string
    description: 商品名
    example: 华硕FL5900U
  title:
    type: string
    description: 商品标题
    example: 华硕(ASUS)顽石四代疾速版 FL5900 15.6英寸笔记本电脑(i7-6500U 4G 512GB SSD NV940M 2G独显 红色)
  family_id:
    type: string
    description: 系列id
    example: "9"
required:
  - id
  - name
  - title
  - family_id

```

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|authorization|header|string|false|none|
|body|body|object|false|none|
|» id|body|string|true|商品id|
|» name|body|string|true|商品名|
|» title|body|string|true|商品标题|
|» family_id|body|string|true|系列id|

> 返回示例

> 成功

```json
{
  "code": 1,
  "msg": "操作成功！",
  "data": {
    "id": 48,
    "name": "华硕FL5900U",
    "title": "华硕(ASUS)顽石四代疾速版 FL5900 15.6英寸笔记本电脑(i7-6500U 4G 512GB SSD NV940M 2G独显 红色)",
    "family_id": "9"
  }
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|成功|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|说明|
|---|---|---|---|---|
|» code|integer|true|none|1 - 请求成功  401 -需要token认证   -1 -请求失败 ，失败信息参见msg|
|» msg|string|true|none|none|
|» data|object|true|none|none|
|»» id|string|true|none|none|
|»» name|string|true|none|none|
|»» title|string|true|none|none|
|»» family_id|string|true|none|none|

# 用户

## GET /user/checkemail?email=ding@qq.com

GET /user/checkemail

检查邮箱是否被使用

> Body 请求参数

```yaml
type: object
properties: {}

```

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|email|query|string|true|none|
|body|body|object|false|none|

> 返回示例

> 成功

```json
{
  "code": -1,
  "msg": "邮箱已存在 email=ding@qq.com"
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|成功|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|说明|
|---|---|---|---|---|
|» code|integer|true|none|1-可用  -1已被用|
|» msg|string|true|none|none|

## GET /user/tokenrefresh

GET /user/tokenrefresh

用户刷新Token（Token是有时效的）

> Body 请求参数

```yaml
type: object
properties: {}

```

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|authorization|header|string|true|none|
|body|body|object|false|none|

> 返回示例

> 成功

```json
{
  "code": 1,
  "msg": "成功",
  "data": {
    "user": {
      "id": 1,
      "name": "dingding"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEsInVzZXJOYW1lIjoiZGluZ2RpbmciLCJpYXQiOjE2MzkzNjc4NDAsImV4cCI6MTYzOTM3MTQ0MH0.YDQBahjMmKSPGSbsNctcFIcJ8oaPIJXlX9XBnlz1gwE"
  }
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|成功|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|说明|
|---|---|---|---|---|
|» code|integer|true|none|1 - 请求成功  401 -需要token认证   -1 -请求失败 ，失败信息参见msg|
|» msg|string|true|none|none|
|» data|object|true|none|none|
|»» user|object|true|none|none|
|»»» id|integer|true|none|none|
|»»» name|string|true|none|none|
|»» token|string|true|none|none|

## GET /user/checkphone?phone=12968290112

GET /user/checkphone

检查电话号码是否被使用

> Body 请求参数

```yaml
type: object
properties: {}

```

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|phone|query|string|true|手机号|
|body|body|object|false|none|

> 返回示例

> 成功

```json
{
  "code": 1,
  "msg": "手机号OK！ 12968290112"
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|成功|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|说明|
|---|---|---|---|---|
|» code|integer|true|none|1-可用  -1已被用|
|» msg|string|true|none|none|

## GET /user/checkname?name=dingdang

GET /user/checkname

检查用户名是否被使用

> Body 请求参数

```yaml
type: object
properties: {}

```

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|name|query|string|true|用户名|
|body|body|object|false|none|

> 返回示例

> 成功

```json
{
  "code": 1,
  "msg": "用户名OK！ dingdang"
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|成功|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|说明|
|---|---|---|---|---|
|» code|integer|true|none|1-可用  -1已被用|
|» msg|string|true|none|none|

## GET /user/logout

GET /user/logout

用户登出

> Body 请求参数

```yaml
type: object
properties: {}

```

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|body|body|object|false|none|

> 返回示例

> 成功

```json
{
  "code": 1,
  "msg": "登出成功"
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|成功|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|说明|
|---|---|---|---|---|
|» code|integer|true|none|none|
|» msg|string|true|none|none|

## GET /user/detail?id=1

GET /user/detail

获取用户详情

> Body 请求参数

```yaml
type: object
properties: {}

```

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|id|query|string|true|用户id|
|body|body|object|false|none|

> 返回示例

> 成功

```json
{
  "code": 1,
  "msg": "成功",
  "data": {
    "id": 1,
    "name": "dingding",
    "email": "ding@qq.com",
    "phone": "13501234567",
    "gender": 1,
    "avatar": "/img/avatar/default.png",
    "nick_name": "丁伟"
  }
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|成功|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|说明|
|---|---|---|---|---|
|» code|integer|true|none|none|
|» msg|string|true|none|none|
|» data|object|true|none|none|
|»» id|integer|true|none|none|
|»» name|string|true|none|none|
|»» email|string|true|none|none|
|»» phone|string|true|none|none|
|»» gender|integer|true|none|1男 /0 女|
|»» avatar|string|true|none|none|
|»» nick_name|string|true|none|none|

## POST /user/register

POST /user/register

用户注册

> Body 请求参数

```yaml
type: object
properties:
  name:
    type: string
    description: 用户名
    example: dingding34
  password:
    type: string
    description: 密码
    example: "123456"
  phone:
    type: string
    description: 手机
    example: "13968290112"
  email:
    type: string
    description: 邮箱
    example: 13968290112@qq.com
  gender:
    type: string
    description: 性别  1男  0 女
    example: "1"
  nick_name:
    type: string
    description: 昵称
    example: 大灰狼
  remark:
    type: string
    description: 备注信息
    example: "123456"
required:
  - name
  - password
  - phone
  - email

```

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|body|body|object|false|none|
|» name|body|string|true|用户名|
|» password|body|string|true|密码|
|» phone|body|string|true|手机|
|» email|body|string|true|邮箱|
|» gender|body|string|false|性别  1男  0 女|
|» nick_name|body|string|false|昵称|
|» remark|body|string|false|备注信息|

> 返回示例

> 成功

```json
{
  "code": 1,
  "msg": "注册成功",
  "data": {
    "user": {
      "id": 5,
      "name": "dingding"
    }
  }
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|成功|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|说明|
|---|---|---|---|---|
|» code|integer|true|none|none|
|» msg|string|true|none|none|
|» data|object|true|none|none|
|»» user|object|true|none|none|
|»»» id|integer|true|none|none|
|»»» name|string|true|none|none|

## GET /user/isLogin

GET /user/isLogin

判断是否登录

> Body 请求参数

```yaml
type: object
properties: {}

```

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|authorization|header|string|true|none|
|body|body|object|false|none|

> 返回示例

> 成功

```json
{
  "code": 1,
  "msg": "已登录",
  "data": {}
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|成功|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|说明|
|---|---|---|---|---|
|» code|integer|true|none|1 - 请求成功  401 -需要token认证   -1 -请求失败 ，失败信息参见msg|
|» msg|string|true|none|none|

## POST /user/update

POST /user/update

修改用户数据

> Body 请求参数

```yaml
type: object
properties:
  id:
    type: string
    description: 用户id
    example: "5"
  name:
    type: string
    description: 用户名
    example: liangliang
  email:
    type: string
    description: 邮箱
    example: liangliang@qq.com
  phone:
    type: string
    description: 手机
    example: "13968290221"
  gender:
    type: string
    description: 性别  1男 0 女
    example: "1"
  avatar:
    type: string
    description: 头像
    example: /img/avatar/default.png
  nick_name:
    type: string
    description: 昵称
    example: 大灰狼1
required:
  - id
  - name
  - email
  - phone

```

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|authorization|header|string|true|none|
|body|body|object|false|none|
|» id|body|string|true|用户id|
|» name|body|string|true|用户名|
|» email|body|string|true|邮箱|
|» phone|body|string|true|手机|
|» gender|body|string|false|性别  1男 0 女|
|» avatar|body|string|false|头像|
|» nick_name|body|string|false|昵称|

> 返回示例

> 成功

```json
{
  "code": 1,
  "msg": "更新成功！",
  "data": {}
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|成功|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|说明|
|---|---|---|---|---|
|» code|integer|true|none|1 - 请求成功  401 -需要token认证   -1 -请求失败 ，失败信息参见msg|
|» msg|string|true|none|none|

## GET /user/page?pageIndex=1&pageSize=5

GET /user/page

获取用户分页列表数据

> Body 请求参数

```yaml
type: object
properties: {}

```

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|pageIndex|query|string|true|页码|
|pageSize|query|string|true|页大小|
|name|query|string|false|搜索姓名|
|sort|query|string|false|排序信息，格式如：id DESC|
|body|body|object|false|none|

> 返回示例

> 成功

```json
{
  "code": 1,
  "msg": "成功",
  "recordTotal": 11,
  "pageIndex": 1,
  "pageSize": 5,
  "pageTotal": 3,
  "data": [
    {
      "id": 12,
      "name": "dingding35",
      "email": "13968290112@qq.com",
      "phone": "13968290112",
      "gender": 1,
      "avatar": "/img/avatar/default.png",
      "nick_name": "大灰狼1"
    },
    {
      "id": 11,
      "name": "dingding34",
      "email": "13968290112@qq.com",
      "phone": "13968290112",
      "gender": 0,
      "avatar": "/img/avatar/default.png",
      "nick_name": "大灰狼"
    },
    {
      "id": 10,
      "name": "dingding8",
      "email": "13968290112@qq.com",
      "phone": "13968290112",
      "gender": null,
      "avatar": "/img/avatar/default.png",
      "nick_name": null
    },
    {
      "id": 9,
      "name": "dingding7",
      "email": "13968290112@qq.com",
      "phone": "13968290112",
      "gender": null,
      "avatar": "/img/avatar/default.png",
      "nick_name": null
    },
    {
      "id": 8,
      "name": "dingding6",
      "email": "13968290112@qq.com",
      "phone": "13968290112",
      "gender": null,
      "avatar": "/img/avatar/default.png",
      "nick_name": null
    }
  ]
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|成功|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|说明|
|---|---|---|---|---|
|» code|integer|true|none|none|
|» msg|string|true|none|none|
|» recordTotal|integer|true|none|none|
|» pageIndex|integer|true|none|none|
|» pageSize|integer|true|none|none|
|» pageTotal|integer|true|none|none|
|» data|[object]|true|none|none|
|»» id|integer|true|none|none|
|»» name|string|true|none|none|
|»» email|string|true|none|none|
|»» phone|string|true|none|none|
|»» gender|integer|true|none|none|
|»» avatar|string|true|none|none|
|»» nick_name|string|true|none|none|

## POST /user/updatepwd

POST /user/updatepwd

用户密码修改

> Body 请求参数

```yaml
type: object
properties:
  id:
    type: string
    example: "5"
  password:
    type: string
    example: "123456"
  password2:
    type: string
    example: "123456"
required:
  - id
  - password
  - password2

```

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|authorization|header|string|true|none|
|body|body|object|false|none|
|» id|body|string|true|none|
|» password|body|string|true|none|
|» password2|body|string|true|none|

> 返回示例

> 成功

```json
{
  "code": 1,
  "msg": "密码修改成功",
  "data": {}
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|成功|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|说明|
|---|---|---|---|---|
|» code|integer|true|none|1 - 请求成功  401 -需要token认证   -1 -请求失败 ，失败信息参见msg|
|» msg|string|true|none|none|
|» data|object|true|none|none|

## POST /user/login

POST /user/login

用户登录

> Body 请求参数

```yaml
type: object
properties:
  name:
    type: string
    description: 用户名
    example: dingding
  password:
    type: string
    description: 密码
    example: "123456"
required:
  - name
  - password

```

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|body|body|object|false|none|
|» name|body|string|true|用户名|
|» password|body|string|true|密码|

> 返回示例

> 成功

```json
{
  "code": 1,
  "msg": "登录成功",
  "data": {
    "user": {
      "id": 1,
      "name": "dingding"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEsInVzZXJOYW1lIjoiZGluZ2RpbmciLCJpYXQiOjE2MzkzNjY1ODksImV4cCI6MTYzOTM3MDE4OX0.7-hINwM1IKFRNEgBdbm3N0i-6sI80KNuf8ymLIXABIU"
  }
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|成功|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|说明|
|---|---|---|---|---|
|» code|integer|true|none|none|
|» msg|string|true|none|none|
|» data|object|true|none|none|
|»» user|object|true|none|none|
|»»» id|integer|true|none|none|
|»»» name|string|true|none|none|
|»» token|string|true|none|none|

## GET /user/delete?id=7

GET /user/delete

删除用户

> Body 请求参数

```yaml
type: object
properties: {}

```

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|id|query|string|true|none|
|authorization|header|string|true|none|
|body|body|object|false|none|

> 返回示例

> 成功

```json
{
  "code": 1,
  "msg": "删除成功"
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|成功|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|说明|
|---|---|---|---|---|
|» code|integer|true|none|1 - 请求成功  401 -需要token认证   -1 -请求失败 ，失败信息参见msg|
|» msg|string|true|none|none|

## GET /user/info

GET /user/info

根据用户Ｔｏｋｅｎ返回用户信息

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|authorization|header|string|true|none|

> 返回示例

> 成功

```json
{
  "code": 1,
  "msg": "成功",
  "data": {
    "id": 1,
    "name": "dingding",
    "email": "ding@qq.com",
    "phone": "13501234567",
    "gender": 1,
    "avatar": "/img/avatar/default.png",
    "nick_name": "丁伟"
  }
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|成功|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|说明|
|---|---|---|---|---|
|» code|integer|true|none|1 - 请求成功  401 -需要token认证   -1 -请求失败 ，失败信息参见msg|
|» msg|string|true|none|none|
|» data|object|true|none|none|
|»» id|integer|true|none|none|
|»» name|string|true|none|none|
|»» email|string|true|none|none|
|»» phone|string|true|none|none|
|»» gender|integer|true|none|none|
|»» avatar|string|true|none|none|
|»» nick_name|string|true|none|none|

# 地址

## GET /address/list

GET /address/list

查询登录用户的收货地址列表

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|authorization|header|string|true|用户Token|

> 返回示例

> 成功

```json
{
  "code": 1,
  "msg": "获取成功",
  "data": [
    {
      "id": 1,
      "user_id": 1,
      "name": "111",
      "province": "浙江",
      "city": "宁波",
      "county": "江北区",
      "address_detail": "XX街道XX家园229号",
      "area_code": "315010",
      "tel": "13968290112",
      "post_code": "315000",
      "is_default": 1
    },
    {
      "id": 2,
      "user_id": 1,
      "name": "222",
      "province": "浙江",
      "city": "宁波",
      "county": "海曙区",
      "address_detail": "XX街道XX小区333号",
      "area_code": "315010",
      "tel": "13968290000",
      "post_code": "315000",
      "is_default": 0
    }
  ]
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|成功|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|说明|
|---|---|---|---|---|
|» code|integer|true|none|1 - 请求成功  401 -需要token认证   -1 -请求失败 ，失败信息参见msg|
|» msg|string|true|none|none|
|» data|[object]|true|none|none|
|»» id|integer|true|none|none|
|»» user_id|integer|true|none|none|
|»» name|string|true|none|none|
|»» province|string|true|none|none|
|»» city|string|true|none|none|
|»» county|string|true|none|none|
|»» address_detail|string|true|none|none|
|»» area_code|string|true|none|none|
|»» tel|string|true|none|none|
|»» post_code|string|true|none|none|
|»» is_default|integer|true|none|none|

## POST /address/save

POST /address/save

保存/新增收货地址

> Body 请求参数

```yaml
type: object
properties:
  id:
    type: string
    description: 地址id，如果有id表示做编辑操作，如果没有id参数表示做新增操作
  name:
    type: string
    description: 收货人
    example: dingding23
  tel:
    type: string
    description: 手机
    example: "13968290221"
  province:
    type: string
    description: 省
    example: 浙江
  city:
    type: string
    description: 市
    example: 杭州
  county:
    type: string
    description: 县区
    example: 滨江区
  address_detail:
    type: string
    description: 详细地址
    example: XXX街道XX小区323号
  area_code:
    type: string
    description: 地区编号
    example: "315000"
  postal_code:
    type: string
    description: 地区邮政
    example: "315000"
  is_default:
    type: string
    description: 是否默认
    example: "1"
required:
  - id
  - name
  - tel
  - province
  - city
  - county
  - address_detail
  - area_code
  - postal_code
  - is_default

```

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|authorization|header|string|true|none|
|body|body|object|false|none|
|» id|body|string|true|地址id，如果有id表示做编辑操作，如果没有id参数表示做新增操作|
|» name|body|string|true|收货人|
|» tel|body|string|true|手机|
|» province|body|string|true|省|
|» city|body|string|true|市|
|» county|body|string|true|县区|
|» address_detail|body|string|true|详细地址|
|» area_code|body|string|true|地区编号|
|» postal_code|body|string|true|地区邮政|
|» is_default|body|string|true|是否默认|

> 返回示例

> 成功

```json
{
  "code": 1,
  "msg": "保存成功",
  "data": {
    "id": 3
  }
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|成功|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|说明|
|---|---|---|---|---|
|» code|integer|true|none|1 - 请求成功  401 -需要token认证   -1 -请求失败 ，失败信息参见msg|
|» msg|string|true|none|none|
|» data|object|true|none|none|
|»» id|integer|true|none|none|

## GET /address/detail?id=2

GET /address/detail

查询收货地址详情

> Body 请求参数

```yaml
type: object
properties: {}

```

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|id|query|string|true|地址id|
|authorization|header|string|true|用户Token|
|body|body|object|false|none|

> 返回示例

> 成功

```json
{
  "code": 1,
  "msg": "获取成功",
  "data": {
    "id": 2,
    "user_id": 1,
    "name": "222",
    "province": "浙江",
    "city": "宁波",
    "county": "海曙区",
    "address_detail": "XX街道XX小区333号",
    "area_code": "315010",
    "tel": "13968290000",
    "post_code": "315000",
    "is_default": 0
  }
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|成功|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|说明|
|---|---|---|---|---|
|» code|integer|true|none|1 - 请求成功  401 -需要token认证   -1 -请求失败 ，失败信息参见msg|
|» msg|string|true|none|none|
|» data|object|true|none|none|
|»» id|integer|true|none|none|
|»» user_id|integer|true|none|none|
|»» name|string|true|none|none|
|»» province|string|true|none|none|
|»» city|string|true|none|none|
|»» county|string|true|none|none|
|»» address_detail|string|true|none|none|
|»» area_code|string|true|none|none|
|»» tel|string|true|none|none|
|»» post_code|string|true|none|none|
|»» is_default|integer|true|none|none|

## POST /address/delete

POST /address/delete

根据id删除收货地址

> Body 请求参数

```yaml
type: object
properties:
  id:
    type: string
    description: 地址id
    example: "9"
required:
  - id

```

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|authorization|header|string|true|none|
|body|body|object|false|none|
|» id|body|string|true|地址id|

> 返回示例

> 成功

```json
{
  "code": 1,
  "msg": "删除成功"
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|成功|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|说明|
|---|---|---|---|---|
|» code|integer|true|none|1 - 请求成功  401 -需要token认证   -1 -请求失败 ，失败信息参见msg|
|» msg|string|true|none|none|

## GET /address/default?id=1

GET /address/default

获取默认的收货地址	
如果传递了id就获取id对应的收货地址，如果没有传递id就获取默认的收货地址(取按默认排序后的首个记录)

> Body 请求参数

```yaml
type: object
properties: {}

```

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|id|query|string|false| id 可选参数，如果传递了id就获取id对应的收货地址，如果没有传递id就获取默认的收货地址	|
|authorization|header|string|true|none|
|body|body|object|false|none|

> 返回示例

> 成功

```json
{
  "code": 1,
  "msg": "获取成功",
  "data": [
    {
      "id": 1,
      "user_id": 1,
      "name": "111",
      "province": "浙江",
      "city": "宁波",
      "county": "江北区",
      "address_detail": "XX街道XX家园229号",
      "area_code": "315010",
      "tel": "13968290112",
      "post_code": "315000",
      "is_default": 1
    }
  ]
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|成功|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|说明|
|---|---|---|---|---|
|» code|integer|true|none|1 - 请求成功  401 -需要token认证   -1 -请求失败 ，失败信息参见msg|
|» msg|string|true|none|none|
|» data|[object]|true|none|none|
|»» id|integer|false|none|none|
|»» user_id|integer|false|none|none|
|»» name|string|false|none|none|
|»» province|string|false|none|none|
|»» city|string|false|none|none|
|»» county|string|false|none|none|
|»» address_detail|string|false|none|none|
|»» area_code|string|false|none|none|
|»» tel|string|false|none|none|
|»» post_code|string|false|none|none|
|»» is_default|integer|false|none|none|

# 订单

## POST /order/cancel

POST /order/cancel

取消订单

> Body 请求参数

```yaml
type: object
properties:
  id:
    type: string
    description: 订单id
    example: "4"
required:
  - id

```

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|authorization|header|string|true|none|
|body|body|object|false|none|
|» id|body|string|true|订单id|

> 返回示例

> 成功

```json
{
  "code": 1,
  "msg": "订单取消成功"
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|成功|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|说明|
|---|---|---|---|---|
|» code|integer|true|none|1 - 请求成功  401 -需要token认证   -1 -请求失败|
|» msg|string|true|none|none|

## GET /order/detail?id=4

GET /order/detail

查询订单详情

> Body 请求参数

```yaml
type: object
properties: {}

```

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|id|query|string|true|订单id|
|authorization|header|string|true|用户Token|
|body|body|object|false|none|

> 返回示例

> 成功

```json
{
  "code": 1,
  "msg": "订单查询成功",
  "data": {
    "id": 4,
    "user_id": 1,
    "receiver": "dingding111",
    "phone": "13968290112",
    "address": "宁波江北区XX街道XX家园229号",
    "status": 0,
    "order_time": "2021-12-14 10:28",
    "remark": "备注信息",
    "detailList": [
      {
        "product_id": 7,
        "count": 5,
        "price": 129,
        "product_name": "小米Air",
        "product_spec": "【12.5金色】 M-7Y30 4G 128G",
        "product_pic": "img/product/md/57b12a31N8f4f75a3.jpg"
      },
      {
        "product_id": 8,
        "count": 23,
        "price": 222,
        "product_name": "小米Air",
        "product_spec": "【12.5英寸】M-6Y30 4G 128G",
        "product_pic": "img/product/md/57b12a31N8f4f75a3.jpg"
      }
    ]
  }
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|成功|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|说明|
|---|---|---|---|---|
|» code|integer|true|none|1 - 请求成功  401 -需要token认证   -1 -请求失败|
|» msg|string|true|none|none|
|» data|object|true|none|none|
|»» id|integer|true|none|none|
|»» user_id|integer|true|none|none|
|»» receiver|string|true|none|none|
|»» phone|string|true|none|none|
|»» address|string|true|none|none|
|»» status|integer|true|none|none|
|»» order_time|string|true|none|none|
|»» remark|string|true|none|none|
|»» detailList|[object]|true|none|none|
|»»» product_id|integer|true|none|none|
|»»» count|integer|true|none|none|
|»»» price|integer|true|none|none|
|»»» product_name|string|true|none|none|
|»»» product_spec|string|true|none|none|
|»»» product_pic|string|true|none|none|

## GET /order/list

GET /order/list

查询登录用户的订单列表

> Body 请求参数

```yaml
type: object
properties: {}

```

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|authorization|header|string|true|用户Token|
|body|body|object|false|none|

> 返回示例

> 成功

```json
{
  "code": 1,
  "msg": "订单查询成功",
  "data": [
    {
      "id": 1,
      "user_id": 1,
      "receiver": "dingding111",
      "phone": "13968290112",
      "address": "宁波江北区XX街道XX家园229号",
      "status": 0,
      "order_time": null,
      "remark": "备注信息",
      "detailList": [
        {
          "product_id": 1,
          "count": 5,
          "price": 129,
          "product_name": "AppleMacBook Air",
          "product_spec": "双核i5/8GB内存/128GB闪存",
          "product_pic": "img/product/md/57b12a31N8f4f75a3.jpg"
        },
        {
          "product_id": 2,
          "count": 23,
          "price": 222,
          "product_name": "AppleMacBook Air",
          "product_spec": "双核i5/8GB内存/256GB闪存",
          "product_pic": "img/product/md/57b12a31N8f4f75a3.jpg"
        }
      ]
    },
    {
      "id": 2,
      "user_id": 1,
      "receiver": "dingding111",
      "phone": "13968290112",
      "address": "宁波江北区XX街道XX家园229号",
      "status": 0,
      "order_time": null,
      "remark": "备注信息",
      "detailList": [
        {
          "product_id": 4,
          "count": 5,
          "price": 129,
          "product_name": "AppleMacBook Air",
          "product_spec": "定制款：双核i7/8G内存/256G闪存",
          "product_pic": "img/product/md/57b12a31N8f4f75a3.jpg"
        },
        {
          "product_id": 6,
          "count": 23,
          "price": 222,
          "product_name": "小米Air",
          "product_spec": "【12.5银色】 M-7Y30 4G 128G",
          "product_pic": "img/product/md/57b12a31N8f4f75a3.jpg"
        }
      ]
    },
    {
      "id": 3,
      "user_id": 1,
      "receiver": "dingding111",
      "phone": "13968290112",
      "address": "宁波江北区XX街道XX家园229号",
      "status": 0,
      "order_time": "2021-12-14 10:28",
      "remark": "备注信息",
      "detailList": [
        {
          "product_id": 7,
          "count": 5,
          "price": 129,
          "product_name": "小米Air",
          "product_spec": "【12.5金色】 M-7Y30 4G 128G",
          "product_pic": "img/product/md/57b12a31N8f4f75a3.jpg"
        },
        {
          "product_id": 8,
          "count": 23,
          "price": 222,
          "product_name": "小米Air",
          "product_spec": "【12.5英寸】M-6Y30 4G 128G",
          "product_pic": "img/product/md/57b12a31N8f4f75a3.jpg"
        }
      ]
    },
    {
      "id": 4,
      "user_id": 1,
      "receiver": "dingding111",
      "phone": "13968290112",
      "address": "宁波江北区XX街道XX家园229号",
      "status": 0,
      "order_time": "2021-12-14 10:28",
      "remark": "备注信息",
      "detailList": [
        {
          "product_id": 7,
          "count": 5,
          "price": 129,
          "product_name": "小米Air",
          "product_spec": "【12.5金色】 M-7Y30 4G 128G",
          "product_pic": "img/product/md/57b12a31N8f4f75a3.jpg"
        },
        {
          "product_id": 8,
          "count": 23,
          "price": 222,
          "product_name": "小米Air",
          "product_spec": "【12.5英寸】M-6Y30 4G 128G",
          "product_pic": "img/product/md/57b12a31N8f4f75a3.jpg"
        }
      ]
    }
  ]
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|成功|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|说明|
|---|---|---|---|---|
|» code|integer|true|none|1 - 请求成功  401 -需要token认证   -1 -请求失败|
|» msg|string|true|none|none|
|» data|[object]|true|none|none|
|»» id|integer|true|none|none|
|»» user_id|integer|true|none|none|
|»» receiver|string|true|none|none|
|»» phone|string|true|none|none|
|»» address|string|true|none|none|
|»» status|integer|true|none|-1已取消 0未付款 1已付款|
|»» order_time|null|true|none|none|
|»» remark|string|true|none|none|
|»» detailList|[object]|true|none|none|
|»»» product_id|integer|true|none|none|
|»»» count|integer|true|none|none|
|»»» price|integer|true|none|none|
|»»» product_name|string|true|none|none|
|»»» product_spec|string|true|none|none|
|»»» product_pic|string|true|none|none|

## POST /order/create

POST /order/create

创建订单

> Body 请求参数

```yaml
type: object
properties:
  address_id:
    type: string
    description: 地址id
    example: "1"
  remark:
    type: string
    description: 备注信息
    example: 备注信息
  productList:
    type: string
    description: 订单商品JSON字符串
    example: '[{"product_id":7,"count":5,"price":129},
      {"product_id":8,"count":23,"price":222}]'
required:
  - address_id
  - remark
  - productList

```

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|authorization|header|string|true|用户Token|
|body|body|object|false|none|
|» address_id|body|string|true|地址id|
|» remark|body|string|true|备注信息|
|» productList|body|string|true|订单商品JSON字符串|

> 返回示例

> 成功

```json
{
  "code": 1,
  "msg": "创建订单成功"
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|成功|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|说明|
|---|---|---|---|---|
|» code|integer|true|none|1 - 请求成功  401 -需要token认证   -1 -请求失败|
|» msg|string|true|none|none|

# 分类

## POST /category/update

POST /category/update

修改 / 新增分类  如果id不空则修改，id空则新增

> Body 请求参数

```yaml
type: object
properties:
  id:
    type: string
    description: 分类id
    example: "12"
  name:
    type: string
    description: 分类名称
    example: 花花牌笔记本12
required:
  - id
  - name

```

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|authorization|header|string|true|none|
|body|body|object|false|none|
|» id|body|string|true|分类id|
|» name|body|string|true|分类名称|

> 返回示例

> 成功

```json
{
  "code": 1,
  "msg": "操作成功！",
  "data": {
    "id": 12,
    "name": "花花牌笔记本12"
  }
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|成功|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|说明|
|---|---|---|---|---|
|» code|integer|true|none|1 - 请求成功  401 -需要token认证   -1 -请求失败|
|» msg|string|true|none|none|
|» data|object|true|none|none|
|»» id|integer|true|none|none|
|»» name|string|true|none|none|

## GET /category/list

GET /category/list

获取一级分类列表数据(数据量不多，就不作分页处理了，本项目只有一级分类，且分类项没有图片属性)

> 返回示例

> 成功

```json
{
  "code": 1,
  "msg": "获取成功",
  "data": [
    {
      "id": 1,
      "name": "AppleMacBookAir",
      "img": ""
    },
    {
      "id": 2,
      "name": "小米Air",
      "img": ""
    },
    {
      "id": 3,
      "name": "ThinkPadE480C",
      "img": ""
    },
    {
      "id": 4,
      "name": "华硕RX310UQ",
      "img": ""
    },
    {
      "id": 5,
      "name": "联想小新700",
      "img": ""
    },
    {
      "id": 6,
      "name": "戴尔燃7000",
      "img": ""
    },
    {
      "id": 7,
      "name": "戴尔灵越15PR-5745B",
      "img": ""
    },
    {
      "id": 8,
      "name": "ThinkPadE470 C",
      "img": ""
    },
    {
      "id": 9,
      "name": "华硕FH5900V",
      "img": ""
    },
    {
      "id": 10,
      "name": "神舟战神Z7M-KP7GT",
      "img": ""
    }
  ]
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|成功|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|说明|
|---|---|---|---|---|
|» code|integer|true|none|1成功  -1失败|
|» msg|string|true|none|none|
|» data|[object]|true|none|none|
|»» id|integer|true|none|none|
|»» name|string|true|none|none|
|»» img|string|true|none|该项目中无|

## GET /category/delete?id=0

GET /category/delete

删除分类ById

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|id|query|string|true|分类id|
|authorization|header|string|true|none|

> 返回示例

> 成功

```json
{
  "code": -1,
  "msg": "编号Id不能为空"
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|成功|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|说明|
|---|---|---|---|---|
|» code|integer|true|none|1 - 请求成功  401 -需要token认证   -1 -请求失败|
|» msg|string|true|none|none|

# 商品图片

## POST /product_image/update

POST /product_image/update

修改/新增商品图片  如果id不空则修改，id空则新增

> Body 请求参数

```yaml
type: object
properties:
  id:
    type: string
    description: 图片id
  product_id:
    type: string
    description: 商品id
    example: "1"
  sm:
    type: string
    description: 小图片
    example: /uploads/ssssss.png
  md:
    type: string
    description: 中图片
    example: /uploads/mmmmm.png
  lg:
    type: string
    description: 大图片
    example: /uploads/lglglglglglg.png
required:
  - product_id

```

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|authorization|header|string|true|none|
|body|body|object|false|none|
|» id|body|string|false|图片id|
|» product_id|body|string|true|商品id|
|» sm|body|string|false|小图片|
|» md|body|string|false|中图片|
|» lg|body|string|false|大图片|

> 返回示例

> 成功

```json
{
  "code": 1,
  "msg": "操作成功！",
  "data": 306
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|成功|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|说明|
|---|---|---|---|---|
|» code|integer|true|none|1成功 401需要Token -1失败|
|» msg|string|true|none|none|
|» data|string|true|none|图片记录id|

## GET /product_image/list?product_id=1

GET /product_image/list

获取指定商品id的商品图片列表数据

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|product_id|query|string|true|商品id|

> 返回示例

> 成功

```json
{
  "code": 1,
  "msg": "获取成功",
  "data": [
    {
      "id": 1,
      "product_id": 1,
      "sm": "img/product/sm/57b12a31N8f4f75a3.jpg",
      "md": "img/product/md/57b12a31N8f4f75a3.jpg",
      "lg": "img/product/lg/57b12a31N8f4f75a3.jpg"
    },
    {
      "id": 2,
      "product_id": 1,
      "sm": "img/product/sm/57ad359dNd4a6f130.jpg",
      "md": "img/product/md/57ad359dNd4a6f130.jpg",
      "lg": "img/product/lg/57ad359dNd4a6f130.jpg"
    },
    {
      "id": 3,
      "product_id": 1,
      "sm": "img/product/sm/57ad8846N64ac3c79.jpg",
      "md": "img/product/md/57ad8846N64ac3c79.jpg",
      "lg": "img/product/lg/57ad8846N64ac3c79.jpg"
    }
  ]
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|成功|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|说明|
|---|---|---|---|---|
|» code|integer|true|none|1成功 -1失败|
|» msg|string|true|none|none|
|» data|[object]|true|none|none|
|»» id|integer|true|none|none|
|»» product_id|integer|true|none|none|
|»» sm|string|true|none|none|
|»» md|string|true|none|none|
|»» lg|string|true|none|none|

## GET /product_image/delete?id=10

GET /product_image/delete

删除商品图片ById  

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|id|query|string|true|none|
|authorization|header|string|true|none|

> 返回示例

> 成功

```json
{
  "code": -1,
  "msg": "没有编号为10000的数据"
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|成功|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|说明|
|---|---|---|---|---|
|» code|integer|true|none|1成功 401需要token  -1失败|
|» msg|string|true|none|none|

# 首页

## GET /index

GET /index

获取首页数据 ，返回轮播数据、推荐商品、新货商品、销售排行。

> Body 请求参数

```yaml
type: object
properties: {}

```

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|body|body|object|false|none|

> 返回示例

> 成功

```json
{
  "code": 1,
  "msg": "获取成功",
  "data": {
    "carouselItems": [
      {
        "id": 1,
        "img": "img/index/banner1.png",
        "title": "轮播广告商品1",
        "href": "product_details.html?lid=28",
        "product_id": 28
      },
      {
        "id": 2,
        "img": "img/index/banner2.png",
        "title": "轮播广告商品2",
        "href": "product_details.html?lid=19",
        "product_id": 19
      },
      {
        "id": 3,
        "img": "img/index/banner3.png",
        "title": "轮播广告商品3",
        "href": "lookforward.html",
        "product_id": 21
      },
      {
        "id": 4,
        "img": "img/index/banner4.png",
        "title": "轮播广告商品4",
        "href": "lookforward.html",
        "product_id": 9
      }
    ],
    "recommendedItems": [
      {
        "id": 1,
        "title": "Apple MacBook Air系列",
        "details": "酷睿双核i5处理器|256GB SSD|8GB内存|英特尔HD显卡620含共享显卡内存",
        "pic": "img/index/study_computer_img1.png",
        "price": 6988,
        "href": "product_details.html?lid=1",
        "product_id": 1
      },
      {
        "id": 2,
        "title": "小米Air 金属超轻薄",
        "details": "酷睿双核i5处理器|512GB SSD|2GB内存|英特尔HD独立显卡",
        "pic": "img/index/study_computer_img2.png",
        "price": 3488,
        "href": "product_details.html?lid=5",
        "product_id": 5
      },
      {
        "id": 3,
        "title": "联想E480C 轻薄系列",
        "details": "酷睿双核i7处理器|256GB SSD|4GB内存|英特尔HD显卡680M",
        "pic": "img/index/study_computer_img3.png",
        "price": 5399,
        "href": "product_details.html?lid=9",
        "product_id": 9
      },
      {
        "id": 4,
        "title": "华硕RX310 金属超极本",
        "details": "酷睿双核i5处理器|512GB SSD|4GB内存|英特尔HD游戏级显卡",
        "pic": "img/index/study_computer_img4.png",
        "price": 4966,
        "href": "product_details.html?lid=13",
        "product_id": 13
      },
      {
        "id": 5,
        "title": "联想小新700 电竞版游戏本",
        "details": "酷睿双核i7处理器|1TGB SSD|8GB内存|英特尔HD显卡620含共享显卡内存",
        "pic": "img/index/study_computer_img5.png",
        "price": 6299,
        "href": "product_details.html?lid=17",
        "product_id": 17
      },
      {
        "id": 6,
        "title": "戴尔灵越燃7000 轻薄窄边",
        "details": "酷睿双核i5处理器|512GB SSD|2GB内存|英特尔HD显卡",
        "pic": "img/index/study_computer_img3.png",
        "price": 5199,
        "href": "product_details.html?lid=19",
        "product_id": 19
      }
    ],
    "newArrialItems": [
      {
        "id": 1,
        "title": "Apple MacBook Air系列",
        "details": "酷睿双核i5处理器|256GB SSD|8GB内存|英特尔HD显卡620含共享显卡内存",
        "pic": "img/index/study_computer_img1.png",
        "price": 6988,
        "href": "product_details.html?lid=1",
        "product_id": 1
      },
      {
        "id": 2,
        "title": "小米Air 金属超轻薄",
        "details": "酷睿双核i5处理器|512GB SSD|2GB内存|英特尔HD独立显卡",
        "pic": "img/index/study_computer_img2.png",
        "price": 3488,
        "href": "product_details.html?lid=5",
        "product_id": 5
      },
      {
        "id": 3,
        "title": "联想E480C 轻薄系列",
        "details": "酷睿双核i7处理器|256GB SSD|4GB内存|英特尔HD显卡680M",
        "pic": "img/index/study_computer_img3.png",
        "price": 5399,
        "href": "product_details.html?lid=9",
        "product_id": 9
      },
      {
        "id": 4,
        "title": "华硕RX310 金属超极本",
        "details": "酷睿双核i5处理器|512GB SSD|4GB内存|英特尔HD游戏级显卡",
        "pic": "img/index/study_computer_img4.png",
        "price": 4966,
        "href": "product_details.html?lid=13",
        "product_id": 13
      },
      {
        "id": 5,
        "title": "联想小新700 电竞版游戏本",
        "details": "酷睿双核i7处理器|1TGB SSD|8GB内存|英特尔HD显卡620含共享显卡内存",
        "pic": "img/index/study_computer_img5.png",
        "price": 6299,
        "href": "product_details.html?lid=17",
        "product_id": 17
      },
      {
        "id": 6,
        "title": "戴尔灵越燃7000 轻薄窄边",
        "details": "酷睿双核i5处理器|512GB SSD|2GB内存|英特尔HD显卡",
        "pic": "img/index/study_computer_img3.png",
        "price": 5199,
        "href": "product_details.html?lid=19",
        "product_id": 19
      }
    ],
    "topSaleItems": [
      {
        "id": 1,
        "title": "Apple MacBook Air系列",
        "details": "酷睿双核i5处理器|256GB SSD|8GB内存|英特尔HD显卡620含共享显卡内存",
        "pic": "img/index/study_computer_img1.png",
        "price": 6988,
        "href": "product_details.html?lid=1",
        "product_id": 1
      },
      {
        "id": 2,
        "title": "小米Air 金属超轻薄",
        "details": "酷睿双核i5处理器|512GB SSD|2GB内存|英特尔HD独立显卡",
        "pic": "img/index/study_computer_img2.png",
        "price": 3488,
        "href": "product_details.html?lid=5",
        "product_id": 5
      },
      {
        "id": 3,
        "title": "联想E480C 轻薄系列",
        "details": "酷睿双核i7处理器|256GB SSD|4GB内存|英特尔HD显卡680M",
        "pic": "img/index/study_computer_img3.png",
        "price": 5399,
        "href": "product_details.html?lid=9",
        "product_id": 9
      },
      {
        "id": 4,
        "title": "华硕RX310 金属超极本",
        "details": "酷睿双核i5处理器|512GB SSD|4GB内存|英特尔HD游戏级显卡",
        "pic": "img/index/study_computer_img4.png",
        "price": 4966,
        "href": "product_details.html?lid=13",
        "product_id": 13
      },
      {
        "id": 5,
        "title": "联想小新700 电竞版游戏本",
        "details": "酷睿双核i7处理器|1TGB SSD|8GB内存|英特尔HD显卡620含共享显卡内存",
        "pic": "img/index/study_computer_img5.png",
        "price": 6299,
        "href": "product_details.html?lid=17",
        "product_id": 17
      },
      {
        "id": 6,
        "title": "戴尔灵越燃7000 轻薄窄边",
        "details": "酷睿双核i5处理器|512GB SSD|2GB内存|英特尔HD显卡",
        "pic": "img/index/study_computer_img3.png",
        "price": 5199,
        "href": "product_details.html?lid=19",
        "product_id": 19
      }
    ]
  }
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|成功|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|说明|
|---|---|---|---|---|
|» code|integer|true|none|1 - 请求成功   -1 -请求失败 ，失败信息参见msg|
|» msg|string|true|none|none|
|» data|object|true|none|none|
|»» carouselItems|[object]|true|none|none|
|»»» id|integer|true|none|none|
|»»» img|string|true|none|none|
|»»» title|string|true|none|none|
|»»» href|string|true|none|none|
|»»» product_id|integer|true|none|none|
|»» recommendedItems|[object]|true|none|none|
|»»» id|integer|true|none|none|
|»»» title|string|true|none|none|
|»»» details|string|true|none|none|
|»»» pic|string|true|none|none|
|»»» price|integer|true|none|none|
|»»» href|string|true|none|none|
|»»» product_id|integer|true|none|none|
|»» newArrialItems|[object]|true|none|none|
|»»» id|integer|true|none|none|
|»»» title|string|true|none|none|
|»»» details|string|true|none|none|
|»»» pic|string|true|none|none|
|»»» price|integer|true|none|none|
|»»» href|string|true|none|none|
|»»» product_id|integer|true|none|none|
|»» topSaleItems|[object]|true|none|none|
|»»» id|integer|true|none|none|
|»»» title|string|true|none|none|
|»»» details|string|true|none|none|
|»»» pic|string|true|none|none|
|»»» price|integer|true|none|none|
|»»» href|string|true|none|none|
|»»» product_id|integer|true|none|none|

# 文件上传

## POST /upload/avatar

POST /upload/avatar

上传头像  到 \uploads

> Body 请求参数

```yaml
type: object
properties:
  avatar:
    type: string
    example: file://D:\NodeJS\xz\public\img\product\md\57ad359dNd4a6f130.jpg
    format: binary
required:
  - avatar

```

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|body|body|object|false|none|
|» avatar|body|string(binary)|true|none|

> 返回示例

> 成功

```json
{
  "code": 1,
  "type": "avatar",
  "originalname": "57ad359dNd4a6f130.jpg",
  "path": "D:\\NodeJS\\xz\\public\\uploads\\57ad359dNd4a6f130-1639484112687.jpg",
  "url": "/uploads/57ad359dNd4a6f130-1639484112687.jpg"
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|成功|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|说明|
|---|---|---|---|---|
|» code|integer|true|none|1成功  -1 失败|
|» type|string|true|none|提交的时候formData的字段|
|» originalname|string|true|none|none|
|» path|string|true|none|none|
|» url|string|true|none|none|

## POST /upload/single

POST /upload/single

上传单个文件 到 \uploads

> Body 请求参数

```yaml
type: object
properties:
  singleFile:
    type: string
    example: file://D:\NodeJS\xz\public\img\product\md\57ad359dNd4a6f130.jpg
    format: binary
required:
  - singleFile

```

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|body|body|object|false|none|
|» singleFile|body|string(binary)|true|none|

> 返回示例

> 成功

```json
{
  "code": 1,
  "type": "single",
  "originalname": "57ad359dNd4a6f130.jpg",
  "path": "D:\\NodeJS\\xz\\public\\uploads\\57ad359dNd4a6f130-1639467850672.jpg",
  "url": "/uploads/57ad359dNd4a6f130-1639467850672.jpg"
}
```

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|成功|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|说明|
|---|---|---|---|---|
|» code|integer|true|none|1成功  -1 失败|
|» type|string|true|none|提交时formData字段名|
|» originalname|string|true|none|none|
|» path|string|true|none|none|
|» url|string|true|none|none|

## POST /upload/multer

POST /upload/multer

上传多个文件 到 \uploads

> Body 请求参数

```yaml
type: object
properties:
  multerFile:
    type: string
    example: file://D:\NodeJS\xz\public\img\product\md\57ba6a47N19af9c97.jpg
    format: binary
required:
  - multerFile

```

### 请求参数

|名称|位置|类型|必选|说明|
|---|---|---|---|---|
|body|body|object|false|none|
|» multerFile|body|string(binary)|true|none|

> 返回示例

### 返回结果

|状态码|状态码含义|说明|数据模型|
|---|---|---|---|
|200|[OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)|成功|Inline|

### 返回数据结构

状态码 **200**

|名称|类型|必选|约束|说明|
|---|---|---|---|---|
|» code|integer|true|none|1成功  -1 失败|
|» type|string|true|none|提交时formData字段名|
|» originalname|string|true|none|none|
|» path|string|true|none|none|
|» url|string|true|none|none|

# 数据模型

