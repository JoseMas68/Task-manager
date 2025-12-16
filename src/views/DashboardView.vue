<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { useTodoStore } from '../stores/todo'
import TaskInput from '../components/TaskInput.vue'
import TaskItem from '../components/TaskItem.vue'
import EmptyState from '../components/EmptyState.vue'

const authStore = useAuthStore()
const todoStore = useTodoStore()
const router = useRouter()

onMounted(() => {
  todoStore.fetchTasks()
})

const handleLogout = async () => {
  try {
    await authStore.signOut()
    router.push('/auth/login')
  } catch (e) {
    console.error('Logout failed:', e)
  }
}
</script>

<template>
  <div class="min-h-screen bg-gray-50 flex flex-col">
    <!-- Navbar -->
    <nav class="bg-white shadow-sm sticky top-0 z-10">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between h-16">
          <div class="flex items-center">
            <span class="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
              P4 TaskManager
            </span>
          </div>
          <div class="flex items-center gap-4">
            <span class="text-sm text-gray-500 hidden sm:block">
              {{ authStore.user?.email }}
            </span>
            <button 
              @click="handleLogout"
              class="text-sm text-gray-600 hover:text-red-600 font-medium px-3 py-1 rounded-md hover:bg-red-50 transition-colors"
            >
              Salir
            </button>
          </div>
        </div>
      </div>
    </nav>

    <!-- Main Content -->
    <main class="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      <!-- Stats / Header -->
      <div class="mb-8">
        <h2 class="text-2xl font-bold text-gray-900 mb-1">
          Hola, {{ authStore.user?.email?.split('@')[0] || 'Usuario' }} 👋
        </h2>
        <p class="text-gray-500">
          Tienes <span class="font-bold text-blue-600">{{ todoStore.pendingCount }}</span> tareas pendientes de {{ todoStore.totalCount }}.
        </p>
      </div>

      <!-- Input Section -->
      <div class="mb-8">
        <TaskInput />
      </div>

      <!-- Loading State -->
      <div v-if="todoStore.loading && todoStore.tasks.length === 0" class="py-12 flex justify-center">
        <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>

      <!-- Error State -->
      <div v-else-if="todoStore.error" class="p-4 bg-red-50 text-red-600 rounded-lg mb-6">
        Error al cargar tareas: {{ todoStore.error }}
      </div>

      <!-- Task List -->
      <div v-else class="space-y-4">
        <div v-if="todoStore.tasks.length === 0">
          <EmptyState />
        </div>
        
        <TransitionGroup 
          name="list" 
          tag="div" 
          class="space-y-3"
        >
          <TaskItem 
            v-for="task in todoStore.tasks" 
            :key="task.id" 
            :task="task" 
          />
        </TransitionGroup>
      </div>

    </main>

    <footer class="py-6 text-center text-gray-400 text-sm">
      <p>&copy; 2023 Proyecto P4. Codeia.</p>
    </footer>
  </div>
</template>

<style scoped>
.list-enter-active,
.list-leave-active {
  transition: all 0.3s ease;
}
.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateY(10px);
}
</style>
