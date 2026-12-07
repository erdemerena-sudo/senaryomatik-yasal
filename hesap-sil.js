'use strict';
(function () {
  const form = document.getElementById('sil-form');
  const sonuc = document.getElementById('sonuc');
  const post = async (yol, govde, token) => {
    const r = await fetch(yol, { method: 'POST', headers: { 'content-type': 'application/json', ...(token ? { authorization: `Bearer ${token}` } : {}) }, body: JSON.stringify(govde) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.mesaj || 'İşlem yapılamadı.');
    return j;
  };
  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    if (!window.confirm('Hesabınız kalıcı olarak silinecek. Emin misiniz?')) return;
    sonuc.textContent = 'Siliniyor…';
    try {
      const g = await post('/api/uye/giris', { eposta: document.getElementById('e').value, sifre: document.getElementById('s').value });
      await post('/api/uye/sil', {}, g.token);
      form.reset();
      sonuc.textContent = 'Hesabınız ve hesap verileriniz silindi.';
    } catch (e) { sonuc.textContent = e.message; }
  });
})();
