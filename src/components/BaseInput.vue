<script>
export default {
    name: 'BaseInput', //opcional
    props: {
        id: {
            type: String,
            required: true,
        },
        label: {
            type: String,
            required: true,
        },
        type: {
            type: String,
            default: 'text',
        },
        placeholder: {
            type: String,
            default: '',
        },
        modelValue: {
            type: String,
            default: '',
        },
    },
    emits: ['update:modelValue'],
}
</script>

<template>
    <div>
        <label class="block mb-1 text-sm font-medium text-oscuro" :for="id">{{ label }}</label>
        <input
            class="w-full bg-lavanda border border-gray-400 rounded-lg px-3 py-2"
            :id="id"
            :type="type"
            :placeholder="placeholder"
            :value="modelValue"
            @input="$emit('update:modelValue', $event.target.value)"
        >
    </div>
</template>