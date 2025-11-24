<script setup lang="ts">
import { ref } from 'vue'

const query = ref<string>('')

const emit = defineEmits<{
  (e: 'search-submit', query: string): void
}>()

const handleSearchSubmit = () => {
  const trimmedQuery = query.value.trim()
  emit('search-submit', trimmedQuery)
}

const handleClearSearch = () => {
  query.value = ''
  emit('search-submit', '') 
}
</script>

<template>
  <div class="mx-auto p-3 bg-white shadow-xl rounded-xl flex space-x-3">
    <div class="relative flex-1">
      <input
        v-model="query"
        type="text"
        placeholder="Search games..."
        class="w-full border-3 border-gray-200 px-4 py-3 rounded-lg outline-none focus:border-amber-400 transition duration-150 pr-10"
        @keyup.enter.prevent="handleSearchSubmit"
      />
      
      <button 
        v-if="query"
        @click="handleClearSearch"
        class="absolute right-0 top-0 mt-3 mr-3 text-gray-500 transition-transform duration-500 hover:scale-150 p-1"
        aria-label="Clear search"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
        </svg>
      </button>
    </div>
    
    <button
      @click="handleSearchSubmit"
      class="px-5 py-3 bg-red-600 text-white font-semibold rounded-lg transition-transform duration-300 hover:scale-110 shadow-md"
      :disabled="!query.trim()"
    >
      Search
    </button>
  </div>
</template>