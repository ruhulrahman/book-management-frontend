<template>
  <b-overlay :show="loading">
    <b-breadcrumb>
      <b-breadcrumb-item to="/dashboard">
        <b-icon icon="house-fill" scale="1.25" shift-v="1.25" aria-hidden="true"></b-icon>
        Dashboard
      </b-breadcrumb-item>
      <b-breadcrumb-item to="/role">Role</b-breadcrumb-item>
      <b-breadcrumb-item active>Add New Role</b-breadcrumb-item>
    </b-breadcrumb>
    <ValidationObserver ref="form" v-slot="{ handleSubmit, reset }">
      <b-form @submit.prevent="handleSubmit(submitData)" @reset.prevent="reset" autocomplete="off">
        <b-card>
          <h4 class="header">Add Role</h4>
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
                  Role Name <span>*</span>
                </template>
                  <b-form-input
                    id="name"
                    v-model="form.name"
                    type="text"
                    placeholder="Enter role name"
                    :state="errors[0] ? false : (valid ? true : null)"
                  ></b-form-input>
                  <div class="invalid-feedback">
                    {{ errors[0] }}
                  </div>
                </b-form-group>
              </ValidationProvider>
            </b-col>
          </b-row>
        </b-card>
        <div v-for="item in permissionData" :key="item.parent_id">
          <b-card class="mt-4">
            <b-row>
              <b-col>
                <template>
                  <div>
                    <b-form-checkbox
                      id="checkbox-1"
                      v-model="status"
                      name="checkbox-1"
                      value="accepted"
                      unchecked-value="not_accepted"
                    >
                  <!-- Settings -->
                     {{ getParentName(item.parent_id) }}
                    </b-form-checkbox>
                  </div>
                </template>
              </b-col>
              <b-col class="text-right">
                <template>
                  <div>
                    <b-form-checkbox
                      id="checkbox-1"
                      v-model="status"
                      name="checkbox-1"
                      value="accepted"
                      unchecked-value="not_accepted"
                    >
                    Select All
                    </b-form-checkbox>
                  </div>
                </template>
              </b-col>
            </b-row>
            <hr>
            <!-- <div v-for="(item2, index2) in item.type_list" :key="index2"> -->
              <h4 class="header">{{ item.type }}</h4>
            <!-- </div> -->
            <b-row style="margin-left: 10px;">
              <b-col class="mt-3" lg="3" md="3" sm="3" xs="6">
                <template>
                  <div>
                    <b-form-checkbox
                      id="checkbox-1"
                      v-model="status"
                      name="checkbox-1"
                      value="accepted"
                      unchecked-value="not_accepted"
                    >
                    Select All
                    </b-form-checkbox>
                  </div>
                  <div>
                    <b-form-checkbox
                      id="checkbox-1"
                      v-model="status"
                      name="checkbox-1"
                      value="accepted"
                      unchecked-value="not_accepted"
                    >
                    Select All
                    </b-form-checkbox>
                  </div>
                  <div>
                    <b-form-checkbox
                      id="checkbox-1"
                      v-model="status"
                      name="checkbox-1"
                      value="accepted"
                      unchecked-value="not_accepted"
                    >
                    Select All
                    </b-form-checkbox>
                  </div>
                </template>
              </b-col>
              <b-col class="mt-3" lg="3" md="3" sm="3" xs="6">
                <template>
                  <div>
                    <b-form-checkbox
                      id="checkbox-1"
                      v-model="status"
                      name="checkbox-1"
                      value="accepted"
                      unchecked-value="not_accepted"
                    >
                    Select All
                    </b-form-checkbox>
                  </div>
                  <div>
                    <b-form-checkbox
                      id="checkbox-1"
                      v-model="status"
                      name="checkbox-1"
                      value="accepted"
                      unchecked-value="not_accepted"
                    >
                    Select All
                    </b-form-checkbox>
                  </div>
                  <div>
                    <b-form-checkbox
                      id="checkbox-1"
                      v-model="status"
                      name="checkbox-1"
                      value="accepted"
                      unchecked-value="not_accepted"
                    >
                    Select All
                    </b-form-checkbox>
                  </div>
                </template>
              </b-col>
              <b-col class="mt-3" lg="3" md="3" sm="3" xs="6">
                <template>
                  <div>
                    <b-form-checkbox
                      id="checkbox-1"
                      v-model="status"
                      name="checkbox-1"
                      value="accepted"
                      unchecked-value="not_accepted"
                    >
                    Select All
                    </b-form-checkbox>
                  </div>
                  <div>
                    <b-form-checkbox
                      id="checkbox-1"
                      v-model="status"
                      name="checkbox-1"
                      value="accepted"
                      unchecked-value="not_accepted"
                    >
                    Select All
                    </b-form-checkbox>
                  </div>
                  <div>
                    <b-form-checkbox
                      id="checkbox-1"
                      v-model="status"
                      name="checkbox-1"
                      value="accepted"
                      unchecked-value="not_accepted"
                    >
                    Select All
                    </b-form-checkbox>
                  </div>
                </template>
              </b-col>
              <b-col class="mt-3" lg="3" md="3" sm="3" xs="6">
                <template>
                  <div>
                    <b-form-checkbox
                      id="checkbox-1"
                      v-model="status"
                      name="checkbox-1"
                      value="accepted"
                      unchecked-value="not_accepted"
                    >
                    Select All
                    </b-form-checkbox>
                  </div>
                  <div>
                    <b-form-checkbox
                      id="checkbox-1"
                      v-model="status"
                      name="checkbox-1"
                      value="accepted"
                      unchecked-value="not_accepted"
                    >
                    Select All
                    </b-form-checkbox>
                  </div>
                  <div>
                    <b-form-checkbox
                      id="checkbox-1"
                      v-model="status"
                      name="checkbox-1"
                      value="accepted"
                      unchecked-value="not_accepted"
                    >
                    Select All
                    </b-form-checkbox>
                  </div>
                </template>
              </b-col>
            </b-row>
            <hr>
            <h4 class="header">Operation</h4>
            <div v-for="(item2, index2) in item.permission_info" :key="index2">
                <b-row style="margin-left: 10px;">
                  <b-col class="mt-3" lg="3" md="3" sm="3" xs="6">
                    <template>
                      <div>
                        <b-form-checkbox
                          id="checkbox-1"
                          v-model="status"
                          name="checkbox-1"
                          value="accepted"
                          unchecked-value="not_accepted"
                        >
                        {{ item2.name }}
                        </b-form-checkbox>
                      </div>
                    </template>
                  </b-col>
                </b-row>
              </div>
          </b-card>
        </div>
        <div class="row mt-3">
          <div class="col text-right">
              <b-button type="submit" pill variant="info" class="mr-2">Submit</b-button>
              <!-- <b-button type="submit" variant="success" btn btn-sm class="mr-2">Submit</b-button> -->
              &nbsp;
              <b-button variant="danger" pill class="mr-1" @click="goToRole()">Cancel</b-button>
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
  props: ['editItem'],
  data () {
    return {
      SaveButton: this.editItem ? 'Update' : 'Save',
      form: {
        name: '',
        type: null,
        code: ''
      },
      errors: [],
      valid: null,
      loading: false,
      parentList: [],
      permissionData: [],
      parentName: []
    }
  },
  watch: {
    'form.name': function (name) {
      const nameLowerCase = name.toLowerCase()
      const roleCode = nameLowerCase.replaceAll(' ', '_')
      this.form.code = roleCode
    }
  },
  created () {
    this.getParentWisePermissionList()
    this.getParentIdWiseName()
    if (this.editItem) {
      this.form = this.editItem
    }
  },
  computed: {
    typeList: function () {
      const list = [
        { value: 'Users', text: 'Users' }
      ]
      return list
    }
  },
  methods: {
    goToRole () {
      this.$router.go(-1)
    },
    async submitData () {
      this.loading = true
      let result = ''
      if (this.form.id) {
        result = await RestApi.postData(baseURL, 'api/v1/admin/ajax/update_role_data', this.form)
      } else {
        result = await RestApi.postData(baseURL, 'api/v1/admin/ajax/store_role_data', this.form)
      }
      if (result.success) {
        this.$emit('loadList', true)
        this.$toast.success({
          title: 'Success',
          message: result.message
        })
        this.$bvModal.hide('modal-1')
        this.loading = false
      } else {
        this.$refs.form.setErrors(result.errors)
      }
    },
    async getParentWisePermissionList () {
      this.loading = true
      var result = await RestApi.getData(baseURL, 'api/v1/admin/ajax/get_parent_name_wise_permission', null)
      this.permissionData = result.data
      console.log('permissionData', this.permissionData)
      this.loading = false
    },
    async getParentIdWiseName () {
      this.loading = true
      var result = await RestApi.getData(baseURL, 'api/v1/admin/ajax/get_parent_id_section_name', null)
      this.parentName = result.data
      console.log('parentName', this.parentName)
      this.loading = false
    },
    getParentName (Id) {
      const Obj = this.parentName.find(el => el.id === Id)
      if (Obj !== undefined) {
        return Obj.name
      } else {
        return ''
      }
    }
  }
}
</script>
<style>
  .formBoder {
    border: 1px solid;
    margin: 5px;
    padding: 35px;
    font-size: 13px
 }
 .header {
    font-family: auto;
    font-size: 19px;
    margin: -8px 0px -8px 0px;
 }
 .select {
    font-family: auto;
    font-size: 15px;
    margin: -8px 0px -8px 0px;
 }
</style>
