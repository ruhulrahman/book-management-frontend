<template>
    <div class="section-wrapper header">
      <b-card title="Edit Form">
        <b-card-text>
          <b-form>
            <b-row>
              <b-col sm="12" md="7">
                <b-form-group
                  id="subChapter"
                  label="Sub Chapter Name"
                  label-for="subChapter">
                  <b-form-input
                  id="subChapter"
                  v-model="form.subChapter"
                  type="text"
                  placeholder="Enter Sub Chapter"
                  required
                  ></b-form-input>
                </b-form-group>
              </b-col>
              <b-col sm="12" md="5">
                <b-form-group
                  id="code"
                  label="Code"
                  label-for="code">
                  <b-form-input
                  id="code"
                  v-model="form.code"
                  type="text"
                  placeholder="Enter Code"
                  required
                  ></b-form-input>
                </b-form-group>
              </b-col>
            </b-row>
            <b-row>
              <b-col sm="12" md="7">
                <b-form-group
                  id="Chapter"
                  label="Chapter Name"
                  label-for="Chapter"
                >
                  <b-form-select
                  id="Chapter"
                  v-model="form.chapter"
                  :options="ChapterList"
                  required
                  >
                  <template v-slot:first>
                    <b-form-select-option :value=0>Select</b-form-select-option>
                  </template>
                </b-form-select>
                </b-form-group>
              </b-col>
              <b-col sm="12" md="5">
                <b-form-group
                  id="Page"
                  label="page"
                  label-for="page">
                  <b-form-input
                  id="page"
                  v-model="form.page"
                  type="text"
                  placeholder="Enter page Number"
                  required
                  ></b-form-input>
                </b-form-group>
              </b-col>
            </b-row>
            <b-row>
              <b-col sm="12" md="7">
                <b-form-group
                  id="content"
                  label="Content"
                  label-for="content">
                  <template>
                    <div id="app">
                      <vue-editor v-model="content"></vue-editor>
                    </div>
                  </template>
                </b-form-group>
              </b-col>
              <!-- <b-col sm="12" md="5">
                <b-form-group
                  id="tag"
                  label="Tag"
                  label-for="tag">
                  <b-form-input
                  id="tag"
                  v-model="form.tag"
                  type="text"
                  placeholder="Enter Tag"
                  required
                  ></b-form-input>
                </b-form-group>
              </b-col> -->
              <b-col sm="12" md="5">
                <b-form-group
                  label-for="tag"
                  label="Tag"
                >
                <v-select
                  id="tag"
                  v-model="form.tag"
                  multiple
                  :reduce="op => op.value"
                  :options="TagList"
                  label="text"
                  placeholder="select"
                >
                </v-select>
              </b-form-group>
          </b-col>
            </b-row>
            <b-row class="text-right">
              <b-col>
                <b-button type="submit" variant="success" class="mr-2 btn-sm">Save</b-button>
                <b-button @click="goToComp()" variant="danger" class="mr-2 btn-sm">Cancel</b-button>
              </b-col>
            </b-row>
          </b-form>
        </b-card-text>
      </b-card>
    </div>
</template>
<script>
import { VueEditor } from 'vue2-editor'
import vSelect from 'vue-select'
import 'vue-select/dist/vue-select.css'
export default {
  components: {
    VueEditor, vSelect
  },
  data () {
    return {
      form: {
        chapter: 0,
        subChapter: null,
        code: '',
        page: '',
        content: ''
      },
      ChapterList: [
        { value: 1, text: 'chapter- 1' },
        { value: 2, text: 'chapter-2' },
        { value: 3, text: 'chapter-3' },
        { value: 4, text: 'chapter-4' },
        { value: 5, text: 'chapter-5' }
      ],
      TagList: [
        { value: 1, text: 'Tag- 1' },
        { value: 2, text: 'Tag-2' },
        { value: 3, text: 'Tag-3' },
        { value: 4, text: 'Tag-4' },
        { value: 5, text: 'Tag-5' }
      ],
      divisions: [{ text: 'Select Division', value: null }, 'Dhaka', 'Chattagram', 'Barisal', 'Sylhet'],
      districts: [{ text: 'Select District', value: null }, 'Dhaka', 'Narayanganj', 'Savar', 'Gazipur'],
      upozilas: [{ text: 'Select Upozila', value: null }, 'Bandor', 'Rupganj', 'Sonargaon', 'Araihazar'],
      value: ''
    }
  },
  methods: {
    goToComp () {
      this.$router.push('/designer-service/configuration/sub-chapters')
    }
  }
}
</script>
<style>
</style>
