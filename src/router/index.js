import{createRouter, createWebHistory } from "vue-router";

 import dashboad from '../pages/master/dashboad.vue'
 import proprietaire from '../pages/master/proprietaire.vue'
 import listcar from '../pages/master/listcar.vue'


 const routes = [
	 {
     name: 'Dashboard',
     path: '/',
     component:dashboad,
    },
       
    { name: 'listcar', path: '/listcar', component:listcar},

    { name: 'proprietaire', path: '/proprietaire', component:proprietaire}
     
    	
    
 ];
  
  const router = Router();
  export default router;
  function Router(){
  const router = new createRouter({
		history: createWebHistory(),
		routes,
    });
	return router;
 }