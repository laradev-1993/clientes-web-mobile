<script>

export default {
    name: 'Home', //opcional
    // components: { BaseH1, },  //Objeto que define qué componentes son los que se va a usar en el <template>
}
</script>

<template>
    <section class="flex flex-col items-center gap-10 mx-auto px-4 py-12 max-w-6xl lg:flex-row lg:justify-between lg:py-20">
        <div class="flex flex-col items-center gap-6 text-center lg:items-start lg:text-left lg:max-w-xl">
            <p class="text-xs font-medium tracking-widest text-secundario uppercase">
                Comunidad de realidad mixta
            </p>

            <h1 class="text-4xl font-bold text-oscuro sm:text-5xl lg:text-6xl">
                Conectá con
                <span class="block text-secundario">nuevas realidades</span>
            </h1>

            <p class="text-lg text-gray-600">
                Bienvenido a Chat RM, un espacio para compartir ideas, descubrir experiencias y conectar con personas apasionadas por la realidad mixta. Explorá publicaciones y participá de nuestra comunidad.
            </p>

            <div class="flex flex-col gap-4 w-full sm:flex-row sm:w-auto">
                <RouterLink
                    to="/ingresar"
                    class="px-6 py-3 bg-blanco border border-primario rounded-xl text-center text-primario font-medium"
                >
                    Iniciar sesión
                </RouterLink>

                <RouterLink
                    to="/chat"
                    class="px-6 py-3 bg-primario rounded-xl text-center text-white font-medium"
                >
                    Unirse al chat
                </RouterLink>
            </div>
        </div>

       <img src="/home_img.png" alt="dibujo de gafas de realidad virtual" class="w-full max-w-sm lg:max-w-md">
    </section>
</template>