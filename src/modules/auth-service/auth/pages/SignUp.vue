<template>
   <b-container fluid class="px-0">
     <b-row align-v="center" no-gutters>
        <b-col cols="12" class="bg-secondary-signup">
            <div class="signup-wrapper mc-signup-bg">
              <b-card>
                <b-form>
                <!-- <img class="img-fluid d-block mx-auto" width="100" src="@/assets/images/logo.png" alt=""> -->
                <h5 class="text-center mb-3 text-light">Tax Ebook</h5>
                <hr class="text-light">
                <b-row>
                  <b-col lg="6" md="6" sm="6" xs="12">
                    <b-form-group
                        id="name"
                        label="Name"
                        label-for="name"
                    >
                        <b-form-input
                        id="name"
                        v-model="form.name"
                        type="text"
                        placeholder="Enter Name"
                        required
                        ></b-form-input>
                      <span class="text-danger show-error" v-if="errors.name">{{ errors.name[0] }}</span>
                    </b-form-group>
                  </b-col>
                  <b-col lg="6" md="6" sm="6" xs="12">
                    <b-form-group
                        id="email"
                        label="Email"
                        label-for="email"
                    >
                        <b-form-input
                        id="emailInput"
                        v-model="form.email"
                        type="email"
                        placeholder="Enter email"
                        required
                        ></b-form-input>
                      <span class="text-danger show-error" v-if="errors.password">{{ errors.email[0] }}</span>
                    </b-form-group>
                  </b-col>
                </b-row>
                <b-row>
                  <b-col lg="6" md="6" sm="6" xs="12">
                  <b-form-group
                      id="password"
                      label="Password"
                      label-for="pass">
                      <b-form-input
                      id="password"
                      v-model="form.password"
                      type="password"
                      placeholder="Enter Password"
                      required
                      ></b-form-input>
                    <span class="text-danger show-error" v-if="errors.password">{{ errors.password[0] }}</span>
                    </b-form-group>
                  </b-col>
                  <b-col lg="6" md="6" sm="6" xs="12">
                    <b-form-group
                    id="cPass"
                    label="Confirm Password"
                    label-for="c_password">
                        <b-form-input
                        id="cPass"
                        v-model="form.c_password"
                        type="password"
                        placeholder="Enter Password"
                        required
                        ></b-form-input>
                      <span class="text-danger show-error" v-if="errors.password">{{ errors.c_password[0] }}</span>
                    </b-form-group>
                  </b-col>
                </b-row>
                <b-button block type="submit" class="mb-2"  @click.prevent="registration()" variant="primary">SignUp</b-button>
                <b-small class="text-light">Already have an account?<router-link to="/auth-service/auth/login" class="text-light"> Sign in instead</router-link></b-small>
                </b-form>
              </b-card>
              <!--test-->
              <!-- <b-card>
                <ValidationObserver ref="form" v-slot="{ handleSubmit, reset }">
                  <b-form @submit.prevent="handleSubmit(register)" @reset.prevent="reset" autocomplete="off">
                  <img class="img-fluid d-block mx-auto" width="100" src="@/assets/images/logo.png" alt="">
                  <h5 class="text-center mb-3 text-light">Tax Ebook</h5>
                  <hr class="text-light">
                  <b-row>
                    <b-col lg="6" md="6" sm="6" xs="12">
                      <ValidationProvider name="Name" vid="name" rules="required" v-slot="{ errors }">
                        <b-form-group
                          id="name"
                          label="Name"
                          label-for="name"
                        >
                        <template v-slot:label>
                          Name <span>*</span>
                        </template>
                          <b-form-input
                            id="name"
                            v-model="form.name"
                            type="text"
                            placeholder="Enter Name"
                            :state="errors[0] ? false : (valid ? true : null)"
                          ></b-form-input>
                          <div class="invalid-feedback">
                            {{ errors[0] }}
                          </div>
                        </b-form-group>
                      </ValidationProvider>
                    </b-col>
                    <b-col lg="6" md="6" sm="6" xs="12">
                      <ValidationProvider name="Email" vid="email" rules="required" v-slot="{ errors }">
                        <b-form-group
                          id="email"
                          label="Email"
                          label-for="Email"
                        >
                        <template v-slot:label>
                          Email <span>*</span>
                        </template>
                          <b-form-input
                            id="email"
                            v-model="form.email"
                            type="Email"
                            placeholder="Enter Email"
                            :state="errors[0] ? false : (valid ? true : null)"
                          ></b-form-input>
                          <div class="invalid-feedback">
                            {{ errors[0] }}
                          </div>
                        </b-form-group>
                      </ValidationProvider>
                    </b-col>
                  </b-row>
                  <b-row>
                  <b-col lg="6" md="6" sm="6" xs="12">
                    <ValidationProvider name="Password" vid="password" rules="required" v-slot="{ errors }">
                      <b-form-group
                        id="password"
                        label="Password"
                        label-for="Password"
                      >
                      <template v-slot:label>
                        Password <span>*</span>
                      </template>
                        <b-form-input
                          id="password"
                          v-model="form.password"
                          type="text"
                          placeholder="Enter Password"
                          :state="errors[0] ? false : (valid ? true : null)"
                        ></b-form-input>
                        <div class="invalid-feedback">
                          {{ errors[0] }}
                        </div>
                      </b-form-group>
                    </ValidationProvider>
                  </b-col>
                  <b-col lg="6" md="6" sm="6" xs="12">
                    <ValidationProvider name="Confirm Password" vid="c_password" rules="required" v-slot="{ errors }">
                      <b-form-group
                        id="c_password"
                        label="Password"
                        label-for="Password"
                      >
                      <template v-slot:label>
                        Confirm Password <span>*</span>
                      </template>
                        <b-form-input
                          id="c_password"
                          v-model="form.c_password"
                          type="text"
                          placeholder="Enter Password"
                          :state="errors[0] ? false : (valid ? true : null)"
                        ></b-form-input>
                        <div class="invalid-feedback">
                          {{ errors[0] }}
                        </div>
                      </b-form-group>
                    </ValidationProvider>
                  </b-col>
                  </b-row>
                  <b-button block type="submit" class="mb-2"  @click.prevent="registration()" variant="primary">SignUp</b-button>
                  <b-small class="text-light">Already have an account?<router-link to="/auth-service/auth/login" class="text-light"> Sign in instead</router-link></b-small>
                  </b-form>
                </ValidationObserver>
              </b-card> -->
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
      loader: false,
      form: {
        name: '',
        email: '',
        password: '',
        c_password: ''
      },
      errors: []
    }
  },
  methods: {
    registration () {
      this.loader = true
      config.postData('/register', this.form)
        .then((response) => {
          this.loader = false
          if (response.success === true) {
            this.$toast.success('Your registration successfull, now your can login.')
            this.$router.push('/auth-service/auth/login')
          }
        })
        .catch(error => {
          if (error.response.status === 422) {
            this.errors = error.response.errors
          }
        })
    }
  }
}
</script>
<style>
.mc-signup-bg{
  background: url(../../../../assets/images/sidebar-bg.png);
  background-position: center;
}
.signup-wrapper{
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
}
.signup-wrapper .form-group label{
  color: var(--white);
}
.signup-wrapper .card{
  backdrop-filter: blur(2px);
  background: rgba(221, 207, 207, 0.1);
  border: 1px solid rgba(255, 255, 255, 1);
}
</style>
