<template>
    <div class="order-page">
        <div class="order-page-box">
            <h1>正在建设中敬请期待...</h1>
        </div>
        <Footer></Footer>
    </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
</script>

<style lang="scss">
.order-page {
    width: 100%;
    height: 100%;
    .order-page-box {
        display: flex;
        align-items: center;
        justify-content: center;
        height: 200px;
        width: 1200px;
    }
}
</style>
