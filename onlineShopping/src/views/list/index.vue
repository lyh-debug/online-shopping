<template>
    <div class="list-page">
        <div class="list-box">
            <ul>
                <li v-for="i in datas">
                    <div class="left">
                        <img :src="i.img" alt="" />
                        <p>{{ i.text }}</p>
                    </div>
                    <div class="right">
                        <span @click="handleLookInfo(i)">查看详情</span>
                        <span @click="handleAddCart(i)">加入购物车</span>
                    </div>
                </li>
            </ul>
        </div>
        <Footer></Footer>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import Footer from '../footer/index.vue'
import aa from '@/assets/image/11.jpeg'
import bb from '@/assets/image/22.jpeg'
import cc from '@/assets/image/33.jpg'
import dd from '@/assets/image/44.jpeg'
import ee from '@/assets/image/55.jpeg'
const datas = [
    {
        img: aa,
        text: '魔动电饭锅',
        id: 1,
        price: 499,
        content:
            '魔动电饭锅是一款高效节能的智能电饭锅，采用先进的加热技术，使每一粒米饭都能均匀受热，口感更加香糯。适合家庭日常使用，煮饭、煲汤、蒸菜样样精通，让你轻松享受烹饪的乐趣。',
    },
    {
        img: bb,
        text: '苏泊尔水壶',
        id: 2,
        price: 199,
        content:
            '苏泊尔水壶是一款快速加热的电热水壶，采用304不锈钢内胆，安全健康，耐用防锈。具备高效节能、自动断电等功能，让你随时随地都能方便地享用热水，适合家庭、办公室使用。',
    },
    {
        img: cc,
        text: '小天鹅洗衣机',
        id: 3,
        price: 2099,
        content:
            '小天鹅洗衣机是一款智能全自动洗衣机，拥有大容量、低噪音、节能环保等特点。采用先进的洗涤技术和多种洗涤模式，能够高效去污、保护衣物纤维，让你的衣物焕然一新，是家庭洗衣的理想选择。',
    },
    {
        img: dd,
        text: '美的空气炸锅',
        id: 4,
        price: 399,
        content:
            '美的空气炸锅是一款健康无油烟的厨房神器，利用高温空气循环技术，使食物外脆里嫩，保持食材的营养成分。适合烹饪各种炸物，如薯条、鸡翅、炸虾等，让你享受美味的同时更健康。',
    },
    {
        img: ee,
        text: '西门子冰箱',
        id: 5,
        price: 3099,
        content:
            '西门子冰箱是一款大容量、多功能的智能冰箱，采用先进的制冷技术，保鲜效果出众。具备多种储存模式，能够精确调控温度和湿度，保持食材的新鲜和营养，适合各种家庭需求。',
    },
]
const router = useRouter()
const handleLookInfo = (row) => {
    localStorage.setItem('nowDataInfo', JSON.stringify(row))
    router.push('/list-info')
}

const handleAddCart = (row) => {
    let getCartData = JSON.parse(localStorage.getItem('cart')) || []
    if (getCartData && getCartData.length > 0) {
        if (getCartData?.some((item) => item.id === row.id)) return
        getCartData.push(row)
        localStorage.setItem('cart', JSON.stringify(getCartData))
        const event = new Event('localStorageAdd')
        window.dispatchEvent(event)
    } else {
        let data = []
        data.push(row)
        localStorage.setItem('cart', JSON.stringify(data))
        const event = new Event('localStorageAdd')
        window.dispatchEvent(event)
    }
}
</script>

<style lang="scss">
.list-page {
    width: 100%;
    height: 100%;

    .list-box {
        padding: 30px;
        text-align: center;
        box-sizing: border-box;
        display: flex;
        justify-content: center;

        ul {
            width: 1200px;
            display: grid;
            grid-template-columns: 1fr 1fr 1fr;
            gap: 40px;

            li {
                display: flex;
                align-items: center;

                .left {
                    flex: 1;

                    img {
                        width: 200px;
                    }

                    p {
                        font-size: 16px;
                    }
                }

                .right {
                    flex: 1;
                    display: flex;
                    flex-direction: column;

                    span {
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        width: 100px;
                        height: 30px;
                        border: 1px solid #000;
                        border-radius: 8px;
                        margin-bottom: 20px;
                        cursor: pointer;
                        margin-left: 30px;
                    }
                }
            }
        }
    }
}
</style>
