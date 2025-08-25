<template>
  <div class="sm:px-50 flex flex-wrap justify-between ">
    <Car v-for="car in car" :key="car.id" :carInfo="car"/>
  </div>
  
</template>

<script>
import Car from"@/components/Car.vue";
 export default {
        name:"listcar",
        components:{
          Car,
        },
        //le fonction data renvoie les variable qu'on va utiliser 
        data(){
          return{
            car: [],
          };
        },

        mounted(){
         const url='https://parallelum.com.br/fipe/api/v1/carros/marcas';

         fetch(url)
         .then(response=>response.json())
         .then(data => {
          this.car = data;
          })
         .catch((error)=>console.error("Problem fetching car",error));
         
        },

    };
</script>

<style>

</style>