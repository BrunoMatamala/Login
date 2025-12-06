const $ = s => document.querySelector(s);
const api = (p, opts={}) =>
  fetch(p, { credentials:'include', headers:{'Content-Type':'application/json'}, ...opts });
const say = t => $('#msg') && ($('#msg').textContent = t || '');

// LOGIN
$('#loginForm')?.addEventListener('submit', async (e)=>{
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));
  const r = await api('/api/auth/login', { method:'POST', body: JSON.stringify(data) });
  const js = await r.json();
  say(js.ok ? 'Login correcto.' : (js.msg || 'Error'));
  if (js.ok) window.location.href = 'index.html';
});

// REGISTER
$('#registerForm')?.addEventListener('submit', async (e)=>{
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));
  const r = await api('/api/auth/register', { method:'POST', body: JSON.stringify(data) });
  const js = await r.json();
  say(js.ok ? 'Registro exitoso. Redirigiendo...' : (js.msg || 'Error'));
  if (js.ok) setTimeout(()=>window.location.href='index.html',1500);
});

// FORGOT PASSWORD
$('#forgotForm')?.addEventListener('submit', async (e)=>{
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));
  const r = await api('/api/auth/request-reset', { method:'POST', body: JSON.stringify(data) });
  const js = await r.json();
  if (js.ok) {
    say('Se generó un enlace de restablecimiento.');
    // Simulamos el correo mostrando el link
    const link = `${window.location.origin}/reset.html?token=${js.token}`;
    $('#linkContainer').innerHTML = `<p><b>Simulación de correo:</b> <a href="${link}">${link}</a></p>`;
  } else {
    say(js.msg || 'Error al generar enlace');
  }
});

// RESET PASSWORD
$('#resetForm')?.addEventListener('submit', async (e)=>{
  e.preventDefault();
  const params = new URLSearchParams(window.location.search);
  const token = params.get('token');
  if (!token) return say('Token no válido o faltante.');

  const data = Object.fromEntries(new FormData(e.target));
  const r = await api('/api/auth/reset-password', { method:'POST', body: JSON.stringify({ token, ...data }) });
  const js = await r.json();
  say(js.ok ? 'Contraseña actualizada correctamente.' : (js.msg || 'Error'));
  if (js.ok) setTimeout(()=>window.location.href='index.html',1500);
});
