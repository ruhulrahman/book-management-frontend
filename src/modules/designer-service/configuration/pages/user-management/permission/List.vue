<template>
  <div class="section-wrapper">
    <div class="breadcrumb-wrapper">
      <b-breadcrumb class="custom-bread"></b-breadcrumb>
    </div>
      <div class="form-wrapper">
      <b-card title="Permission Search">
          <b-card-text>
              <b-row style="font-size: 13px;">
                <b-col sm="12" md="3">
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
  <b-card class="mt-3" title="Permission List">
    <b-card-text>
        <b-row class="table-filter">
          <b-col>
            <span class="d-flex justify-content-end">
              <b-button size="sm" variant="info" v-b-modal.modal-1>Add New<i class="ri-add-fill"></i></b-button>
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
                  <th scope="col" class="text-center">Name</th>
                  <th scope="col" class="text-center">Code</th>
                  <th scope="col" class="text-center">Type</th>
                  <th scope="col" class="text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                <tr style="font-size: 12px;">
                  <td scope="row" class="text-center">1</td>
                  <td class="text-center">Chapter-1</td>
                  <td class="text-center">10</td>
                  <td class="text-center">10</td>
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
                  <td class="text-center">5</td>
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
                  <td class="text-center">15</td>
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
                  <td class="text-center">20</td>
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
                  <td class="text-center">20</td>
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
                  <td class="text-center">20</td>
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
  <!-- <b-modal
    id="modal-1"
    centered
    title="Permission Entry Form">
    <Form/>
  </b-modal> -->
    <b-modal id="modal-1" size="lg" title="Permission Entry Form" centered :hide-footer="true">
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
