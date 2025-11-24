<script setup lang="ts">
import Card from './Card.vue';
import { useRouter, useRoute } from '#app';
import { ref, watch, onMounted, computed } from 'vue';
import { useGameStore } from '~/store/gameStore';

interface Game {
  id: number
  title: string
  category: string
  rating: number
  thumbnail: string
}

const props = defineProps({
    gamesSearchData: { type: Array, default: null } 
});

const router = useRouter();
const route = useRoute();
const gameStore = useGameStore();

const pendingStatus = ref<boolean>(true);
const errorStatus = ref(null);

const gamesData = ref<Game[]>([]); 
const rowsOptions: number[] = [5, 10, 20, 50, 100]; 

const currentPage = computed<number>(() => parseInt(String(route.query.page || 1)));
const rowPerPage = computed<number>(() => parseInt(String(route.query.rows || 10)));

const fetchGames = async (page : number, rowPerPage : number) => {
    if (props.gamesSearchData !== null) {
        gamesData.value = props.gamesSearchData as Game[];
        return;
    }
    
    if (gameStore.gamesRecord[page] && gameStore.currentRows === rowPerPage) {
        gamesData.value = gameStore.gamesRecord[page];
        pendingStatus.value = false;
        return;
    }
    
    pendingStatus.value = true;
    errorStatus.value = null;

    try {
        await gameStore.getAllGames(page, rowPerPage);
        gamesData.value = gameStore.gamesRecord[page] as Game[];
    } catch (err: any) {
        errorStatus.value = err;
    } finally {
        pendingStatus.value = false;
    }
};

const updateRowPerPage = (event: any) => {
    const newRows = parseInt(event.target.value);
    router.push({ query: { page: 1, rows: newRows } });
};

const updateCurrentPage = (newPage: number) => {
    router.push({ query: { ...route.query, page: newPage } });
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

onMounted(() => {
    fetchGames(currentPage.value, rowPerPage.value);
});

watch([currentPage, rowPerPage], ([newPage, newRows]) => {
    if (props.gamesSearchData === null) {
        fetchGames(newPage, newRows);
    }
}, { immediate: false });

watch(() => props.gamesSearchData, (newSearchData) => {
    if (newSearchData !== null) {
        gamesData.value = newSearchData as Game[];
    } else {
        fetchGames(currentPage.value, rowPerPage.value);
    }
}, { deep: true });

const handleClick = (id: number) => {
    router.push(`/games/${id}`);
};
</script>

<template>
    <div v-if="pendingStatus && gamesSearchData === null" class=" flex items-center justify-center py-20">
        <h1 class="text-4xl font-bold text-gray-600 animate-bounce ">Loading...</h1>
    </div>
    <div v-else-if="errorStatus && gamesSearchData === null" class=" flex items-center justify-center py-20">
        <h1 class="text-2xl font-bold text-red-600">Error loading : {{ errorStatus }}</h1>
    </div>
    
    <div v-else>
        <div v-if="gamesData.length === 0" class="mt-20 text-4xl font-bold text-center text-white">
            No games found.
        </div>
        
        <div v-else class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
            <Card
                v-for="game in gamesData"
                :key="game.id"
                :game="game"
                @click="handleClick(game.id)"
            />
        </div>

        <div v-if="gamesSearchData === null" class="sm:flex-row mt-8 py-4 px-2">
            <div class="flex justify-center space-x-2">
                <div v-if="gameStore.totalPage > 1" class="flex space-x-2"> 
                    <button @click="updateCurrentPage(currentPage - 1)" :disabled="currentPage === 1" class="px-1 py-1 bg-white text-emerald-600 rounded-4xl shadow-md disabled:opacity-50 hover:bg-gray-100 transition">
                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" class="hover:scale-125 transition-transform duration-300">
                            <path fill="currentColor" d="M2 12c0 5.52 4.48 10 10 10s10-4.48 10-10S17.52 2 12 2S2 6.48 2 12m10-2.79V11h3c.55 0 1 .45 1 1s-.45 1-1 1h-3v1.79c0 .45-.54.67-.85.35l-2.79-2.79c-.2-.2-.2-.51 0-.71l2.79-2.79a.5.5 0 0 1 .85.36"/>
                        </svg>
                    </button>

                    <span class="px-4 py-2 bg-emerald-600 border-4 text-white rounded-lg shadow-md font-bold flex items-center">
                        {{ currentPage }} / {{ gameStore.totalPage }}
                    </span>

                    <button @click="updateCurrentPage(currentPage + 1)" :disabled="currentPage === gameStore.totalPage" class="px-1 py-1 bg-white text-emerald-600 rounded-4xl shadow-md disabled:opacity-50 hover:bg-gray-100 transition">
                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" class="hover:scale-125 transition-transform duration-300">
                            <path fill="currentColor" d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12s4.48 10 10 10s10-4.48 10-10m-10 1H8v-2h4V8l4 4l-4 4z"/>
                        </svg>
                    </button>
                </div>
                <div v-else-if="gamesData.length > 0" class="flex space-x-2">
                    <span class="px-4 py-2 bg-emerald-500 text-white rounded-lg shadow-md font-bold flex items-center">
                        {{ currentPage }} / 1
                    </span>
                </div>
            </div>
            <div class="flex justify-center mt-4  ">
                <label for="row-per-page" class="text-white mr-2"></label>
                <select 
                    id="row-per-page" 
                    :value="rowPerPage"
                    @change="updateRowPerPage"
                    class="p-2 border-white text-white border-4 rounded-lg bg-emerald-600 font-semibold shadow-md"
                >
                    <option v-for="option in rowsOptions" :key="option" :value="option">
                        {{ option }}
                    </option>
                </select>
            </div>
        </div>
    </div>
</template>