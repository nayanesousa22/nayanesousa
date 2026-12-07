/* ═══════════════════════════════════════════════════════════════════
   NAYANE S. — Interações & Alternância PT-BR / EN
═══════════════════════════════════════════════════════════════════ */
(() => {
  'use strict';

  /* ───────────── 1) DICIONÁRIO COMPLETO (COPY EXATA v3 PT / EN) ───────────── */
  const I18N = {
    pt: {
      meta: {
        lang: 'pt-BR',
        title: 'Web designer para negócios: sites que vendem | Nayane S.',
        description: 'Criação de sites para negócios: diagnóstico, copy, design e site no ar, com foco em conversão e carregamento rápido. Fale comigo pelo WhatsApp.'
      },
      wa: {
        general: 'Olá Nayane, gostaria de pedir um orçamento para o meu site.',
        institutional: 'Olá Nayane, gostaria de fazer um orçamento para um Site institucional.',
        sales: 'Olá Nayane, gostaria de fazer um orçamento para uma Página de vendas.',
        capture: 'Olá Nayane, gostaria de fazer um orçamento para uma Página de captura.',
        landing: 'Olá Nayane, gostaria de fazer um orçamento para uma Landing page.'
      },
      text: {
        'nav.deliverables': 'Entregas',
        'nav.solutions': 'Soluções',
        'nav.process': 'Processo',
        'nav.performance': 'Desempenho',
        'nav.about': 'Sobre',
        'nav.portfolio': 'Portfólio',
        'nav.faq': 'Dúvidas',
        'nav.contact': 'Contato',
        'nav.menu': 'Menu',

        'tag.sales': 'Página de Vendas',
        'tag.booking': 'Sistema de Agendamento',
        'proj.oldfox': 'Old Fox Barbearia',

        'hero.subtitle': 'Diagnóstico, copy, design e site no ar, feitos para vender, não só para ficar bonitos.',
        'hero.cta': 'Ver portfólio completo',

        'deliver.eyebrow': 'O que eu entrego',
        'deliver.c1.title': 'Estratégia e copy:',
        'deliver.c1.text': 'o texto que explica o seu valor e convida a pessoa a agir.',
        'deliver.c2.title': 'Design e estrutura:',
        'deliver.c2.text': 'visual alinhado à sua marca, organizado para conversão.',
        'deliver.c3.title': 'Site no ar:',
        'deliver.c3.text': 'publicado, funcionando e pronto para receber contatos.',
        'deliver.c4.title': 'Sistemas sob medida:',
        'deliver.c4.text': 'agendamento online e automações quando o negócio precisar.',

        'types.eyebrow': 'Tipos de página',
        'types.h2': 'Qual página o seu negócio precisa?',
        'types.count': '04 Soluções',
        'types.k1': '01 de 04',
        'types.k2': '02 de 04',
        'types.k3': '03 de 04',
        'types.k4': '04 de 04',
        'types.t1.title': 'Site institucional',
        'types.t1.desc': 'Apresenta a sua empresa, os seus serviços e o seu contato, com todas as informações num só lugar.',
        'types.t2.title': 'Página de vendas',
        'types.t2.desc': 'Leva a pessoa a comprar um produto ou serviço, com a oferta explicada do começo ao fim.',
        'types.t3.title': 'Página de captura',
        'types.t3.desc': 'Coleta contatos em troca de uma oferta, como um material gratuito ou uma aula de teste.',
        'types.t4.title': 'Landing page',
        'types.t4.desc': 'Página focada em uma campanha ou anúncio, com uma única ação para o visitante.',
        'types.cta': 'Fazer orçamento',

        'process.eyebrow': 'Como funciona',
        'process.tag1': 'Etapa 01 / 07',
        'process.tag2': 'Etapa 02 / 07',
        'process.tag3': 'Etapa 03 / 07',
        'process.tag4': 'Etapa 04 / 07',
        'process.tag5': 'Etapa 05 / 07',
        'process.tag6': 'Etapa 06 / 07',
        'process.tag7': 'Etapa 07 / 07',
        'process.s1.title': '01 · Contrato',
        'process.s1.text': 'Tudo começa com um contrato simples, com escopo e valores por escrito.',
        'process.s2.title': '02 · Briefing',
        'process.s2.text': 'Em até 48 horas você recebe um formulário de perguntas e um espaço para enviar os seus materiais.',
        'process.s3.title': '03 · Criação',
        'process.s3.text': 'Com o formulário respondido, eu começo a criação do seu projeto.',
        'process.s4.title': '04 · Primeira versão',
        'process.s4.text': 'Você vê a página inteira e aponta o que ajustar.',
        'process.s5.title': '05 · Ajustes',
        'process.s5.text': 'Você indica o que mudar, e eu refino cada detalhe.',
        'process.s6.title': '06 · No ar',
        'process.s6.text': 'Publicado no seu domínio, pronto para receber visitantes.',
        'process.s7.title': '07 · Acompanhamento',
        'process.s7.text': '1 mês gratuito após a entrega. Depois, ajustes, backups e suporte têm custo sempre que forem necessários.',

        'perf.eyebrow': 'Desempenho',
        'perf.h2': 'Desempenho: sites rápidos que não perdem visitantes.',
        'perf.lead': 'Quem chega ao seu site decide em segundos se continua. Se a página demora a carregar, a pessoa sai antes de conhecer a sua proposta.',
        'perf.b1': 'Carregar rápido no celular e no computador, mesmo com conexão instável.',
        'perf.b2': 'Otimizar imagens e arquivos, para nada pesar mais do que precisa.',
        'perf.b3': 'Responder a qualquer tela, sem travar nem cortar conteúdo.',
        'perf.b4': 'Ser testado antes da entrega, com medição real de velocidade.',
        'perf.closing': 'Velocidade não é detalhe técnico. É o primeiro critério de uma boa experiência.',

        'about.eyebrow': 'Quem sou eu',
        'about.h2': 'Olá, me chamo Nayane. Trabalho como web designer há mais de 5 anos.',
        'about.p1': 'Passei por duas grandes agências de marketing, criando posts e peças de todo tipo. Foi ali que percebi: a pessoa até chega pelo post, mas decide no site.',
        'about.p2': 'Por isso me especializei em criação de sites. O que mais me motiva é unir design e estratégia para que quem visita entenda, em poucos segundos, o valor do seu trabalho.',
        'about.quote': 'Site bonito, sozinho, não vende. O que vende é a mensagem certa, para a pessoa certa, no momento certo.',

        'cases.eyebrow': 'Estudos de caso',
        'cases.h2': 'Estudos de caso de sites para negócios.',

        'faq.eyebrow': 'Perguntas frequentes',
        'faq.h2': 'Perguntas frequentes.',
        'faq.q1': 'A hospedagem está incluída?',
        'faq.a1': 'A hospedagem é contratada por você, e eu faço a configuração completa. Se quiser, posso indicar opções de confiança.',
        'faq.q2': 'Quem fica com o domínio?',
        'faq.a2': 'O domínio, que é o endereço do seu site, fica registrado em seu nome. Você mantém o controle total.',
        'faq.q3': 'Quais são as formas de pagamento?',
        'faq.a3': 'No Pix, o pagamento é dividido em 50% para começar e 50% na entrega. No cartão, em até 3x sem juros.',
        'faq.q4': 'Quanto tempo leva para o site ficar pronto?',
        'faq.a4': 'O prazo para o site ficar pronto é de até 7 dias.',
        'faq.q5': 'Preciso ter tudo pronto para começar?',
        'faq.a5': 'Não. No formulário de briefing, eu faço as perguntas necessárias. Você envia o que já tiver, como logo, fotos e textos, e eu cuido do resto.',
        'faq.q6': 'O acompanhamento tem custo?',
        'faq.a6': 'O primeiro mês de acompanhamento é gratuito. Depois, ajustes, backups e suporte são cobrados sempre que forem necessários, conforme cada pedido.',
        'faq.q7': 'Vocês garantem que o site apareça no Google?',
        'faq.a7': 'Nenhum profissional pode garantir posição nos resultados de busca. Eu faço a base técnica e de conteúdo, e o resto depende de concorrência e tempo.',

        'cta.h2': 'Me conte o seu negócio e o que você quer que o site ou a página faça por você.',
        'cta.sub': 'Eu respondo com um orçamento claro, sem compromisso.',
        'cta.quote': 'Pedir orçamento',
        'cta.instagram': 'Instagram',

        'footer.text': 'Nayane S. | Web Designer · © 2026 Nayane S. Todos os direitos reservados.'
      },
      html: {
        'hero.h1': 'Web designer para negócios: sites que apresentam o seu valor <strong><span class="accent-underline">e vendem.</span></strong>',
        'deliver.h2': 'O que um web designer entrega do diagnóstico ao <span class="accent-word">site no ar.</span>',
        'process.h2': 'Do contrato ao site no ar, <span class="process__title-muted">em até 7 dias.</span>'
      }
    },

    en: {
      meta: {
        lang: 'en',
        title: 'Web Designer for Businesses: Sites That Sell | Nayane S.',
        description: 'Website design for businesses: diagnosis, copy, design and launch, focused on conversion and fast loading. Get in touch on WhatsApp.'
      },
      wa: {
        general: 'Hi Nayane, I would like to request a quote for my website.',
        institutional: 'Hi Nayane, I would like to request a quote for a Business website.',
        sales: 'Hi Nayane, I would like to request a quote for a Sales page.',
        capture: 'Hi Nayane, I would like to request a quote for a Lead capture page.',
        landing: 'Hi Nayane, I would like to request a quote for a Landing page.'
      },
      text: {
        'nav.deliverables': 'Deliverables',
        'nav.solutions': 'Solutions',
        'nav.process': 'Process',
        'nav.performance': 'Performance',
        'nav.about': 'About',
        'nav.portfolio': 'Portfolio',
        'nav.faq': 'FAQ',
        'nav.contact': 'Contact',
        'nav.menu': 'Menu',

        'tag.sales': 'Sales Page',
        'tag.booking': 'Booking System',
        'proj.oldfox': 'Old Fox Barbershop',

        'hero.subtitle': 'Diagnosis, copy, design and launch, made to sell, not just to look good.',
        'hero.cta': 'See the full portfolio',

        'deliver.eyebrow': 'What I deliver',
        'deliver.c1.title': 'Strategy and copy:',
        'deliver.c1.text': 'the text that explains your value and invites people to act.',
        'deliver.c2.title': 'Design and structure:',
        'deliver.c2.text': 'a look aligned with your brand, organized for conversion.',
        'deliver.c3.title': 'Live website:',
        'deliver.c3.text': 'published, working and ready to receive contacts.',
        'deliver.c4.title': 'Custom systems:',
        'deliver.c4.text': 'online scheduling and automations when your business needs them.',

        'types.eyebrow': 'Page types',
        'types.h2': 'Which page does your business need?',
        'types.count': '04 Solutions',
        'types.k1': '01 of 04',
        'types.k2': '02 of 04',
        'types.k3': '03 of 04',
        'types.k4': '04 of 04',
        'types.t1.title': 'Business website',
        'types.t1.desc': 'Presents your company, your services and your contact details, all in one place.',
        'types.t2.title': 'Sales page',
        'types.t2.desc': 'Leads people to buy a product or service, with the offer explained from start to finish.',
        'types.t3.title': 'Lead capture page',
        'types.t3.desc': 'Collects contacts in exchange for an offer, such as a free material or a trial lesson.',
        'types.t4.title': 'Landing page',
        'types.t4.desc': 'A page focused on one campaign or ad, with a single action for the visitor.',
        'types.cta': 'Request a quote',

        'process.eyebrow': 'How it works',
        'process.tag1': 'Step 01 / 07',
        'process.tag2': 'Step 02 / 07',
        'process.tag3': 'Step 03 / 07',
        'process.tag4': 'Step 04 / 07',
        'process.tag5': 'Step 05 / 07',
        'process.tag6': 'Step 06 / 07',
        'process.tag7': 'Step 07 / 07',
        'process.s1.title': '01 · Contract',
        'process.s1.text': 'Everything starts with a simple contract, with scope and prices in writing.',
        'process.s2.title': '02 · Brief',
        'process.s2.text': 'Within 48 hours you receive a questionnaire and a space to send your materials.',
        'process.s3.title': '03 · Creation',
        'process.s3.text': 'Once the questionnaire is answered, I start creating your project.',
        'process.s4.title': '04 · First version',
        'process.s4.text': 'You see the full page and point out what to adjust.',
        'process.s5.title': '05 · Adjustments',
        'process.s5.text': 'You tell me what to change, and I refine every detail.',
        'process.s6.title': '06 · Live',
        'process.s6.text': 'Published on your domain, ready to receive visitors.',
        'process.s7.title': '07 · Support',
        'process.s7.text': '1 free month after delivery. After that, adjustments, backups and support are charged whenever they are needed.',

        'perf.eyebrow': 'Performance',
        'perf.h2': 'Performance: fast websites that do not lose visitors.',
        'perf.lead': 'Visitors decide within seconds whether to stay. If a page loads slowly, people leave before they read your offer.',
        'perf.b1': 'Fast loading on mobile and desktop, even with an unstable connection.',
        'perf.b2': 'Optimized images and files, so nothing weighs more than it should.',
        'perf.b3': 'Layouts that adapt to any screen, without freezing or cutting content.',
        'perf.b4': 'Tested before delivery, with real speed measurement.',
        'perf.closing': 'Speed is not a technical detail. It is the first criterion of a good experience.',

        'about.eyebrow': 'About me',
        'about.h2': 'Hi, I am Nayane. I have worked as a web designer for over 5 years.',
        'about.p1': 'I worked at two large marketing agencies, creating social media posts and all kinds of pieces. That is where I noticed: people may arrive through a post, but they decide on the website.',
        'about.p2': 'That is why I specialized in building websites. What motivates me most is combining design and strategy so that visitors understand the value of your work in seconds.',
        'about.quote': 'A beautiful website on its own does not sell. What sells is the right message, for the right person, at the right moment.',

        'cases.eyebrow': 'Case studies',
        'cases.h2': 'Case studies of websites for businesses.',

        'faq.eyebrow': 'Frequently asked questions',
        'faq.h2': 'Frequently asked questions.',
        'faq.q1': 'Is hosting included?',
        'faq.a1': 'Hosting is contracted by you, and I handle the full setup. If you want, I can recommend trusted options.',
        'faq.q2': 'Who owns the domain?',
        'faq.a2': 'The domain, which is your website address, is registered in your name. You keep full control.',
        'faq.q3': 'What are the payment options?',
        'faq.a3': 'By Pix, payment is split into 50% to start and 50% on delivery. By card, up to 3 interest-free installments.',
        'faq.q4': 'How long does it take for the website to be ready?',
        'faq.a4': 'The website is ready within up to 7 days.',
        'faq.q5': 'Do I need everything ready to start?',
        'faq.a5': 'No. The briefing form asks the necessary questions. You send what you already have, such as logo, photos and texts, and I take care of the rest.',
        'faq.q6': 'Does support have a cost?',
        'faq.a6': 'The first month of support is free. After that, adjustments, backups and support are charged whenever they are needed, according to each request.',
        'faq.q7': 'Do you guarantee that the website will appear on Google?',
        'faq.a7': 'No professional can guarantee search rankings. I handle the technical and content foundation, and the rest depends on competition and time.',

        'cta.h2': 'Tell me about your business and what you want the website or page to do for you.',
        'cta.sub': 'I reply with a clear quote, with no commitment.',
        'cta.quote': 'Request a quote',
        'cta.instagram': 'Instagram',

        'footer.text': 'Nayane S. | Web Designer · © 2026 Nayane S. All rights reserved.'
      },
      html: {
        'hero.h1': 'Web design for businesses: websites that show your value <strong><span class="accent-underline">and sell.</span></strong>',
        'deliver.h2': 'What a web designer delivers, from diagnosis to a <span class="accent-word">live website.</span>',
        'process.h2': 'From contract to live website, <span class="process__title-muted">in up to 7 days.</span>'
      }
    }
  };

  let currentLang = document.body.dataset.pageLang === 'en' ? 'en' : 'pt';

  function applyLanguage(lang) {
    const dict = I18N[lang];
    if (!dict) return;
    currentLang = lang;

    document.documentElement.lang = dict.meta.lang;
    document.title = dict.meta.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', dict.meta.description);

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict.text[key] !== undefined) el.textContent = dict.text[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      if (dict.html[key] !== undefined) el.innerHTML = dict.html[key];
    });

    document.querySelectorAll('[data-wa-link]').forEach(link => {
      const type = link.getAttribute('data-wa-link');
      const msg = dict.wa[type] || dict.wa.general;
      link.href = 'https://wa.me/5585987324544?text=' + encodeURIComponent(msg);
    });

    document.querySelectorAll('[data-lang-btn]').forEach(btn => {
      const active = btn.getAttribute('data-lang-btn') === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  document.querySelectorAll('[data-lang-btn]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-lang-btn');
      if (target && target !== currentLang) {
        applyLanguage(target);
      }
    });
  });

  /* ───────────── 2) CABEÇALHO FOSCO & ACTIVE SPY ───────────── */
  const header = document.getElementById('siteHeader');
  const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
  const observedSections = navLinks
    .map(a => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  function onScrollHeader() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 24);
  }
  onScrollHeader();
  window.addEventListener('scroll', onScrollHeader, { passive: true });

  if (observedSections.length) {
    const spy = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const id = '#' + entry.target.id;
        navLinks.forEach(link => {
          link.classList.toggle('is-active', link.getAttribute('href') === id);
        });
      });
    }, { rootMargin: '-38% 0px -52% 0px' });
    observedSections.forEach(sec => spy.observe(sec));
  }

  /* ───────────── 3) MENU MOBILE DELICADO ───────────── */
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const closeDrawerBtn = document.getElementById('closeDrawer');

  function setDrawer(open) {
    if (!mobileDrawer || !menuToggle) return;
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (menuToggle) menuToggle.addEventListener('click', () => setDrawer(true));
  if (closeDrawerBtn) closeDrawerBtn.addEventListener('click', () => setDrawer(false));
  document.querySelectorAll('[data-close-drawer], [data-drawer-link]').forEach(el => {
    el.addEventListener('click', () => setDrawer(false));
  });
  window.addEventListener('keydown', e => {
    if (e.key === 'Escape' && mobileDrawer && mobileDrawer.classList.contains('is-open')) {
      setDrawer(false);
    }
  });

  /* ───────────── 4) CARROSSEIS INTERATIVOS (DOBRA 1 E DOBRA 7) ───────────── */
  function setupInteractiveMarquee(wrapSelector, trackSelector, cardSelector, baseSpeed = 0.72, prevBtnId = null, nextBtnId = null) {
    const wrap = document.querySelector(wrapSelector);
    const track = wrap ? wrap.querySelector(trackSelector) : null;
    if (!wrap || !track) return;

    const originalCards = Array.from(track.querySelectorAll(cardSelector));
    if (originalCards.length < 4) return;

    // Clona Set 1 como Set 3 para loop suave nas duas direções
    const setSize = Math.floor(originalCards.length / 2);
    for (let i = 0; i < setSize; i++) {
      const clone = originalCards[i].cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      clone.setAttribute('tabindex', '-1');
      track.appendChild(clone);
    }

    let setWidth = 0;
    function updateSetWidth() {
      const cardSet2 = track.children[setSize];
      if (cardSet2) setWidth = cardSet2.offsetLeft;
    }

    const setInitialPos = () => {
      updateSetWidth();
      if (setWidth > 0 && wrap.scrollLeft < 10) {
        wrap.scrollLeft = setWidth;
      }
    };
    setInitialPos();
    window.addEventListener('load', setInitialPos);
    window.addEventListener('resize', updateSetWidth);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(setInitialPos);
    }

    let isInteracting = false;
    let resumeTimer = null;
    let hasDragged = false;

    function pauseAuto() {
      isInteracting = true;
      if (resumeTimer) { clearTimeout(resumeTimer); resumeTimer = null; }
    }
    function resumeAuto(delay = 1400) {
      if (resumeTimer) clearTimeout(resumeTimer);
      resumeTimer = setTimeout(() => { isInteracting = false; }, delay);
    }

    function handleWrap() {
      if (setWidth <= 0) updateSetWidth();
      if (setWidth <= 0) return;
      if (wrap.scrollLeft >= setWidth * 2) {
        wrap.scrollLeft -= setWidth;
      } else if (wrap.scrollLeft <= 5) {
        wrap.scrollLeft += setWidth;
      }
    }

    wrap.addEventListener('scroll', handleWrap, { passive: true });
    wrap.addEventListener('wheel', () => { pauseAuto(); resumeAuto(1400); }, { passive: true });

    let touchStartX = 0;
    wrap.addEventListener('touchstart', e => {
      if (e.touches && e.touches[0]) touchStartX = e.touches[0].pageX;
      pauseAuto();
    }, { passive: true });
    wrap.addEventListener('touchmove', e => {
      if (e.touches && e.touches[0] && Math.abs(e.touches[0].pageX - touchStartX) > 6) hasDragged = true;
      pauseAuto();
    }, { passive: true });
    wrap.addEventListener('touchend', () => {
      resumeAuto(1400);
      setTimeout(() => { hasDragged = false; }, 120);
    }, { passive: true });

    let isMouseDown = false;
    let startX = 0;
    let startScrollLeft = 0;

    wrap.addEventListener('mousedown', e => {
      if (e.button !== 0) return;
      isMouseDown = true;
      hasDragged = false;
      startX = e.pageX;
      startScrollLeft = wrap.scrollLeft;
      pauseAuto();
      wrap.classList.add('is-dragging');
    });

    window.addEventListener('mousemove', e => {
      if (!isMouseDown) return;
      const dx = e.pageX - startX;
      if (Math.abs(dx) > 4) hasDragged = true;
      wrap.scrollLeft = startScrollLeft - dx;
      handleWrap();
    });

    window.addEventListener('mouseup', () => {
      if (!isMouseDown) return;
      isMouseDown = false;
      wrap.classList.remove('is-dragging');
      resumeAuto(1500);
      setTimeout(() => { hasDragged = false; }, 80);
    });

    wrap.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') pauseAuto(); });
    wrap.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse' && !isMouseDown) resumeAuto(600); });

    track.addEventListener('click', e => {
      if (hasDragged) {
        e.preventDefault();
        e.stopPropagation();
      }
    }, true);

    // Botões de navegação opcionais (Dobra 7)
    const prevBtn = prevBtnId ? document.getElementById(prevBtnId) : null;
    const nextBtn = nextBtnId ? document.getElementById(nextBtnId) : null;
    const stepMove = dir => {
      pauseAuto();
      wrap.scrollBy({ left: dir * 280, behavior: 'smooth' });
      resumeAuto(2200);
    };
    if (prevBtn) prevBtn.addEventListener('click', () => stepMove(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => stepMove(1));

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reducedMotion) {
      function tick() {
        if (!isInteracting && wrap.offsetParent !== null) {
          const speed = window.innerWidth <= 768 ? baseSpeed * 0.72 : baseSpeed;
          wrap.scrollLeft += speed;
          handleWrap();
        }
        requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }
  }

  setupInteractiveMarquee('#heroMarqueeWrap', '#heroMarqueeTrack', '.work-card', 0.72);
  setupInteractiveMarquee('#casesMarqueeWrap', '#casesTrack', '.case-card', 0.80, 'casesPrev', 'casesNext');

  // Reaplica idioma nos clones criados no Set 3 caso a página seja EN
  if (currentLang !== 'pt') {
    applyLanguage(currentLang);
  }

  /* ───────────── 5) CARDS STICKY EMPILHÁVEIS NO SCROLL (DOBRA 3) ───────────── */
  const stackCards = Array.from(document.querySelectorAll('.stack-card'));
  if (stackCards.length > 1) {
    const updateStackScale = () => {
      for (let i = 0; i < stackCards.length - 1; i++) {
        const card = stackCards[i];
        const next = stackCards[i + 1];
        const cardRect = card.getBoundingClientRect();
        const nextRect = next.getBoundingClientRect();
        const overlap = Math.max(0, Math.min(1, (cardRect.bottom - nextRect.top) / cardRect.height));
        const scale = 1 - overlap * 0.045;
        const bright = 1 - overlap * 0.14;
        card.style.transform = `scale(${scale.toFixed(4)})`;
        card.style.filter = `brightness(${bright.toFixed(3)})`;
      }
    };
    window.addEventListener('scroll', updateStackScale, { passive: true });
    window.addEventListener('resize', updateStackScale);
    updateStackScale();
  }

  /* ───────────── 6) DECK MANUAL DO PROCESSO (DOBRA 4 — NÃO PASSA SOZINHO) ───────────── */
  const processDeck = document.getElementById('processDeck');
  if (processDeck) {
    const cards = Array.from(processDeck.querySelectorAll('.process-card'));
    const prevBtn = document.getElementById('processPrev');
    const nextBtn = document.getElementById('processNext');
    const counter = document.getElementById('processCounter');
    const stage = document.getElementById('processStage');
    let activeIdx = 0;

    function renderDeck() {
      cards.forEach((card, i) => {
        const diff = i - activeIdx;
        if (diff < 0) {
          card.setAttribute('data-offset', 'passed');
          card.setAttribute('aria-hidden', 'true');
        } else if (diff === 0) {
          card.setAttribute('data-offset', '0');
          card.setAttribute('aria-hidden', 'false');
        } else if (diff === 1) {
          card.setAttribute('data-offset', '1');
          card.setAttribute('aria-hidden', 'true');
        } else if (diff === 2) {
          card.setAttribute('data-offset', '2');
          card.setAttribute('aria-hidden', 'true');
        } else {
          card.setAttribute('data-offset', 'hidden-right');
          card.setAttribute('aria-hidden', 'true');
        }
      });

      if (prevBtn) prevBtn.disabled = activeIdx === 0;
      if (nextBtn) nextBtn.disabled = activeIdx === cards.length - 1;
      if (counter) {
        const cur = String(activeIdx + 1).padStart(2, '0');
        const tot = String(cards.length).padStart(2, '0');
        counter.textContent = `${cur} / ${tot}`;
      }
    }

    function goNext() {
      if (activeIdx < cards.length - 1) {
        activeIdx++;
        renderDeck();
      }
    }
    function goPrev() {
      if (activeIdx > 0) {
        activeIdx--;
        renderDeck();
      }
    }

    if (prevBtn) prevBtn.addEventListener('click', goPrev);
    if (nextBtn) nextBtn.addEventListener('click', goNext);

    // Clicar nos cards espiando à direita avança para a próxima etapa
    cards.forEach(card => {
      card.addEventListener('click', () => {
        const off = card.getAttribute('data-offset');
        if (off === '1' || off === '2') goNext();
      });
    });

    // Arraste horizontal (touch e mouse) no palco do deck
    if (stage) {
      let startX = 0;
      let dragging = false;

      stage.addEventListener('touchstart', e => {
        if (e.touches && e.touches[0]) {
          startX = e.touches[0].clientX;
          dragging = true;
        }
      }, { passive: true });

      stage.addEventListener('touchend', e => {
        if (!dragging) return;
        dragging = false;
        const dx = e.changedTouches[0].clientX - startX;
        if (dx < -40) goNext();
        else if (dx > 40) goPrev();
      }, { passive: true });

      stage.addEventListener('mousedown', e => {
        if (e.button !== 0) return;
        startX = e.clientX;
        dragging = true;
      });

      window.addEventListener('mouseup', e => {
        if (!dragging) return;
        dragging = false;
        const dx = e.clientX - startX;
        if (dx < -45) goNext();
        else if (dx > 45) goPrev();
      });
    }

    renderDeck();
  }

  /* ───────────── 7) DECK DE RELATÓRIOS DE DESEMPENHO (DOBRA 5) ───────────── */
  const sheetDeck = document.getElementById('sheetDeck');
  if (sheetDeck) {
    const sheets = Array.from(sheetDeck.querySelectorAll('.sheet-card'));
    const dots = Array.from(sheetDeck.querySelectorAll('.sheet-dot'));
    let curSheet = 0;
    let flipping = false;

    function setPositions() {
      sheets.forEach((card, i) => {
        card.classList.remove('is-flipping-up');
        card.setAttribute('data-pos', (i - curSheet + sheets.length) % sheets.length);
      });
      dots.forEach((dot, i) => dot.classList.toggle('is-active', i === curSheet));
    }

    function flipUp() {
      if (flipping || sheets.length < 2) return;
      flipping = true;
      const top = sheets[curSheet];
      top.classList.add('is-flipping-up');
      curSheet = (curSheet + 1) % sheets.length;

      sheets.forEach((card, i) => {
        if (card === top) return;
        card.setAttribute('data-pos', (i - curSheet + sheets.length) % sheets.length);
      });
      dots.forEach((dot, i) => dot.classList.toggle('is-active', i === curSheet));

      setTimeout(() => {
        top.classList.remove('is-flipping-up');
        top.setAttribute('data-pos', sheets.length - 1);
        flipping = false;
      }, 520);
    }

    setPositions();
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setInterval(flipUp, 2400);
    }
  }

  /* ───────────── 8) FAQ ACORDEÃO (DOBRA 8) ───────────── */
  const faqItems = Array.from(document.querySelectorAll('.faq-item'));
  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-trigger');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const willOpen = !item.classList.contains('is-open');
      faqItems.forEach(other => {
        other.classList.remove('is-open');
        const otherBtn = other.querySelector('.faq-trigger');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ───────────── 9) REVELAÇÕES SUAVES NO SCROLL & GAVETAS DE DESEMPENHO ───────────── */
  const revealEls = document.querySelectorAll('.reveal');
  const perfCards = document.querySelector('.perf-cards');

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -4% 0px' });
    revealEls.forEach(el => io.observe(el));

    if (perfCards) {
      const drawerIo = new IntersectionObserver(entries => {
        entries.forEach(en => {
          if (en.isIntersecting) {
            en.target.classList.add('drawers-open');
            drawerIo.unobserve(en.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -4% 0px' });
      drawerIo.observe(perfCards);
    }
  } else {
    revealEls.forEach(el => el.classList.add('in'));
    if (perfCards) perfCards.classList.add('drawers-open');
  }
})();
