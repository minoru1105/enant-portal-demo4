const crypto = require('crypto');

function verifyStripeSignature(rawBody, signatureHeader, secret){
  if (!signatureHeader || !secret) return false;
  const parts = Object.fromEntries(signatureHeader.split(',').map(p => p.split('=')));
  const signedPayload = `${parts.t}.${rawBody}`;
  const expected = crypto.createHmac('sha256', secret).update(signedPayload, 'utf8').digest('hex');
  return expected === parts.v1;
}

exports.handler = async function(event){
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const rawBody = event.body || '';
  const signature = event.headers['stripe-signature'] || event.headers['Stripe-Signature'];

  if (!verifyStripeSignature(rawBody, signature, secret)) {
    return { statusCode: 400, body: 'Invalid signature' };
  }

  const stripeEvent = JSON.parse(rawBody);
  const allowed = ['customer.subscription.updated','customer.subscription.deleted'];
  if (!allowed.includes(stripeEvent.type)) {
    return { statusCode: 200, body: 'Ignored' };
  }

  const subscription = stripeEvent.data && stripeEvent.data.object ? stripeEvent.data.object : {};
  const customerId = subscription.customer;
  const items = (((subscription.items || {}).data) || []);
  const quantity = items.reduce((sum, item) => sum + (item.quantity || 0), 0) || 1;
  const maxUsers = stripeEvent.type === 'customer.subscription.deleted' ? 0 : quantity;
  const status = subscription.status || (stripeEvent.type === 'customer.subscription.deleted' ? 'canceled' : 'active');

  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return { statusCode: 200, body: JSON.stringify({ received:true, note:'DB update skipped because SUPABASE env vars are not configured.' }) };
  }

  const url = `${process.env.SUPABASE_URL}/rest/v1/companies?stripe_customer_id=eq.${encodeURIComponent(customerId)}`;
  const res = await fetch(url, {
    method: 'PATCH',
    headers: {
      apikey: process.env.SUPABASE_SERVICE_ROLE_KEY,
      Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`,
      'Content-Type': 'application/json',
      Prefer: 'return=representation'
    },
    body: JSON.stringify({ max_users: maxUsers, stripe_status: status })
  });

  const data = await res.text();
  return { statusCode: res.ok ? 200 : 500, headers:{'content-type':'application/json'}, body: res.ok ? JSON.stringify({ received:true, max_users:maxUsers, stripe_status:status }) : data };
};
