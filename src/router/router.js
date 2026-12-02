// ACÁ SE DEFINEN LAS RUTAS

// 1° Importar las 2 funciones de vue router:
import { createRouter, createWebHistory } from "vue-router";
import { subscribeToAuthStateChange } from "../services/auth.js";
import Home from "../views/Home.vue";
import PublicChat from "../views/PublicChat.vue";
import Login from "../views/Login.vue";
import Register from "../views/Register.vue";
import MyProfile from '../views/MyProfile.vue';
import Posts from '../views/Posts.vue';


// 2° Definir la lista de ruta (un array - c/ objeto representa una ruta y sus características):

const routes = [
    {
        path: '/',
        component: Home,
    },
     {
        path: '/ingresar',
        component: Login,
    },
     {
        path: '/crear-cuenta',
        component: Register,
    },
     {
        path: '/chat',
        component: PublicChat,
        meta: { protected: true, },
    },
    {
        path: '/mi-perfil',
        component: MyProfile,
        meta: { protected: true, },
    },
    {
        path: '/publicaciones',
        component: Posts,
        meta: { protected: true, },
    },
];

// 3° Crear el router con createRouter().

const router = createRouter({
    routes,                      // --> Pasamos la lista de las rutas
    history: createWebHistory(),   // --> Indica como Vue Router debe manejar el historial de la aplicación.

});

//---- Restingir el acceso a algunas rutas.
let user = {
    id: null,
    email: null,
}
subscribeToAuthStateChange(userData => user = userData);

router.beforeEach((to, from) => {       // to: ruta destino | from: ruta origen
    if(to.meta.protected && user.id === null){
        return '/ingresar';
    }
});

// 4° Exportar el router para que los otros archivos lo puedan utilizar:
export default router;