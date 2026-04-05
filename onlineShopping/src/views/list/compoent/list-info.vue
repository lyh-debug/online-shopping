<template>
    <div class="list-info-com">
        <div class="list-info-box">
            <div class="left">
                <img :src="nowData.img" alt="" />
            </div>
            <div class="right">
                <div class="right-top">
                    <h1>{{ nowData.text }}</h1>
                    <p>
                        <span>价格：</span><i>{{ nowData.price + '元' }}</i>
                    </p>
                    <p>{{ nowData.content }}</p>
                </div>
                <div class="right-bottom">
                    <span @click="handleAddCart">加入购物车</span>
                </div>
            </div>
        </div>
        <Footer></Footer>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
const nowData = ref()
let getDataInfo = JSON.parse(localStorage.getItem('nowDataInfo'))
if (getDataInfo) {
    nowData.value = getDataInfo
    console.log(nowData.value.img)
}

const handleAddCart = (row) => {
    let getCartData = JSON.parse(localStorage.getItem('cart')) || []
    if (getCartData && getCartData.length > 0) {
        if (getCartData?.some((item) => item.id === row.id)) return
        getCartData.push(nowData.value)
        localStorage.setItem('cart', JSON.stringify(getCartData))
        const event = new Event('localStorageAdd')
        window.dispatchEvent(event)
    } else {
        let data = []
        data.push(nowData.value)
        localStorage.setItem('cart', JSON.stringify(data))
        const event = new Event('localStorageAdd')
        window.dispatchEvent(event)
    }
}
onMounted(() => {})
</script>

<style lang="scss">
.list-info-com {
    width: 100%;
    height: 100%;
    .list-info-box {
        // width: 100%;
        width: 1200px;
        height: 500px;
        display: flex;
        align-items: center;
        justify-content: center;
        .left {
            width: 400px;
            height: 400px;
            border: 2px solid #ccc;
            border-radius: 8px;
            background-color: #fff;
            display: flex;
            align-items: center;
            justify-content: center;
            img {
                width: 300px;
            }
        }
        .right {
            width: 380px;
            height: 400px;
            margin-left: 30px;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            .right-top {
                h1 {
                    font-size: 46px;
                    margin-bottom: 6px;
                }
                p:nth-child(2) {
                    margin-bottom: 6px;
                    font-size: 18px;
                    span {
                        font-weight: 700;
                    }
                    i {
                        font-style: normal;
                        color: red;
                    }
                }
                p:nth-child(3) {
                    margin-bottom: 6px;
                    font-size: 18px;
                    line-height: 1.5;
                }
            }
            .right-bottom {
                span {
                    width: 300px;
                    height: 50px;
                    border: 2px solid #eee;
                    box-sizing: border-box;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 22px;
                    border-radius: 4px;
                    cursor: pointer;
                    &:hover {
                        background-color: chocolate;
                        color: #fff;
                    }
                }
            }
        }
    }
}
</style>
