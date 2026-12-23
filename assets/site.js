const btn = document.getElementById('menu-btn'), menu = document.getElementById('mobile-menu');
const setMenu = open => { menu.hidden = !open; btn.setAttribute('aria-expanded', open); };
btn.addEventListener('click', () => setMenu(menu.hidden));
menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });

// Enquiries open in WhatsApp with the details filled in. Change the number here.
const WHATSAPP = '919745105251';
const form = document.getElementById('consultation-form');
if (form) form.addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(form);
  const text = `Hi Akhil, I'd like a free consultation.\n\nName: ${d.get('name')}\nPhone: ${d.get('phone')}\nEmail: ${d.get('email')}\nMessage: ${d.get('message')}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  (window.dataLayer = window.dataLayer || []).push({ event: 'lead_form_submit' });
  document.getElementById('form-status').classList.remove('hidden');
});
