<script>
import BaseH1 from '../components/BaseH1.vue';
import BaseButton from '../components/BaseButton.vue';
import { getAllPosts, createPost } from '../services/posts.js';
import { subscribeToAuthStateChange } from '../services/auth.js';

export default {
    name: 'Posts', //opcional
    components: { BaseH1, BaseButton, },
    data(){
        return {
            posts: [],

            user: {
                id: null,
                email: null,
                display_name: null,
                bio: null,
            },

            newPost: {
                body: '',
            },

            errorMessage: '',
        }
    },
    methods: {
      
        async loadPosts(){
            try {
                this.posts = await getAllPosts();
            } catch (error) {
                console.error('Error al cargar las publicaciones:', error);
            }
        },

       
         //crea la publicación con el texto del formulario y vuelve a cargar el listado.
         
        async handlePostCreate(){
            try {
                this.errorMessage = '';

                await createPost({
                    user_id: this.user.id,
                    body: this.newPost.body,
                });

                this.newPost.body = '';
                await this.loadPosts();
            } catch (error) {
                console.error('Error al crear la publicación:', error);
                this.errorMessage = 'No pudimos crear la publicación. Intentá de nuevo.';
            }
        },
    },
    async mounted(){
        subscribeToAuthStateChange(userData => this.user = userData);

        await this.loadPosts();
    },
}
</script>

<template>

    <BaseH1>Publicaciones</BaseH1>

    <div class="flex flex-col gap-6 mx-auto w-full max-w-3xl">
        <section class="p-6 bg-white rounded-2xl shadow-md">
            <h2 class="sr-only">Crear una publicación</h2>

            <form class="flex flex-col gap-4" action="#" @submit.prevent="handlePostCreate">
                <div>
                    <label class="sr-only" for="post-body">Texto de la publicación</label>
                    <textarea
                        id="post-body"
                        class="w-full bg-lavanda border border-gray-400 rounded-lg px-3 py-2"
                        rows="3"
                        placeholder="¿Qué querés compartir?"
                        required
                        v-model="newPost.body"
                    ></textarea>
                </div>

                <p v-if="errorMessage" class="text-sm text-center text-red-600" role="alert">
                    {{ errorMessage }}
                </p>

                <BaseButton type="submit">Publicar</BaseButton>
            </form>
        </section>

        <section>
            <h2 class="sr-only">Listado de publicaciones</h2>

            <ul class="flex flex-col gap-4">
                <li v-for="post in posts" :key="post.id">
                    <article class="p-6 bg-white rounded-2xl shadow-md">
                        <header class="mb-3">
                            <h3 class="font-bold text-oscuro">
                                {{ post.user_profiles.display_name ?? post.user_profiles.email }}
                            </h3>
                            <time class="text-xs text-gray-600" :datetime="post.created_at">
                                {{ new Date(post.created_at).toLocaleString('es-AR') }}
                            </time>
                        </header>

                        <p class="text-gray-800">{{ post.body }}</p>
                    </article>
                </li>
            </ul>
            
        </section>

    </div>
</template>