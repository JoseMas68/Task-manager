<script setup lang="ts">
import { ref } from 'vue'
import { useTodoStore } from '../stores/todo'

const todoStore = useTodoStore()
const newTitle = ref('')
const isSubmitting = ref(false)

const handleSubmit = async () => {
  if (!newTitle.value.trim()) return

  isSubmitting.value = true
  try {
    await todoStore.addTask(newTitle.value)
    newTitle.value = ''
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <form @submit.prevent="handleSubmit" class="relative">
    <input 
      v-model="newTitle"
      type="text" 
      placeholder="¿Qué tienes pendiente hoy?"
      :disabled="isSubmitting"
      class="w-full pl-5 pr-12 py-4 bg-white border-2 border-gray-100 rounded-xl shadow-sm placeholder-gray-400 text-gray-900 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all disabled:bg-gray-50 disabled:cursor-not-allowed"
      autofocus
    />
    <button 
      type="submit"
      :disabled="!newTitle.trim() || isSubmitting"
      class="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:bg-gray-300 transition-colors"
    >
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-5 h-5">
        <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
      </svg>
    </button>
  </form>
</template>
