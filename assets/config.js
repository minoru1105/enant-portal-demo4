window.APP_CONFIG = {
  authMode: 'demo',
  loginRedirectDefault: '/simulator/',
  simulatorExternalUrl: 'https://home-recolor-test-iqj5rthsiq-an.a.run.app',
  stripePortalFunctionPath: '/.netlify/functions/create-customer-portal',
  adminCompaniesFunctionPath: '/.netlify/functions/admin-companies',
  sessionKey: 'enant_portal_session_v2',
  demoUsers: [
    { email: 'owner@sakura-paint.example', password: 'demo1234', role: 'tenant_admin', tenant: 'sakura-paint', name: '佐藤オーナー' },
    { email: 'sales1@sakura-paint.example', password: 'demo1234', role: 'end_user', tenant: 'sakura-paint', name: '営業 田中' },
    { email: 'owner@aozora-reform.example', password: 'demo1234', role: 'tenant_admin', tenant: 'aozora-reform', name: '青空管理者' }
  ],
  companies: {
    'sakura-paint': { companyName: 'さくらペイント', plan: 'Pro', maxUsers: 5, activeUsers: 2, stripeCustomerId: 'cus_demo_sakura' },
    'aozora-reform': { companyName: '青空リフォーム', plan: 'Starter', maxUsers: 3, activeUsers: 1, stripeCustomerId: 'cus_demo_aozora' }
  }
};
