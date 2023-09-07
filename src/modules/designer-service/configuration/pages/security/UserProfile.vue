<template>
  <b-overlay :show="loading">
   <b-breadcrumb>
  </b-breadcrumb>
  <div class="formBoder">
    <ValidationObserver ref="form" v-slot="{ handleSubmit, reset }">
      <b-form @submit.prevent="handleSubmit(submitData)" @reset.prevent="reset" autocomplete="off">
      <b-row>
        <b-col lg="6" md="6" sm="6" xs="12">
          <ValidationProvider name="name" vid="name" rules="required">
            <b-form-group
              id="name"
              label="Name"
              label-for="Name"
              slot-scope="{ valid, errors }"
            >
            <template v-slot:label>
             Name <span></span>
            </template>
              <b-form-input
                id="name"
                v-model="form.name"
                placeholder="Enter name"
                :state="errors[0] ? false : (valid ? true : null)"
              ></b-form-input>
              <div class="invalid-feedback">
                {{ errors[0] }}
              </div>
            </b-form-group>
          </ValidationProvider>
        </b-col>
        <b-col lg="6" md="6" sm="6" xs="12">
          <ValidationProvider name="Photo" vid="photo" v-slot="{ errors }">
            <b-form-group
              class="mb-0"
              label-cols-sm="12"
              label-for="photo"
            >
              <template v-slot:label>
                Photo <span style="font-size:9px" class="text-danger">Maximum Size (1MB) & Accepted Format (jpg, png, jpeg)</span>
              </template>
              <b-form-file
                v-on:change="handlePhoto"
                accept="image/*"
                v-model="form.photo"
                plain
                :state="errors[0] ? false : (valid ? true : null)"
              ></b-form-file>
              <div class="invalid-feedback">
                {{ fileValidationMsz }}
              </div>
            </b-form-group>
          </ValidationProvider>
      </b-col>
      <!-- <b-col lg="12" md="12" sm="12" >
        <b-form-group
          label-for="photo"
          label-cols-sm="5"
        >
        <template v-slot:label>
        </template>
        <img v-if="profile.pre_image && isShow && !profile.image" class="img-thumbnail w-50" style="height: 130px;" :src="baseUrl + 'download-attachment?file=app/public/' + profile.pre_image" alt="">
        <img v-else class="img-thumbnail w-50" style="height: 130px" :src="profile.image ? profile.image : preview" alt="Image">
        </b-form-group>
      </b-col> -->
      </b-row>
      <b-row>
        <b-col lg="6" md="6" sm="6" xs="12">
          <ValidationProvider name="Email" vid="email" rules="required">
            <b-form-group
              id="email"
              label="email"
              label-for="email"
              slot-scope="{ valid, errors }"
            >
            <template v-slot:label>
              Email<span></span>
            </template>
              <b-form-input
                id="email"
                type="email"
                v-model="form.email"
                placeholder="Enter email"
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
          <ValidationProvider name="Phone" vid="phone" rules="required">
            <b-form-group
              id="phone"
              label="phone"
              label-for="phone"
              slot-scope="{ valid, errors }"
            >
            <template v-slot:label>
              Phone<span></span>
            </template>
              <b-form-input
                id="phone"
                v-model="form.phone"
                placeholder="Enter Phone"
                :state="errors[0] ? false : (valid ? true : null)"
              ></b-form-input>
              <div class="invalid-feedback">
                {{ errors[0] }}
              </div>
            </b-form-group>
          </ValidationProvider>
        </b-col>
      </b-row>
      <div class="row mt-3">
        <div class="col-sm-3"></div>
        <div class="col text-right">
            <b-button type="submit" variant="primary" class="mr-2">Update</b-button>
            &nbsp;
            <b-button variant="danger" class="mr-1" @click="$bvModal.hide('modal-1')">Cancel</b-button>
        </div>
      </div>
     </b-form>
    </ValidationObserver>
    </div>
  </b-overlay>
</template>
<script>
import RestApi, { baseURL } from '@/config'

export default {
  props: ['editItem'],
  data () {
    return {
      form: {
        name: '',
        email: '',
        phone: '',
        photo: null
      },
      errors: [],
      valid: null,
      loading: false,
      fileValidationMsz: ''
    }
  },
  created () {
    if (this.editItem) {
      this.form = this.editItem
    }
  },
  mounted () {
  },
  methods: {
    handlePhoto (e) {
      this.fileValidationMsz = ''
      const input = event.target
      const file = input.files[0]
      if (file.size > 1024 * 1024) {
        e.preventDefault()
        this.fileValidationMsz = 'Maximum file size must be 1MB'
      }
      if (input.files && input.files[0]) {
        const reader = new FileReader()
        reader.onload = (e) => {
          this.form.photo = e.target.result
        }
        reader.readAsDataURL(input.files[0])
      } else {
        this.form.photo = ''
      }
    },
    async submitData () {
      this.loading = true
      let result = ''
      result = await RestApi.postData(baseURL, 'api/v1/admin/ajax/change_password_data', this.form)
      this.loading = false
      if (result.success) {
        this.$toast.success({
          title: 'Success',
          message: result.message
        })
        this.$bvModal.hide('modal-1')
      } else {
        this.$refs.form.setErrors(result.errors)
      }
    }
  }
}
</script>
<style>
.formBoder {
    border: 1px solid;
    margin: 0px;
    padding: 35px;
    font-size: 13px
 }
</style>
