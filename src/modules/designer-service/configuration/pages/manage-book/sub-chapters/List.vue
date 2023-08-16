<template>
    <div class="section-wrapper">
      <div class="breadcrumb-wrapper">
        <b-breadcrumb class="custom-bread"></b-breadcrumb>
      </div>
        <div class="form-wrapper">
        <b-card title="Sub Chapters">
            <b-card-text>
              <b-row>
                <b-col sm="12" md="4">
                  <b-form-group
                      id="book_id"
                      label-for="book_id"
                  >
                  <b-form-select
                  id="book_id"
                  v-model="form.book_id"
                  :options="bookList"
                  required
                  >
                <template v-slot:first>
                  <b-form-select-option :value=0>Select</b-form-select-option>
                </template>
                </b-form-select>
                  </b-form-group>
                </b-col>
              </b-row>
            </b-card-text>
        </b-card>
    </div>
    <!--Chapter Start-->
    <template v-if="this.form.book_id === 1">
      <b-card class="mt-3" title="Sub Chapter List">
        <b-col>
        <b-card>
          <div class="table-wrapper table-responsive">
            <table class="table table-striped table-hover table-bordered">
              <thead>
                <tr style="font-size: 13px;">
                  <th scope="col" class="text-center">SL</th>
                  <th scope="col" class="text-center">SubChapter Name</th>
                  <th scope="col" class="text-center">Chapter Name</th>
                  <th scope="col" class="text-center">Content</th>
                  <th scope="col" class="text-center">Page</th>
                  <th scope="col" class="text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                <tr style="font-size: 12px;">
                  <th scope="row" class="text-center">1</th>
                  <td class="text-center">Sub Chapter-2</td>
                  <td class="text-center">Chapter-1</td>
                  <td class="text-center">Test-1</td>
                  <td class="text-center">1-5</td>
                  <td class="text-center">
                    <router-link to="/designer-service/configuration/sub-chapters-form" class="action-btn edit"><i class="ri-pencil-fill"></i></router-link>
                    <a href="javascript:" class="action-btn status"><i class="ri-eye-fill"></i></a>
                    <a href="javascript:" class="action-btn active"><i class="ri-check-fill"></i></a>
                  </td>
                </tr>
                <tr style="font-size: 12px;">
                  <th scope="row" class="text-center">2</th>
                  <td class="text-center">Sub Chapter-2</td>
                  <td class="text-center">Chapter-2</td>
                  <td class="text-center">Test-2</td>
                  <td class="text-center">5-10</td>
                  <td class="text-center">
                    <router-link to="/designer-service/configuration/sub-chapters-form" class="action-btn edit"><i class="ri-pencil-fill"></i></router-link>
                    <a href="javascript:" class="action-btn status"><i class="ri-eye-fill"></i></a>
                    <a href="javascript:" class="action-btn active"><i class="ri-check-fill"></i></a>
                  </td>
                </tr>
                <tr style="font-size: 12px;">
                  <th scope="row" class="text-center">3</th>
                  <td class="text-center">Sub Chapter-2</td>
                  <td class="text-center">Chapter-3</td>
                  <td class="text-center">Test Data</td>
                  <td class="text-center">15-25</td>
                  <td class="text-center">
                    <router-link to="/designer-service/configuration/sub-chapters-form" class="action-btn edit"><i class="ri-pencil-fill"></i></router-link>
                    <a href="javascript:" class="action-btn status"><i class="ri-eye-fill"></i></a>
                    <a href="javascript:" class="action-btn active"><i class="ri-check-fill"></i></a>
                  </td>
                </tr>
                <tr style="font-size: 12px;">
                  <th scope="row" class="text-center">4</th>
                  <td class="text-center">Sub Chapter-2</td>
                  <td class="text-center">Chapter-4</td>
                  <td class="text-center">Test Data-4</td>
                  <td class="text-center">30-35</td>
                  <td class="text-center">
                    <router-link to="/designer-service/configuration/sub-chapters-form" class="action-btn edit"><i class="ri-pencil-fill"></i></router-link>
                    <a href="javascript:" class="action-btn status"><i class="ri-eye-fill"></i></a>
                    <a href="javascript:" class="action-btn active"><i class="ri-check-fill"></i></a>
                  </td>
                </tr>
                <tr style="font-size: 12px;">
                  <th scope="row" class="text-center">5</th>
                  <td class="text-center">Sub Chapter-2</td>
                  <td class="text-center">Chapter-4</td>
                  <td class="text-center">Test Data-4</td>
                  <td class="text-center">30-35</td>
                  <td class="text-center">
                    <router-link to="/designer-service/configuration/sub-chapters-form" class="action-btn edit"><i class="ri-pencil-fill"></i></router-link>
                    <a href="javascript:" class="action-btn status"><i class="ri-eye-fill"></i></a>
                    <a href="javascript:" class="action-btn active"><i class="ri-check-fill"></i></a>
                  </td>
                </tr>
                <tr style="font-size: 12px;">
                  <th scope="row" class="text-center">6</th>
                  <td class="text-center">Sub Chapter-2</td>
                  <td class="text-center">Chapter-4</td>
                  <td class="text-center">Test Data-4</td>
                  <td class="text-center">30-35</td>
                  <td class="text-center">
                    <router-link to="/designer-service/configuration/sub-chapters-form" class="action-btn edit"><i class="ri-pencil-fill"></i></router-link>
                    <a href="javascript:" class="action-btn status"><i class="ri-eye-fill"></i></a>
                    <a href="javascript:" class="action-btn active"><i class="ri-check-fill"></i></a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </b-card>
      </b-col>
        <b-card-text>
          <b-row class="table-filter mb-2">
            <b-col>
              <span class="d-flex justify-content-end">
              </span>
            </b-col>
          </b-row>
          <div class="table-wrapper">
          <b-table
            :items="chapterItems"
            :fields="chapterFields"
            :sort-by.sync="sortBy"
            :sort-desc.sync="sortDesc"
            sort-icon-left
            :striped="true"
            :hover="true"
            :bordered="true"
            responsive="sm"
          >
          <template v-slot:cell(action)="">
            <a href="javascript:" class="action-btn edit" :title="$t('globalTrans.edit')"><i class="ri-pencil-fill"></i></a>
            <a href="javascript:" class="action-btn status" title="Status"><i class="ri-eye-fill"></i></a>
            <a href="javascript:" class="action-btn active" title="Active"><i class="ri-check-fill"></i></a>
            <!-- <a href="javascript:" class="action-btn delete" title="Delete" @click="deleteConfirmation"><i class="ri-delete-bin-2-line"></i></a> -->
          </template>
          </b-table>
        </div>
        </b-card-text>
      </b-card>
    </template>
    <template v-if="this.form.book_id === 2">
      <b-card class="mt-3" title="Sub Chapter List">
        <b-col>
        <b-card>
          <div class="table-wrapper table-responsive">
            <table class="table table-striped table-hover table-bordered">
              <thead>
                <tr style="font-size: 13px;">
                  <th scope="col" class="text-center">SL</th>
                  <th scope="col" class="text-center">SubChapter Name</th>
                  <th scope="col" class="text-center">Chapter Name</th>
                  <th scope="col" class="text-center">Content</th>
                  <th scope="col" class="text-center">Page</th>
                  <th scope="col" class="text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                <tr style="font-size: 12px;">
                  <th scope="row" class="text-center">1</th>
                  <td class="text-center">Sub Chapter-2</td>
                  <td class="text-center">Chapter-1</td>
                  <td class="text-center">Test-1</td>
                  <td class="text-center">1-5</td>
                  <td class="text-center">
                    <a href="javascript:" class="action-btn edit"><i class="ri-pencil-fill"></i></a>
                    <a href="javascript:" class="action-btn status"><i class="ri-eye-fill"></i></a>
                    <a href="javascript:" class="action-btn active"><i class="ri-check-fill"></i></a>
                  </td>
                </tr>
                <tr style="font-size: 12px;">
                  <th scope="row" class="text-center">2</th>
                  <td class="text-center">Sub Chapter-2</td>
                  <td class="text-center">Chapter-2</td>
                  <td class="text-center">Test-2</td>
                  <td class="text-center">5-10</td>
                  <td class="text-center">
                    <a href="javascript:" class="action-btn edit"><i class="ri-pencil-fill"></i></a>
                    <a href="javascript:" class="action-btn status"><i class="ri-eye-fill"></i></a>
                    <a href="javascript:" class="action-btn active"><i class="ri-check-fill"></i></a>
                  </td>
                </tr>
                <tr style="font-size: 12px;">
                  <th scope="row" class="text-center">3</th>
                  <td class="text-center">Sub Chapter-2</td>
                  <td class="text-center">Chapter-3</td>
                  <td class="text-center">Test Data</td>
                  <td class="text-center">15-25</td>
                  <td class="text-center">
                    <a href="javascript:" class="action-btn edit"><i class="ri-pencil-fill"></i></a>
                    <a href="javascript:" class="action-btn status"><i class="ri-eye-fill"></i></a>
                    <a href="javascript:" class="action-btn active"><i class="ri-check-fill"></i></a>
                  </td>
                </tr>
                <tr style="font-size: 12px;">
                  <th scope="row" class="text-center">4</th>
                  <td class="text-center">Sub Chapter-2</td>
                  <td class="text-center">Chapter-4</td>
                  <td class="text-center">Test Data-4</td>
                  <td class="text-center">30-35</td>
                  <td class="text-center">
                    <a href="javascript:" class="action-btn edit"><i class="ri-pencil-fill"></i></a>
                    <a href="javascript:" class="action-btn status"><i class="ri-eye-fill"></i></a>
                    <a href="javascript:" class="action-btn active"><i class="ri-check-fill"></i></a>
                  </td>
                </tr>
                <tr style="font-size: 12px;">
                  <th scope="row" class="text-center">5</th>
                  <td class="text-center">Sub Chapter-2</td>
                  <td class="text-center">Chapter-4</td>
                  <td class="text-center">Test Data-4</td>
                  <td class="text-center">30-35</td>
                  <td class="text-center">
                    <router-link to="/designer-service/configuration/sub-chapters-form" class="action-btn edit"><i class="ri-pencil-fill"></i></router-link>
                    <a href="javascript:" class="action-btn status"><i class="ri-eye-fill"></i></a>
                    <a href="javascript:" class="action-btn active"><i class="ri-check-fill"></i></a>
                  </td>
                </tr>
                <tr style="font-size: 12px;">
                  <th scope="row" class="text-center">6</th>
                  <td class="text-center">Sub Chapter-2</td>
                  <td class="text-center">Chapter-4</td>
                  <td class="text-center">Test Data-4</td>
                  <td class="text-center">30-35</td>
                  <td class="text-center">
                    <router-link to="/designer-service/configuration/sub-chapters-form" class="action-btn edit"><i class="ri-pencil-fill"></i></router-link>
                    <a href="javascript:" class="action-btn status"><i class="ri-eye-fill"></i></a>
                    <a href="javascript:" class="action-btn active"><i class="ri-check-fill"></i></a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </b-card>
      </b-col>
        <b-card-text>
          <b-row class="table-filter mb-2">
            <b-col>
              <span class="d-flex justify-content-end">
              </span>
            </b-col>
          </b-row>
          <div class="table-wrapper">
          <b-table
            :items="chapterItems"
            :fields="chapterFields"
            :sort-by.sync="sortBy"
            :sort-desc.sync="sortDesc"
            sort-icon-left
            :striped="true"
            :hover="true"
            :bordered="true"
            responsive="sm"
          >
          <template v-slot:cell(action)="">
            <a href="javascript:" class="action-btn edit" :title="$t('globalTrans.edit')"><i class="ri-pencil-fill"></i></a>
            <a href="javascript:" class="action-btn status" title="Status"><i class="ri-eye-fill"></i></a>
            <a href="javascript:" class="action-btn active" title="Active"><i class="ri-check-fill"></i></a>
            <!-- <a href="javascript:" class="action-btn delete" title="Delete" @click="deleteConfirmation"><i class="ri-delete-bin-2-line"></i></a> -->
          </template>
          </b-table>
        </div>
        </b-card-text>
      </b-card>
    </template>
    <template v-if="this.form.book_id === 3">
      <b-card class="mt-3" title="Sub Chapter List">
        <b-col>
        <b-card>
          <div class="table-wrapper table-responsive">
            <table class="table table-striped table-hover table-bordered">
              <thead>
                <tr style="font-size: 13px;">
                  <th scope="col" class="text-center">SL</th>
                  <th scope="col" class="text-center">SubChapter Name</th>
                  <th scope="col" class="text-center">Chapter Name</th>
                  <th scope="col" class="text-center">Content</th>
                  <th scope="col" class="text-center">Page</th>
                  <th scope="col" class="text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                <tr style="font-size: 12px;">
                  <th scope="row" class="text-center">1</th>
                  <td class="text-center">Sub Chapter-2</td>
                  <td class="text-center">Chapter-1</td>
                  <td class="text-center">Test-1</td>
                  <td class="text-center">1-5</td>
                  <td class="text-center">
                    <a href="javascript:" class="action-btn edit"><i class="ri-pencil-fill"></i></a>
                    <a href="javascript:" class="action-btn status"><i class="ri-eye-fill"></i></a>
                    <a href="javascript:" class="action-btn active"><i class="ri-check-fill"></i></a>
                  </td>
                </tr>
                <tr style="font-size: 12px;">
                  <th scope="row" class="text-center">2</th>
                  <td class="text-center">Sub Chapter-2</td>
                  <td class="text-center">Chapter-2</td>
                  <td class="text-center">Test-2</td>
                  <td class="text-center">5-10</td>
                  <td class="text-center">
                    <a href="javascript:" class="action-btn edit"><i class="ri-pencil-fill"></i></a>
                    <a href="javascript:" class="action-btn status"><i class="ri-eye-fill"></i></a>
                    <a href="javascript:" class="action-btn active"><i class="ri-check-fill"></i></a>
                  </td>
                </tr>
                <tr style="font-size: 12px;">
                  <th scope="row" class="text-center">3</th>
                  <td class="text-center">Sub Chapter-2</td>
                  <td class="text-center">Chapter-3</td>
                  <td class="text-center">Test Data</td>
                  <td class="text-center">15-25</td>
                  <td class="text-center">
                    <a href="javascript:" class="action-btn edit"><i class="ri-pencil-fill"></i></a>
                    <a href="javascript:" class="action-btn status"><i class="ri-eye-fill"></i></a>
                    <a href="javascript:" class="action-btn active"><i class="ri-check-fill"></i></a>
                  </td>
                </tr>
                <tr style="font-size: 12px;">
                  <th scope="row" class="text-center">4</th>
                  <td class="text-center">Sub Chapter-2</td>
                  <td class="text-center">Chapter-4</td>
                  <td class="text-center">Test Data-4</td>
                  <td class="text-center">30-35</td>
                  <td class="text-center">
                    <a href="javascript:" class="action-btn edit"><i class="ri-pencil-fill"></i></a>
                    <a href="javascript:" class="action-btn status"><i class="ri-eye-fill"></i></a>
                    <a href="javascript:" class="action-btn active"><i class="ri-check-fill"></i></a>
                  </td>
                </tr>
                <tr style="font-size: 12px;">
                  <th scope="row" class="text-center">5</th>
                  <td class="text-center">Sub Chapter-2</td>
                  <td class="text-center">Chapter-4</td>
                  <td class="text-center">Test Data-4</td>
                  <td class="text-center">30-35</td>
                  <td class="text-center">
                    <router-link to="/designer-service/configuration/sub-chapters-form" class="action-btn edit"><i class="ri-pencil-fill"></i></router-link>
                    <a href="javascript:" class="action-btn status"><i class="ri-eye-fill"></i></a>
                    <a href="javascript:" class="action-btn active"><i class="ri-check-fill"></i></a>
                  </td>
                </tr>
                <tr style="font-size: 12px;">
                  <th scope="row" class="text-center">6</th>
                  <td class="text-center">Sub Chapter-2</td>
                  <td class="text-center">Chapter-4</td>
                  <td class="text-center">Test Data-4</td>
                  <td class="text-center">30-35</td>
                  <td class="text-center">
                    <router-link to="/designer-service/configuration/sub-chapters-form" class="action-btn edit"><i class="ri-pencil-fill"></i></router-link>
                    <a href="javascript:" class="action-btn status"><i class="ri-eye-fill"></i></a>
                    <a href="javascript:" class="action-btn active"><i class="ri-check-fill"></i></a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </b-card>
      </b-col>
        <b-card-text>
          <b-row class="table-filter mb-2">
            <b-col>
              <span class="d-flex justify-content-end">
              </span>
            </b-col>
          </b-row>
          <div class="table-wrapper">
          <b-table
            :items="chapterItems"
            :fields="chapterFields"
            :sort-by.sync="sortBy"
            :sort-desc.sync="sortDesc"
            sort-icon-left
            :striped="true"
            :hover="true"
            :bordered="true"
            responsive="sm"
          >
          <template v-slot:cell(action)="">
            <a href="javascript:" class="action-btn edit" :title="$t('globalTrans.edit')"><i class="ri-pencil-fill"></i></a>
            <a href="javascript:" class="action-btn status" title="Status"><i class="ri-eye-fill"></i></a>
            <a href="javascript:" class="action-btn active" title="Active"><i class="ri-check-fill"></i></a>
            <!-- <a href="javascript:" class="action-btn delete" title="Delete" @click="deleteConfirmation"><i class="ri-delete-bin-2-line"></i></a> -->
          </template>
          </b-table>
        </div>
        </b-card-text>
      </b-card>
    </template>
    <template v-if="this.form.book_id === 4">
      <b-card class="mt-3" title="Sub Chapter List">
        <b-col>
        <b-card>
          <div class="table-wrapper table-responsive">
            <table class="table table-striped table-hover table-bordered">
              <thead>
                <tr style="font-size: 13px;">
                  <th scope="col" class="text-center">SL</th>
                  <th scope="col" class="text-center">SubChapter Name</th>
                  <th scope="col" class="text-center">Chapter Name</th>
                  <th scope="col" class="text-center">Content</th>
                  <th scope="col" class="text-center">Page</th>
                  <th scope="col" class="text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                <tr style="font-size: 12px;">
                  <th scope="row" class="text-center">1</th>
                  <td class="text-center">Sub Chapter-2</td>
                  <td class="text-center">Chapter-1</td>
                  <td class="text-center">Test-1</td>
                  <td class="text-center">1-5</td>
                  <td class="text-center">
                    <a href="javascript:" class="action-btn edit"><i class="ri-pencil-fill"></i></a>
                    <a href="javascript:" class="action-btn status"><i class="ri-eye-fill"></i></a>
                    <a href="javascript:" class="action-btn active"><i class="ri-check-fill"></i></a>
                  </td>
                </tr>
                <tr style="font-size: 12px;">
                  <th scope="row" class="text-center">2</th>
                  <td class="text-center">Sub Chapter-2</td>
                  <td class="text-center">Chapter-2</td>
                  <td class="text-center">Test-2</td>
                  <td class="text-center">5-10</td>
                  <td class="text-center">
                    <a href="javascript:" class="action-btn edit"><i class="ri-pencil-fill"></i></a>
                    <a href="javascript:" class="action-btn status"><i class="ri-eye-fill"></i></a>
                    <a href="javascript:" class="action-btn active"><i class="ri-check-fill"></i></a>
                  </td>
                </tr>
                <tr style="font-size: 12px;">
                  <th scope="row" class="text-center">3</th>
                  <td class="text-center">Sub Chapter-2</td>
                  <td class="text-center">Chapter-3</td>
                  <td class="text-center">Test Data</td>
                  <td class="text-center">15-25</td>
                  <td class="text-center">
                    <a href="javascript:" class="action-btn edit"><i class="ri-pencil-fill"></i></a>
                    <a href="javascript:" class="action-btn status"><i class="ri-eye-fill"></i></a>
                    <a href="javascript:" class="action-btn active"><i class="ri-check-fill"></i></a>
                  </td>
                </tr>
                <tr style="font-size: 12px;">
                  <th scope="row" class="text-center">4</th>
                  <td class="text-center">Sub Chapter-2</td>
                  <td class="text-center">Chapter-4</td>
                  <td class="text-center">Test Data-4</td>
                  <td class="text-center">30-35</td>
                  <td class="text-center">
                    <a href="javascript:" class="action-btn edit"><i class="ri-pencil-fill"></i></a>
                    <a href="javascript:" class="action-btn status"><i class="ri-eye-fill"></i></a>
                    <a href="javascript:" class="action-btn active"><i class="ri-check-fill"></i></a>
                  </td>
                </tr>
                <tr style="font-size: 12px;">
                  <th scope="row" class="text-center">5</th>
                  <td class="text-center">Sub Chapter-2</td>
                  <td class="text-center">Chapter-4</td>
                  <td class="text-center">Test Data-4</td>
                  <td class="text-center">30-35</td>
                  <td class="text-center">
                    <a href="javascript:" class="action-btn edit"><i class="ri-pencil-fill"></i></a>
                    <a href="javascript:" class="action-btn status"><i class="ri-eye-fill"></i></a>
                    <a href="javascript:" class="action-btn active"><i class="ri-check-fill"></i></a>
                  </td>
                </tr>
                <tr style="font-size: 12px;">
                  <th scope="row" class="text-center">6</th>
                  <td class="text-center">Sub Chapter-2</td>
                  <td class="text-center">Chapter-4</td>
                  <td class="text-center">Test Data-4</td>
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
        <b-card-text>
          <b-row class="table-filter mb-2">
            <b-col>
              <span class="d-flex justify-content-end">
              </span>
            </b-col>
          </b-row>
          <div class="table-wrapper">
          <b-table
            :items="chapterItems"
            :fields="chapterFields"
            :sort-by.sync="sortBy"
            :sort-desc.sync="sortDesc"
            sort-icon-left
            :striped="true"
            :hover="true"
            :bordered="true"
            responsive="sm"
          >
          <template v-slot:cell(action)="">
            <a href="javascript:" class="action-btn edit" :title="$t('globalTrans.edit')"><i class="ri-pencil-fill"></i></a>
            <a href="javascript:" class="action-btn status" title="Status"><i class="ri-eye-fill"></i></a>
            <a href="javascript:" class="action-btn active" title="Active"><i class="ri-check-fill"></i></a>
            <!-- <a href="javascript:" class="action-btn delete" title="Delete" @click="deleteConfirmation"><i class="ri-delete-bin-2-line"></i></a> -->
          </template>
          </b-table>
        </div>
        </b-card-text>
      </b-card>
    </template>
    <template v-if="this.form.book_id === 5">
      <b-card class="mt-3" title="Sub Chapter List">
        <b-col>
        <b-card>
          <div class="table-wrapper table-responsive">
            <table class="table table-striped table-hover table-bordered">
              <thead>
                <tr>
                  <th scope="col" class="text-center">SL</th>
                  <th scope="col" class="text-center">Chapter Name</th>
                  <th scope="col" class="text-center">SubChapter Name</th>
                  <th scope="col" class="text-center">Content</th>
                  <th scope="col" class="text-center">Page</th>
                  <th scope="col" class="text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" class="text-center">1</th>
                  <td class="text-center">Chapter-1</td>
                  <td class="text-center">Sub Chapter-2</td>
                  <td class="text-center">Test-1</td>
                  <td class="text-center">1-5</td>
                  <td class="text-center">
                   <a href="javascript:" class="action-btn edit"><i class="ri-pencil-fill"></i></a>
                    <a href="javascript:" class="action-btn status"><i class="ri-eye-fill"></i></a>
                    <a href="javascript:" class="action-btn active"><i class="ri-check-fill"></i></a>
                  </td>
                </tr>
                <tr>
                  <th scope="row" class="text-center">2</th>
                  <td class="text-center">Chapter-2</td>
                  <td class="text-center">Sub Chapter-2</td>
                  <td class="text-center">Test-2</td>
                  <td class="text-center">5-10</td>
                  <td class="text-center">
                    <a href="javascript:" class="action-btn edit"><i class="ri-pencil-fill"></i></a>
                    <a href="javascript:" class="action-btn status"><i class="ri-eye-fill"></i></a>
                    <a href="javascript:" class="action-btn active"><i class="ri-check-fill"></i></a>
                  </td>
                </tr>
                <tr>
                  <th scope="row" class="text-center">3</th>
                  <td class="text-center">Chapter-3</td>
                  <td class="text-center">Sub Chapter-2</td>
                  <td class="text-center">Test Data</td>
                  <td class="text-center">15-25</td>
                  <td class="text-center">
                    <a href="javascript:" class="action-btn edit"><i class="ri-pencil-fill"></i></a>
                    <a href="javascript:" class="action-btn status"><i class="ri-eye-fill"></i></a>
                    <a href="javascript:" class="action-btn active"><i class="ri-check-fill"></i></a>
                  </td>
                </tr>
                <tr>
                  <th scope="row" class="text-center">4</th>
                  <td class="text-center">Chapter-4</td>
                  <td class="text-center">Sub Chapter-2</td>
                  <td class="text-center">Test Data-4</td>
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
        <b-card-text>
          <b-row class="table-filter mb-2">
            <b-col>
              <span class="d-flex justify-content-end">
              </span>
            </b-col>
          </b-row>
          <div class="table-wrapper">
          <b-table
            :items="chapterItems"
            :fields="chapterFields"
            :sort-by.sync="sortBy"
            :sort-desc.sync="sortDesc"
            sort-icon-left
            :striped="true"
            :hover="true"
            :bordered="true"
            responsive="sm"
          >
          <template v-slot:cell(action)="">
            <a href="javascript:" class="action-btn edit" :title="$t('globalTrans.edit')"><i class="ri-pencil-fill"></i></a>
            <a href="javascript:" class="action-btn status" title="Status"><i class="ri-eye-fill"></i></a>
            <a href="javascript:" class="action-btn active" title="Active"><i class="ri-check-fill"></i></a>
            <!-- <a href="javascript:" class="action-btn delete" title="Delete" @click="deleteConfirmation"><i class="ri-delete-bin-2-line"></i></a> -->
          </template>
          </b-table>
        </div>
        </b-card-text>
      </b-card>
    </template>
    <b-modal
      size="lg"
      id="modal-1"
      ok-title="Submit"
      ok-variant="success"
      cancel-variant="danger"
      cancel-title="Cancel"
      centered
      title="Edit Sub Chapter">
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
      rows: 100,
      currentPage: 1,
      // form data
      form: {
        range: null,
        book_id: 1,
        district: null,
        upozila: null
      },
      ranges: [{ text: '5', value: null }, '5', '10', '15', '20'],
      bookList: [
        { value: 1, text: 'chapter-1' },
        { value: 2, text: 'chapter-2' },
        { value: 3, text: 'chapter-3' },
        { value: 4, text: 'chapter-4' },
        { value: 5, text: 'chapter-5' }
      ],
      value: '',
      // table data
      sortBy: 'bookList',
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
