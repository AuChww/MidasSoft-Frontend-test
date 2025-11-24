<script setup lang="ts">
import { ref } from 'vue';
import SearchBar from '~/_components/SearchBar.vue';
import Page from '~/_components/Page.vue';

interface Game {
  id: number
  title: string
  category: string
  rating: number
  thumbnail: string
}

const searchPending = ref<boolean>(false);
const gamesSearchData = ref<Game[] | undefined>(undefined);
const currentPage = ref<number>(1);
const rowPerPage = ref<number>(10);

const searchGames = async (input : string) => {
    if (!input || !input.trim()) {
        gamesSearchData.value = undefined;
        return;
    }
    searchPending.value = true;
    try {
        const { data } = await useFetch<{ result : Game[]}>(`https://fe-test-api.midassoft.dev/api/search?query=${input}`, {
            method: 'POST'
        });
        gamesSearchData.value = data.value?.result ?? [];
    } catch (e) {
        gamesSearchData.value = [];
    } finally {
        searchPending.value = false;
    }
};
</script>

<template>
  <div class="bg-linear-to-r from-emerald-500 via-yellow-500 to-amber-500 min-h-screen">
    <div class="p-6">
        <SearchBar @search-submit="searchGames"/>
        <div v-if="searchPending" class="mt-20 text-center text-gray-500">
            <h1 class="text-4xl font-bold text-gray-600 animate-bounce ">Searching...</h1>
        </div>
        <div v-else>
            <Page 
                :games-search-data="gamesSearchData"
                v-model:current-page="currentPage" 
                v-model:row-per-page="rowPerPage" 
            />
        </div>
    </div>
  </div>
</template>