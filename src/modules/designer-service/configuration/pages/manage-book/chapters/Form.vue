<template>
  <b-form>
    <b-row>
      <b-col xs="12" sm="12" md="12" lg="12" xl="12">
        <b-form-group
        id="chapter"
        label="Chapter Name"
        label-for="chapter">
        <b-form-input
        id="chapter"
        v-model="form.chapter"
        type="text"
        placeholder="Enter Chapter Name"
        required
        ></b-form-input>
        </b-form-group>
      </b-col>
    </b-row>
  </b-form>
</template>
<script>
export default {
  data () {
    return {
      form: {
        division: null,
        district: null,
        upozila: null,
        market: ''
      },
      divisions: [{ text: 'Select Division', value: null }, 'Dhaka', 'Chattagram', 'Barisal', 'Sylhet'],
      districts: [{ text: 'Select District', value: null }, 'Dhaka', 'Narayanganj', 'Savar', 'Gazipur'],
      upozilas: [{ text: 'Select Upozila', value: null }, 'Bandor', 'Rupganj', 'Sonargaon', 'Araihazar'],
      value: ''
    }
  }
}
</script>
