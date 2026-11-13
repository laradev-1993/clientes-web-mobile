<script>
import BaseH1 from '../components/BaseH1.vue';

export default {
    name: 'Home', //opcional
    components: { BaseH1, },  //Objeto que define qué componentes son los que se va a usar en el <template>
}
</script>

<template>
    <BaseH1>¡Página de bienvenida!</BaseH1>
</template>