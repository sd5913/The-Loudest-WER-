// Shared account entry. Only the publishable browser key is used here.
(() => {
  const header = document.querySelector('.topbar');
  if (!header) return;
  const button = document.createElement('button');
  button.type = 'button'; button.className = 'soft account-entry';
  button.textContent = 'Sign in'; button.setAttribute('aria-haspopup','dialog');
  header.append(button);
  const dialog = document.createElement('dialog');
  dialog.id = 'accountDialog'; dialog.setAttribute('aria-labelledby','accountTitle');
  dialog.innerHTML = `<div class="account-dialog-body"><button type="button" class="plain account-close" aria-label="Close account dialog">×</button>
    <h2 id="accountTitle">Your WER account</h2>
    <p>Sign in with an email link to back up your pets across devices.</p>
    <form id="accountLogin"><label for="accountEmail">Email</label><input id="accountEmail" type="email" autocomplete="email" required placeholder="you@example.com"><button class="primary" type="submit">Send sign-in link</button></form>
    <div id="accountSignedIn" hidden><p id="accountAddress" translate="no"></p><a class="soft" href="pets.html?cloud=welcome">Manage pet cloud backup</a><button id="accountSignOut" class="plain" type="button">Sign out</button></div>
    <p id="accountStatus" role="status" aria-live="polite">Your local pets stay on this device. Cloud backup is optional.</p></div>`;
  document.body.append(dialog);
  const $ = id => document.getElementById(id), status = $('accountStatus');
  const subscribers = new Set();
  let session = null, busy = false;
  function open() { if (!dialog.open) dialog.showModal(); }
  button.onclick = open;
  dialog.querySelector('.account-close').onclick = () => dialog.close();
  const client = window.supabase?.createClient('https://nocfnrswcgugmptnwdqe.supabase.co',
    'sb_publishable_s6Fli2vWlB774qMaFkInKw_rVhONrrY');
  function show(next) {
    session = next;
    button.textContent = session ? 'My account' : 'Sign in';
    $('accountLogin').hidden = !!session; $('accountSignedIn').hidden = !session;
    $('accountAddress').textContent = session?.user.email || '';
    for (const fn of subscribers) fn(session);
  }
  window.WERAuth = {client,open,subscribe(fn) { subscribers.add(fn); fn(session); return () => subscribers.delete(fn); }};
  if (!client) { status.textContent = 'Cloud connection unavailable. Your local pets are still available.'; return; }
  client.auth.onAuthStateChange((_event,next) => show(next));
  client.auth.getSession().then(({data,error}) => {
    if (error) status.textContent = 'Could not restore sign-in. Please sign in again.';
    else { show(data.session); if (data.session && new URLSearchParams(location.search).get('cloud') === 'welcome') status.textContent = 'Signed in. Open My Pets to save or restore your pets.'; }
  }).catch(() => { status.textContent = 'Cloud connection unavailable. Your local pets are still available.'; });
  async function run(task) {
    if (busy) return; busy = true;
    dialog.querySelectorAll('input,button').forEach(el => { if (!el.classList.contains('account-close')) el.disabled = true; });
    try { await task(); } catch { status.textContent = 'Could not complete sign-in. Please try again later.'; }
    finally { busy = false; dialog.querySelectorAll('input,button').forEach(el => el.disabled = false); }
  }
  $('accountLogin').onsubmit = event => {
    event.preventDefault();
    run(async () => {
      status.textContent = 'Sending sign-in link…';
      const {error} = await client.auth.signInWithOtp({email:$('accountEmail').value.trim(),
        options:{emailRedirectTo:location.origin + '/pets.html?cloud=welcome'}});
      if (error) throw error;
      status.textContent = 'Check your email and open the sign-in link. No pets have been uploaded yet.';
    });
  };
  $('accountSignOut').onclick = () => run(async () => {
    const {error} = await client.auth.signOut(); if (error) throw error;
    show(null); status.textContent = 'Signed out. Restored pets remain saved on this device.';
  });
})();
