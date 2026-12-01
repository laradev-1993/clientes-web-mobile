<script>
export default {
    name: 'BaseButton', //opcional
    props: {
        type: {
            type: String,
            default: 'button',
        },
    },
}
</script>

<template>
    <button
        class="w-full p-3 bg-primario rounded-lg text-white font-medium hover:bg-secundario transition-colors duration-200"
        :type="type"
    >
        <slot />
    </button>
</template>