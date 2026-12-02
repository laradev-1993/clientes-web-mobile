<script>

import { logout, subscribeToAuthStateChange } from './services/auth.js';



    export default{
        name: 'App',

        data() {
            return {
                user: {       // <-- Datos del usuario que está autenticado - si es que hay
                     id: null,
                    email: null,
                    display_name: null,
                    bio: null,

                }
            }
        },
        methods: {
            async submitLogout() {
            try {
                await logout();

                // Redirección
                this.$router.push('/ingresar');

            } catch (error) {
                console.error('Error al cerrar sesión:', error);
            }
    }
        },
        mounted(){
             subscribeToAuthStateChange(userData => this.user = userData);
           
        }
        
    }

</script>


<template>
    <nav class="flex items-center gap-8 h-15 p-6 bg-slate-950 text-white shadow-md">

             <!-- Reemplazar la etiqueta <a></a> por <RouterLink> -->

        <RouterLink class="flex items-center gap-2 text-lg" to="/">
            <img class="h-10 w-auto" src="/chatRM_logo.png" alt="logo del chat room" />

         </RouterLink>

        <ul class="flex items-center gap-4 ml-auto">

            <li><RouterLink to="/">Home</RouterLink></li>
           
        <template v-if="user.id !== null">
            <li><RouterLink to="/mi-perfil">Mi perfil</RouterLink></li>
            <li><RouterLink to="/publicaciones">Publicaciones</RouterLink></li>
            <li><RouterLink to="/chat">Chat público</RouterLink></li>
             <li class="flex items-center gap-3">
                <div class="flex items-center gap-2 text-sm">
                    <div class="bg-lavanda rounded-full p-2">
                        <span aria-hidden="true">👤</span>
                    </div>

                    <span>{{ user.email }}</span>
                </div>

                <form action="#" @submit.prevent="submitLogout">
                    <button
                        class="cursor-pointer bg-secundario hover:bg-primario px-3 py-2 rounded-md text-sm text-white transition-colors duration-200"
                        type="submit"
                    >
                        Cerrar sesión
                    </button>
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