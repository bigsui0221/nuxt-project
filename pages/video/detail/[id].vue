<template>
  <div>
    <h1>视频详情页</h1>
    <p>视频ID: {{ $route.params.id }}</p>
    <p>这是视频 {{ $route.params.id }} 的详细信息</p>
    <NuxtLink to="/video">返回视频列表</NuxtLink>
  </div>
</template>

<script setup>
// 获取路由参数
const route = useRoute()
const videoId = route.params.id

// 可以根据videoId获取视频详情数据
console.log('当前视频ID:', videoId)
</script>

<style scoped>
</style> 