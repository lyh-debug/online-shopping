<template>
    <div class="home-page-box">
        <div class="global-header">
            <Header></Header>
        </div>
        <div class="globale-home">
            <router-view></router-view>
        </div>
        <!-- <div class="global-footer">
                <Footer></Footer>
            </div> -->
        <ShoppingCart></ShoppingCart>
    </div>
</template>

<script setup>
import Header from '../header/index.vue'
import ShoppingCart from '@/components/shoppingCart.vue'
</script>

<style lang="scss">
.home-page-box {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    flex-wrap: wrap;

    .global-header {
        width: 100%;
        height: 70px;
    }

    .globale-home {
        width: 100%;
        // width: 1200px;
        height: calc(100% - 70px);
        // height: 80%;
        overflow: auto;
    }
}
</style>
