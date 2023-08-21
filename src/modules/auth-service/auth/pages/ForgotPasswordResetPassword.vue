<template>
  <b-container fluid class="px-0">
    <b-row align-v="center" no-gutters>
       <b-col md="8" class="d-none d-md-block">
           <!-- <div class="login-bg"></div> -->
       </b-col>
       <b-col sm="12" md="4" class="bg-light">
           <div class="login-wrapper">
             <b-card>
               <!-- <img class="img-fluid d-block mx-auto" width="90" src="@/assets/images/logo.png" alt=""> -->
               <h6 class="text-center mt-2 mb-4">Tax Ebook</h6>
               <b-form>
                   <b-form-group
                      id="password"
                      label="Password"
                      label-for="password"
                      >
                       <b-form-input
                       id="input-2"
                       v-model="form.new_password"
                       type="password"
                       placeholder="Enter Password"
                       required
                       ></b-form-input>
                   </b-form-group>
                   <b-form-group
                      id="password Confirmation"
                      label="Password Confirmation"
                      label-for="Password Confirmation"
                      >
                       <b-form-input
                       id="input-2"
                       v-model="form.password_confirmation"
                       type="password"
                       placeholder="Enter Password"
                       required
                       ></b-form-input>
                   </b-form-group>
                   <b-button block type="submit" @click.prevent="resetPasswordToLogin()" class="my-4" variant="primary">Back To Login</b-button>
                   <b-small>Don’t have an account?<router-link to="/auth-service/auth/sign-up"> Create an account</router-link></b-small>
               </b-form>
             </b-card>
           </div>
       </b-col>
  </b-row>
  </b-container>
</template>
<script>
import config from '@/config'
export default {
  props: ['passwordResetCode'],
  data () {
    return {
      form: {
        otp: '',
        new_password: '',
        password_confirmation: ''
      },
      loader: false
    }
  },
  mounted () {
    this.form.otp = this.passwordResetCode
    console.log('this.form.otp==', this.form.otp)
    if (this.form.otp === undefined || this.form.otp === '') {
      this.$router.push('/auth-service/auth/forgot-password-reset-password')
    }
  },
  methods: {
    resetPasswordToLogin () {
      this.loader = true
      config.postData('/change-password', this.form)
        .then((response) => {
          this.loader = false
          if (response.success === true) {
            this.$toast.success('Your login successfully')
            this.$router.push('/auth-service/auth/login')
          }
        })
        .catch(error => {
          if (error.response.status === 401) {
            this.errors = error.response.errors
          }
        })
    }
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
