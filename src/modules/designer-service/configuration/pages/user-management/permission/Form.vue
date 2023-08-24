<template>
  <b-overlay :show="loading">
    <ValidationObserver ref="form" v-slot="{ handleSubmit, reset }">
      <b-form @submit.prevent="handleSubmit(submitData)" @reset.prevent="reset" autocomplete="off">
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
          <ValidationProvider name="Type" vid="type" rules="required|min_value:1">
            <b-form-group
                label-for="type"
                slot-scope="{ valid, errors }"
            >
            <template v-slot:label>
               Type <span>*</span>
            </template>
            <b-form-select
                plain
                v-model="form.type"
                :options="typeList"
                id="type"
                :state="errors[0] ? false : (valid ? true : null)"
            >
                <template v-slot:first>
                <b-form-select-option :value=0>Select</b-form-select-option>
                </template>
            </b-form-select>
            <div class="invalid-feedback">
                {{ errors[0] }}
            </div>
            </b-form-group>
        </ValidationProvider>
        </b-col>
        <b-col lg="6" md="6" sm="6" xs="12">
          <ValidationProvider name="Code" vid="code" rules="required" v-slot="{ errors }">
            <b-form-group
              id="name"
              label="Name"
              label-for="name"
            >
            <template v-slot:label>
              Code <span>*</span>
            </template>
              <b-form-input
                id="code"
                v-model="form.code"
                type="text"
                placeholder="Enter Code"
                :state="errors[0] ? false : (valid ? true : null)"
              ></b-form-input>
              <div class="invalid-feedback">
                {{ errors[0] }}
              </div>
            </b-form-group>
          </ValidationProvider>
        </b-col>
        <b-col lg="6" md="6" sm="6" xs="12">
          <ValidationProvider name="Parent Id" vid="parent_id">
            <b-form-group
              label-for="parent_id"
              slot-scope="{ valid, errors }"
            >
            <template v-slot:label>
               Parent Id
            </template>
            <b-form-select
              plain
              v-model="form.parent_id"
              :options="parentList"
              id="parent_id"
              :state="errors[0] ? false : (valid ? true : null)"
            >
            <template v-slot:first>
              <b-form-select-option :value=0>Select</b-form-select-option>
            </template>
            </b-form-select>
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
            <b-button type="submit" variant="primary" class="mr-2">Save</b-button>
            &nbsp;
            <b-button variant="danger" class="mr-1" @click="$bvModal.hide('modal-1')">Cancel</b-button>
        </div>
      </div>
     </b-form>
    </ValidationObserver>
  </b-overlay>
</template>
<script>
import RestApi, { baseURL } from '@/config'
// import { permissionStore } from '../../../api/routes'

export default {
  props: ['id'],
  data () {
    return {
      form: {
        name: null,
        type: 0,
        code: null,
        parent_id: null
      },
      errors: [],
      valid: null,
      loading: false,
      parentList: []
    }
  },
  created () {
    this.parentListDropDown()
    if (this.id) {
      this.form = this.id
      // this.form.type = Object.freeze({ Page: 1, Feature: 2 })
      // this.form.type = this.type === 'page' ? 1 : 2
      // this.form = Object.assign({}, this.form, this.form.type)
      // this.form.type = this.type === 'page' ? 1 : 2
    }
  },
  // mounted () {
  //   this.parentListDropDown()
  // },
  computed: {
    typeList: function () {
      const list = [
        { value: 1, text: 'Page' },
        { value: 2, text: 'Feature' }
      ]
      return list
    }
  },
  methods: {
    async submitData () {
      this.loading = true
      let result = ''
      if (this.form.id) {
        result = await RestApi.postData(baseURL, 'api/v1/admin/ajax/update_permission_data', this.form)
      } else {
        result = await RestApi.postData(baseURL, 'api/v1/admin/ajax/store_permission_data', this.form)
      }
      if (result.success) {
        this.$emit('loadList', true)
        this.$toast.success({
          title: 'Success',
          message: 'Data Created successfully',
          color: '#A52A2A'
        })
        this.$bvModal.hide('modal-1')
        this.loading = false
      } else {
        this.$refs.form.setErrors(result.errors)
      }
    },
    parentListDropDown () {
      RestApi.getData(baseURL, 'api/v1/admin/ajax/parent_List', null).then(response => {
        if (response.success) {
          var data = response.data
          this.parentList = data.filter(obj => obj.value !== null && obj.text !== null) // Exclude items with null values
            .map((obj, index) => {
              return { value: obj.value, text: obj.text }
            })
        } else {
          this.parentList = []
        }
      })
    }
  }
}
</script>
