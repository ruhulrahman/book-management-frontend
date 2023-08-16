<template>
  <div class="section-wrapper">
    <b-breadcrumb class="custom-bread"></b-breadcrumb>
    <div class="form-wrapper">
      <b-card title="Dashboard">
        <b-card-text>
          <b-row>
            <b-col sm="12" md="3">
              <div class="mc-report-card p-3 bg-primary text-light">
                <p>Earning this Month</p>
                <h4>BDT 40,000</h4>
              </div>
            </b-col>
            <b-col sm="12" md="3">
              <div class="mc-report-card p-3 bg-warning text-light">
                <p>Earnings this Year</p>
                <h4>BDT 1200,000</h4>
              </div>
            </b-col>
            <b-col sm="12" md="3">
              <div class="mc-report-card p-3 bg-success text-light">
                <p>Total Users</p>
                <h4>5000</h4>
              </div>
            </b-col>
            <b-col sm="12" md="3">
              <div class="mc-report-card p-3 bg-info text-light">
                <p>Paid Users</p>
                <h4>30</h4>
              </div>
            </b-col>
          </b-row>
        </b-card-text>
      </b-card>
    </div>
      <b-card class="mt-3">
        <b-card-text>
            <!-- <img src="@/assets/images/charts.png" class="img-fluid" alt=""> -->
            <b-row>
              <b-col sm="12" md="6">
                <div id="chart">
                  <apexchart type="line" height="500" :options="chartOptions" :series="series"></apexchart>
                </div>
              </b-col>
              <b-col sm="12" md="6">
                  <div id="chart">
                    <apexchart type="donut" width="500" :options="pieChartOptions" :series="Pieseries"></apexchart>
                  </div>
              </b-col>
            </b-row>
        </b-card-text>
      </b-card>
  </div>
</template>
<script>
import VueApexCharts from 'vue-apexcharts'
export default {
  components: {
    apexchart: VueApexCharts
  },
  data () {
    return {
      series: [{
        name: 'Desktops',
        data: [10, 41, 35, 51, 49, 62, 69, 91, 148]
      }],
      chartOptions: {
        chart: {
          height: 350,
          type: 'line',
          zoom: {
            enabled: false
          }
        },
        dataLabels: {
          enabled: false
        },
        stroke: {
          curve: 'straight'
        },
        title: {
          text: 'Earning Overview',
          align: 'left'
        },
        grid: {
          row: {
            colors: ['#f3f3f3', 'transparent'], // takes an array which will be repeated on columns
            opacity: 0.5
          }
        },
        xaxis: {
          categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep']
        }
      },
      Pieseries: [44, 55],
      pieChartOptions: {
        chart: {
          width: 400,
          type: 'donut'
        },
        plotOptions: {
          pie: {
            startAngle: -90,
            endAngle: 270
          }
        },
        dataLabels: {
          enabled: false
        },
        fill: {
          type: 'gradient'
        },
        // legend: {
        //   formatter: function (val, opts) {
        //     return val + ' - ' + opts.w.globals.series[opts.seriesIndex]
        //   }
        // },
        title: {
          text: 'Installation'
        },
        responsive: [{
          breakpoint: 480,
          options: {
            chart: {
              width: 200
            }
            // legend: {
            //   position: 'bottom'
            // }
          }
        }]
      }
    }
  }
}
</script>
<style>
  .mc-report-card{
    border-radius: var(--border-radius-md);
  }
</style>
