<template>
    <div class="shopping-cart-page">
        <div class="is-show" v-if="CarData && CarData.length > 0">
            <ul>
                <li v-for="item in CarData" :key="item.id">
                    <span>{{ item.text }}</span>
                    <span>{{ item.price + '元' }}</span>
                </li>
            </ul>
            <div class="btoom">
                <span>确认下单</span>
                <span>总价：{{ totalPrice + '元' }}</span>
            </div>
        </div>
        <div class="is-no-data" v-else>
            <span>购物车中暂无商品...</span>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'

const CarData = ref()
// 计算总价
const totalPrice = computed(() => {
    return CarData.value.reduce((sum, item) => sum + item.price, 0)
})
const getAllCartData = () => {
    let cartDatas = JSON.parse(localStorage.getItem('cart')) || []
    if (cartDatas) {
        CarData.value = cartDatas
        console.log(CarData.value, 'CarData')
    } else {
        CarData.value = []
    }
}
getAllCartData()
onMounted(() => {
    window.addEventListener('localStorageAdd', getAllCartData)
})
</script>

<style lang="scss">
.shopping-cart-page {
    width: 300px;
    min-height: 100px;
    max-height: 500px;
    position: fixed;
    left: -300px;
    top: 50%;
    border-top: 2px solid #000;
    border-bottom: 2px solid #000;
    border-right: 2px solid #000;
    border-radius: 0px 16px 16px 0px;
    transform: translate(300px, -50%);
    padding: 20px 20px 20px 0px;
    box-sizing: border-box;
    cursor: pointer;
    .is-show {
        background-color: #787879;
        padding: 10px 20px;
        box-sizing: border-box;
        ul {
            li {
                margin: 3px 0px;
                display: flex;
                justify-content: space-between;
                font-size: 18px;
                color: #fff;
            }
        }
        .btoom {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-top: 30px;
            span:nth-child(1) {
                display: flex;
                align-items: center;
                justify-content: center;
                width: 80px;
                height: 30px;
                border-radius: 4px;
                background-color: #0d6efd;
                color: #fff;
            }
            span:nth-child(2) {
                color: #fff;
                font-size: 16px;
            }
        }
    }
    .is-no-data {
        height: 60px;
        background-color: #787879;
        padding: 0px 20px;
        box-sizing: border-box;
        span {
            line-height: 60px;
            font-size: 16px;
            color: #fff;
            letter-spacing: 1px;
        }
    }
}
</style>
