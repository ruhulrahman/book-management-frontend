<template>
  <b-overlay :show="loading">
    <div class="formBoder">
    <ValidationObserver ref="form" v-slot="{ handleSubmit, reset }">
      <b-form @submit.prevent="handleSubmit(submitData)" @reset.prevent="reset" autocomplete="off">
        <b-row>
          <b-col lg="12" md="12" sm="12" xs="12">
            <ValidationProvider name="Section" vid="section_id" rules="required|min_value:1">
              <b-form-group
                label-for="section_id"
                  slot-scope="{ valid, errors }"
                >
                <template v-slot:label>
                  Select Section
                </template>
                <treeselect
                  id="section_id"
                  :options="sectionList"
                  placeholder="Select Section"
                  v-model="form.section_id"
                  :state="errors[0] ? false : (valid ? true : null)"
                  />
                <template v-slot:first>
                  <b-form-select-option :id=0>Select</b-form-select-option>
                </template>
              <div class="d-block invalid-feedback">
                  {{ errors[0] }}
                </div>
              </b-form-group>
            </ValidationProvider>
          </b-col>
          <b-col xs="12" sm="12" md="12" lg="12" xl="12">
            <ValidationProvider name="Section Keyword" vid="section_keyword" rules="required">
                <b-form-group
                  class="row"
                  label-cols-sm="12"
                  label-for="section_keyword"
                  slot-scope="{ valid, errors }"
                >
                <template v-slot:label>
                  Section Keyword<span class="text-danger">*</span>
                </template>
                <b-textarea
                  id="section_keyword"
                  v-model="form.section_keyword"
                  :state="errors[0] ? false : (valid ? true : null)"
                  rows="3"
                  ></b-textarea>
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
// import the component
import Treeselect from '@riophae/vue-treeselect'
// import the styles
import '@riophae/vue-treeselect/dist/vue-treeselect.css'
import RestApi, { baseURL } from '@/config'

export default {
  props: ['editItem'],
  components: {
    Treeselect
  },
  data () {
    return {
      SaveButton: this.editItem ? 'Update' : 'Save',
      form: {
        section_id: null,
        section_keyword: ''
      },
      errors: [],
      valid: null,
      loading: false,
      sectionList: []
    }
  },
  created () {
    if (this.editItem) {
      this.form = this.editItem
    }
    this.getBookParentListDropDown()
  },
  computed: {
    pageTypeList: function () {
      const list = [
        { value: 'preface', text: 'preface' },
        { value: 'main_body', text: 'Main Body' },
        { value: 'table_of_contents', text: 'Table of Contents' }
      ]
      return list
    }
  },
  methods: {
    getBookParentListDropDown () {
      RestApi.getData(baseURL, 'api/v1/admin/ajax/get_book_section_full_list', null).then(response => {
        if (response.success) {
          this.sectionList = this.createNewDropdownList(response.data)
        } else {
          this.sectionList = []
        }
      })
    },
    createNewDropdownList (list, parentId = null) {
      const bookSectionList = []
      let mybookSectionList
      if (parentId === null) {
        mybookSectionList = list.filter(item => item.parent_id === undefined || item.parent_id === null)
      } else {
        mybookSectionList = list.filter(item => item.parent_id === parentId)
      }
      mybookSectionList.map(item => {
        bookSectionList.push({
          id: item.value,
          label: item.text,
          active: item.active,
          parent_id: item.parent_id,
          children: this.createNewDropdownList(list, item.value)
        })
      })
      return bookSectionList
    },
    async submitData () {
      this.loading = true
      let result = ''
      if (this.form.id) {
        result = await RestApi.postData(baseURL, 'api/v1/admin/ajax/update_section_note_data', this.form)
      } else {
        result = await RestApi.postData(baseURL, 'api/v1/admin/ajax/store_section_note_data', this.form)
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
