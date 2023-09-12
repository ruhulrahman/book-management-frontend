<template>
    <div class="sidebar-wrapper">
        <a href="javascript:" class="logo-route">
            <div class="logo-wrapper">
                <!-- <img src="../assets/images/book.png" class="logo-img" alt=""> -->
                <h2 class="title">TAX EBOOK</h2>
            </div>
        </a>
        <div class="sidebar-navigation">
            <CollapseMenu :items="items" :open="true" :horizontal="horizontal" :sidebarGroupTitle="sidebarGroupTitle"/>
            <ul>
                <li>
                    <router-link to="/dashboard">
                        <a href="">
                            <div>
                                <svg id="Layer_1" data-name="Layer 1"
                                    viewBox="0 0 100 100" style="fill:#fff;">
                                    <path class="cls-1" d="M50,21.25l25,22.5V82.8H65v-30H35v30H25v-39l25-22.5M50,7.8,2.87,50.21a1.49,1.49,0,0,0,1,2.59H15v40H45v-30H55v30H85v-40H96.13a1.49,1.49,0,0,0,1-2.59Z"/>
                                </svg>
                            </div>
                            Dashboard
                            <!-- <i class="ri-arrow-down-s-line cus-arrow"></i> -->
                        </a>
                    </router-link>
                </li>
                <!-- <li>
                    <router-link to="/manage-book">
                        <a href="">
                            <div>
                                <svg id="Layer_1" data-name="Layer 1"
                                    viewBox="0 0 100 100" style="fill:#fff;">
                                    <path class="cls-1" d="M50,21.25l25,22.5V82.8H65v-30H35v30H25v-39l25-22.5M50,7.8,2.87,50.21a1.49,1.49,0,0,0,1,2.59H15v40H45v-30H55v30H85v-40H96.13a1.49,1.49,0,0,0,1-2.59Z"/>
                                </svg>
                            </div>
                        Manage Book
                        </a>
                    </router-link>
                </li> -->
                <li class="submenu" style="margin-left: 10px;">
                    <a href="#">
                        <div>
                            <svg id="Layer_1" data-name="Layer 1"
                                viewBox="0 0 100 100" style="fill:#fff;">
                                <path class="cls-1" d="M50,21.25l25,22.5V82.8H65v-30H35v30H25v-39l25-22.5M50,7.8,2.87,50.21a1.49,1.49,0,0,0,1,2.59H15v40H45v-30H55v30H85v-40H96.13a1.49,1.49,0,0,0,1-2.59Z"/>
                            </svg>
                        </div>
                       User Management
                        <i class="ri-arrow-down-s-line cus-arrow"></i>
                    </a>
                    <ul class="sub-menu">
                        <li style="margin-left: 50px;">
                            <router-link to="/permission">
                               <p>Permission</p>
                            </router-link>
                        </li>
                        <li style="margin-left: 50px;">
                            <router-link to="/role">
                                <p>Role</p>
                            </router-link>
                        </li>
                        <li style="margin-left: 50px;">
                            <router-link to="/user">
                                <p>User</p>
                            </router-link>
                        </li>
                    </ul>
                </li>
                <li>
                    <router-link to="/subscription-plan">
                        <a href="">
                            <div>
                                <svg id="Layer_1" data-name="Layer 1"
                                    viewBox="0 0 100 100" style="fill:#fff;">
                                    <path class="cls-1" d="M50,21.25l25,22.5V82.8H65v-30H35v30H25v-39l25-22.5M50,7.8,2.87,50.21a1.49,1.49,0,0,0,1,2.59H15v40H45v-30H55v30H85v-40H96.13a1.49,1.49,0,0,0,1-2.59Z"/>
                                </svg>
                            </div>
                        Subscription Plan
                            <!-- <i class="ri-arrow-down-s-line cus-arrow"></i> -->
                        </a>
                    </router-link>
                </li>
                <li>
                  <router-link to="/faq">
                    <a href="">
                        <div>
                            <svg id="Layer_1" data-name="Layer 1"
                                viewBox="0 0 100 100" style="fill:#fff;">
                                <path class="cls-1" d="M50,21.25l25,22.5V82.8H65v-30H35v30H25v-39l25-22.5M50,7.8,2.87,50.21a1.49,1.49,0,0,0,1,2.59H15v40H45v-30H55v30H85v-40H96.13a1.49,1.49,0,0,0,1-2.59Z"/>
                            </svg>
                        </div>
                      Faq
                        <!-- <i class="ri-arrow-down-s-line cus-arrow"></i> -->
                    </a>
                  </router-link>
                </li>
                <li>
                  <router-link to="/terms-and-conditions-page">
                    <a href="">
                        <div>
                            <svg id="Layer_1" data-name="Layer 1"
                                viewBox="0 0 100 100" style="fill:#fff;">
                                <path class="cls-1" d="M50,21.25l25,22.5V82.8H65v-30H35v30H25v-39l25-22.5M50,7.8,2.87,50.21a1.49,1.49,0,0,0,1,2.59H15v40H45v-30H55v30H85v-40H96.13a1.49,1.49,0,0,0,1-2.59Z"/>
                            </svg>
                        </div>
                      Terms & Conditions Pages
                        <!-- <i class="ri-arrow-down-s-line cus-arrow"></i> -->
                    </a>
                  </router-link>
                </li>
                <li>
                  <router-link to="/payment-media">
                    <a href="">
                        <div>
                            <svg id="Layer_1" data-name="Layer 1"
                                viewBox="0 0 100 100" style="fill:#fff;">
                                <path class="cls-1" d="M50,21.25l25,22.5V82.8H65v-30H35v30H25v-39l25-22.5M50,7.8,2.87,50.21a1.49,1.49,0,0,0,1,2.59H15v40H45v-30H55v30H85v-40H96.13a1.49,1.49,0,0,0,1-2.59Z"/>
                            </svg>
                        </div>
                      Payment Media
                        <!-- <i class="ri-arrow-down-s-line cus-arrow"></i> -->
                    </a>
                  </router-link>
                </li>
                <li>
                  <router-link to="/vat-percent">
                    <a href="">
                        <div>
                            <svg id="Layer_1" data-name="Layer 1"
                                viewBox="0 0 100 100" style="fill:#fff;">
                                <path class="cls-1" d="M50,21.25l25,22.5V82.8H65v-30H35v30H25v-39l25-22.5M50,7.8,2.87,50.21a1.49,1.49,0,0,0,1,2.59H15v40H45v-30H55v30H85v-40H96.13a1.49,1.49,0,0,0,1-2.59Z"/>
                            </svg>
                        </div>
                      VAT Percent
                        <!-- <i class="ri-arrow-down-s-line cus-arrow"></i> -->
                    </a>
                  </router-link>
                </li>
                <li>
                  <router-link to="/invoice">
                    <a href="">
                        <div>
                            <svg id="Layer_1" data-name="Layer 1"
                                viewBox="0 0 100 100" style="fill:#fff;">
                                <path class="cls-1" d="M50,21.25l25,22.5V82.8H65v-30H35v30H25v-39l25-22.5M50,7.8,2.87,50.21a1.49,1.49,0,0,0,1,2.59H15v40H45v-30H55v30H85v-40H96.13a1.49,1.49,0,0,0,1-2.59Z"/>
                            </svg>
                        </div>
                      Invoice
                        <!-- <i class="ri-arrow-down-s-line cus-arrow"></i> -->
                    </a>
                  </router-link>
                </li>
                <li>
                  <router-link to="/subscriber">
                    <a href="">
                        <div>
                            <svg id="Layer_1" data-name="Layer 1"
                                viewBox="0 0 100 100" style="fill:#fff;">
                                <path class="cls-1" d="M50,21.25l25,22.5V82.8H65v-30H35v30H25v-39l25-22.5M50,7.8,2.87,50.21a1.49,1.49,0,0,0,1,2.59H15v40H45v-30H55v30H85v-40H96.13a1.49,1.49,0,0,0,1-2.59Z"/>
                            </svg>
                        </div>
                       Subscriber
                    </a>
                  </router-link>
                </li>
                <li class="submenu" style="margin-left: 10px;">
                    <a href="#">
                        <div>
                            <svg id="Layer_1" data-name="Layer 1"
                                viewBox="0 0 100 100" style="fill:#fff;">
                                <path class="cls-1" d="M50,21.25l25,22.5V82.8H65v-30H35v30H25v-39l25-22.5M50,7.8,2.87,50.21a1.49,1.49,0,0,0,1,2.59H15v40H45v-30H55v30H85v-40H96.13a1.49,1.49,0,0,0,1-2.59Z"/>
                            </svg>
                        </div>
                        Manage Book
                        <i class="ri-arrow-down-s-line cus-arrow"></i>
                    </a>
                    <ul class="sub-menu">
                        <li style="margin-left: 50px;">
                            <router-link to="/book-section">
                               <p>Section</p>
                            </router-link>
                        </li>
                        <li style="margin-left: 50px;">
                            <router-link to="/book-page">
                               <p>Book Page</p>
                            </router-link>
                        </li>
                        <li style="margin-left: 50px;">
                            <router-link to="/section-note">
                               <p>Section Note</p>
                            </router-link>
                        </li>
                        <!-- <li style="margin-left: 50px;">
                            <router-link to="/section-note">
                               <p>Section Note</p>
                            </router-link>
                        </li> -->
                        <!-- <li style="margin-left: 50px;">
                            <router-link to="/chapters">
                               <p> Chapters</p>
                            </router-link>
                        </li>
                        <li style="margin-left: 50px;">
                            <router-link to="/sub-chapters">
                                <p>Subchapters</p>
                            </router-link>
                        </li> -->
                    </ul>
                </li>
                <!-- <li>
                    <router-link to="/admin">
                        <a href="">
                            <div>
                                <svg id="Layer_1" data-name="Layer 1"
                                    viewBox="0 0 100 100" style="fill:#fff;">
                                    <path class="cls-1" d="M50,21.25l25,22.5V82.8H65v-30H35v30H25v-39l25-22.5M50,7.8,2.87,50.21a1.49,1.49,0,0,0,1,2.59H15v40H45v-30H55v30H85v-40H96.13a1.49,1.49,0,0,0,1-2.59Z"/>
                                </svg>
                            </div>
                        Admin
                            <i class="ri-arrow-down-s-line cus-arrow"></i>
                        </a>
                    </router-link>
                </li> -->
                <li>
                    <router-link to="/coupon">
                        <a href="">
                            <div>
                                <svg id="Layer_1" data-name="Layer 1"
                                    viewBox="0 0 100 100" style="fill:#fff;">
                                    <path class="cls-1" d="M50,21.25l25,22.5V82.8H65v-30H35v30H25v-39l25-22.5M50,7.8,2.87,50.21a1.49,1.49,0,0,0,1,2.59H15v40H45v-30H55v30H85v-40H96.13a1.49,1.49,0,0,0,1-2.59Z"/>
                                </svg>
                            </div>
                         Coupon
                            <!-- <i class="ri-arrow-down-s-line cus-arrow"></i> -->
                        </a>
                    </router-link>
                </li>
                <li>
                    <router-link to="/payment">
                        <a href="">
                            <div>
                                <svg id="Layer_1" data-name="Layer 1"
                                    viewBox="0 0 100 100" style="fill:#fff;">
                                    <path class="cls-1" d="M50,21.25l25,22.5V82.8H65v-30H35v30H25v-39l25-22.5M50,7.8,2.87,50.21a1.49,1.49,0,0,0,1,2.59H15v40H45v-30H55v30H85v-40H96.13a1.49,1.49,0,0,0,1-2.59Z"/>
                                </svg>
                            </div>
                         Transaction
                            <!-- <i class="ri-arrow-down-s-line cus-arrow"></i> -->
                        </a>
                    </router-link>
                </li>
                <li>
                    <router-link to="/cart">
                        <a href="">
                            <div>
                                <svg id="Layer_1" data-name="Layer 1"
                                    viewBox="0 0 100 100" style="fill:#fff;">
                                    <path class="cls-1" d="M50,21.25l25,22.5V82.8H65v-30H35v30H25v-39l25-22.5M50,7.8,2.87,50.21a1.49,1.49,0,0,0,1,2.59H15v40H45v-30H55v30H85v-40H96.13a1.49,1.49,0,0,0,1-2.59Z"/>
                                </svg>
                            </div>
                        Abandoned Cart
                            <!-- <i class="ri-arrow-down-s-line cus-arrow"></i> -->
                        </a>
                    </router-link>
                </li>
            </ul>
        </div>
    </div>
</template>
<script>
import CollapseMenu from './menus/CollapseMenu.vue'
export default {
  Name: 'Sidebar',
  components: {
    CollapseMenu
  },
  mounted () {
  },
  data () {
    return {
      items: [],
      homeURL: { type: Object, default: () => ({ path: '/auth/dashboard' }) },
      logo: { type: String, default: require('../assets/images/logo.png') },
      horizontal: true,
      toggleButton: true,
      logoShow: true,
      onlyLogo: true,
      onlyLogoText: true,
      sidebarGroupTitle: true,
      menus: [
        {
          name: 'Module',
          children: [
            {
              name: 'Service',
              children: [
                {
                  name: 'Item One'
                },
                {
                  name: 'Item Two'
                },
                {
                  name: 'Item Three'
                }
              ]
            }
          ]
        }
      ]
    }
  }
}
</script>
<style>
/* Your custom styles here */
.sub-menu {
  display: none;
  list-style: none;
}

.submenu:hover .sub-menu {
  display: block;
}
</style>
