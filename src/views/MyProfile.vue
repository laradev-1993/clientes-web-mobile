<script>
import BaseH1 from '../components/BaseH1.vue';
import { subscribeToAuthStateChange } from '../services/auth.js';
import { getPostsByUserId } from '../services/posts.js';

export default {
    name: 'MyProfile', //opcional
    components: { BaseH1, },  //Objeto que define qué componentes son los que se va a usar en el <template>
     data(){
        return {
            posts: [],

            user: {
                id: null,
                email: null,
                display_name: null,
                bio: null,
            }
        }
     },
     methods: {
        
// Traer las publicaciones del usuario autenticado y guardae en el state.        
        async loadMyPosts(){
            try {
                this.posts = await getPostsByUserId(this.user.id);
            } catch (error) {
                console.error('Error al cargar tus publicaciones:', error);
            }
        },
    },
    async mounted(){
        subscribeToAuthStateChange(userData => this.user = userData);

        await this.loadMyPosts();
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

                <p v-if="posts.length === 0" class="text-sm text-gray-600">
                    Todavía no publicaste nada.
                </p>

                <ul v-else class="flex flex-col gap-4">
                    <li v-for="post in posts" :key="post.id">
                        <article class="p-6 bg-white rounded-2xl shadow-sm">
                            <time class="text-xs text-gray-600" :datetime="post.created_at">
                                {{ new Date(post.created_at).toLocaleString('es-AR') }}
                            </time>
                            <p class="mt-2 text-gray-800">{{ post.body }}</p>
                        </article>
                    </li>
                </ul>

            </div>

        </div>

    </section>
</template>
