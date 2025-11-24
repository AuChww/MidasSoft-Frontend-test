
import { defineStore } from 'pinia';
import { ref } from 'vue';

interface Game {
  id: number;
  title: string;
  category: string;
  rating: number;
  thumbnail: string;
}

interface Api {
  result: Game[];
  totalPage: number;
  length: number;
}

export const useGameStore = defineStore('gameStore', () => {
  const gamesRecord = ref<Record<number, Game[]>>({});
  const totalPage = ref(0);
  const totalGame = ref(0);
  const currentRows = ref(10);

  const getAllGames = async (page : number, rowPerPage : number) => {
    if (currentRows.value !== rowPerPage) {
            gamesRecord.value = {};
            currentRows.value = rowPerPage;
        }

    const response = await $fetch<Api>('https://fe-test-api.midassoft.dev/api/games',{
      method: 'POST',
      body: {
        page: page,
        rowPerPage: rowPerPage,
      }
    });

    gamesRecord.value[page] = response.result;
    totalPage.value = response.totalPage;
    totalGame.value = response.length;
  };

  return {
    gamesRecord,
    totalGame,
    totalPage,
    currentRows,
    getAllGames,
  };
});