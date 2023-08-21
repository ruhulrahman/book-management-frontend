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
                       id="user"
                       label="Email/ User Name"
                       label-for="user"
                   >
                       <b-form-input
                       id="email"
                       v-model="form.email"
                       type="email"
                       placeholder="Enter email"
                       required
                       ></b-form-input>
                   </b-form-group>

                   <b-form-group
                      id="password"
                      label="Password"
                      label-for="password"
                      >
                       <b-form-input
                       id="input-2"
                       v-model="form.password"
                       type="password"
                       placeholder="Enter Password"
                       required
                       ></b-form-input>
                   </b-form-group>
                   <p class="forgot-text"><i class="ri-key-2-fill"></i><router-link to="/auth-service/auth/forgot-password">Forgot Password?</router-link></p>
                   <b-button block type="submit" @click.prevent="loginForm()" class="my-4" variant="primary">Sign In</b-button>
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
  data () {
    return {
      form: {
        email: '',
        password: ''
      },
      loader: false
    }
  },
  methods: {
    goToDashboard () {
      this.$router.push('/designer-service/configuration/dashboard')
    },
    loginForm () {
      this.loader = true
      config.postData('/login', this.form)
        .then((response) => {
          this.loader = false
          if (response.success === true) {
            this.$toast.success('Your login successfully')
            this.$router.push('/designer-service/configuration/dashboard')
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
