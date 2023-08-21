import axios from 'axios'
export const baseURL = 'http://book-management-api.test/api/'

// Handling server error
const errorHandler = (error) => {
  if (error.response.status === 401) {
    // localStorage.removeItem('accessToken')
    // window.vm.$router.push('/auth/login')
  } else {
    return error
  }
}

export default {
  async execute (baseUrl, method, uri, data, params = {}) {
    // const accessToken = Store.state.Auth.accessToken
    // const userDetail = localStorage.getItem('userDetail')

    const client = axios.create({
      baseURL: baseUrl,
      json: true
    })

    client.interceptors.response.use(response => response, error => errorHandler(error))

    return client({
      method,
      url: uri,
      data,
      params: params,
      headers: {
        // Authorization: `Bearer ${accessToken}`,
        Accept: 'application/json'
      }
    }).then(req => {
      return req.data
    })
  },
  getData (baseUrl, uri, params = {}) {
    // const filters = setFilters()
    return this.execute(baseUrl, 'get', uri, {}, params)
  },
  postData (baseUrl, uri, data) {
    return this.execute(baseUrl, 'post', uri, data)
  },
  putData (baseUrl, uri, data) {
    return this.execute(baseUrl, 'put', uri, data)
  },
  deleteData (baseUrl, uri) {
    return this.execute(baseUrl, 'delete', uri)
  }
}
