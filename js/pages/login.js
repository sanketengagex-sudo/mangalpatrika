// Login & Registration Page (#/login)
import { authOrders } from '../auth-orders.js';
import { store, showToast } from '../store.js';

export function renderLoginPage(container, redirectAfter = '') {
  const lang = store.state.lang;
  let mode = 'login'; // 'login' | 'register'

  function render() {
    const current = authOrders.getCurrentUser();
    if (current) {
      container.innerHTML = `
        <section class="section">
          <div class="container" style="max-width:520px;">
            <div class="studio-panel" style="text-align:center;">
              <div style="font-size:2.2rem;margin-bottom:0.4rem;">${current.role === 'admin' ? '🛡️' : '🪷'}</div>
              <h1 class="section-title" style="font-size:1.55rem;margin-bottom:0.35rem;">
                ${lang === 'en' ? `Welcome, ${current.name}` : `स्वागत आहे, ${current.name}`}
              </h1>
              <p class="text-muted" style="font-size:0.9rem;margin-bottom:1.25rem;">
                ${current.email} • <strong>${current.role === 'admin' ? (lang === 'en' ? 'Administrator' : 'प्रशासक (Admin)') : (lang === 'en' ? 'Customer Account' : 'ग्राहक खाते')}</strong>
              </p>
              <div style="display:flex;flex-wrap:wrap;gap:0.75rem;justify-content:center;">
                ${current.role === 'admin'
                  ? `<a href="#/admin" class="btn btn-royal">🛡️ ${lang === 'en' ? 'Open Admin Panel' : 'Admin Panel उघडा'}</a>`
                  : `<a href="#/create" class="btn btn-primary">✏️ ${lang === 'en' ? 'Go to My Patrika' : 'माझ्या पत्रिकेकडे जा'}</a>`}
                <button type="button" id="lg-logout-btn" class="btn btn-outline">
                  ${lang === 'en' ? 'Logout' : 'बाहेर पडा (Logout)'}
                </button>
              </div>
            </div>
          </div>
        </section>
      `;
      container.querySelector('#lg-logout-btn')?.addEventListener('click', () => {
        authOrders.logout();
        showToast(lang === 'en' ? 'Logged out' : 'लॉगआउट यशस्वी झाले.');
        window.location.hash = '#/';
      });
      return;
    }

    container.innerHTML = `
      <section class="section">
        <div class="container" style="max-width:480px;">
          <div class="studio-panel">
            <div style="text-align:center;margin-bottom:1.25rem;">
              <div style="font-size:2rem;margin-bottom:0.25rem;">🪷</div>
              <h1 class="section-title" style="font-size:1.65rem;margin:0 0 0.35rem;">
                ${mode === 'login'
                  ? (lang === 'en' ? 'Login to MangalPatrika' : 'मंगलपत्रिका लॉगिन')
                  : (lang === 'en' ? 'Create Account' : 'नवीन खाते तयार करा')}
              </h1>
              <p class="text-muted" style="font-size:0.86rem;margin:0;">
                ${lang === 'en'
                  ? 'Login to submit your patrika, request payment activation & share on WhatsApp.'
                  : 'पत्रिका सबमिट करण्यासाठी, पेमेंट परवानगी व व्हॉट्सअॅप शेअरिंगसाठी लॉगिन करा.'}
              </p>
            </div>

            <div class="filter-chips" style="justify-content:center;margin-bottom:1.25rem;">
              <button type="button" id="tab-login" class="filter-chip ${mode === 'login' ? 'active' : ''}">
                ${lang === 'en' ? 'Sign In' : 'लॉगिन करा'}
              </button>
              <button type="button" id="tab-register" class="filter-chip ${mode === 'register' ? 'active' : ''}">
                ${lang === 'en' ? 'Register' : 'नवीन नोंदणी'}
              </button>
            </div>

            ${mode === 'login' ? `
              <form id="mp-login-form">
                <div class="form-group">
                  <label class="form-label">${lang === 'en' ? 'Email or Mobile' : 'ईमेल किंवा मोबाईल'}</label>
                  <input type="text" id="lg-email" class="form-input" required placeholder="user@mangalpatrika.in" />
                </div>
                <div class="form-group">
                  <label class="form-label">${lang === 'en' ? 'Password' : 'पासवर्ड'}</label>
                  <input type="password" id="lg-pass" class="form-input" required placeholder="••••••••" />
                </div>
                <div id="lg-err" style="color:#dc2626;font-size:0.82rem;margin-bottom:0.75rem;display:none;"></div>
                <button type="submit" class="btn btn-primary" style="width:100%;">
                  🔐 ${lang === 'en' ? 'Login' : 'लॉगिन करा'}
                </button>
              </form>

              <div style="margin-top:1.25rem;padding:0.9rem;border-radius:10px;background:var(--mp-bg-100);border:1px dashed var(--mp-border);font-size:0.8rem;">
                <div style="font-weight:700;margin-bottom:0.5rem;">
                  ${lang === 'en' ? 'Quick Demo Access:' : 'डेमो तपासणीसाठी झटपट लॉगिन:'}
                </div>
                <div style="display:flex;flex-wrap:wrap;gap:0.5rem;">
                  <button type="button" id="demo-fill-user" class="btn btn-outline btn-sm">
                    👤 ${lang === 'en' ? 'Customer Demo' : 'ग्राहक लॉगिन'}
                  </button>
                  <button type="button" id="demo-fill-admin" class="btn btn-royal btn-sm">
                    🛡️ ${lang === 'en' ? 'Admin Login' : 'Admin लॉगिन'}
                  </button>
                </div>
              </div>
            ` : `
              <form id="mp-reg-form">
                <div class="form-group">
                  <label class="form-label">${lang === 'en' ? 'Full Name' : 'पूर्ण नाव'}</label>
                  <input type="text" id="rg-name" class="form-input" required placeholder="${lang === 'en' ? 'e.g. Rajesh Deshmukh' : 'उदा. राजेश देशमुख'}" />
                </div>
                <div class="form-group">
                  <label class="form-label">${lang === 'en' ? 'Email' : 'ईमेल'}</label>
                  <input type="email" id="rg-email" class="form-input" required placeholder="name@example.com" />
                </div>
                <div class="form-group">
                  <label class="form-label">${lang === 'en' ? 'WhatsApp Phone' : 'व्हॉट्सअॅप नंबर'}</label>
                  <input type="text" id="rg-phone" class="form-input" required placeholder="+91 98..." />
                </div>
                <div class="form-group">
                  <label class="form-label">${lang === 'en' ? 'Create Password' : 'पासवर्ड सेट करा'}</label>
                  <input type="password" id="rg-pass" class="form-input" required minlength="4" placeholder="••••••••" />
                </div>
                <div id="rg-err" style="color:#dc2626;font-size:0.82rem;margin-bottom:0.75rem;display:none;"></div>
                <button type="submit" class="btn btn-primary" style="width:100%;">
                  ✨ ${lang === 'en' ? 'Create Account' : 'खाते तयार करा'}
                </button>
              </form>
            `}
          </div>
        </div>
      </section>
    `;

    container.querySelector('#tab-login')?.addEventListener('click', () => { mode = 'login'; render(); });
    container.querySelector('#tab-register')?.addEventListener('click', () => { mode = 'register'; render(); });

    container.querySelector('#demo-fill-user')?.addEventListener('click', () => {
      container.querySelector('#lg-email').value = 'user@mangalpatrika.in';
      container.querySelector('#lg-pass').value = 'User@123';
    });
    container.querySelector('#demo-fill-admin')?.addEventListener('click', () => {
      container.querySelector('#lg-email').value = 'admin@mangalpatrika.in';
      container.querySelector('#lg-pass').value = 'Admin@123';
    });

    container.querySelector('#mp-login-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const res = authOrders.login(
        container.querySelector('#lg-email').value,
        container.querySelector('#lg-pass').value
      );
      if (!res.ok) {
        const errEl = container.querySelector('#lg-err');
        errEl.textContent = lang === 'en' ? res.errorEn : res.errorMr;
        errEl.style.display = 'block';
        return;
      }
      showToast(lang === 'en' ? `Welcome ${res.user.name}!` : `स्वागत आहे, ${res.user.name}!`);
      if (redirectAfter) {
        window.location.hash = redirectAfter;
      } else {
        window.location.hash = res.user.role === 'admin' ? '#/admin' : '#/create';
      }
    });

    container.querySelector('#mp-reg-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const res = authOrders.register({
        name: container.querySelector('#rg-name').value,
        email: container.querySelector('#rg-email').value,
        phone: container.querySelector('#rg-phone').value,
        password: container.querySelector('#rg-pass').value
      });
      if (!res.ok) {
        const errEl = container.querySelector('#rg-err');
        errEl.textContent = lang === 'en' ? res.errorEn : res.errorMr;
        errEl.style.display = 'block';
        return;
      }
      showToast(lang === 'en' ? 'Account created!' : 'खाते तयार झाले!');
      window.location.hash = redirectAfter || '#/create';
    });
  }

  render();
}
