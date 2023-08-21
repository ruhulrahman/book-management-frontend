const childRoutes = (prop) => [
  {
    path: 'login',
    name: prop + 'login',
    meta: { auth: true, name: 'Editable' },
    component: () => import('../pages/Login.vue')
  },
  {
    path: 'sign-up',
    name: prop + 'sign_up',
    meta: { auth: true, name: 'Editable' },
    component: () => import('../pages/SignUp.vue')
  },
  {
    path: 'forgot-password',
    name: prop + 'forgot_password',
    meta: { auth: true, name: 'Editable' },
    component: () => import('../pages/ForgotPassword.vue')
  },
  {
    path: 'forgot-password-otp-verfication',
    name: prop + 'forgot_password_otp_verification',
    meta: { auth: true, name: 'Editable' },
    component: () => import('../pages/ForgotPasswordOtpVerification.vue')
  },
  {
    path: 'forgot-password-reset-password',
    name: prop + 'forgot_password_reset_password',
    meta: { auth: true, name: 'Editable' },
    component: () => import('../pages/ForgotPasswordResetPassword.vue')
  }
]
const routes = [
  {
    path: '/auth-service/auth',
    name: 'auth_service.auth',
    component: () => import('@/layouts/AuthLayout.vue'),
    // meta: { auth: true },
    children: childRoutes('auth_service.auth')
  }
]

export default routes
