(() => {
  const C = window.INVITATION;
  const $ = (id) => document.getElementById(id);
  const get = (path) => path.split('.').reduce((o, k) => (o ? o[k] : ''), C);
  const esc = (s) =>
    String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const nl = (s) => esc(s).replace(/\n/g, '<br />');
  const telHref = (p) => String(p).replace(/[^0-9+]/g, '');

  // 단순 텍스트 바인딩
  document.querySelectorAll('[data-bind]').forEach((el) => {
    el.innerHTML = nl(get(el.dataset.bind));
  });

  // 날짜
  const d = new Date(C.date);
  const WEEK = ['일', '월', '화', '수', '목', '금', '토'];
  const h = d.getHours();
  const timeText = `${h < 12 ? '오전' : '오후'} ${h % 12 || 12}시${d.getMinutes() ? ` ${d.getMinutes()}분` : ''}`;
  const dateText = `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일 ${WEEK[d.getDay()]}요일 ${timeText}`;

  const EN_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const EN_MONTH = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const enTime = `${h % 12 || 12}:${String(d.getMinutes()).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`;
  const dotDate = `${d.getFullYear()}. ${d.getMonth() + 1}. ${d.getDate()}.`;

  $('cover-loc').innerHTML = `${esc(C.venue.nameEn).toUpperCase()}<br />${esc(C.venue.hallEn).toUpperCase()}`;
  $('cover-date').textContent = `${d.getFullYear()}.${d.getMonth() + 1}.${d.getDate()}.${EN_WEEK[d.getDay()].toUpperCase()} ${enTime}`;
  $('t-date').textContent = `${dotDate} ${EN_WEEK[d.getDay()]}`;
  $('t-time').textContent = enTime;
  $('family-date').innerHTML = `${esc(dateText)}<br />${esc(C.venue.name)} ${esc(C.venue.hall)}`;
  $('stamp-text').textContent = C.concept.stamp || '';

  // 커버 사진
  const cover = $('cover-img');
  cover.src = C.photos.cover;
  cover.onerror = () => cover.remove();

  // 신랑 신부 소개 (이름은 성을 뺀 이름만)
  const first = (n) => (n.length >= 3 ? n.slice(1) : n);
  ['groom', 'bride'].forEach((k) => {
    $(`${k}-photo`).src = C[k].photo;
    $(`${k}-first`).textContent = first(C[k].name).split('').join(' ');
  });
  const famRow = (side) => {
    const parents = [side.father.name, side.mother.name].filter(Boolean).map(esc).join(' · ');
    return `<p><span>${parents}<small>의 ${esc(side.relation)}</small></span><b>${esc(first(side.name))}</b></p>`;
  };
  $('family').innerHTML = famRow(C.groom) + famRow(C.bride);
  $('closing-names').textContent = `${C.groom.name} · ${C.bride.name}`;

  // 연락하기
  const contactRow = (label, person) =>
    person.phone
      ? `<div class="contact-row"><span>${esc(label)}</span><b>${esc(person.name)}</b>
           <a href="tel:${telHref(person.phone)}" aria-label="전화">☏</a>
           <a href="sms:${telHref(person.phone)}" aria-label="문자">✉</a></div>`
      : '';
  $('contact-list').innerHTML = `
    <p class="contact-side">신랑측</p>
    ${contactRow('신랑', C.groom)}${contactRow('아버지', C.groom.father)}${contactRow('어머니', C.groom.mother)}
    <p class="contact-side">신부측</p>
    ${contactRow('신부', C.bride)}${contactRow('아버지', C.bride.father)}${contactRow('어머니', C.bride.mother)}`;
  const modal = $('contact-modal');
  $('contact-open').onclick = () => (modal.hidden = false);
  modal.onclick = (e) => {
    if (e.target === modal || e.target.classList.contains('modal-close')) modal.hidden = true;
  };

  // 달력
  const y = d.getFullYear();
  const m = d.getMonth();
  const firstDow = new Date(y, m, 1).getDay();
  const last = new Date(y, m + 1, 0).getDate();
  let cells = ['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((w) => `<span class="cal-head">${w}</span>`).join('');
  for (let i = 0; i < firstDow; i++) cells += '<span></span>';
  for (let day = 1; day <= last; day++) {
    const dow = (firstDow + day - 1) % 7;
    const cls = [day === d.getDate() && 'on', dow === 0 && 'sun'].filter(Boolean).join(' ');
    cells += `<span class="${cls}">${day}</span>`;
  }
  $('calendar').innerHTML =
    `<p class="cal-month"><em>${EN_MONTH[m]}</em><span>${y}</span></p><div class="cal-grid">${cells}</div>`;

  // 갤러리 + 라이트박스
  const photos = C.photos.gallery.map((p) => (typeof p === 'string' ? { src: p } : p));
  const gallery = $('gallery');
  photos.forEach((p, i) => {
    const btn = document.createElement('button');
    btn.className = 'ph';
    const img = new Image();
    img.src = p.src;
    if (p.pos) img.style.objectPosition = `50% ${p.pos}`;
    img.alt = '';
    img.loading = 'lazy';
    img.onerror = () => img.remove();
    btn.appendChild(img);
    btn.onclick = () => openLb(i);
    gallery.appendChild(btn);
  });

  const lb = $('lightbox');
  const lbImg = $('lb-img');
  let cur = 0;
  const show = (i) => {
    cur = (i + photos.length) % photos.length;
    lbImg.src = photos[cur].src;
    $('lb-count').textContent = `${cur + 1} / ${photos.length}`;
  };
  const openLb = (i) => {
    show(i);
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
  };
  const closeLb = () => {
    lb.hidden = true;
    document.body.style.overflow = '';
  };
  lb.querySelector('.lb-close').onclick = closeLb;
  lb.querySelector('.lb-prev').onclick = () => show(cur - 1);
  lb.querySelector('.lb-next').onclick = () => show(cur + 1);
  lb.onclick = (e) => e.target === lb && closeLb();
  let touchX = null;
  lb.addEventListener('touchstart', (e) => (touchX = e.touches[0].clientX), { passive: true });
  lb.addEventListener('touchend', (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1));
    touchX = null;
  });
  document.addEventListener('keydown', (e) => {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') show(cur - 1);
    if (e.key === 'ArrowRight') show(cur + 1);
  });

  // 오시는 길
  const v = C.venue;
  $('venue-name').textContent = [v.name, v.hall].filter(Boolean).join(' ');
  $('venue-addr').textContent = v.address;
  if (v.tel) {
    $('venue-tel').href = `tel:${telHref(v.tel)}`;
    $('venue-tel').textContent = `☏ ${v.tel}`;
  }
  $('map-naver').href = `https://map.naver.com/p/search/${encodeURIComponent(v.address)}`;
  $('map-kakao').href = `https://map.kakao.com/link/search/${encodeURIComponent(v.address)}`;
  $('map-tmap').href = `tmap://search?name=${encodeURIComponent(v.name)}`;
  // 티맵은 웹 지도가 없어 앱으로만 열림: PC에서는 안내, 폰에 앱이 없으면 스토어로 이동
  $('map-tmap').addEventListener('click', (e) => {
    const ua = navigator.userAgent;
    const ios = /iPhone|iPad|iPod/i.test(ua);
    const android = /Android/i.test(ua);
    if (!ios && !android) {
      e.preventDefault();
      toast('티맵은 휴대폰에서 열 수 있어요');
      return;
    }
    const timer = setTimeout(() => {
      if (document.hidden) return; // 앱이 열렸음
      location.href = ios
        ? 'https://apps.apple.com/kr/app/id431589174'
        : 'https://play.google.com/store/apps/details?id=com.skt.tmap.ku';
    }, 1500);
    document.addEventListener('visibilitychange', () => clearTimeout(timer), { once: true });
  });

  const T = { car: '자가용', subway: '지하철', bus: '버스', shuttle: '셔틀버스' };
  $('transport').innerHTML = Object.entries(T)
    .filter(([k]) => v.transport[k])
    .map(([k, label]) => `<dt>${label}</dt><dd>${nl(v.transport[k])}</dd>`)
    .join('');

  // 계좌
  const accGroup = (label, list) => `
    <details class="acc">
      <summary>${label}</summary>
      ${list
        .map(
          (a) => `<div class="acc-row">
            <div><small>${esc(a.role)}</small><p>${esc(a.bank)} ${esc(a.number)}</p><small>예금주 ${esc(a.holder)}</small></div>
            <div class="acc-btns">
              <button data-copy="${esc(`${a.bank} ${a.number.replace(/[^0-9]/g, "")}`)}">복사</button>
              ${a.kakaopay ? `<a href="${esc(a.kakaopay)}" target="_blank" rel="noopener" class="pay">pay</a>` : ''}
            </div>
          </div>`
        )
        .join('')}
    </details>`;
  $('accounts').innerHTML = accGroup('신랑측 계좌번호', C.accounts.groom) + accGroup('신부측 계좌번호', C.accounts.bride);

  // 복사 / 토스트
  const toast = (msg) => {
    const t = $('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => t.classList.remove('show'), 1800);
  };
  const copy = async (text, msg) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    toast(msg);
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-copy]');
    if (b) copy(b.dataset.copy, '계좌번호가 복사되었습니다');
  });

  // 공유
  const url = location.href.split('#')[0];
  $('share-copy').onclick = () => copy(url, '청첩장 주소가 복사되었습니다');

  const S = C.share;
  const absImg = new URL(S.image, url).href;
  let kakaoReady = false;
  if (S.kakaoKey) {
    const s = document.createElement('script');
    s.src = 'https://t1.kakaocdn.net/kakao_js_sdk/2.7.4/kakao.min.js';
    s.onload = () => {
      window.Kakao.init(S.kakaoKey);
      kakaoReady = true;
    };
    document.head.appendChild(s);
  }
  $('share-kakao').onclick = () => {
    if (kakaoReady) {
      window.Kakao.Share.sendDefault({
        objectType: 'feed',
        content: { title: S.title, description: S.description, imageUrl: absImg, link: { mobileWebUrl: url, webUrl: url } },
        buttons: [{ title: '청첩장 보기', link: { mobileWebUrl: url, webUrl: url } }],
      });
    } else if (navigator.share) {
      navigator.share({ title: S.title, text: S.description, url }).catch(() => {});
    } else {
      copy(url, '청첩장 주소가 복사되었습니다');
    }
  };

  // 봉투 열기
  const initial = (en) => (en.split(' ')[1] || en)[0]; // 'Kim Ki Hyun' → 'K'
  $('monogram').innerHTML = `${esc(initial(C.groom.nameEn))}<small>&amp;</small>${esc(initial(C.bride.nameEn))}`;
  const env = $('envelope');
  const openEnvelope = () => {
    if (env.classList.contains('open')) return;
    env.classList.add('open');
    window.scrollTo(0, 0);
    // 봉투가 다 사라질 때까지 스크롤을 잠가 둠 (밀던 손가락의 관성으로 아래까지 내려가지 않게)
    setTimeout(() => {
      window.scrollTo(0, 0); // 청첩장은 항상 맨 위(커버)부터 보이게
      document.body.classList.remove('locked');
      env.remove();
    }, 1900);
  };
  $('seal').addEventListener('click', openEnvelope);
  env.addEventListener('click', openEnvelope); // 봉투 아무 곳이나 눌러도 열림
  // 스크롤하려고 해도 열림 (봉투가 덮여 있는 동안엔 페이지가 실제로 스크롤되지 않으므로 동작을 감지)
  env.addEventListener('wheel', (e) => e.deltaY > 0 && openEnvelope(), { passive: true });
  let envTouchY = null;
  env.addEventListener('touchstart', (e) => (envTouchY = e.touches[0].clientY), { passive: true });
  env.addEventListener('touchmove', (e) => {
    e.preventDefault(); // 봉투를 미는 동안 뒤 페이지가 같이 스크롤되지 않게
    if (envTouchY !== null && envTouchY - e.touches[0].clientY > 20) openEnvelope();
  }, { passive: false });
  document.addEventListener('keydown', (e) => {
    if (['ArrowDown', 'PageDown', ' ', 'Enter'].includes(e.key)) openEnvelope();
  });

  // 스크롤 시 나타나기
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      }),
    { threshold: 0.15 }
  );
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
})();
