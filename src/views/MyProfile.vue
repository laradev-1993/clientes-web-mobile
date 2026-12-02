<script>
import BaseH1 from '../components/BaseH1.vue';
import { subscribeToAuthStateChange } from '../services/auth.js';

export default {
    name: 'MyProfile', //opcional
    components: { BaseH1, },  //Objeto que define qué componentes son los que se va a usar en el <template>
     data(){
        return {
            user: {
                id: null,
                email: null,
                display_name: null,
                bio: null,
            }
        }
     },
     mounted(){
        subscribeToAuthStateChange(userData => this.user = userData);
     },   
}
</script>

<template>
    <section class="min-h-screen bg-lavanda py-10 px-5">

        <div class="max-w-3xl mx-auto">

           
            <BaseH1>Mi Perfil</BaseH1>

           
            <div class="bg-white rounded-2xl shadow-sm p-6 md:p-8 mt-6">

                <div class="flex flex-col md:flex-row gap-6">

                    <div class="flex-1">

                        <h2 class="text-2xl font-bold text-oscuro">
                            {{ user.display_name ?? '-' }}
                        </h2>

                        <p class="text-sm text-secundario mt-2">
                            {{ user.email }}
                        </p>

                        <p class="text-sm text-gray-600 leading-relaxed mt-5">
                            {{ user.bio ?? '-' }}
                        </p>

                    </div>

                </div>

            </div>

            <!-- las publicaciones -->
            <div class="mt-8">

                <h2 class="text-2xl font-bold text-oscuro mb-5">
                    Mis publicaciones
                </h2>

            </div>

        </div>

    </section>
</template>
