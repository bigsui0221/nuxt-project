export default defineNuxtRouteMiddleware((to, from) => {
  // 全局路由中间件
  console.log('路由跳转:', from?.path, '→', to.path)
  
  // 可以在这里添加认证逻辑
  // 例如：检查用户是否登录
  // if (!isAuthenticated && to.path.startsWith('/user')) {
  //   return navigateTo('/login')
  // }
}) 