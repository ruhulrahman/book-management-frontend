<template>
  <b-container fluid class="px-0">
    <b-row align-v="center" no-gutters>
       <b-col md="8" class="d-none d-md-block">
           <!-- <div class="login-bg"></div> -->
       </b-col>
       <b-col sm="12" md="4" class="bg-light">
           <div class="login-wrapper">
             <b-card>
              <ValidationObserver ref="form" v-slot="{ handleSubmit, reset }">
              <b-form @submit.prevent="handleSubmit(loginData)" @reset.prevent="reset" autocomplete="off">
               <!-- <img class="img-fluid d-block mx-auto" width="90" src="@/assets/images/logo.png" alt=""> -->
               <h6 class="text-center mt-2 mb-4">Tax Ebook</h6>
                  <b-col lg="12" md="12" sm="12" xs="12">
                    <ValidationProvider name="Email" vid="email" rules="required" v-slot="{ errors }">
                      <b-form-group
                          id="user"
                          label="Email/ User Name"
                          label-for="user"
                      >
                        <b-form-input
                          id="email"
                          v-model="form.email"
                          type="email"
                          placeholder="Enter email"
                          :state="errors[0] ? false : (valid ? true : null)"
                          ></b-form-input>
                          <div class="invalid-feedback">
                            {{ errors[0] }}
                          </div>
                      </b-form-group>
                    </ValidationProvider>
                  </b-col>
                  <b-col lg="12" md="12" sm="12" xs="12">
                    <ValidationProvider name="Password" vid="password" rules="required" v-slot="{ errors }">
                      <b-form-group
                          id="password"
                          label="Email/ User Name"
                          label-for="password"
                      >
                          <b-form-input
                          id="password"
                          v-model="form.password"
                          type="password"
                          placeholder="Enter password"
                          :state="errors[0] ? false : (valid ? true : null)"
                          ></b-form-input>
                          <div class="invalid-feedback">
                            {{ errors[0] }}
                          </div>
                      </b-form-group>
                    </ValidationProvider>
                  </b-col>
                   <p class="forgot-text"><i class="ri-key-2-fill"></i><router-link to="/auth-service/auth/forgot-password">Forgot Password?</router-link></p>
                   <b-button block type="submit" class="my-4" variant="primary">Sign In</b-button>
                   <b-small>Don’t have an account?<router-link to="/auth-service/auth/sign-up"> Create an account</router-link></b-small>
              </b-form>
              </ValidationObserver>
             </b-card>
           </div>
       </b-col>
  </b-row>
  </b-container>
</template>
<script>
// import config from '@/config'
import RestApi, { baseURL } from '@/config'
import { signInApi } from '../api/routes'
export default {
  data () {
    return {
      form: {
        email: '',
        password: ''
      },
      loading: false,
      errorAlert: false,
      errorMsg: '',
      errors: [],
      valid: null
    }
  },
  methods: {
    async loginData () {
      this.loading = true
      const result = await RestApi.postData(baseURL, signInApi, this.form)
      this.loading = false
      if (result.success) {
        this.$toast.success({
          title: 'Success',
          message: 'Log In completed successfully',
          color: '#D6E09B'
        })
        this.$router.push('/designer-service/configuration/dashboard')
      } else {
        this.$refs.form.setErrors(result.errors)
        this.$toast.error({
          title: 'Error',
          message: 'Operation failed! Please, try again.'
        })
      }
    }

    // async login () {
    //   this.loading = true
    //   this.errorAlert = false
    //   const result = await RestApi.postData(apiBaseUrl, loginApi, this.creds)
    //   this.loading = false
    //   if (typeof result === 'undefined') {
    //     this.errorAlert = true
    //     this.errorMsg = this.$t('globalTrans.login_failed')
    //   }
    //   if (result.success) {
    //     localStorage.setItem('access_token', result.access_token)
    //     this.$store.dispatch('Auth/setAccessToken', result.access_token)
    //     localStorage.setItem('userDetail', result.user)
    //     this.$store.dispatch('Auth/updateAuthUser', result.user)
    //     this.roleWiseShop(result.user)
    //   } else {
    //     this.errorAlert = true
    //     this.errorMsg = this.$t('globalTrans.login_failed')
    //   }
    // }
  }
}
</script>
<style scoped>
.login-wrapper{
   height: 100vh;
   display: flex;
   justify-content: center;
   align-items: center;
}
.login-wrapper .card {
 width: 25em;
}
.login-bg{
   width: 100%;
   height: 100vh;
   /* background: linear-gradient(to bottom, rgb(50 50 50 / 35%), rgb(50 50 50 / 35%)),url(../../assets/images/login-bg.jpg); */
   background-position: center;
   background-size: cover;
}
</style>
