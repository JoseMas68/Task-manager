<template>
  <div class="min-h-screen flex flex-col items-center justify-center bg-gray-50">
    <div class="text-center p-8 bg-white rounded-lg shadow-md max-w-md w-full">
      <h1 class="text-3xl font-bold mb-4 text-gray-800">P4 To-Do App</h1>
      <p class="mb-6 text-gray-600">Organiza tus tareas de manera eficiente y segura.</p>
      <div class="space-y-3">
        <router-link to="/auth/login" class="block w-full py-2 px-4 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
          Iniciar Sesión
        </router-link>
        <router-link to="/auth/register" class="block w-full py-2 px-4 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition">
          Registrarse
        </router-link>
      </div>
    </div>
  </div>
</template>
