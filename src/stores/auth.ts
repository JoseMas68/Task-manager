import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { supabase } from '../lib/supabase'
import type { User, Session } from '@supabase/supabase-js'
import { useRouter } from 'vue-router'

export const useAuthStore = defineStore('auth', () => {
    const user = ref<User | null>(null)
    const session = ref<Session | null>(null)
    const loading = ref(false)
    const router = useRouter()

    // Inicializar estado desde Supabase
    const initializeAuth = async () => {
        loading.value = true
        const { data } = await supabase.auth.getSession()
        if (data.session) {
            session.value = data.session
            user.value = data.session.user
        }
        loading.value = false

        // Escuchar cambios de estado (Login, Logout, Auto-refresh)
        supabase.auth.onAuthStateChange((_event, _session) => {
            session.value = _session
            user.value = _session?.user || null

            if (_event === 'SIGNED_OUT') {
                router.push('/auth/login')
            }
        })
    }

    const signUp = async (email: string, password: string) => {
        loading.value = true
        const { data, error } = await supabase.auth.signUp({
            email,
            password,
        })
        loading.value = false
        if (error) throw error
        return data
    }

    const signIn = async (email: string, password: string) => {
        loading.value = true
        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
        })
        loading.value = false
        if (error) throw error
        return data
    }

    const signOut = async () => {
        loading.value = true
        const { error } = await supabase.auth.signOut()
        loading.value = false
        if (error) throw error
        // El router push se maneja en onAuthStateChange
    }

    const isAuthenticated = computed(() => !!user.value)

    return {
        user,
        session,
        loading,
        isAuthenticated,
        initializeAuth,
        signUp,
        signIn,
        signOut
    }
})
