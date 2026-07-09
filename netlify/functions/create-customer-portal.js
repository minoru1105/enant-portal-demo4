exports.handler = async function(event){
  const tenant = (event.queryStringParameters || {}).tenant;
  const fallbackUrl = process.env.STRIPE_PORTAL_FALLBACK_URL || '';
  const returnUrl = process.env.STRIPE_RETURN_URL || ((event.headers['x-forwarded-proto'] || 'https') + '://' + event.headers.host + '/mypage/');
  const customerMap = {
    'sakura-paint': process.env.STRIPE_CUSTOMER_SAKURA || 'cus_demo_sakura',
    'aozora-reform': process.env.STRIPE_CUSTOMER_AOZORA || 'cus_demo_aozora'
  };
  const customer = customerMap[tenant];
  if (!tenant || !customer) {
    return { statusCode: 400, headers:{'content-type':'application/json'}, body: JSON.stringify({ error: 'tenant または customer の設定が不足しています。' }) };
  }
  if (!process.env.STRIPE_SECRET_KEY) {
    if (fallbackUrl) return { statusCode: 200, headers:{'content-type':'application/json'}, body: JSON.stringify({ url: fallbackUrl }) };
    return { statusCode: 500, headers:{'content-type':'application/json'}, body: JSON.stringify({ error: 'STRIPE_SECRET_KEY が未設定です。README の環境変数を設定してください。' }) };
  }
  const body = new URLSearchParams({ customer, return_url: returnUrl });
  const res = await fetch('https://api.stripe.com/v1/billing_portal/sessions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}`, 'Content-Type': 'application/x-www-form-urlencoded' },
    body
  });
  const data = await res.json();
  if (!res.ok) return { statusCode: res.status, headers:{'content-type':'application/json'}, body: JSON.stringify(data) };
  return { statusCode: 200, headers:{'content-type':'application/json'}, body: JSON.stringify({ url: data.url }) };
};
