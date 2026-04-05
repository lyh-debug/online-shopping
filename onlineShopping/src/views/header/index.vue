<template>
    <div class="online-header">
        <div class="list">
            <div class="list-left">
                <i class="iconfont icon-logo"></i>
            </div>
            <div class="list-right">
                <ul>
                    <li @click="router.push('/')">首页</li>
                    <li @click="router.push('/list')">产品</li>
                    <li @click="router.push('/order')">订单</li>
                    <li @click="router.push('/about-us')">关于我们</li>
                </ul>
            </div>
        </div>
    </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
</script>

<style lang="scss">
.online-header {
    width: 100%;
    height: 100%;
    box-sizing: border-box;
    box-shadow: 0px 2px 3px #ccc, 2px 4px 5px #eee, 3px 6px 6px #ccc;
    display: flex;
    align-items: center;
    justify-content: center;

    .list {
        width: 1200px;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;

        .list-left {
            flex: 1;

            .iconfont {
                font-size: 58px;
            }
        }

        .list-right {
            flex: 9;

            ul {
                display: flex;
                align-items: center;
                justify-content: space-around;
                cursor: pointer;

                li {
                    font-size: 26px;
                    transition: 0.5s ease;

                    &:hover {
                        color: #fda265;
                        transform: translateY(-3px);
                    }
                }
            }
        }
    }
}
</style>
