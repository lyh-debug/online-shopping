<template>
    <router-view></router-view>
</template>

<script setup>
</script>


<style lang="scss">
body,
html {
    margin: 0;
    width: 100%;
    height: 100%;
    overflow: hidden;
}

ul,
h1 {
    margin: 0;
    padding: 0;
    list-style-type: none;
}

a {
    text-decoration: none;
}

.clear-float:after {
    display: block;
    overflow: hidden;
    clear: both;
    height: 0;
    content: '';
    zoom: 1;
}

#app {
    width: 100%;
    height: 100%;
    font-size: 14px;
    font-family: MicrosoftYaHei;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
}
</style>
