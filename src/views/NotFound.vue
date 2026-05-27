<template>
  <div class="not-found">
    <!-- 顶部导航栏 -->
    <van-nav-bar 
      title="页面不存在" 
      left-text="返回" 
      left-arrow 
      @click-left="goBack"
    />
    
    <!-- 404 内容 -->
    <div class="content">
      <van-icon name="search" size="80" color="#999" />
      <h1 class="title">404</h1>
      <p class="desc">抱歉，您访问的页面不存在</p>
      <van-button type="primary" @click="goHome" class="home-btn">
        返回首页
      </van-button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'NotFound',
  methods: {
    goBack() {
      // 返回上一页
      this.$router.back();
    },
    goHome() {
      // 跳转到首页
      this.$router.push('/');
    }
  }
};
</script>

<style scoped>
.not-found {
  min-height: 100vh;
  background-color: #f5f5f5;
}

.content {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 100px 20px;
  text-align: center;
}

.title {
  font-size: 48px;
  font-weight: bold;
  color: #333;
  margin: 20px 0;
}

.desc {
  font-size: 16px;
  color: #999;
  margin-bottom: 40px;
}

.home-btn {
  width: 200px;
}
</style>