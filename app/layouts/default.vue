<script setup lang="ts">
import TheNavbar from '~/_components/Navbar.vue';
</script>

<template>
    <div>
        <TheNavbar /> 
        <main>
            <slot /> 
        </main>
    </div>
</template>