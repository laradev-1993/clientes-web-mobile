<script>
import BaseH1 from '../components/BaseH1.vue';

export default {
    name: 'PublicChat', //opcional
    components: { BaseH1, },  //Objeto que define qué componentes son los que se va a usar en el <template>
}
</script>

<template>
    <BaseH1>Sala de chat</BaseH1>

    <div class="flex flex-col gap-4 mx-auto w-full max-w-3xl">
        <section class="h-96 overflow-y-auto">
            <h2>Lista de mensajes</h2>
            <!-- (el chat en sí) -->
        </section>
        
        <section>
            <h2>Enviar un mensaje</h2>

            <form class="flex items-end gap-4 w-full" action="#">
                <div>
                    <label for="email">Email</label>
                    <input type="email" id="email">
                </div>

                 <div class="flex-1">
                    <label for="body">Mensaje</label>
                    <textarea type="body" id="body" class="w-full"> </textarea>
                </div>

                <div>
                    <button type="submit">Enviar</button>
                </div>
            </form>
        </section>
    </div>
</template>