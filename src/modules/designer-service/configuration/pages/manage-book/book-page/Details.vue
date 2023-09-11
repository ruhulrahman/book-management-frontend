<template>
  <div class="section-wrapper">
  <b-overlay :show="loader">
    <b-card class="mb-3" v-for="(item, index) in detailData" :key="index">
      <b-card-title>
       <h6 v-if="item.section">{{ item.section.section_name }} : {{ item.section.section_title }}</h6>
      </b-card-title>
      <b-card-text>
        <p v-if="item.page_content" v-html="item.page_content"></p>
     </b-card-text>
    </b-card>
    </b-overlay>
  </div>
</template>
<script>
import RestApi, { baseURL } from '@/config'
export default {
  props: ['editItem'],
  name: 'Content',
  components: {
  },
  data () {
    return {
      loader: false,
      detailData: []
    }
  },
  created () {
  },
  mounted () {
    this.getBookContentByPageNo(this.editItem.page_no)
  },
  computed: {
  },
  methods: {
    getBookContentByPageNo (pageNo) {
      this.loader = true
      const params = Object.assign({}, { page_no: pageNo })
      RestApi.getData(baseURL, 'api/v1/admin/ajax/get_book_contents_by_page_no', params).then(response => {
        if (response.success) {
          if (response.data.length) {
            this.detailData = response.data
          }
          this.loader = false
        }
      })
    }
  }
}
</script>
<style>
</style>
