import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { supabase } from '../lib/supabase'

export interface Todo {
    id: string
    user_id: string
    title: string
    is_completed: boolean
    created_at: string
}

export const useTodoStore = defineStore('todo', () => {
    const tasks = ref<Todo[]>([])
    const loading = ref(false)
    const error = ref<string | null>(null)

    // Fetch tasks
    const fetchTasks = async () => {
        loading.value = true
        error.value = null
        try {
            const { data, error: err } = await supabase
                .from('todos')
                .select('*')
                .order('created_at', { ascending: false })

            if (err) throw err
            tasks.value = data as Todo[]
        } catch (e: any) {
            console.error('Error fetching tasks:', e)
            error.value = e.message
        } finally {
            loading.value = false
        }
    }

    // Add task
    const addTask = async (title: string) => {
        if (!title.trim()) return

        // Optimistic update (opcional, por ahora simple await)
        // loading.value = true // No bloquear toda la UI para agregar uno
        try {
            const { data, error: err } = await supabase
                .from('todos')
                .insert([{ title }]) // user_id se asigna por default o trigger si RLS está bien, pero mejor explicito si falla
                // Nota: Con RLS y default auth.uid() en Postgres, no hace falta enviar user_id. 
                .select()
                .single()

            if (err) throw err
            if (data) {
                tasks.value.unshift(data as Todo)
            }
        } catch (e: any) {
            console.error('Error adding task:', e)
            error.value = e.message
            throw e // Re-throw para manejar en UI si es necesario
        }
    }

    // Toggle completion
    const toggleTask = async (task: Todo) => {
        // Optimistic update
        const previousState = task.is_completed
        task.is_completed = !previousState

        try {
            const { error: err } = await supabase
                .from('todos')
                .update({ is_completed: task.is_completed })
                .eq('id', task.id)

            if (err) {
                task.is_completed = previousState // Rollback
                throw err
            }
        } catch (e: any) {
            console.error('Error updating task:', e)
            error.value = e.message
        }
    }

    // Delete task
    const deleteTask = async (id: string) => {
        // Optimistic remove
        const previousTasks = [...tasks.value]
        tasks.value = tasks.value.filter(t => t.id !== id)

        try {
            const { error: err } = await supabase
                .from('todos')
                .delete()
                .eq('id', id)

            if (err) {
                tasks.value = previousTasks // Rollback
                throw err
            }
        } catch (e: any) {
            console.error('Error deleting task:', e)
            error.value = e.message
        }
    }

    // Computed
    const completedCount = computed(() => tasks.value.filter(t => t.is_completed).length)
    const totalCount = computed(() => tasks.value.length)
    const pendingCount = computed(() => totalCount.value - completedCount.value)

    return {
        tasks,
        loading,
        error,
        fetchTasks,
        addTask,
        toggleTask,
        deleteTask,
        completedCount,
        totalCount,
        pendingCount
    }
})
