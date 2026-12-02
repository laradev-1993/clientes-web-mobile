<script>

import { supabase } from './services/supabase';
import { logout } from './services/auth';



    export default{
        name: 'App',

        data() {
            return {
                user: {       // <-- Datos del usuario que está autenticado - si es que hay
                    id: null,
                    email: null,

                }
            }
        },
        methods: {
            async submitLogout(){
                try {
                    await logout();
                } catch (error) {
                    console.error('Error al cerrar sesión:', error);
                }
            }
        },
        mounted(){
            // Datos del usuario autenticado
            supabase.auth.onAuthStateChange((event, session) => {
            
            if(session !== null){
                    this.user = {
                    id: session.user.id,
                    email: session.user.email,
                }
            }else{
                 this.user = {  //dejar vacios los datos del usuario autenticado
                    id: null,
                    email: null,
                 }
            }
         });     
           
        }
        
    }

</script>


<template>
    <nav class="flex items-center gap-8 h-15 p-6 bg-slate-950 text-white shadow-md">

             <!-- Reemplazar la etiqueta <a></a> por <RouterLink> -->

        <RouterLink class="flex items-center gap-2 text-lg" to="/">
            <img class="h-10 w-auto" src="/chatRM_logo.png" alt="logo del chat room" />

         </RouterLink>

        <ul class="flex gap-4">

            <li><RouterLink to="/">Home</RouterLink></li>
           
        <template v-if="user.id !== null">
            <li><RouterLink to="/chat">Mi perfil</RouterLink></li>
            <li><RouterLink to="/chat">Chat público</RouterLink></li>
             <li>
                <form action="#" @submit.prevent="submitLogout">
                    <button class="cursor-pointer" type="submit">Cerrar sesión</button>           
                </form>
             </li>
        </template>
        <template v-else>
            <li><RouterLink to="/ingresar">Ingresar</RouterLink></li>
            <li><RouterLink to="/crear-cuenta">Crear cuenta</RouterLink></li>
        </template>
        </ul>
    </nav>

    <main class="container mx-auto p-5">

         <!-- RouterView es el componente de Vue Router que va a mostrar el componente que corresponde 
          a la ruta que se está ingresando -->

        <RouterView />
        
    </main>

    <footer class="bg-slate-950 text-white h-25 flex justify-center items-center">
        <p>Lara Esteva | DWN4AV | Clientes Web Mobile</p>
    </footer>
</template>

<!-- <style>

</style> -->