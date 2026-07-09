(function(){
  const config = window.APP_CONFIG || {};
  const sessionKey = config.sessionKey || 'enant_portal_session_v2';
  function getSession(){ try{ return JSON.parse(localStorage.getItem(sessionKey) || 'null'); }catch(e){ return null; } }
  function setSession(v){ localStorage.setItem(sessionKey, JSON.stringify(v)); }
  function clearSession(){ localStorage.removeItem(sessionKey); }
  function qs(sel,root=document){ return root.querySelector(sel); }
  function qsa(sel,root=document){ return [...root.querySelectorAll(sel)]; }
  function escapeHtml(str){ return String(str||'').replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m])); }
  function currentCompany(){ const s=getSession(); if(!s) return null; return (config.companies||{})[s.tenant] || null; }
  function requireSession(){ const s=getSession(); if(!s){ const redirect = encodeURIComponent(location.pathname + location.search); location.href = '/?redirect=' + redirect; return null; } return s; }
  async function login(email,password,tenant,role){
    if((config.authMode || 'demo') === 'demo'){
      const user = (config.demoUsers||[]).find(u => u.email === email && u.password === password && u.tenant === tenant && u.role === role);
      if(!user) throw new Error('ログイン情報が一致しません。');
      const payload = { email:user.email, name:user.name, role:user.role, tenant:user.tenant, loginAt:new Date().toISOString(), token:'demo-token-'+Date.now() };
      setSession(payload);
      return payload;
    }
    throw new Error('この完成版は demo モードです。Firebase Auth または Supabase Auth の接続値を実装してください。');
  }
  function logout(){ clearSession(); location.href = '/'; }
  async function openStripePortal(){
    const s = requireSession(); if(!s) return;
    const url = `${config.stripePortalFunctionPath}?tenant=${encodeURIComponent(s.tenant)}`;
    const res = await fetch(url, { credentials:'same-origin' });
    const data = await res.json().catch(()=>({}));
    if(!res.ok) throw new Error(data.error || 'StripeポータルのURL取得に失敗しました。');
    if(data.url) location.href = data.url;
  }
  async function fetchAdminCompanies(authHeader){
    const url = config.adminCompaniesFunctionPath;
    return fetch(url, { headers: authHeader ? { Authorization: authHeader } : {} });
  }
  window.EnantPortal = { getSession, setSession, clearSession, requireSession, currentCompany, login, logout, openStripePortal, fetchAdminCompanies, escapeHtml };
})();
