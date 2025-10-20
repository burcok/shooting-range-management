<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100">
    <div class="bg-white p-8 rounded shadow-md w-full max-w-md">
      <h2 class="text-2xl font-bold mb-6 text-center">Admin Girişi</h2>
      
      <Alert 
        v-if="errorMessage" 
        type="error" 
        :message="errorMessage" 
        @close="errorMessage = ''" 
      />
      
      <form @submit.prevent="handleLogin">
        <div class="mb-4">
          <Input
            v-model="email"
            type="email"
            label="E-posta"
            placeholder="ornek@email.com"
            required
            :error="emailError"
          />
        </div>
        <div class="mb-6">
          <Input
            v-model="password"
            type="password"
            label="Şifre"
            placeholder="••••••••"
            required
            :error="passwordError"
          />
        </div>
        <Button
          type="submit"
          variant="primary"
          size="lg"
          :loading="loading"
          class="w-full"
        >
          Giriş Yap
        </Button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useAuthStore } from '../../store/authStore'
import Alert from '../../components/ui/Alert.vue'
import Input from '../../components/ui/Input.vue'
import Button from '../../components/ui/Button.vue'

const email = ref('')
const password = ref('')
const errorMessage = ref('')
const emailError = ref('')
const passwordError = ref('')
const auth = useAuthStore()
const loading = ref(false)

function validateForm() {
  emailError.value = ''
  passwordError.value = ''
  
  if (!email.value) {
    emailError.value = 'E-posta adresi gerekli'
    return false
  }
  
  if (!email.value.includes('@')) {
    emailError.value = 'Geçerli bir e-posta adresi girin'
    return false
  }
  
  if (!password.value) {
    passwordError.value = 'Şifre gerekli'
    return false
  }
  
  if (password.value.length < 3) {
    passwordError.value = 'Şifre en az 3 karakter olmalı'
    return false
  }
  
  return true
}

async function handleLogin() {
  if (!validateForm()) return
  
  loading.value = true
  errorMessage.value = ''
  
  try {
    await auth.login({ email: email.value, password: password.value })
  } catch (e) {
    errorMessage.value = 'Giriş başarısız: ' + (e?.response?.data?.message || e.message || 'Bilinmeyen hata')
  } finally {
    loading.value = false
  }
}
</script>
