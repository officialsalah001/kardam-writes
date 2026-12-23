const menu = document.querySelector('#menu');
const nav = document.querySelector('#nav');

if (menu && nav) {
  function setMenuOpen(isOpen) {
    nav.classList.toggle('open', isOpen);
    menu.setAttribute('aria-expanded', String(isOpen));
    menu.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  }

  menu.addEventListener('click', (e) => {
    e.stopPropagation();
    setMenuOpen(!nav.classList.contains('open'));
  });

  nav.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => setMenuOpen(false));
  });

  document.addEventListener('click', (e) => {
    if (nav.classList.contains('open') && !nav.contains(e.target) && !menu.contains(e.target)) {
      setMenuOpen(false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      setMenuOpen(false);
      menu.focus();
    }
  });
}

let cards = [...document.querySelectorAll('#cards article')];
const buttons = [...document.querySelectorAll('.filters button')];
const search = document.querySelector('#search');
const none = document.querySelector('#none');

let active = 'all';

function render() {
  cards = [...document.querySelectorAll('#cards article')];

  const q = (search?.value || '').toLowerCase().trim();
  let visibleCount = 0;

  cards.forEach((c) => {
    const text = c.innerText.toLowerCase();
    const category = (c.dataset.cat || '').toLowerCase().trim();

    const categoryOK = active === 'all' || category === active;
    const searchOK = !q || text.includes(q);
    const show = categoryOK && searchOK;

    // Reset inline display so CSS grid/flex card layout is preserved
    c.style.display = show ? '' : 'none';
    if (show) visibleCount++;
  });

  if (none) {
    none.hidden = visibleCount > 0;
  }
}

buttons.forEach((b) => {
  b.addEventListener('click', () => {
    buttons.forEach((x) => x.classList.remove('active'));
    b.classList.add('active');
    active = b.dataset.filter || 'all';
    render();
  });
});

if (search) {
  search.addEventListener('input', render);
}

document.querySelectorAll('[data-j]').forEach((a) => {
  a.addEventListener('click', () => {
    active = a.dataset.j || 'all';
    buttons.forEach((b) => {
      b.classList.toggle('active', b.dataset.filter === active);
    });
    render();
  });
});

const year = document.querySelector('#year');
if (year) {
  year.textContent = new Date().getFullYear();
}

/*
  Add Videos to navigation only if missing (fallback for legacy pages)
*/
if (nav && !nav.querySelector('a[href="videos.html"]')) {
  const videoLink = document.createElement('a');
  videoLink.href = 'videos.html';
  videoLink.textContent = 'Videos';
  nav.appendChild(videoLink);
}

/*
  Starter article content for fallback cards when database articles are unavailable
*/
const STATIC_ARTICLES = {
  news: {
    category: '📰 News / Labarai',
    title: 'Latest News & Important Updates',
    bannerClass: 'p1',
    readTime: '2 min read',
    paragraphs: [
      'A shafin Hamza S.S Kardam Writes, muna kawo muku labarai masu inganci daga Nigeria da duniya baki ɗaya cikin harshen Hausa da Turanci domin kowa ya samu sauƙin fahimta.',
      'Muna mayar da hankali kan labarai masu amfani ga rayuwar yau da kullum — daga sabbin sanarwar gwamnati, damarmakin aiki da karatu, zuwa muhimman al’amuran al’umma da fasaha.',
      'Idan kana son samun sabbin labaranmu kai tsaye, ka ziyarci wannan shafi akai-akai ko ka bi mu ta Facebook, YouTube (@H.SKARDAM_TV) da WhatsApp.'
    ]
  },
  politics: {
    category: '🏛️ Politics / Siyasa',
    title: 'Politics, Government & Public Affairs',
    bannerClass: 'p2',
    readTime: '3 min read',
    paragraphs: [
      'Fahimtar siyasa da manufofin gwamnati yana taimaka wa al’umma su yanke shawara mai kyau game da makomarsu da zaɓen shugabanni nagari.',
      'A wannan sashe, muna kawo sharhi mai ma’ana da bayani a sauƙaƙe kan zaɓe, tsarin mulki, dokoki da ayyukan ci gaba da suka shafi jama’a.',
      'Manufarmu ita ce wayar da kan masu karatu ba tare da son kai ba, ta yadda kowa zai fahimci yadda abubuwa ke tafiya a ƙasar nan da duniya.'
    ]
  },
  sports: {
    category: '⚽ Sports / Wasanni',
    title: 'Football, Transfers & Sports Stories',
    bannerClass: 'p3',
    readTime: '2 min read',
    paragraphs: [
      'Kwallon ƙafa da wasanni suna daga cikin abubuwan da suka fi haɗa kan mutane a duniya. A nan za ku samu labaran Premier League, La Liga, Champions League da Super Eagles.',
      'Muna bin diddigin kasuwar cinikin ’yan wasa (transfers), sakamakon wasanni, labaran kociyoyi da tarihin shahararrun ’yan wasa.',
      'Ku ci gaba da kasancewa tare da Kardam Writes domin sabbin labaran wasanni a ko da yaushe.'
    ]
  },
  education: {
    category: '📚 Ilimi / Education',
    title: "Why Digital Skills Matter in Today's World",
    bannerClass: 'p4',
    readTime: '3 min read',
    paragraphs: [
      'A zamanin yau, ilimin fasaha (digital skills) ba zaɓi ba ne — ya zama dole ga kowa, musamman matasa masu neman aiki ko fara kasuwanci.',
      'Koyo kamar yadda ake amfani da kwamfuta, rubutun yanar gizo, graphic design, digital marketing ko gina website na iya buɗe kofofin samun kuɗi daga gida zuwa ko’ina a duniya.',
      'Mafita mafi sauƙi ita ce ka fara da skill guda ɗaya, ka koya a hankali ta hanyar gwaji kullum, kuma ka yi amfani da wayarka wajen koyo maimakon nishaɗi kawai.'
    ]
  },
  history: {
    category: '📜 Tarihi / History',
    title: 'Stories From Our Past We Should Never Forget',
    bannerClass: 'p5',
    readTime: '3 min read',
    paragraphs: [
      'Tarihi madubi ne da ke nuna mana inda muka fito, nasarorin da kakanninmu suka samu, da kuma darussan da za su taimaka mana mu gina gobe mai kyau.',
      'Ta hanyar nazarin al’adu, daulolin da suka shude da labaran shahararrun mutane a ƙasar Hausa da Afirka, muna fahimtar tushenmu da ƙimarmu.',
      'A wannan rukunin muna tattara labaran tarihi masu kayatarwa da ilmantarwa domin amfanin wannan zamani da masu zuwa.'
    ]
  },
  lifestyle: {
    category: '🌍 Rayuwa / Lifestyle',
    title: 'Small Habits That Can Change Your Life',
    bannerClass: 'p6',
    readTime: '2 min read',
    paragraphs: [
      'Manyan nasarori a rayuwa sukan samo asali ne daga ƙananan halaye da mutum ke yi kullum. Karanta shafuka kaɗan a rana, tashi da wuri, da tsara lokaci na iya kawo babban canji.',
      'Maimakon jira har sai ka samu babbar dama, ka fara gyara abubuwa ƙanana: yadda kake amfani da lokacinka, kuɗinka da kuma waɗanda kake mu’amala da su.',
      'Haƙuri da dagewa su ne mabuɗin gina rayuwa mai inganci da kwanciyar hankali.'
    ]
  },
  technology: {
    category: '💻 Fasaha / Technology',
    title: 'Technology & the Future of Everyday Life',
    bannerClass: 'p1',
    readTime: '3 min read',
    paragraphs: [
      'Daga wayoyin komai da ruwanka (smartphones) zuwa Artificial Intelligence (AI), fasaha tana canza yadda muke koyo, aiki, kasuwanci da sadarwa.',
      'A Kardam Writes, muna bayyana sabbin fasahohi, manhajoji (apps) da hanyoyin tsaron yanar gizo cikin yare mai sauƙin ganewa.',
      'Yin amfani da fasaha cikin hikima yana ba wa mutum damar yin aiki cikin sauri, samun ilimi kyauta, da haɓaka kasuwancinsa.'
    ]
  },
  business: {
    category: '💼 Business / Kasuwanci',
    title: 'Start Small, Grow Smart',
    bannerClass: 'p2',
    readTime: '2 min read',
    paragraphs: [
      'Kasuwanci ba sai ka fara da babban jari ba. Mafi yawan ’yan kasuwa masu nasara sun fara ne da ƙaramin abin da suke da shi, sannan suka bunƙasa a hankali.',
      'Ka fahimci buƙatar mutanen da ke kusa da kai, ka samar da kaya ko sabis mai inganci, ka riƙa kula da amana da gaskiya ga abokan cinikinka.',
      'Ta hanyar Kardam Business Hub, muna taimakawa wajen haɗa mutane da kaya, SIM services, wayoyi da tallata kasuwanci.'
    ]
  },
  opinion: {
    category: "💭 Opinion / Ra'ayi",
    title: 'Ideas, Opinions & Social Discussions',
    bannerClass: 'p3',
    readTime: '2 min read',
    paragraphs: [
      'Tattaunawa mai gaskiya da musayar ra’ayi sukan haifar da sabbin dabaru da warware matsalolin al’umma.',
      'A wannan shafi, muna raba ra’ayoyi da nazari kan batutuwan da suka shafi matasa, tarbiyya, tattalin arziki, fasaha da zamantakewar yau da kullum.',
      'Muna maraba da ra’ayinka da gudunmawar ka — za ka iya tuntuɓar mu ta WhatsApp ko email domin shiga tattaunawar.'
    ]
  }
};

const modal = document.getElementById('articleModal');
const modalBanner = document.getElementById('modalBanner');
const modalCategory = document.getElementById('modalCategory');
const modalTitle = document.getElementById('modalTitle');
const modalReadTime = document.getElementById('modalReadTime');
const modalContent = document.getElementById('modalContent');
const modalShare = document.getElementById('modalShare');
const modalClose = document.getElementById('modalClose');
const modalCloseBtn = document.getElementById('modalCloseBtn');
let lastFocused = null;

function openStaticArticle(key) {
  const item = STATIC_ARTICLES[key];
  if (!item || !modal) return;

  lastFocused = document.activeElement;
  modalBanner.className = `article-modal-banner ${item.bannerClass}`;
  modalCategory.textContent = item.category;
  modalTitle.textContent = item.title;
  modalReadTime.textContent = item.readTime;
  modalContent.innerHTML = item.paragraphs
    .map((p) => {
      const el = document.createElement('p');
      el.textContent = p;
      return el.outerHTML;
    })
    .join('');

  if (modalShare) {
    const text = encodeURIComponent(`Assalamu alaikum! Ina so mu tattauna game da "${item.title}" a Kardam Writes.`);
    modalShare.href = `https://wa.me/2347077777636?text=${text}`;
  }

  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  if (modalClose) modalClose.focus();
}

function closeStaticArticle() {
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.style.overflow = '';
  if (lastFocused && typeof lastFocused.focus === 'function') {
    lastFocused.focus();
  }
}

document.addEventListener('click', (e) => {
  const trigger = e.target.closest('[data-article-key]');
  if (trigger) {
    e.preventDefault();
    openStaticArticle(trigger.getAttribute('data-article-key'));
  }
});

if (modalClose) modalClose.addEventListener('click', closeStaticArticle);
if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeStaticArticle);
if (modal) {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeStaticArticle();
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal && !modal.hidden) {
    closeStaticArticle();
  }
});

/*
  Refresh homepage cards after dynamic content loads
*/
window.renderHomeCards = () => {
  cards = [...document.querySelectorAll('#cards article')];
  render();
};
