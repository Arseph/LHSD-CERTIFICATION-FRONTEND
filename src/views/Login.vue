<script setup lang="ts">
import Logo from '@/components/Logo.vue'
import api from '@/plugins/axios'
import { appConfig } from '@appConfig'
import authBgDark from '@images/pages/auth-bg-dark.svg'
import authBgLight from '@images/pages/auth-bg-light.svg'
import Cookies from 'js-cookie'
import { useRouter } from 'vue-router'
import { useTheme } from 'vuetify'
import { VForm } from 'vuetify/components/VForm'

const loginForm = ref<VForm>()
const isPasswordVisible = ref(true)
const isContentExpand = ref(true)
const router = useRouter()
const isLoading = ref(false)
const errorMessage = ref('')
const theme = useTheme()

const loginData = ref({
  email: '',
  password: '',
})

const login = async () => {
  errorMessage.value = ''
  const form = await loginForm.value?.validate()
  if (!form?.valid) return
  isLoading.value = true

  try {
    const { data } = await api.post('/auth/lcs/login', {
      email: loginData.value.email,
      password: loginData.value.password,
    })
    if (data.accessToken) {
      Cookies.set('@*!?tk', data.accessToken, {
        expires: 1,
        sameSite: 'Strict',
      })
      router.push({ name: 'home' })
    } else {
      errorMessage.value = data.message || 'Login failed.'
    }

  } catch (error: any) {
    errorMessage.value =
      error.response?.data?.message || 'Something went wrong. Please try again.'
  } finally {
    isLoading.value = false
  }
}


const authBgThemeVariant = computed(() => {
  return theme.current.value.dark ? authBgDark : authBgLight
})
</script>

<template>
  <div class="auth-wrapper">
    <VCard
      max-width="900"
      :width="$vuetify.display.smAndDown ? '500' : 'auto'"
    >
      <VRow no-gutters>
        <VCol
          md="6"
          cols="12"
          class="pa-sm-8 pa-4"
          style="block-size: 33rem;"
        >
          <VCardText class="d-flex align-center gap-2 pt-0 pb-1 text-primary">
            <h4 class="text-h4 text-primary text-center">
              {{ appConfig.title.value }}
            </h4>
          </VCardText>

          <VCardItem>
            <VCardTitle>
              Sign in
            </VCardTitle>

            <template #append>
              <a
                href="javascript:void(0)"
                class="text-body-2 text-medium-emphasis d-block d-md-none"
              >
                Register
              </a>
            </template>
          </VCardItem>

          <VCardText>
            <VAlert
              color="error"
              variant="tonal"
              class="mb-6"
              v-if="errorMessage"
            >
              {{ errorMessage }}
            </VAlert>

            <VForm
              ref="loginForm"
              @submit.prevent="login"
            >

              <VExpandTransition>
                <div v-show="isContentExpand">
                  <VTextField
                    v-model="loginData.email"
                    label="Email"
                    :rules="[v => !!v || 'Email is required']"
                    class="mb-6"
                  />

                  <VBtn
                    block
                    color="primary"
                    @click="isContentExpand = !isContentExpand"
                  >
                    Next
                  </VBtn>
                </div>
              </VExpandTransition>

              <VExpandTransition>
                <div v-show="!isContentExpand">
                  <div
                    class="d-flex align-center border rounded py-1 px-2 mb-6"
                    :style="!loginData.email ? 'border-color:rgb(var(--v-theme-error)) !important' : ''"
                  >
                    <span class="text-caption">{{ loginData.email }}</span>

                    <VSpacer />

                    <VBtn
                      size="small"
                      color="primary"
                      variant="text"
                      @click="isContentExpand = !isContentExpand"
                    >
                      change
                    </VBtn>
                  </div>

                  <VTextField
                    v-model="loginData.password"
                    :type="isPasswordVisible ? 'password' : 'text'"
                    label="Password"
                    :rules="[v => !!v || 'Password is required']"
                    :append-inner-icon="isPasswordVisible ? 'mdi-eye-off-outline' : 'mdi-eye-outline'"
                    class="mb-6"
                    @click:append-inner="isPasswordVisible = !isPasswordVisible"
                  />

                  <div class="text-center mb-6">
                    <a href="#">
                      Forgot Password?
                    </a>
                  </div>

                  <VBtn
                    block
                    type="submit"
                    color="primary"
                    :loading="isLoading"
                  >
                    Login
                  </VBtn>

                </div>
              </VExpandTransition>
            </VForm>
          </VCardText>
        </VCol>

        <VCol
          cols="6"
          class="pa-8 text-center border-s d-none d-md-block"
          :style="`background-image:url(${authBgThemeVariant});`"
        >
          <div class="d-flex align-center justify-center mb-6">
            <img
              width="80"
              src="/public/doh.png"
              class="ma-3"
            >
            <Logo width="80" height="80" class="ma-3" />
            <img
              width="80"
              src="/public/Bagong_Pilipinas_Logo.png"
              class="ma-3"
            >

          </div>

          <h6 class="text-body-1 font-weight-semibold mb-3">
            Not Register yet?
          </h6>
          <p class="text-body-2">
            Lost access to OneAuth? Set up passphrase and backup number to recover OneAuth easily.
          </p>
          <VBtn
            variant="outlined"
            color="primary"
            append-icon="mdi-account-plus-outline"
          >
            Register
          </VBtn>
        </VCol>
      </VRow>
    </VCard>
  </div>
</template>

<style lang="scss">
@use "@styles/pages/auth.scss";
</style>
