<template>
    <div class="about-us-page">
        <div class="box">
            <p>家电网承诺为用户提供全方位的家电购买解决方案，从产品选择到售后服务，致力于打造最佳的在线家电购物体验。</p>
            <p>家电网是您家居智能化升级的理想选择，我们期待与您共同创造舒适、便捷、智能的现代生活。</p>
        </div>
        <Footer></Footer>
    </div>
</template>

<script setup>
import Footer from '../footer/index.vue'

</script>

<style lang="scss">
.about-us-page {
    width: 100%;
    height: 100%;
    text-align: center;

    .box {
        display: flex;
        justify-content: center;
        flex-wrap: wrap;
        height: 300px;
        padding: 40px 0px;
        box-sizing: border-box;

        p {
            font-size: 26px;
            color: #443f3f;
        }
    }
}
</style>
