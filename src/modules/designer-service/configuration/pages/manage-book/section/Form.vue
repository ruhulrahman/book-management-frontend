<template>
  <b-overlay :show="loading">
    <div class="formBoder">
      <ValidationObserver ref="form" v-slot="{ handleSubmit, reset }">
        <b-form @submit.prevent="handleSubmit(submitData)" @reset.prevent="reset" autocomplete="off">
          <b-row>
            <b-col lg="12" md="12" sm="12" xs="12">
              <ValidationProvider name="Parent" vid="parent_id">
                <b-form-group
                  label-for="parent_id"
                  slot-scope="{ valid, errors }"
                >
                <template v-slot:label>
                  Section
                </template>
                <b-form-select
                  plain
                  v-model="formFiled.parent_id"
                  :options="bookSectionParentList"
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
            <!-- <b-col lg="12" md="12" sm="12" xs="12">
              <ValidationProvider name="Sub Section" vid="sub_parent_id">
                <b-form-group
                  label-for="sub_parent_id"
                  slot-scope="{ valid, errors }"
                >
                <template v-slot:label>
                  Sub Section
                </template>
                <b-form-select
                  plain
                  v-model="formFiled.sub_parent_id"
                  :options="subsectionList"
                  id="sub_parent_id"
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
            </b-col> -->
            <b-col lg="12" md="12" sm="12" xs="12">
              <ValidationProvider name="Section Name" vid="section_name" rules="required" v-slot="{ errors }">
                <b-form-group
                  class="row"
                  label-cols-sm="12"
                  id="section_name"
                  label-for="name"
                >
                <template v-slot:label>
                  Section Name
                </template>
                  <b-form-input
                    id="section_name"
                    v-model="formFiled.section_name"
                    placeholder="Enter Section Name"
                    :state="errors[0] ? false : (valid ? true : null)"
                  ></b-form-input>
                  <div class="invalid-feedback">
                    {{ errors[0] }}
                  </div>
                </b-form-group>
              </ValidationProvider>
            </b-col>
            <b-col lg="12" md="12" sm="12" xs="12">
              <ValidationProvider name="Access Type" vid="access_type" rules="required">
                <b-form-group
                  label-for="access_type"
                  slot-scope="{ valid, errors }"
                >
                <template v-slot:label>
                  Access Type
                </template>
                <b-form-select
                  plain
                  v-model="formFiled.access_type"
                  :options="accessTypeList"
                  id="access_type"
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
              <b-button type="submit" variant="primary" class="mr-2">{{ SaveButton }}</b-button>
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
      SaveButton: this.editItem ? 'Update' : 'Save',
      formFiled: {
        section_name: '',
        parent_id: 0,
        access_type: 'Paid'
      },
      errors: [],
      valid: null,
      loading: false,
      bookSectionParentList: [],
      subsectionList: []
    }
  },
  created () {
    this.getBookParentListDropDown()
    this.getSubSectionList()
    if (this.editItem) {
      this.formFiled = this.editItem
    }
  },
  computed: {
    accessTypeList: function () {
      const list = [
        { value: 'Free', text: 'Free' },
        { value: 'Paid', text: 'Paid' }
      ]
      return list
    }
  },
  methods: {
    async submitData () {
      this.loading = true
      let result = ''
      if (this.formFiled.id) {
        result = await RestApi.postData(baseURL, 'api/v1/admin/ajax/update_book_section_data', this.formFiled)
      } else {
        result = await RestApi.postData(baseURL, 'api/v1/admin/ajax/store_book_section_data', this.formFiled)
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
    getBookParentListDropDown () {
      RestApi.getData(baseURL, 'api/v1/admin/ajax/get_book_section_parent_list', null).then(response => {
        if (response.success) {
          var data = response.data
          this.bookSectionParentList = data.filter(obj => obj.value !== null && obj.text !== null) // Exclude items with null values
            .map((obj, index) => {
              return { value: obj.value, text: obj.text }
            })
        } else {
          this.bookSectionParentList = []
        }
      })
    },
    getSubSectionList () {
      RestApi.getData(baseURL, 'api/v1/admin/ajax/get_sub_section_list', null).then(response => {
        if (response.success) {
          var data = response.data
          this.subsectionList = data.filter(obj => obj.value !== null && obj.text !== null) // Exclude items with null values
            .map((obj, index) => {
              return { value: obj.value, text: obj.text }
            })
        } else {
          this.subsectionList = []
        }
      })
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
 .input-group-text {
   height: 30.5px!important;
 }
</style>
