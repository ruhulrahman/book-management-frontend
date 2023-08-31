const childRoutes = (prop) => [
  {
    path: 'template-one',
    name: prop + 'template_one',
    meta: { auth: true, name: 'Editable' },
    component: () => import('../pages/template-one/List.vue')
  },
  {
    path: 'dashboard',
    name: prop + 'dashboard',
    meta: { auth: true, name: 'Editable' },
    component: () => import('../pages/Dashboard.vue')
  },
  {
    path: 'user',
    name: prop + 'user',
    meta: { auth: true, name: 'Editable' },
    component: () => import('../pages/user/List.vue')
  },
  {
    path: 'admin',
    name: prop + 'admin',
    meta: { auth: true, name: 'Editable' },
    component: () => import('../pages/admin/List.vue')
  },
  {
    path: 'payment',
    name: prop + 'payment',
    meta: { auth: true, name: 'Editable' },
    component: () => import('../pages/payment/List.vue')
  },
  {
    path: 'cart',
    name: prop + 'cart',
    meta: { auth: true, name: 'Editable' },
    component: () => import('../pages/cart/List.vue')
  },
  {
    path: 'chapters',
    name: prop + 'chapters',
    meta: { auth: true, name: 'Editable' },
    component: () => import('../pages/manage-book/chapters/List.vue')
  },
  {
    path: 'sub-chapters',
    name: prop + 'sub_chapters',
    meta: { auth: true, name: 'Editable' },
    component: () => import('../pages/manage-book/sub-chapters/List.vue')
  },
  {
    path: 'sub-chapters-form',
    name: prop + 'sub_chapters-form',
    meta: { auth: true, name: 'Editable' },
    component: () => import('../pages/manage-book/sub-chapters/Form.vue')
  },
  {
    path: 'permission',
    name: prop + 'permission',
    meta: { auth: true, name: 'Editable' },
    component: () => import('../pages/user-management/permission/List.vue')
  },
  {
    path: 'role',
    name: prop + 'role',
    meta: { auth: true, name: 'Editable' },
    component: () => import('../pages/user-management/role/List.vue')
  },
  {
    path: 'subscription-plan',
    name: prop + 'subscription_plan',
    meta: { auth: true, name: 'Editable' },
    component: () => import('../pages/subscription-plan/List.vue')
  },
  {
    path: 'faq',
    name: prop + 'faq',
    meta: { auth: true, name: 'Editable' },
    component: () => import('../pages/faq/List.vue')
  },
  {
    path: 'page',
    name: prop + 'page',
    meta: { auth: true, name: 'Editable' },
    component: () => import('../pages/page-sector/List.vue')
  },
  {
    path: 'invoice',
    name: prop + 'invoice',
    meta: { auth: true, name: 'Editable' },
    component: () => import('../pages/invoice/List.vue')
  },
  {
    path: 'payment-media',
    name: prop + 'payment_media',
    meta: { auth: true, name: 'Editable' },
    component: () => import('../pages/payment-media/List.vue')
  },
  {
    path: 'vat-percent',
    name: prop + 'vat_percent',
    meta: { auth: true, name: 'Editable' },
    component: () => import('../pages/vat-percent/List.vue')
  },
  {
    path: 'book-section',
    name: prop + 'book_section',
    meta: {
      auth: true,
      name: 'Editable'
    },
    component: () => import('../pages/manage-book/section/List.vue')
  },
  {
    path: 'section-child/:id',
    name: prop + 'section_child',
    meta: {
      auth: true,
      name: 'Editable'
    },
    component: () => import('../pages/manage-book/section/sectionChild.vue')
  },
  {
    path: 'book-page',
    name: prop + 'book_page',
    meta: {
      auth: true,
      name: 'Editable'
    },
    component: () => import('../pages/manage-book/book-page/List.vue')
  },
  {
    path: 'book-content-upload',
    name: prop + 'book_content_upload',
    meta: {
      auth: true,
      name: 'Editable'
    },
    component: () => import('../pages/manage-book/book-page/Content.vue')
  },
  {
    path: 'section-note',
    name: prop + 'section-note',
    meta: {
      auth: true,
      name: 'Editable'
    },
    component: () => import('../pages/manage-book/section-notes/List.vue')
  }
]
const routes = [
  {
    path: '/designer-service/configuration',
    name: 'designer_service.configuration',
    component: () => import('@/layouts/DesignerLayout.vue'),
    // meta: { auth: true },
    children: childRoutes('designer_service.configuration')
  }
]

export default routes
