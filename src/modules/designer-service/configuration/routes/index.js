const childRoutes = (prop) => [
  {
    path: 'template-one',
    name: prop + 'template_one',
    meta: { auth: true, name: 'Editable' },
    component: () => import('../pages/template-one/List.vue')
  },
  {
    path: 'template-two',
    name: prop + 'template_two',
    meta: { auth: true, name: 'Editable' },
    component: () => import('../pages/template-two/List.vue')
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
    path: 'card',
    name: prop + 'card',
    meta: { auth: true, name: 'Editable' },
    component: () => import('../pages/card/List.vue')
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
