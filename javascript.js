const slideImages = [
  'image/Taj Mahal.jpeg',
  'image/Himalaya.jpeg',
  'image/Kerala.jpeg',
  'image/Ladakh.jpeg',
  'image/Goa Beach.jpg',
  'image/Varanasi.jpeg'
];

let currentSlide = 0;
let slideTimer = null;

function buildSlideshow() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  slideImages.forEach((src, i) => {
    const slide = document.createElement('div');
    slide.classList.add('hero-slide');
    if (i === 0) slide.classList.add('active');
    slide.style.backgroundImage = `url('${src}')`;
    hero.insertBefore(slide, hero.firstChild);
  });

  const dotsWrap = document.createElement('div');
  dotsWrap.classList.add('hero-dots');
  slideImages.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.classList.add('hero-dot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(i));
    dotsWrap.appendChild(dot);
  });
  hero.appendChild(dotsWrap);

  const prevBtn = document.createElement('button');
  prevBtn.classList.add('hero-arrow', 'prev');
  prevBtn.innerHTML = '&#8592;';
  prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
  hero.appendChild(prevBtn);

  const nextBtn = document.createElement('button');
  nextBtn.classList.add('hero-arrow', 'next');
  nextBtn.innerHTML = '&#8594;';
  nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));
  hero.appendChild(nextBtn);

  startAutoPlay();
}

function goToSlide(index) {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  if (!slides.length) return;

  currentSlide = (index + slides.length) % slides.length;

  slides.forEach(s => s.classList.remove('active'));
  dots.forEach(d => d.classList.remove('active'));

  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');

  clearInterval(slideTimer);
  startAutoPlay();
}

function startAutoPlay() {
  slideTimer = setInterval(() => {
    goToSlide(currentSlide + 1);
  }, 4000); 
}

buildSlideshow();

const placeDetails = {
  'Taj Mahal': {
    location: 'Agra, Uttar Pradesh',
    description: 'The Taj Mahal is an ivory-white marble mausoleum built by Mughal emperor Shah Jahan in memory of his wife Mumtaz Mahal. It is one of the Seven Wonders of the World and a UNESCO World Heritage Site.',
    bestTime: 'October – March',
    type: 'Historical Monument',
    tips: 'Visit at sunrise for the best view and fewer crowds.'
  },
  'Jagannath Temple': {
    location: 'Puri, Odisha',
    description: 'The Jagannath Temple is one of the four sacred dhams in Hinduism. Dedicated to Lord Jagannath, it is famous for its annual Rath Yatra chariot festival which attracts millions of devotees.',
    bestTime: 'October – February',
    type: 'Religious Temple',
    tips: 'Non-Hindus are not allowed inside. Best visited during Rath Yatra in June/July.'
  },
  'Rishikesh': {
    location: 'Uttarakhand',
    description: 'Known as the "Yoga Capital of the World", Rishikesh is a spiritual hub on the banks of the Ganges. It is famous for yoga retreats, adventure sports like river rafting, and the iconic Laxman Jhula bridge.',
    bestTime: 'September – November',
    type: 'Spiritual & Adventure',
    tips: 'Try white water rafting and attend the Ganga Aarti at Triveni Ghat at dusk.'
  },
  'Shree Ram Temple': {
    location: 'Ayodhya, Uttar Pradesh',
    description: 'The Ram Mandir in Ayodhya is a newly built grand Hindu temple dedicated to Lord Ram. Built at the birthplace of Lord Ram, it is a symbol of deep faith and cultural significance for millions of Hindus worldwide.',
    bestTime: 'October – March',
    type: 'Religious Temple',
    tips: 'Book darshan slots online in advance to avoid long queues.'
  },
  'Himalayas': {
    location: 'Himachal Pradesh',
    description: 'The Himalayas are the world\'s highest mountain range, home to stunning landscapes, trekking routes, and peaceful hill stations. Destinations like Manali, Shimla, and Spiti Valley offer breathtaking views.',
    bestTime: 'March – June, September – November',
    type: 'Nature & Adventure',
    tips: 'Carry warm clothes even in summer. Check road conditions before visiting Spiti Valley.'
  },
  'Kerala Backwaters': {
    location: 'Kerala',
    description: 'The Kerala Backwaters is a network of lagoons, lakes, and canals running parallel to the Arabian Sea coast. A houseboat ride through Alleppey\'s backwaters is one of India\'s most unique travel experiences.',
    bestTime: 'September – March',
    type: 'Nature & Leisure',
    tips: 'Book a houseboat overnight stay for a magical experience under the stars.'
  },
  'Hawa Mahal': {
    location: 'Jaipur, Rajasthan',
    description: 'The Hawa Mahal, or "Palace of Winds", is a stunning pink sandstone palace with 953 small windows. It was built in 1799 by Maharaja Sawai Pratap Singh to allow royal ladies to observe street festivals unseen.',
    bestTime: 'October – March',
    type: 'Historical Monument',
    tips: 'Visit in the morning when the sun illuminates the pink facade beautifully.'
  },
  'Kedarnath': {
    location: 'Uttarakhand',
    description: 'Kedarnath is one of the holiest Hindu pilgrimage sites, located at 3,583m in the Garhwal Himalayas. The ancient Kedarnath Temple, dedicated to Lord Shiva, is surrounded by snow-capped peaks and glaciers.',
    bestTime: 'May – June, September – October',
    type: 'Religious & Trekking',
    tips: 'Temple is open only from May to November. Book helicopter tickets in advance.'
  },
  'Tirupati': {
    location: 'Andhra Pradesh',
    description: 'Tirupati is home to the Tirumala Venkateswara Temple, one of the most visited religious sites in the world. The temple, dedicated to Lord Venkateswara, receives over 50,000 pilgrims daily.',
    bestTime: 'September – February',
    type: 'Religious Temple',
    tips: 'Book darshan tickets online via TTD website at least a month in advance.'
  },
  'Somnath Temple': {
    location: 'Gujarat',
    description: 'Somnath Temple is one of the 12 sacred Jyotirlinga shrines of Lord Shiva, situated on the western coast of Gujarat. It has been rebuilt multiple times after invasions and stands as a symbol of resilience and faith.',
    bestTime: 'October – March',
    type: 'Religious Temple',
    tips: 'Attend the evening Sound & Light show to learn the temple\'s fascinating history.'
  },
  'Badrinath': {
    location: 'Uttarakhand',
    description: 'Badrinath is one of the Char Dham pilgrimage sites, dedicated to Lord Vishnu. Situated at 3,133m in the Garhwal Himalayas, it is surrounded by the Nar and Narayan mountain ranges.',
    bestTime: 'May – June, September – October',
    type: 'Religious & Trekking',
    tips: 'Temple opens in April/May and closes in November. Carry warm clothes as nights are very cold.'
  },
  'Prayagraj': {
    location: 'Uttar Pradesh',
    description: 'Prayagraj is the confluence (Sangam) of three sacred rivers — Ganga, Yamuna, and the mythical Saraswati. It hosts the Kumbh Mela, the world\'s largest religious gathering, every 12 years.',
    bestTime: 'October – March',
    type: 'Religious & Cultural',
    tips: 'Take a holy dip at the Sangam. Kumbh Mela is a once-in-a-lifetime experience.'
  },
  'tungnath temple': {
    location: 'Uttarakhand',
    description: 'Tungnath is the highest Shiva temple in the world, located at an altitude of 3,680m. It is the third of the Panch Kedar temples and is surrounded by stunning alpine meadows and Himalayan peaks.',
    bestTime: 'May – June, September – October',
    type: 'Religious & Trekking',
    tips: 'Trek from Chopta (3.5 km). Chandrashila summit nearby offers a 360° Himalayan panorama.'
  },
  'Ujjain': {
    location: 'Madhya Pradesh',
    description: 'Ujjain is one of the seven sacred cities in Hinduism and home to the Mahakaleshwar Jyotirlinga. The city is also famous for the Kumbh Mela (Simhastha) held every 12 years on the banks of the Shipra river.',
    bestTime: 'October – March',
    type: 'Religious & Cultural',
    tips: 'Attend the Bhasma Aarti at Mahakaleshwar Temple — it starts at 4 AM. Book in advance.'
  },
  'Varanasi': {
    location: 'Uttar Pradesh',
    description: 'Varanasi is one of the world\'s oldest continuously inhabited cities and the spiritual capital of India. The ghats along the Ganges, the Ganga Aarti ceremony, and the ancient temples create an otherworldly atmosphere.',
    bestTime: 'October – March',
    type: 'Religious & Cultural',
    tips: 'Take a boat ride on the Ganges at dawn. Attend the grand Ganga Aarti at Dashashwamedh Ghat.'
  },
  'Vrindavan': {
    location: 'Uttar Pradesh',
    description: 'Vrindavan is one of the most sacred towns for Vaishnavas, associated with the life of Lord Krishna. The town is dotted with hundreds of temples, including the famous Banke Bihari and ISKCON temples.',
    bestTime: 'October – March',
    type: 'Religious & Spiritual',
    tips: 'Visit during Holi — Vrindavan\'s Holi celebrations are legendary and last for weeks.'
  },
  'Red Fort': {
    location: 'New Delhi',
    description: 'The Red Fort is a historic Mughal fortress built by Emperor Shah Jahan in 1638. It served as the main residence of the Mughal emperors for nearly 200 years and is a UNESCO World Heritage Site.',
    bestTime: 'October – March',
    type: 'Historical Monument',
    tips: 'Visit in the evening for the spectacular Sound & Light show narrating its rich history.'
  },
  'Qutub Minar': {
    location: 'New Delhi',
    description: 'The Qutub Minar is a 73-metre tall minaret built in 1193 by Qutb ud-Din Aibak. It is the tallest brick minaret in the world and a UNESCO World Heritage Site, surrounded by several historically significant ruins.',
    bestTime: 'October – March',
    type: 'Historical Monument',
    tips: 'Combine your visit with nearby Humayun\'s Tomb for a full day of Mughal history.'
  },
  'Ladakh': {
    location: 'Ladakh, India',
    description: 'Ladakh is a high-altitude desert region known for its dramatic landscapes, Buddhist monasteries, and adventure activities. Pangong Lake, Nubra Valley, and Leh Palace are among its iconic attractions.',
    bestTime: 'June – September',
    type: 'Nature & Adventure',
    tips: 'Acclimatize for 2 days after arriving in Leh to avoid altitude sickness. Carry warm layers.'
  },
  'Dhanushkodi': {
    location: 'Tamil Nadu',
    description: 'Dhanushkodi is a ghost town at the southeastern tip of Pamban Island. It is the closest Indian point to Sri Lanka and holds great religious significance as the starting point of the legendary Ram Setu.',
    bestTime: 'October – March',
    type: 'Spiritual & Scenic',
    tips: 'Visit early morning to see where the Bay of Bengal and Indian Ocean meet dramatically.'
  },
  'Munnar': {
    location: 'Kerala',
    description: 'Munnar is a picturesque hill station in the Western Ghats known for its vast tea plantations, misty mountains, and rich biodiversity. It is home to the Eravikulam National Park and the rare Neelakurinji flowers.',
    bestTime: 'September – March',
    type: 'Nature & Hill Station',
    tips: 'Visit Mattupetty Dam and Top Station for stunning views of the tea-covered valleys.'
  },
  'Goa Beach': {
    location: 'Goa',
    description: 'Goa is India\'s smallest state and its most beloved beach destination. With stunning beaches like Baga, Palolem, and Anjuna, vibrant nightlife, Portuguese heritage, and delicious seafood, it has something for everyone.',
    bestTime: 'November – February',
    type: 'Beach & Leisure',
    tips: 'Visit North Goa for parties and water sports. South Goa is quieter and more scenic.'
  }
};

function createModal() {
  const overlay = document.createElement('div');
  overlay.id = 'place-modal-overlay';
  Object.assign(overlay.style, {
    position: 'fixed', inset: '0', background: 'rgba(0,0,0,0.78)',
    backdropFilter: 'blur(6px)', zIndex: '10000',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: '20px', opacity: '0', transition: 'opacity 0.3s ease'
  });

  const modal = document.createElement('div');
  modal.id = 'place-modal';
  Object.assign(modal.style, {
    background: '#1c1c1c', border: '1px solid #2a2a2a', borderRadius: '16px',
    width: '100%', maxWidth: '560px', overflow: 'hidden',
    boxShadow: '0 24px 64px rgba(0,0,0,0.7)',
    transform: 'translateY(24px) scale(0.97)',
    transition: 'transform 0.35s cubic-bezier(0.4,0,0.2,1)',
    fontFamily: 'DM Sans, sans-serif', position: 'relative'
  });

  const imgWrap = document.createElement('div');
  Object.assign(imgWrap.style, { width: '100%', height: '220px', overflow: 'hidden', background: '#111', position: 'relative' });
  const img = document.createElement('img');
  img.id = 'modal-img';
  Object.assign(img.style, { width: '100%', height: '100%', objectFit: 'cover', display: 'block' });
  const imgGrad = document.createElement('div');
  Object.assign(imgGrad.style, { position: 'absolute', bottom: '0', left: '0', right: '0', height: '80px', background: 'linear-gradient(to top, #1c1c1c, transparent)' });
  imgWrap.appendChild(img);
  imgWrap.appendChild(imgGrad);

  const closeBtn = document.createElement('button');
  closeBtn.innerHTML = '✕';
  Object.assign(closeBtn.style, {
    position: 'absolute', top: '14px', right: '14px',
    background: 'rgba(0,0,0,0.6)', border: 'none', color: '#f0ece4',
    width: '34px', height: '34px', borderRadius: '50%',
    fontSize: '14px', cursor: 'pointer', zIndex: '10',
    display: 'flex', alignItems: 'center', justifyContent: 'center'
  });
  closeBtn.onmouseover = () => closeBtn.style.background = '#c8873f';
  closeBtn.onmouseleave = () => closeBtn.style.background = 'rgba(0,0,0,0.6)';

  const content = document.createElement('div');
  Object.assign(content.style, { padding: '20px 24px 28px' });

  const badge = document.createElement('span');
  badge.id = 'modal-badge';
  Object.assign(badge.style, {
    display: 'inline-block', background: 'rgba(200,135,63,0.15)', color: '#c8873f',
    border: '1px solid rgba(200,135,63,0.35)', padding: '3px 12px', borderRadius: '50px',
    fontSize: '11px', fontWeight: '600', letterSpacing: '0.08em',
    textTransform: 'uppercase', marginBottom: '10px'
  });

  const title = document.createElement('h2');
  title.id = 'modal-title';
  Object.assign(title.style, {
    fontFamily: 'Playfair Display, serif', fontSize: '1.7rem', fontWeight: '700',
    color: '#f0ece4', marginBottom: '4px', lineHeight: '1.2'
  });

  const loc = document.createElement('p');
  loc.id = 'modal-location';
  Object.assign(loc.style, {
    color: '#c8873f', fontSize: '0.82rem', fontWeight: '500',
    letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '14px'
  });

  const hr = document.createElement('hr');
  Object.assign(hr.style, { border: 'none', borderTop: '1px solid #2a2a2a', margin: '0 0 14px' });

  const desc = document.createElement('p');
  desc.id = 'modal-desc';
  Object.assign(desc.style, { color: 'rgba(240,236,228,0.75)', fontSize: '0.95rem', lineHeight: '1.75', marginBottom: '16px' });

  const infoRow = document.createElement('div');
  Object.assign(infoRow.style, { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' });

  function infoBox(icon, label, valueId) {
    const box = document.createElement('div');
    Object.assign(box.style, { background: '#141414', border: '1px solid #2a2a2a', borderRadius: '10px', padding: '12px 14px' });
    const lbl = document.createElement('div');
    lbl.textContent = icon + ' ' + label;
    Object.assign(lbl.style, { fontSize: '10px', color: '#666', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '4px', fontWeight: '600' });
    const val = document.createElement('div');
    val.id = valueId;
    Object.assign(val.style, { fontSize: '0.85rem', color: '#f0ece4', lineHeight: '1.4' });
    box.appendChild(lbl); box.appendChild(val);
    return box;
  }

  infoRow.appendChild(infoBox('🗓', 'Best Time', 'modal-besttime'));
  infoRow.appendChild(infoBox('💡', 'Travel Tip', 'modal-tips'));

  content.appendChild(badge); content.appendChild(title); content.appendChild(loc);
  content.appendChild(hr); content.appendChild(desc); content.appendChild(infoRow);

  modal.appendChild(imgWrap); modal.appendChild(closeBtn); modal.appendChild(content);
  overlay.appendChild(modal);
  document.body.appendChild(overlay);

  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });
  closeBtn.addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  return overlay;
}

function openModal(placeName, imgSrc) {
  let overlay = document.getElementById('place-modal-overlay');
  if (!overlay) overlay = createModal();

  const key = Object.keys(placeDetails).find(k => k.toLowerCase() === placeName.toLowerCase()) || placeName;
  const data = placeDetails[key] || {
    location: 'India', description: placeName + ' is a wonderful destination in India.',
    bestTime: 'October – March', type: 'Travel Destination',
    tips: 'Plan your visit in advance for the best experience.'
  };

  document.getElementById('modal-img').src = imgSrc || '';
  document.getElementById('modal-img').style.display = imgSrc ? 'block' : 'none';
  document.getElementById('modal-badge').textContent = data.type;
  document.getElementById('modal-title').textContent = placeName;
  document.getElementById('modal-location').textContent = '📍 ' + data.location;
  document.getElementById('modal-desc').textContent = data.description;
  document.getElementById('modal-besttime').textContent = data.bestTime;
  document.getElementById('modal-tips').textContent = data.tips;

  overlay.style.display = 'flex';
  requestAnimationFrame(() => requestAnimationFrame(() => {
    overlay.style.opacity = '1';
    document.getElementById('place-modal').style.transform = 'translateY(0) scale(1)';
  }));
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const overlay = document.getElementById('place-modal-overlay');
  if (!overlay) return;
  overlay.style.opacity = '0';
  document.getElementById('place-modal').style.transform = 'translateY(24px) scale(0.97)';
  setTimeout(() => { overlay.style.display = 'none'; }, 350);
  document.body.style.overflow = '';
}

document.addEventListener('click', function (e) {
  const card = e.target.closest('.place-card');
  if (card) {
    const name = card.querySelector('h3')?.textContent?.trim();
    const img = card.querySelector('img')?.src;
    if (name) openModal(name, img);
  }
});

function showToast(message) {
  const old = document.getElementById('travel-toast');
  if (old) old.remove();
  const toast = document.createElement('div');
  toast.id = 'travel-toast';
  toast.textContent = message;
  Object.assign(toast.style, {
    position: 'fixed', bottom: '30px', right: '30px',
    background: '#1c1c1c', color: '#f0ece4',
    border: '1px solid #c8873f', padding: '14px 22px',
    borderRadius: '10px', fontSize: '15px', fontFamily: 'sans-serif',
    fontWeight: '500', boxShadow: '0 8px 32px rgba(0,0,0,0.6)',
    zIndex: '99999', opacity: '0', transform: 'translateY(12px)',
    transition: 'opacity 0.3s ease, transform 0.3s ease', maxWidth: '320px'
  });
  document.body.appendChild(toast);
  requestAnimationFrame(() => requestAnimationFrame(() => {
    toast.style.opacity = '1'; toast.style.transform = 'translateY(0)';
  }));
  setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 400); }, 3000);
}

const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const nameInput = contactForm.querySelector('input[type="text"]');
    const name = nameInput ? nameInput.value.trim() : '';
    showToast('✈️ Thanks, ' + (name || 'traveller') + '! We\'ll be in touch soon.');
    contactForm.reset();
  });
}

const header = document.querySelector('.header');
if (header) {
  window.addEventListener('scroll', function () {
    header.classList.toggle('scrolled', window.scrollY > 50);
  });
}

const menuToggle = document.getElementById('menu-toggle');
document.querySelectorAll('.navbar a').forEach(link => {
  link.addEventListener('click', () => { if (menuToggle) menuToggle.checked = false; });
});

(function () {
  if (!document.getElementById('scrollTop')) {
    const btn = document.createElement('button');
    btn.id = 'scrollTop'; btn.innerHTML = '&#8679;';
    btn.setAttribute('aria-label', 'Scroll to top');
    document.body.appendChild(btn);
  }
  const btn = document.getElementById('scrollTop');
  window.addEventListener('scroll', () => { btn.classList.toggle('visible', window.scrollY > 400); });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();

const allCards = document.querySelectorAll('.place-card');
allCards.forEach(card => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(24px)';
  card.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
});
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }, (i % 4) * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
allCards.forEach(card => revealObserver.observe(card));

// Search Feature
const searchBtn = document.getElementById('search-btn');
const searchOverlay = document.getElementById('search-overlay');
const searchInput = document.getElementById('search-input');
const searchClose = document.getElementById('search-close');
const searchResults = document.getElementById('search-results');

const allPlaces = Array.from(document.querySelectorAll('.place-card')).map(card => ({
  name: card.querySelector('h3')?.textContent?.trim(),
  location: card.querySelector('p')?.textContent?.trim(),
  img: card.querySelector('img')?.src,
  card: card
}));

function openSearch() {
  searchOverlay.classList.add('active');
  searchInput.value = '';
  searchResults.innerHTML = '';
  searchInput.focus();
}

function closeSearch() {
  searchOverlay.classList.remove('active');
}

function runSearch(query) {
  searchResults.innerHTML = '';
  const q = query.trim().toLowerCase();
  if (!q) return;

  const matches = allPlaces.filter(p =>
    p.name?.toLowerCase().includes(q) || p.location?.toLowerCase().includes(q)
  );

  if (!matches.length) {
    searchResults.innerHTML = '<p class="search-no-result">No destinations found.</p>';
    return;
  }

  matches.forEach(p => {
    const item = document.createElement('div');
    item.classList.add('search-result-item');
    item.innerHTML = `
      <div>
        <h4>${p.name}</h4>
        <p>${p.location}</p>
      </div>
    `;
    item.addEventListener('click', () => {
      closeSearch();
      openModal(p.name, p.img);
    });
    searchResults.appendChild(item);
  });
}

searchBtn.addEventListener('click', openSearch);
searchClose.addEventListener('click', closeSearch);
searchOverlay.addEventListener('click', (e) => { if (e.target === searchOverlay) closeSearch(); });
searchInput.addEventListener('input', (e) => runSearch(e.target.value));
document.addEventListener('keydown', (e) => {
  if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
    e.preventDefault(); openSearch();
  }
  if (e.key === 'Escape') closeSearch();
});

const themeToggle = document.getElementById("theme-toggle");

if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light-theme");
  themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");

  if (document.body.classList.contains("light-theme")) {
    themeToggle.textContent = "☀️";
    localStorage.setItem("theme", "light");
  } else {
    themeToggle.textContent = "🌙";
    localStorage.setItem("theme", "dark");
  }
});
