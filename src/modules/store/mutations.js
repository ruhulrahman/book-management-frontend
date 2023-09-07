export const mutations = {
  setAccessToken (state, payload) {
    state.accessToken = payload
  },
  setAuthUser (state, payload) {
    state.authUser = Object.assign({}, payload)
  },
  updateAuthUser (state, payload) {
    state.authUser = Object.assign({}, state.authUser, payload)
  }
}
