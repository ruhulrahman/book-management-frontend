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
                  <apexchart type="line" height="350" :options="chartOptions" :series="series"></apexchart>
                </div>
              </b-col>
              <b-col sm="12" md="6">
                  <div id="chart">
                    <apexchart type="donut" width="380" :options="pieChartOptions" :series="Pieseries"></apexchart>
                  </div>
              </b-col>
            </b-row>
        </b-card-text>
      </b-card>
      <b-card class="mt-3">
        <b-card-text>
            <!-- <img src="@/assets/images/charts.png" class="img-fluid" alt=""> -->
            <b-row>
              <b-col sm="12" md="6">
                <div id="chart">
                  <apexchart type="bar" height="430" :options="barChartOptions" :series="barSeries"></apexchart>
                </div>
              </b-col>
              <b-col sm="12" md="6">
                <b-card class="mt-3">
                  <h5 style="paddingt: 8px 4px 4px 19px;">Recent Payments</h5>
                  <div class="table-wrapper table-responsive">
                    <table class="table table-striped table-hover table-bordered">
                      <thead>
                        <tr style="font-size: 13px;">
                          <th scope="col" class="text-center">SL</th>
                          <th scope="col" class="text-center">Name</th>
                          <th scope="col" class="text-center">Date</th>
                          <th scope="col" class="text-center">Amount</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr style="font-size: 12px;">
                          <th scope="row" class="text-center">1</th>
                          <td class="text-center">Md.Kamal Mia</td>
                          <td class="text-center">25-07-2023</td>
                          <td class="text-center">542154</td>
                        </tr>
                        <tr style="font-size: 12px;">
                          <th scope="row" class="text-center">2</th>
                          <td class="text-center">Md.Rahim Mia</td>
                          <td class="text-center">25-07-2023</td>
                          <td class="text-center">542154</td>
                        </tr>
                        <tr style="font-size: 12px;">
                          <th scope="row" class="text-center">3</th>
                          <td class="text-center">Md.Kamal Hossain</td>
                          <td class="text-center">25-07-2023</td>
                          <td class="text-center">542154</td>
                        </tr>
                        <tr style="font-size: 12px;">
                          <th scope="row" class="text-center">4</th>
                          <td class="text-center">Md.Rahim</td>
                          <td class="text-center">25-07-2023</td>
                          <td class="text-center">542154</td>
                        </tr>
                        <tr style="font-size: 12px;">
                          <th scope="row" class="text-center">5</th>
                          <td class="text-center">Md.Rahim</td>
                          <td class="text-center">25-07-2023</td>
                          <td class="text-center">542154</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </b-card>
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
      },
      barSeries: [
        { data: [44, 55, 41, 64, 22, 43, 21] },
        { data: [53, 32, 33, 52, 13, 44, 32] }
      ],
      barChartOptions: {
        chart: {
          type: 'bar',
          height: 430
        },
        plotOptions: {
          bar: {
            horizontal: true,
            dataLabels: {
              position: 'top'
            }
          }
        },
        dataLabels: {
          enabled: true,
          offsetX: -6,
          style: {
            fontSize: '12px',
            colors: ['#fff']
          }
        },
        stroke: {
          show: true,
          width: 1,
          colors: ['#fff']
        },
        tooltip: {
          shared: true,
          intersect: false
        },
        xaxis: {
          categories: ['chapter-1', 'chapter-2', 'chapter-3', 'chapter-4', 'chapter-5', 'chapter-6', 'chapter-7']
        }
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
