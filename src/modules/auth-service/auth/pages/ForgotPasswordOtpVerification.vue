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
                <!-- <h6>Enter OTP</h6> -->
                <br>
                <!-- <p style="font-size:13px">Enter your email and we'll send you instructions to reset your password</p>
                <br> -->
                <b-form>
                    <b-form-group
                        id="otp"
                        label="Otp"
                        label-for="otp"
                    >
                        <b-form-input
                        id="otp"
                        v-model="form.otp"
                        type="otp"
                        placeholder="Enter otp"
                        required
                        ></b-form-input>
                    </b-form-group>
                    <b-button block type="submit" @click.prevent="otpVerification()" class="my-4" variant="primary">Send Reset Link</b-button>
                    <h6 style="text-align: center;"><router-link to="/auth-service/auth/login">Back to Login</router-link></h6>
                    <br>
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
        otp: ''
      },
      loader: false
    }
  },
  methods: {
    otpVerification () {
      this.loader = true
      config.postData('/otp-verification', this.form)
        .then((response) => {
          this.loader = false
          if (response.success === true) {
            this.$toast.success('Your Otp Verification successfully')
            // this.$router.push({ name: 'auth_service.auth.forgot_password_reset_password', params: { passwordResetCode: this.form.otp } })
            this.$router.push('/auth-service/auth/forgot-password-reset-password')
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
