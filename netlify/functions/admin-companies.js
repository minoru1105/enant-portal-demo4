const sample = [
  { company_name: 'さくらペイント', tenant_code: 'sakura-paint', owner_email: 'owner@sakura-paint.example', child_users: 2, max_users: 5, stripe_customer_id: 'cus_demo_sakura' },
  { company_name: '青空リフォーム', tenant_code: 'aozora-reform', owner_email: 'owner@aozora-reform.example', child_users: 1, max_users: 3, stripe_customer_id: 'cus_demo_aozora' }
];

exports.handler = async function(event){
  const user = process.env.ADMIN_BASIC_USER || 'admin';
  const pass = process.env.ADMIN_BASIC_PASS || 'demo1234';
  const auth = event.headers.authorization || event.headers.Authorization || '';
  const ok = auth.startsWith('Basic ') && Buffer.from(auth.replace('Basic ','') , 'base64').toString('utf8') === `${user}:${pass}`;
  if (!ok) {
    return { statusCode: 401, headers:{'content-type':'application/json','WWW-Authenticate':'Basic realm="Admin"'}, body: JSON.stringify({ error: '管理画面の認証に失敗しました。' }) };
  }
  return { statusCode: 200, headers:{'content-type':'application/json'}, body: JSON.stringify({ companies: sample }) };
};
