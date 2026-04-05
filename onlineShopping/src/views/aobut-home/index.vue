<template>
    <div class="about-home-page">
        <div class="banner"></div>
        <div class="one">
            <p>家电世界 - 让生活更美好</p>
            <p>
                欢迎来到家电世界，您一站式的家电购物解决方案。我们的产品线涵盖了智能家居、厨房电器、清洁工具、个人护理及娱乐设备等多个领域，每一款产品都是我们对创新、效率和设计美学的承诺。无论您是想要为家中增添一份便利，还是寻找提升生活品味的灵感，家电世界都能满足您的需求。
            </p>
            <div class="button" @click="router.push('/list')">
                <div class="box">查</div>
                <div class="box">看</div>
                <div class="box">产</div>
                <div class="box">品</div>
            </div>
        </div>
        <div class="two">
            <ul>
                <li>
                    <i class="iconfont icon-xingzhuang"></i>
                </li>
                <li>
                    <i class="iconfont icon-shumajiadian"></i>
                </li>
                <li>
                    <i class="iconfont icon-richangjiadianreshuihu"></i>
                </li>
                <li>
                    <i class="iconfont icon-richangjiadianyinxiang"></i>
                </li>
            </ul>
        </div>
        <div class="three">
            <ul>
                <li>智慧家电王</li>
                <li>清新家居梦</li>
                <li>省心购家电</li>
                <li>品质生活选</li>
                <li>舒适家之道</li>
            </ul>
        </div>
        <Footer></Footer>
    </div>
</template>

<script setup>
import Footer from '../footer/index.vue'
import { useRouter } from 'vue-router'
const router = useRouter()
</script>

<style lang="scss">
.about-home-page {
    width: 100%;
    height: 100%;

    .banner {
        width: 100%;
        height: 500px;
        background: url('../../assets/image/banner.jpg') no-repeat center;
        background-size: 100% auto;
    }

    .one {
        max-width: 1200px;
        height: 240px;
        margin: auto;
        text-align: center;
        padding: 30px 0px;
        box-sizing: border-box;

        :nth-child(1) {
            font-size: 36px;
            margin-bottom: 10px;
        }

        :nth-child(2) {
            margin: auto;
            width: 800px;
            font-size: 16px;
            line-height: 1.6;
            margin-bottom: 20px;
        }

        .button {
            width: 140px;
            height: 40px;
            display: flex;
            margin: auto;
        }

        .box {
            width: 35px;
            height: 40px;
            display: flex;
            justify-content: center;
            align-items: center;
            font-size: 15px;
            font-weight: 700;
            color: #fff;
            transition: all 0.8s;
            cursor: pointer;
            position: relative;
            background: rgb(58, 165, 253);
            overflow: hidden;

            :nth-child(1) {
                border-radius: 8px 0px 0px 8px;
            }
        }

        .box:before {
            content: '查';
            position: absolute;
            top: 0;
            background: #0f0f0f;
            width: 100%;
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            transform: translateY(100%);
            transition: transform 0.4s;
        }

        .box:nth-child(2)::before {
            transform: translateY(-100%);
            content: '看';
        }

        .box:nth-child(3)::before {
            content: '产';
        }

        .box:nth-child(4)::before {
            transform: translateY(-100%);
            content: '品';
        }

        .button:hover .box:before {
            transform: translateY(0);
        }
    }

    .two {
        width: 100%;
        height: 280px;
        background-color: #f8f9fa;
        display: flex;
        justify-content: center;
        align-items: center;

        ul {
            height: 200px;
            width: 1200px;
            display: flex;
            align-items: center;
            justify-content: space-between;

            li {
                transition: 0.5s ease;

                .iconfont {
                    font-size: 104px;
                    cursor: pointer;
                }

                &:hover {
                    color: darkred;
                    transform: scale(1.2);
                }
            }
        }
    }

    .three {
        width: 100%;
        height: 300px;
        display: flex;
        align-items: center;
        justify-content: center;
        box-sizing: border-box;

        ul {
            width: 1200px;
            display: flex;
            align-items: center;
            justify-content: space-between;

            li {
                display: flex;
                align-items: center;
                justify-content: center;
                width: 200px;
                height: 200px;
                border: 2px solid #eee;
                border-radius: 50%;
                font-size: 26px;
                box-shadow: 0px 2px 4px #0f0f0f;
            }
        }
    }
}
</style>
