<script setup lang="ts">
import { useRoute } from 'vue-router';

interface GameDetails {
  id: number;
  title: string;
  category: string;
  rating: number;
  description: string;
  features: string[];
  releaseDate: string;
  thumbnail: string;
  screenshots: string[];
}

interface Api {
  data: GameDetails[];
  totalPage: number;
  length: number;
}

const route = useRoute();
const gameId = parseInt(String(route.params.id));
const gameDetails = ref<GameDetails | null>(null);

const getGameById = async (id: number) => {
    try {
        const response = await $fetch<Api>(`https://fe-test-api.midassoft.dev/api/games/${id}`, {
            method: 'GET' 
        });
        gameDetails.value = response.data?.[0] ?? null;
    } catch (error) {
        return null;
    }
  }

onMounted(async () => {
    getGameById(gameId);
});

</script>

<template>
    <div class="bg-linear-to-r from-emerald-500 via-yellow-500 to-amber-500 min-h-screen">
        <div v-if="!gameDetails" class="flex items-center justify-center min-h-screen">
            <h1 class="text-4xl font-bold text-gray-600 animate-bounce ">Loading...</h1>
        </div>
        <div v-else class=" mx-auto overflow-hidden items-center justify-center">
            <img :src="gameDetails.thumbnail" :alt="gameDetails.title" class="w-full max-h-80 h-auto object-cover">
            <div class=" m-6 bg-gray-100 rounded-lg shadow-md grid md:grid-cols-2 grid-cols-1">
                <div class="p-6">
                    <div class="flex mb-4">
                        <h2 class="text-4xl font-bold text-gray-800">{{ gameDetails.title }}</h2>
                    </div>
                    <p class="text-gray-400 text-md mb-12 mx-4">{{ gameDetails.description }}</p>

                    <div class="mb-4">
                        <h3 class="text-xl font-semibold text-gray-700 mb-2">Features</h3>
                        <div class="flex flex-wrap gap-2">
                            <span 
                                v-for="feature in gameDetails.features" 
                                :key="feature" 
                                class="bg-amber-300 text-amber-700 text-sm font-medium mr-2 px-2.5 py-0.5 rounded-full"
                            >
                                {{ feature }}
                            </span>
                        </div>
                    </div>
                    <hr class="my-4 border-gray-300">
                    <p class="text-gray-600 text-lg mb-2"><strong>Category:</strong> {{ gameDetails.category }}</p>
                    <div class="flex">
                        <p class="text-yellow-600 text-lg mb-2"><strong>Rating:</strong> {{ gameDetails.rating }}</p>
                        <div v-if="gameDetails.rating >= 4.5" class="mt-1 ml-1">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 512 512">
                                <path fill="#FF8F1F" d="M266.91 500.44c-168.738 0-213.822-175.898-193.443-291.147c.887-5.016 7.462-6.461 10.327-2.249c8.872 13.04 16.767 31.875 29.848 30.24c19.661-2.458 33.282-175.946 149.807-224.761c3.698-1.549 7.567 1.39 7.161 5.378c-5.762 56.533 28.181 137.468 88.316 137.468c34.472 0 58.058-27.512 69.844-55.142c3.58-8.393 15.843-7.335 17.896 1.556c21.031 91.082 77.25 398.657-179.756 398.657"/>
                                <path fill="#FFB636" d="M207.756 330.827c3.968-3.334 9.992-1.046 10.893 4.058c2.108 11.943 9.04 32.468 31.778 32.468c27.352 0 45.914-75.264 50.782-97.399c.801-3.642 4.35-6.115 8.004-5.372c68.355 13.898 101.59 235.858-48.703 235.858c-109.412 0-84.625-142.839-52.754-169.613M394.537 90.454c2.409-18.842-31.987 32.693-31.987 32.693s26.223 12.386 31.987-32.693M47.963 371.456c.725-8.021-9.594-29.497-11.421-20.994c-4.373 20.344 10.696 29.016 11.421 20.994"/>
                                <path fill="#FFD469" d="M323.176 348.596c-2.563-10.69-11.755 14.14-10.6 24.254c1.155 10.113 16.731 1.322 10.6-24.254"/>
                            </svg>
                        </div>
                    </div>
                    <p class="text-gray-600 text-lg mb-2"><strong>Release Date:</strong> {{ gameDetails.releaseDate }}</p>
                    <hr class="my-4 border-gray-300">
                </div>
                <div class="p-6">
                    <h3 class="text-xl font-semibold text-gray-700 mb-4">Screenshots</h3>
                    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        <img 
                            v-for="(screenshot, index) in gameDetails.screenshots" 
                            :key="index"
                            :src="screenshot" 
                            :alt="'Screenshot ' + (index + 1)" 
                            class="w-full h-80 object-cover rounded-lg shadow-md"
                        >
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>