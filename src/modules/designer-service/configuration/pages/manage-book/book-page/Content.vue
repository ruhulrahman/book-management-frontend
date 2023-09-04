<template>
  <div class="section-wrapper">
    <b-card>
      <b-card-title class="mt-2">
        <b-row>
          <b-col>
            <h4 class="card-title mb-0 pl-0">Content Upload</h4>
          </b-col>
          <b-col>
             <p>Added Content on page - {{ pageNo }}</p>
          </b-col>
          <b-col class="text-right">
            <b-button size="sm" variant="info" @click="previousRouter()"><i class="ri-arrow-left-line"></i>Back</b-button>
          </b-col>
        </b-row>
      </b-card-title>
      <b-card-text>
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
                      :options="sectionParentList"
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
              <b-col lg="12" md="12" sm="12" xs="12">
                <ValidationProvider name="Page Content" vid="page_content" rules="required">
                  <b-form-group
                    class="row"
                    label-cols-sm="12"
                    label-for="page_content"
                    slot-scope="{ valid, errors }"
                    >
                  <template v-slot:label>
                    Page Content
                  </template>
                  <vue-editor
                    id="text"
                    v-model="form.page_content"
                    :state="errors[0] ? false : (valid ? true : null)"
                  ></vue-editor>
                </b-form-group>
              </ValidationProvider>
              </b-col>
            </b-row>
            <b-row class="text-left">
              <b-col>
                <template>
                  <div>
                    <b-form-checkbox
                      id="checkbox-1"
                      v-model="form.section_continuation"
                      name="checkbox-1"
                      value="1"
                      unchecked-value="null"
                      @change="createContinueNexPage()"
                    >
                      Continue to Next Page
                    </b-form-checkbox>
                  </div>
                </template>
              </b-col>
            </b-row>
            <!--Add more details start-->
            <span v-for="(info, index) in form.addMoreDetails" :key="index">
              <b-row>
                <b-col lg="6" md="6" sm="6" xs="12">
                </b-col>
                <b-col lg="6" md="6" sm="6" xs="12" class="text-right">
                  <b-button variant="danger" size="sm" @click="remove(index)"><i class="ri-delete-bin-line m-0"></i></b-button>
                </b-col>
              </b-row>
              <b-row>
                <b-col lg="12" md="12" sm="12" xs="12">
                  <ValidationProvider name="Section" vid="`section_id$(index)`" rules="required|min_value:1">
                    <b-form-group
                      label-for="`section_id$(index)`"
                        slot-scope="{ valid, errors }"
                      >
                      <template v-slot:label>
                        Select Section
                      </template>
                      <treeselect
                        id="section_id"
                        :options="sectionParentList"
                        placeholder="Select Section"
                        v-model="info.section_id"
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
                <b-col lg="12" md="12" sm="12" xs="12">
                  <ValidationProvider name="Page Content" vid="`page_content$(index)`" rules="required">
                    <b-form-group
                      label-cols-sm="12"
                      vid="`page_content$(index)`"
                      slot-scope="{ valid, errors }"
                      >
                    <template v-slot:label>
                      Page Content
                    </template>
                    <vue-editor
                      id="text"
                      v-model="info.page_content"
                      :state="errors[0] ? false : (valid ? true : null)"
                    ></vue-editor>
                  </b-form-group>
                </ValidationProvider>
                </b-col>
              </b-row>
            </span>
            <!--Add more details end-->
            <b-row class="text-right">
              <b-col>
                <b-button type="submit" variant="success" class="mr-2 btn-sm">Complete & Save</b-button>
                <b-button @click="addMore()" v-if="form.section_continuation !== 1" variant="info" class="mr-2 btn-sm"><i class="ri-add-circle-line"></i> Add More</b-button>
                <!-- <b-button @click="goToComp()" variant="danger" class="mr-2 btn-sm">Cancel</b-button> -->
              </b-col>
            </b-row>
          </b-form>
       </ValidationObserver>
      </b-card-text>
      <pre>{{ form }}</pre>
    </b-card>
    <!-- <pre>{{  form }}</pre> -->
  </div>
</template>
<script>
// import the component
import Treeselect from '@riophae/vue-treeselect'
// import the styles
import '@riophae/vue-treeselect/dist/vue-treeselect.css'
import { VueEditor } from 'vue2-editor'
// import vSelect from 'vue-select'
import 'vue-select/dist/vue-select.css'
import RestApi, { baseURL } from '@/config'
export default {
  name: 'Content',
  components: {
    VueEditor, Treeselect
  },
  data () {
    return {
      form: {
        page_content: '',
        section_id: null,
        section_continuation: '',
        addMoreDetails: []
      },
      ChapterList: [
        { value: 1, text: 'chapter- 1' },
        { value: 2, text: 'chapter-2' },
        { value: 3, text: 'chapter-3' },
        { value: 4, text: 'chapter-4' },
        { value: 5, text: 'chapter-5' }
      ],
      sectionParentList: [],
      value: null,
      pageNo: null
    }
  },
  created () {
    this.getBookParentListDropDown()
    this.pageNo = this.hash_id(this.$route.params.page_no, false)[0]
    this.page_content_id = this.$route.params.page_content_id
    // this.page_content_id = this.hash_id(this.$route.params.page_content_id, false)[0]
    if (this.page_content_id) {
      this.getBookEditContentList()
    }
    // this.pageNo = this.$route.query.id
    // console.log('this.$route.params.id', this.$route.params.id)
    // this.this.hash_id(this.pageNo, false)
    // console.log('pageNo', this.hash_id(this.pageNo, false))
  },
  computed: {
  },
  methods: {
    addMore () {
      const tmpData = {
        page_content: '',
        section_id: null,
        page_no_id: this.pageNo
      }
      if (tmpData) {
        this.form.addMoreDetails.push(tmpData)
      }
    },
    remove (key) {
      this.form.addMoreDetails.splice(key, 1)
    },
    async createContinueNexPage () {
      this.loading = true
      let result = ''
      const params = Object.assign({}, this.form, { page_no_id: this.$route.params.id, page_content_id: this.$route.params.page_content_id })
      result = await RestApi.postData(baseURL, 'api/v1/admin/ajax/store_book_content_data', params)
      if (result.success) {
        this.$emit('loadList', true)
        this.$toast.success({
          title: 'Success',
          message: result.message
        })
        if (this.form.section_continuation === 1) {
          this.$bvModal.hide('modal-1')
          this.loading = false
        } else {
          this.$router.push('/book-page')
        }
      } else {
        this.$refs.form.setErrors(result.errors)
      }
    },
    async submitData () {
      this.loading = true
      let result = ''
      const params = Object.assign({}, this.form, { page_no_id: this.$route.params.id, page_content_id: this.$route.params.page_content_id })
      if (this.form.id) {
        result = await RestApi.postData(baseURL, 'api/v1/admin/ajax/update_book_content_data', params)
      } else {
        result = await RestApi.postData(baseURL, 'api/v1/admin/ajax/store_book_content_data', params)
      }
      if (result.success) {
        this.$emit('loadList', true)
        this.$toast.success({
          title: 'Success',
          message: result.message
        })
        if (this.form.section_continuation === 1) {
          this.$bvModal.hide('modal-1')
          this.loading = false
        } else {
          this.$router.push('/book-page')
        }
      } else {
        this.$refs.form.setErrors(result.errors)
      }
    },
    previousRouter () {
      this.$router.push('/book-page')
    },
    goToComp () {
      this.$router.push('/book-page')
    },
    getBookParentListDropDown () {
      RestApi.getData(baseURL, 'api/v1/admin/ajax/get_book_section_full_list', null).then(response => {
        if (response.success) {
          // this.sectionParentList = response.data
          this.sectionParentList = this.createNewDropdownList(response.data)
        } else {
          this.sectionParentList = []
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
    getBookEditContentList () {
      const params = Object.assign({}, { page_content_id: this.$route.params.page_content_id })
      RestApi.getData(baseURL, 'api/v1/admin/ajax/get_page_no_wise_book_content_list', params).then(response => {
        if (response.success) {
          this.form = response.data[0]
        } else {
          this.form = []
        }
      })
    }
  }
}
</script>
<style>
</style>
