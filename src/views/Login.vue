<script>
import BaseH1 from '../components/BaseH1.vue';
import BaseInput from '../components/BaseInput.vue';
import BaseButton from '../components/BaseButton.vue';
import { login } from '../services/auth.js';

export default {
    name: 'Login',
    components: { BaseH1, BaseInput, BaseButton, }, //Objeto que define qué componentes son los que se va a usar en el <template>
     data(){
        return{
            user:{   
                email: '',
                password: '',
            },
            loading: false,  //--ESTADO DE CARGA -- flag que marque cuando la petición está trabajando.
        }
    },
    methods:{
        async submitForm(){
            // console.log(this.user)

            try {
                this.loading = true;
                
                await login({
                    email: this.user.email,
                    password: this.user.password,
                });

                // redirección
                this.$router.push('/');
            } catch (error) {
                 console.error('Error al iniciar sesión:', error);
            }
            this.loading = false;
        }
    }
}
</script>

<template>
    <BaseH1>Iniciar sesión</BaseH1>

    <section class="mx-auto p-8 w-full max-w-md bg-white rounded-2xl shadow-md">

        <img class="mx-auto mb-4 h-12 w-auto" src="/chatRM_logo.png" alt="logo de chat RM">

        <h2 class="text-2xl font-bold text-center text-oscuro">¡Qué bueno verte de nuevo!</h2>
        <p class="mt-2 mb-10 text-sm text-center text-gray-600">
            Ingresá a tu cuenta para conectarte con la comunidad.
        </p>

        <form class="flex flex-col gap-5" action="#" @submit.prevent="submitForm">
            <BaseInput
                id="email"
                label="Email"
                type="email"
                placeholder="tu@email.com"
                v-model="user.email"
            />

            <BaseInput
                id="password"
                label="Contraseña"
                type="password"
                placeholder="Ingresá tu contraseña"
                v-model="user.password"
            />

            <BaseButton type="submit">Iniciar sesión</BaseButton>
        </form>

        <p class="mt-6 text-sm text-center text-gray-600">
            ¿No tenés una cuenta?
            <RouterLink class="font-medium text-secundario" to="/crear-cuenta">Crear cuenta</RouterLink>
        </p>
    </section>
</template>