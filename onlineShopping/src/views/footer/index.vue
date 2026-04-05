<template>
    <div class="online-footer">
        <ul>
            <li>
                <p>关于家电网</p>
                <p>家电网致力于为用户提供高品质、智能化的家用电器产品，通过不断创新和优化服务，提升用户的家居生活品质。</p>
            </li>
            <li>
                <p>导航</p>
                <p>正品保证</p>
                <p>价格优势</p>
                <p>专业咨询</p>
                <p>便捷配送</p>
                <p>无忧售后</p>
            </li>
            <li>
                <p>联系方式</p>
                <p>地址:XXXXXXXXXX</p>
                <p>电话:XXXXXXXX</p>
                <p>邮箱:XXXX.com</p>
            </li>
        </ul>
    </div>
</template>

<script setup></script>

<style lang="scss">
.online-footer {
    width: 100%;
    height: 300px;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #f8f9fa;

    // background-color: #000;
    ul {
        width: 1200px;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: space-around;

        li {
            height: 150px;

            p:nth-child(1) {
                font-size: 26px;
                font-weight: 500;
                margin-bottom: 10px;
            }

            p {
                line-height: 2;
            }
        }

        li:nth-child(1) {
            p:nth-child(2) {
                width: 250px;
            }
        }

        li:nth-child(2) {
            p {
                cursor: pointer;
            }
        }
    }
}
</style>
