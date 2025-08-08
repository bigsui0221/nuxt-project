<template>
  <div>
    <h1>用户详情页</h1>
    <p>用户ID: {{ $route.params.id }}</p>
    <p>这是用户 {{ $route.params.id }} 的详细信息</p>
    <NuxtLink to="/">返回首页</NuxtLink>
  </div>
</template>

<script setup>
// 获取路由参数
const route = useRoute()
const userId = route.params.id

// 可以根据userId获取用户详情数据
console.log('当前用户ID:', userId)
</script>

<style scoped>
</style> 