<script>
import BaseH1 from '../components/BaseH1.vue';

export default {
    name: 'PublicChat', //opcional
    components: { BaseH1, },  //Objeto que define qué componentes son los que se va a usar en el <template>
}
</script>

<template>
    <BaseH1>Sala de chat</BaseH1>

    <div class="flex flex-col gap-4 mx-auto w-full max-w-3xl rounded-xl shadow-md p-4 bg-white mb-5">
        <section class="h-96 overflow-y-auto">
            <h2 class="sr-only">Lista de mensajes</h2>

            <!-- (la conversación) -->
             <ol class="flex flex-col gap-3 items-start">
                <li class="bg-purple-200 text-purple-950 border border-purple-200 rounded-2xl rounded-br-sm p-3">
                    <div class="text-sm font-bold mb-1">xxx@xx</div>
                    <div class="">Mensaje</div>
                    <div class="text-gray-600 text-xs mt-2">fecha</div>
                </li>
                <!-- <li class="bg-purple-200 text-purple-950 border border-purple-200 rounded-2xl rounded-br-sm p-3">
                    <div class="text-sm font-bold mb-1">xxx@xx</div>
                    <div class="">Mensaje</div>
                    <div class="text-gray-600 text-xs mt-2">fecha</div>
                </li> -->
                <!-- Mensaje recibido: bg-white text-gray-800 border border-gray-200 -->
             </ol>
        </section>
       
        <section class="bg-gray-100 border border-purple-200 rounded-xl shadow-md">
             <h2 class="sr-only">Enviar un mensajes</h2>

            <form class="flex flex-col gap-4 p-4" action="#">
                <div>
                    <label class="block mb-1 text-sm text-gray-600" for="email">Email</label>
                    <input type="email" id="email" class="w-full sm:w-1/2 bg-white border border-violet-300 rounded-md px-2 py-1">
                </div>

                <div class="flex items-end gap-4 w-full">
                    <div class="flex-1">
                        <label for="body" class="block mb-1 text-sm text-gray-600">Mensaje</label>
                        <textarea id="body" class="w-full bg-white border border-violet-300 rounded-md px-2 py-1"></textarea>
                    </div>

                    <div>
                        <button type="submit" class=" bg-purple-600 shadow-lg shadow-indigo-500/50 text-white p-3 mb-2 rounded-md hover:bg-purple-700 transition-colors duration-200">Enviar</button>
                    </div>
                </div>
            </form>
        </section>
    </div>
</template>