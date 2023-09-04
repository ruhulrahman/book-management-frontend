<template>
  <div class="section-wrapper">
    <!-- <div class="breadcrumb-wrapper">
      <b-breadcrumb class="custom-bread"></b-breadcrumb>
    </div> -->
    <b-breadcrumb>
      <b-breadcrumb-item to="/dashboard">
        <b-icon icon="house-fill" scale="1.25" shift-v="1.25" aria-hidden="true"></b-icon>
        Dashboard
      </b-breadcrumb-item>
      <b-breadcrumb-item to="/book-page">Manage Book</b-breadcrumb-item>
      <b-breadcrumb-item active>Book Page</b-breadcrumb-item>
    </b-breadcrumb>
      <div class="form-wrapper">
      <b-card title="Book Page Search">
          <b-card-text>
              <b-row style="font-size: 13px;">
                <b-col sm="12" md="3">
                  <b-form-group
                      id="page_no"
                      label="Page No"
                      label-for="Page No"
                  >
                      <b-form-input
                      id="page_no"
                      v-model="search.page_no"
                      type="text"
                      placeholder="Enter Page no"
                      required
                      ></b-form-input>
                  </b-form-group>
                </b-col>
              <b-col lg="3" md="3" sm="3" xs="6">
                <b-form-group
                 label-for="page_type"
                >
                <template v-slot:label>
                 Page Type
                </template>
                <b-form-select
                    plain
                    v-model="search.page_type"
                    :options="pageTypeList"
                    id="page_type"
                   >
                  <template v-slot:first>
                   <b-form-select-option :value=0>Select</b-form-select-option>
                 </template>
                </b-form-select>
              </b-form-group>
            </b-col>
                <b-col sm="12" md="3">
                  <br>
                  <b-button size="sm" variant="primary" @click="searchData"><i class="ri-search-line"></i> Search</b-button>
                  <b-button size="sm ml-1" variant="danger" @click="clearData"><i class="ri-close-line"></i> Clear</b-button>
                </b-col>
              </b-row>
          </b-card-text>
      </b-card>
  </div>
  <b-card class="mt-3">
      <b-card-title>
        <b-row>
          <b-col>
            <h4 class="card-title mb-0 pl-0">Book Pages List</h4>
          </b-col>
          <b-col class="text-right">
            <b-button size="sm" variant="info" @click="openAddNewModal()">Add New<i class="ri-add-fill"></i></b-button>
          </b-col>
        </b-row>
      </b-card-title>
      <b-row>
        <b-col>
          <b-overlay :show="loading">
            <b-card>
              <div class="table-wrapper table-responsive">
                <table class="table table-striped table-hover table-bordered">
                  <thead>
                    <tr style="font-size: 13px;">
                      <th scope="col" class="text-center">SL</th>
                      <th scope="col" class="text-center">Page No</th>
                      <th scope="col" class="text-center">Page Type</th>
                      <th scope="col" class="text-center">Content</th>
                      <th scope="col" class="text-center">Active</th>
                      <th scope="col" class="text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody v-for="(item, index) in listData" :key="index">
                    <tr style="font-size: 12px;">
                      <td scope="row" class="text-center">{{ index + pagination.slOffset }}</td>
                      <td class="text-center">{{ item.page_no }}</td>
                      <td class="text-center">
                        <template v-if="item.page_type === 'preface'">
                          Preface
                        </template>
                        <template v-if="item.page_type === 'main_body'">
                          Main Body
                        </template>
                        <template v-if="item.page_type === 'table_of_contents'">
                          Table Of Contents
                        </template>
                      </td>
                      <td class="text-center">
                        <template v-if="item.page_type === 'main_body'">
                          <!-- <button><router-link :to="{path: '/book-content-upload', query: { id: item.page_no }}"><i class="ri-add-line"></i></router-link></button> -->
                          <router-link class="btn btn-primary btn-sm" v-if="!item.page_no_id" :to="`/book-content-upload/${hash_id(item.page_no)}`"><i class="ri-add-line"></i></router-link>
                          <!-- <button v-if="!item.page_no_id"><router-link :to="{ path: 'book_content_upload', params: { id: item.page_no }}"><i class="ri-add-line"></i></router-link></button> -->
                        </template>
                        <!-- &nbsp; -->
                        <template v-if="item.page_type === 'main_body'">
                          <!-- <router-link class="btn btn-primary btn-sm" v-if="item.page_no_id" :to="`/book-content-upload/${hash_id(item.page_content_id)}`"><i class="ri-edit-line"></i></router-link> -->
                          <button v-if="item.page_no_id"><router-link :to="{ name: 'book_content_upload', params: { page_content_id: item.page_content_id, id: item.page_no  }}"><i class="ri-edit-line"></i></router-link></button>
                        </template>
                      </td>
                      <td class="text-center">
                        <b-form-checkbox @change="toggleActiveStatus(item)" v-model="item.active" name="check-button" switch>
                        </b-form-checkbox>
                      </td>
                      <td class="text-center">
                        <a v-tooltip="'Edit'" style="width: 20px !important; height: 20px !important; font-size:10px" href="javascript:" class="action-btn edit" @click="editData(item)"><i class="ri-pencil-fill"></i></a>
                      </td>
                    </tr>
                  </tbody>
                  <pre>{{ item }}</pre>
                </table>
              </div>
            </b-card>
          </b-overlay>
        </b-col>
    </b-row>
  </b-card>
    <b-modal id="modal-1" ref="editModal" size="md" title="Book Page No Form" centered :hide-footer="true">
      <Form @loadList="loadData" :editItem="editItem"/>
    </b-modal>
    <!-- pagination -->
    <div class="pagination-wrapper mt-4">
      <span>Showing {{ pagination.slOffset }} from {{ pagination.totalRows }} entries</span>
      <b-pagination
        size="sm"
        v-model="pagination.currentPage"
        :per-page="pagination.perPage"
        :total-rows="pagination.totalRows"
        @input="searchData"
        />
    </div>
  </div>
</template>

<script>
import Form from './Form.vue'
import RestApi, { baseURL } from '@/config'
// import { permissionList } from '../../../api/routes'
export default {
  components: {
    Form
  },

  data () {
    return {
      // pagination
      rows: 100,
      currentPage: 1,
      // form data
      search: {
        page_no: '',
        page_type: 0
      },
      value: '',
      listData: [],
      loading: false,
      editItem: '',
      item: ''
    }
  },
  created () {
    this.loadData()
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
    openAddNewModal () {
      this.editItem = ''
      this.$refs.editModal.show()
    },
    editData (item) {
      this.editItem = item
      this.$refs.editModal.show()
    },
    searchData () {
      this.loadData()
    },
    clearData () {
      this.search = {
        page_no: '',
        page_type: 0
      }
      this.loadData()
    },
    async loadData () {
      this.loading = true
      const params = Object.assign({}, this.search, { page: this.pagination.currentPage, per_page: this.pagination.perPage })
      var result = await RestApi.getData(baseURL, 'api/v1/admin/ajax/get_book_page_no_list', params)
      if (result.success) {
        this.listData = result.data.data
        console.log('listData', this.listData)
        this.paginationData(result.data)
      }
      this.loading = false
    },
    async toggleActiveStatus (item) {
      this.loading = true
      var result = await RestApi.postData(baseURL, 'api/v1/admin/ajax/toggle_book_page_no_active_status', item)
      if (result.success) {
        this.$toast.success({ title: 'Success', message: result.message })
        this.loadData()
      }
      this.loading = false
    }
  }
}
</script>
<style scoped>
 .fontStyle {
  text-align: justify
 }
</style>
