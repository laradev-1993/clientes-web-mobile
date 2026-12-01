<script>
import BaseH1 from '../components/BaseH1.vue';
import { supabase } from '../services/supabase.js';

const exampleMessages = [ 
    {
        id: 1,
        email: 'maria@chat.com',
        body: 'Hola, ¿cómo estás?',
        created_at: new Date(),
    },
    {
        id: 2,
        email: 'elisa@chat.com',
        body: 'Todo bien, ¿vos?',
        created_at: new Date(),
    },
    {
        id: 3,
        email: 'maria@chat.com',
        body: 'Muy bien',
        created_at: new Date(),
    },
];

export default {
    name: 'PublicChat', //opcional
    components: { BaseH1, },  //Objeto que define qué componentes son los que se va a usar en el <template>
    
    //En general, data nos permite definir el "state" (los valores que un determinado elemento tiene en un momento específico del tiempo) del componente. 
    //En Vue, "state" --> valores propios del complente, que pueden variar con el tiempo.     
    data() {
       return{
            messages: [],
            
            newMessage:{ 
                email: '',
                body: '',
            }     
       } 
    },
    methods: { //sirve para definir funciones para el componente
       async handleMessageSend(){
            const { error } = await supabase 
                .from('public_chat_messages')
                .insert({
                    email: this.newMessage.email,
                    body: this.newMessage.body
                });   
                
            if(error){
                console.error('Error. No se pudo enviar el nuevo mensaje del chat', error);
                return;
            }    
          
            this.newMessage.email = '';
            this.newMessage.body = '';
        },
    },   
    async mounted(){
        //acá se leen los mensajes de la tabla de supabase
        const { data, error } = await supabase
                    .from('public_chat_messages')
                    .select();

            if(error){
            console.log('Error al traer los mensajes del chat', error);
            return;
        } 
        
        this.messages = data;       


    // Para RECIBIR los nuevos mensajes en tiempo real        
       const chatChannel = supabase.channel('public_chat');    

       chatChannel.on(
            'postgres_changes',
            {
                event: 'INSERT',
                schema: 'public',
                table: 'public_chat_messages',
            },
            payload => {
                this.messages.push(payload.new);
            }
       );

       //suscribirse al canal para recibir los mensajes
       chatChannel.subscribe();  // --> sin el subscribe NO funciona.
    }
}
</script>

<template>
    <BaseH1>Sala de chat</BaseH1>

    <div class="flex flex-col gap-4 mx-auto w-full max-w-3xl rounded-xl shadow-md p-4 bg-white mb-5">
        <section class="h-96 overflow-y-auto">
            <h2 class="sr-only">Lista de mensajes</h2>

            <!-- (la conversación) -->
             <ol class="flex flex-col gap-3 items-start">
                
                <li 
                    v-for="message in messages"
                    class="bg-purple-200 text-purple-950 border border-purple-200 rounded-2xl rounded-br-sm p-3"
                >
                    <div class="text-sm font-bold mb-1">{{ message.email }}</div>
                    <div class="">{{ message.body }}</div>
                    <div class="text-gray-600 text-xs mt-2">{{ message.created_at }}</div>
                </li>
                
                <!-- Mensaje recibido: bg-white text-gray-800 border border-gray-200 -->
             </ol>
        </section>
       
        <section class="bg-gray-100 border border-purple-200 rounded-xl shadow-md">
             <h2 class="sr-only">Enviar un mensajes</h2>

            <form 
                class="flex flex-col gap-4 p-4" 
                action="#"
                @submit.prevent="handleMessageSend"
            >
                <div>
                    <label class="block mb-1 text-sm text-gray-600" for="email">Email</label>
                    <input 
                        type="email" 
                        id="email" 
                        class="w-full sm:w-1/2 bg-white border border-violet-300 rounded-md px-2 py-1"
                        v-model="newMessage.email" 
                        > 
                </div>

                <div class="flex items-end gap-4 w-full">
                    <div class="flex-1">
                        <label for="body" class="block mb-1 text-sm text-gray-600">Mensaje</label>
                        <textarea 
                            id="body" 
                            class="w-full bg-white border border-violet-300 rounded-md px-2 py-1"
                            v-model="newMessage.body" 
                        ></textarea>
                    </div>

                    <div>
                        <button type="submit" class=" bg-purple-600 shadow-lg shadow-indigo-500/50 text-white p-3 mb-2 rounded-md hover:bg-purple-700 transition-colors duration-200">Enviar</button>
                    </div>
                </div>
            </form>
        </section>
    </div>
</template>