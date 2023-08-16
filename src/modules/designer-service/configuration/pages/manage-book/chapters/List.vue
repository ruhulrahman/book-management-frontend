<template>
  <div class="section-wrapper">
    <div class="breadcrumb-wrapper">
      <b-breadcrumb class="custom-bread"></b-breadcrumb>
    </div>
      <div class="form-wrapper">
      <b-card title="Chapters Search">
          <b-card-text>
              <b-row style="font-size: 13px;">
                <b-col sm="12" md="3">
                  <b-form-group
                      id="chapter"
                      label="Chapter Name"
                      label-for="chapter_name"
                  >
                      <b-form-input
                      id="chapter_name"
                      v-model="form.chapter_name"
                      type="text"
                      placeholder="Enter Chapter Name"
                      required
                      ></b-form-input>
                  </b-form-group>
                </b-col>
                <b-col sm="12" md="3">
                  <b-form-group
                      id="sub-chapter"
                      label="Sub Chapter"
                      label-for="content"
                  >
                      <b-form-input
                      id="content"
                      v-model="form.content"
                      type="text"
                      placeholder="Enter Chapter Name"
                      required
                      ></b-form-input>
                  </b-form-group>
                </b-col>
                <b-col sm="12" md="3">
                  <b-form-group
                      id="page"
                      label="page"
                      label-for="Page"
                  >
                      <b-form-input
                      id="page"
                      v-model="form.page"
                      type="text"
                      placeholder="Enter page Nubmer"
                      required
                      ></b-form-input>
                  </b-form-group>
                </b-col>
                <b-col sm="12" md="3">
                  <br>
                  <b-button size="sm" variant="primary"><i class="ri-search-line"></i> Search</b-button>
                </b-col>
              </b-row>
          </b-card-text>
      </b-card>
  </div>
  <b-card class="mt-3" title="Chapters List">
    <b-card-text>
        <b-row class="table-filter">
          <b-col>
            <span class="d-flex justify-content-end">
              <b-button size="sm" variant="info" v-b-modal.modal-1>Add Chapter<i class="ri-add-fill"></i></b-button>
            </span>
          </b-col>
        </b-row>
      <div class="table-wrapper">
      <b-row>
      <b-col>
        <b-card>
          <div class="table-wrapper table-responsive">
            <table class="table table-striped table-hover table-bordered">
              <thead>
                <tr style="font-size: 13px;">
                  <th scope="col" class="text-center">SL</th>
                  <th scope="col" class="text-center">Chapter Name</th>
                  <th scope="col" class="text-center">Sub Chapter</th>
                  <th scope="col" class="text-center">Page</th>
                  <th scope="col" class="text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                <tr style="font-size: 12px;">
                  <td scope="row" class="text-center">1</td>
                  <td class="text-center">Chapter-1</td>
                  <td class="text-center">10</td>
                  <td class="text-center">1-5</td>
                  <td class="text-center">
                    <a href="javascript:" class="action-btn edit"><i class="ri-pencil-fill"></i></a>
                    <a href="javascript:" class="action-btn status"><i class="ri-eye-fill"></i></a>
                    <a href="javascript:" class="action-btn active"><i class="ri-check-fill"></i></a>
                  </td>
                </tr>
                <tr style="font-size: 12px;">
                  <td scope="row" class="text-center">2</td>
                  <td class="text-center">Chapter-2</td>
                  <td class="text-center">5</td>
                  <td class="text-center">5-10</td>
                  <td class="text-center">
                    <a href="javascript:" class="action-btn edit"><i class="ri-pencil-fill"></i></a>
                    <a href="javascript:" class="action-btn status"><i class="ri-eye-fill"></i></a>
                    <a href="javascript:" class="action-btn active"><i class="ri-check-fill"></i></a>
                  </td>
                </tr>
                <tr style="font-size: 12px;">
                  <td scope="row" class="text-center">3</td>
                  <td class="text-center">Chapter-3</td>
                  <td class="text-center">15</td>
                  <td class="text-center">15-25</td>
                  <td class="text-center">
                    <a href="javascript:" class="action-btn edit"><i class="ri-pencil-fill"></i></a>
                    <a href="javascript:" class="action-btn status"><i class="ri-eye-fill"></i></a>
                    <a href="javascript:" class="action-btn active"><i class="ri-check-fill"></i></a>
                  </td>
                </tr>
                <tr style="font-size: 12px;">
                  <td scope="row" class="text-center">4</td>
                  <td class="text-center">Chapter-4</td>
                  <td class="text-center">20</td>
                  <td class="text-center">30-35</td>
                  <td class="text-center">
                    <a href="javascript:" class="action-btn edit"><i class="ri-pencil-fill"></i></a>
                    <a href="javascript:" class="action-btn status"><i class="ri-eye-fill"></i></a>
                    <a href="javascript:" class="action-btn active"><i class="ri-check-fill"></i></a>
                  </td>
                </tr>
                <tr style="font-size: 12px;">
                  <td scope="row" class="text-center">5</td>
                  <td class="text-center">Chapter-4</td>
                  <td class="text-center">20</td>
                  <td class="text-center">30-35</td>
                  <td class="text-center">
                    <a href="javascript:" class="action-btn edit"><i class="ri-pencil-fill"></i></a>
                    <a href="javascript:" class="action-btn status"><i class="ri-eye-fill"></i></a>
                    <a href="javascript:" class="action-btn active"><i class="ri-check-fill"></i></a>
                  </td>
                </tr>
                <tr style="font-size: 12px;">
                  <td scope="row" class="text-center">6</td>
                  <td class="text-center">Chapter-4</td>
                  <td class="text-center">20</td>
                  <td class="text-center">30-35</td>
                  <td class="text-center">
                    <a href="javascript:" class="action-btn edit"><i class="ri-pencil-fill"></i></a>
                    <a href="javascript:" class="action-btn status"><i class="ri-eye-fill"></i></a>
                    <a href="javascript:" class="action-btn active"><i class="ri-check-fill"></i></a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </b-card>
      </b-col>
    </b-row>
    </div>
    </b-card-text>
  </b-card>
  <!--add new modal -->
  <b-modal
    id="modal-1"
    ok-title="Submit"
    ok-variant="success"
    cancel-variant="danger"
    cancel-title="Cancel"
    centered
    title="Chapter entry Form">
    <Form/>
  </b-modal>
    <!-- pagination -->
    <div class="pagination-wrapper mt-4">
      <span>Showing 5 from 30 entries</span>
      <b-pagination v-model="currentPage" :total-rows="rows" size="sm"></b-pagination>
    </div>
  </div>
</template>

<script>
import Form from './Form.vue'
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
      form: {
        chapter_name: null,
        content: null,
        page: null
      },
      ranges: [{ text: '5', value: null }, '5', '10', '15', '20'],
      value: '',
      // table data
      sortBy: 'division',
      sortDesc: false
    }
  },
  methods: {
    deleteConfirmation () {
      this.$swal({
        title: 'Are you sure to delete ?',
        showCancelButton: true,
        confirmButtonText: 'Yes',
        cancelButtonText: 'No',
        focusConfirm: false
      }).then((result) => {
        if (result.isConfirmed) {
          // declare confirmed method to hit api
          this.approveToastr()
        }
      })
    },
    approveToastr () {
      this.$toast.success({
        title: 'Success',
        message: 'Data deleted successfully',
        color: '#D6E09B'
      })
    }
  }
}
</script>
