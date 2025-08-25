<template>
    <div class="w-40 h-44 m-2 p-2 rounded-xl bg-white shadow-lg">
        <img :src="'/images/fr.avif'" alt=""/>
        <h2>{{ carInfo.nome }}</h2>
    </div>
</template>

<script>
    export default {
        name:"Car",
        props:{
            carInfo: Object, 
        }
    }
</script>

<style lang="scss" scoped>

</style>