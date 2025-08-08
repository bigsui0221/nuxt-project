<template>
  <div>
    <h1>首页</h1>
    <p>欢迎来到Nuxt3项目</p>
    
    <h2>导航链接：</h2>
    <ul>
      <li><NuxtLink to="/">首页</NuxtLink></li>
      <li><NuxtLink to="/video">视频列表</NuxtLink></li>
      <li><NuxtLink to="/video/detail/1">视频详情1</NuxtLink></li>
      <li><NuxtLink to="/video/detail/2">视频详情2</NuxtLink></li>
      <li><NuxtLink to="/user/123">用户123详情</NuxtLink></li>
      <li><NuxtLink to="/user/456">用户456详情</NuxtLink></li>
    </ul>
  </div>
</template>

<script setup>
// 首页逻辑
</script>

<style scoped>
ul {
  list-style: none;
  padding: 0;
}

li {
  margin: 10px 0;
}

a {
  color: #007bff;
  text-decoration: none;
}

a:hover {
  text-decoration: underline;
}
</style>