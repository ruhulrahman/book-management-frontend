<template>
  <div class="section-wrapper">
    <b-breadcrumb>
      <b-breadcrumb-item to="/designer-service/configuration/dashboard">
        <b-icon icon="house-fill" scale="1.25" shift-v="1.25" aria-hidden="true"></b-icon>
        Dashboard
      </b-breadcrumb-item>
      <b-breadcrumb-item to="/designer-service/configuration/book-section">Manage Book</b-breadcrumb-item>
      <b-breadcrumb-item to="/designer-service/configuration/book-section">Section</b-breadcrumb-item>
      <b-breadcrumb-item to="/designer-service/configuration/book-section" v-if="breadcrumb.parent">{{ cn(breadcrumb, 'parent.section_name') }}</b-breadcrumb-item>
      <b-breadcrumb-item @click="gotoCurrentSection(breadcrumb)">{{ cn(breadcrumb, 'section_name') }}</b-breadcrumb-item>
      <b-breadcrumb-item active>Child Section</b-breadcrumb-item>
    </b-breadcrumb>
      <div class="form-wrapper">
      <b-card title="Book Section Search">
          <b-card-text>
              <b-row style="font-size: 13px;">
                <b-col sm="12" md="3">
                  <b-form-group
                      id="section_name"
                      label="Section Name"
                      label-for="Section Name"
                  >
                      <b-form-input
                      id="section_name"
                      v-model="search.section_name"
                      placeholder="Enter Section Name"
                      required
                      ></b-form-input>
                  </b-form-group>
                </b-col>
              <b-col lg="3" md="3" sm="3" xs="6">
                <b-form-group
                 label-for="access_type"
                >
                <template v-slot:label>
                 Access Type
                </template>
                <b-form-select
                    plain
                    v-model="search.access_type"
                    :options="accessTypeList"
                    id="access_type"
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
            <h4 class="card-title mb-0 pl-0">Book Section List</h4>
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
                      <th scope="col" class="text-center">Section Name</th>
                      <th scope="col" class="text-center">Parent</th>
                      <th scope="col" class="text-center">Access Type</th>
                      <th scope="col" class="text-center">Active</th>
                      <th scope="col" class="text-center">Action</th>
                    </tr>
                  </thead>
                  <template v-if="Object.keys(listData).length > 0">
                    <tbody v-for="(item, index) in listData" :key="index">
                      <tr style="font-size: 12px;">
                        <td scope="row" class="text-center">{{ index + pagination.slOffset }}</td>
                        <td class="text-left">
                        <!-- <router-link :to="`/designer-service/configuration/section-child/${item.id}`">{{ item.section_name }}</router-link> -->
                        <!-- <router-link @click="nextSectionRoute(item.id)">{{ item.section_name }}</router-link> -->
                        <a href="#" @click.prevent="nextSectionRoute(item.id)">{{ item.section_name }}</a>
                        </td>
                        <td class="text-left">
                          {{ item.parent.section_name }}
                        </td>
                        <td class="text-center">
                          <b-form-checkbox @change="deleteConfirmation(item)" v-model="item.access_type" name="check-button" switch>
                            <span class="badge badge-pill badge-success" v-if="item.access_type">Paid</span>
                            <span class="badge badge-pill badge-info" v-else>Free</span>
                          </b-form-checkbox>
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
                  </template>
                  <template v-else>
                    <tr>
                       <td colspan="5" class="text-center">Data Not Found</td>
                    </tr>
                  </template>
                </table>
              </div>
            </b-card>
          </b-overlay>
        </b-col>
     </b-row>
  </b-card>
    <b-modal id="modal-1" ref="editModal" size="md" title="Book Section Form" :hide-footer="true">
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
        section_name: '',
        access_type: 0
      },
      value: '',
      listData: [],
      breadcrumb: '',
      loading: false,
      editItem: ''
    }
  },
  created () {
    // this.loadData()
  },
  mounted () {
    console.log('mmmm')
    this.loadData()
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
    gotoCurrentSection (breadcrumb) {
      if (breadcrumb.parent_id) {
        const router = this.$router.resolve(`/designer-service/configuration/section-child/${breadcrumb.parent_id}`)
        window.location.assign(router.href)
      } else {
        this.$router.push('/designer-service/configuration/book-section')
      }
      this.loadData()
    },
    gotoParentSection (breadcrumb) {
      const router = this.$router.resolve(`/designer-service/configuration/section-child/${breadcrumb.parent_id}`)
      window.location.assign(router.href)
      this.loadData()
    },
    nextSectionRoute (id) {
      this.$router.push({
        path: '/designer-service/configuration/section-child/' + id
      })
      this.loadData()
    },
    openAddNewModal () {
      this.editItem = ''
      this.$refs.editModal.show()
    },
    editData (item) {
      this.editItem = item
      console.log('item', item)
      this.$refs.editModal.show()
    },
    searchData () {
      this.loadData()
    },
    clearData () {
      this.search = {
        section_name: '',
        access_type: ''
      }
      this.loadData()
    },
    async loadData () {
      this.loading = true
      const params = Object.assign({}, this.search, { page: this.pagination.currentPage, per_page: this.pagination.perPage, id: this.$route.params.id })
      console.log('id', this.$route.params.id)
      // const params = this.$route.params.id
      // console.log('params', params)
      var result = await RestApi.getData(baseURL, 'api/v1/admin/ajax/get_category_wise_subcategory_list', params)
      if (result.success) {
        this.breadcrumb = result.breadcrumb
        this.listData = result.data.data
        // this.data = this.createNewDropdownList(result.data)
        console.log('listData', this.listData)
        this.paginationData(result.data)
      }
      this.loading = false
    },
    async toggleActiveStatus (item) {
      this.loading = true
      var result = await RestApi.postData(baseURL, 'api/v1/admin/ajax/toggle_book_section_active_status', item)
      if (result.success) {
        this.$toast.success({ title: 'Success', message: result.message })
        this.loadData()
      }
      this.loading = false
    },
    deleteConfirmation (item) {
      this.$swal({
        title: 'Are you sure to change access type ?',
        showCancelButton: true,
        confirmButtonText: 'Yes',
        cancelButtonText: 'No',
        focusConfirm: false
      }).then((result) => {
        if (result.isConfirmed) {
          // declare confirmed method to hit api
          this.accessTypeStatus(item)
        } else {
          this.listData = this.listData.map(item2 => {
            if (item2.id === item.id) {
              if (item2.access_type && item.access_type) {
                item2.access_type = false
              } else {
                item2.access_type = true
              }
            }
            return item2
          })
        }
      })
    },
    async accessTypeStatus (item) {
      this.loading = true
      var result = await RestApi.postData(baseURL, 'api/v1/admin/ajax/toggle_book_section_access_type_active_status', item)
      if (result.success) {
        this.$toast.success({ title: 'Success', message: result.message })
        this.loadData()
      }
      this.loading = false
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
          value: item.value,
          text: item.section_name,
          active: item.active,
          parent_id: item.parent_id,
          children: this.createNewDropdownList(list, item.value)
        })
      })
      return bookSectionList
    }
  }
}
</script>
