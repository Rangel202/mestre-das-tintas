/* =========================================================
   Mestre das Tintas: tag do Google (Google Analytics 4 + Google Ads)
   Usado pelas duas versões do site (/ e /v1/).

   EDITAR: cole os códigos abaixo quando as contas estiverem criadas.
   Enquanto estiverem vazios, nada do Google é carregado.
   ========================================================= */
window.RASTREIO = {
  tags: [
    'GTM-56HPZ9TQ',           // tag do Google Analytics (envia para o G-68XWQDNK5M)
    'GTM-TBJWGTKB'            // tag do Google Ads (envia para o AW-18614457406)
  ],
  analytics: '',              // só use se não houver "tags": Google Analytics 4, ex.: 'G-AB12CD34EF'
  ads: 'AW-18614457406',      // conta do Google Ads (usada nas conversões abaixo)
  conversaoWhatsApp: '',      // rótulo da conversão "Clique no WhatsApp" no Google Ads, ex.: 'AbC-D_efG-h12_34-567'
  conversaoLigacao: ''        // rótulo da conversão "Clique para ligar" no Google Ads
};

(function () {
  'use strict';
  var R = window.RASTREIO;
  var ids = [R.analytics, R.ads].filter(Boolean);

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;

  if (R.tags && R.tags.length) {
    /* Igual ao código que o Google mostra em "Configurar uma tag do Google", uma vez por tag */
    R.tags.forEach(function (id) {
      var t = document.createElement('script');
      t.async = true;
      t.src = 'https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(id);
      document.head.appendChild(t);
    });
    gtag('js', new Date());
  } else if (ids.length) {
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(ids[0]);
    document.head.appendChild(s);
    gtag('js', new Date());
    ids.forEach(function (id) { gtag('config', id); });
  }

  /* Conta como contato (lead) todo clique em botão de WhatsApp ou de ligação */
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var texto = (a.textContent || a.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 80);
    var secao = a.closest('section[id], header, footer, .dock, .menu');
    var onde = secao ? (secao.id || secao.className.split(' ')[0] || secao.tagName.toLowerCase()) : 'pagina';

    if (href.indexOf('wa.me') !== -1) {
      gtag('event', 'generate_lead', { method: 'whatsapp', link_text: texto, secao: onde });
      if (R.ads && R.conversaoWhatsApp) gtag('event', 'conversion', { send_to: R.ads + '/' + R.conversaoWhatsApp });
    } else if (href.indexOf('tel:') === 0) {
      gtag('event', 'generate_lead', { method: 'ligacao', link_text: texto, secao: onde });
      if (R.ads && R.conversaoLigacao) gtag('event', 'conversion', { send_to: R.ads + '/' + R.conversaoLigacao });
    }
  }, true);
})();
