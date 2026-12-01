// Generates press.html (all games), solitaire-press.html (single game) and
// public/assets/press/<slug>-press.zip bundles from press-data.mjs.
// Usage: npm run press
import { readFileSync, writeFileSync, mkdirSync, existsSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { GAMES, LANGS, STUDIO } from './press-data.mjs';
import { STREAMING, STREAM_LANGS, STREAM_LANG_LABEL } from './streaming-data.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const PUBLIC = join(ROOT, 'public');
const SITE = 'https://gosuni.com';

const UI = {
  pageTitle: { ko: 'Gosuni2025 프레스킷', en: 'Gosuni2025 Press Kit', ja: 'Gosuni2025 プレスキット' },
  intro: {
    ko: '보도와 리뷰에 쓰실 수 있는 게임 소개, 스토어 정보, 스크린샷과 아이콘을 모았습니다. 이미지는 자유롭게 사용하셔도 됩니다.',
    en: 'Game descriptions, store facts, screenshots and icons for coverage and reviews. All images on this page may be used freely in editorial content.',
    ja: '記事やレビューにご利用いただけるゲーム紹介、ストア情報、スクリーンショット、アイコンをまとめました。画像は報道・紹介目的で自由にご利用いただけます。',
  },
  studio: { ko: '스튜디오 정보', en: 'Studio fact sheet', ja: 'スタジオ情報' },
  studioBody: {
    ko: '고순이2025(Gosuni2025)는 2025년 12월 서울에서 사업자 등록한 1인 모바일 게임 개발사입니다. 짧고 또렷하게 즐길 수 있는 게임을 직접 기획·개발·운영하며, App Store, Google Play, 원스토어에 출시합니다.',
    en: 'Gosuni2025 is a solo mobile game studio registered in Seoul, South Korea in December 2025. It designs, builds and operates compact, focused games and publishes them on the App Store, Google Play and ONE Store.',
    ja: 'Gosuni2025（ゴスニ2025）は、2025年12月にソウルで事業者登録した個人のモバイルゲーム開発スタジオです。短く、くっきりと楽しめるゲームを自ら企画・開発・運営し、App Store、Google Play、ONE Storeで配信しています。',
  },
  developer: { ko: '개발·퍼블리싱', en: 'Developer & publisher', ja: '開発・パブリッシャー' },
  basedIn: { ko: '소재지', en: 'Based in', ja: '所在地' },
  basedInValue: { ko: '대한민국 서울', en: 'Seoul, South Korea', ja: '韓国・ソウル' },
  founded: { ko: '설립', en: 'Founded', ja: '設立' },
  releases: { ko: '출시작', en: 'Released games', ja: 'リリース作品' },
  releasesValue: { ko: `${GAMES.length}종`, en: `${GAMES.length} titles`, ja: `${GAMES.length}作品` },
  website: { ko: '웹사이트', en: 'Website', ja: 'ウェブサイト' },
  storePages: { ko: '스토어', en: 'Store pages', ja: 'ストア' },
  pressContact: { ko: '보도 문의', en: 'Press contact', ja: 'プレスお問い合わせ' },
  logos: { ko: '스튜디오 로고 내려받기 (.zip)', en: 'Download studio logos (.zip)', ja: 'スタジオロゴをダウンロード（.zip）' },
  games: { ko: '게임', en: 'Games', ja: 'ゲーム' },
  genre: { ko: '장르', en: 'Genre', ja: 'ジャンル' },
  platforms: { ko: '플랫폼', en: 'Platforms', ja: 'プラットフォーム' },
  price: { ko: '가격', en: 'Price', ja: '価格' },
  release: { ko: '첫 출시', en: 'First release', ja: '初回リリース' },
  languages: { ko: '지원 언어', en: 'Languages', ja: '対応言語' },
  download: { ko: '스크린샷·아이콘 내려받기 (.zip)', en: 'Download screenshots and icon (.zip)', ja: 'スクリーンショット・アイコンをダウンロード（.zip）' },
  officialPage: { ko: '공식 페이지', en: 'Official page', ja: '公式ページ' },
  screenshot: { ko: '스크린샷', en: 'Screenshot', ja: 'スクリーンショット' },
  icon: { ko: '앱 아이콘', en: 'App icon', ja: 'アプリアイコン' },
  contact: { ko: '보도 문의와 리뷰 코드', en: 'Press contact and review copies', ja: 'プレスお問い合わせ・レビュー用コード' },
  contactBody: {
    ko: '인터뷰, 추가 자료, 리뷰용 코드가 필요하시면 원하시는 게임과 스토어를 적어 이메일로 연락해 주세요.',
    en: 'For interviews, additional material or review copies, email us with the game and the store you prefer.',
    ja: 'インタビュー、追加素材、レビュー用コードをご希望の場合は、ゲーム名とご希望のストアを添えてメールでご連絡ください。',
  },
  allGames: { ko: '전체 프레스킷', en: 'All press kits', ja: 'プレスキット一覧' },
  home: { ko: '홈', en: 'Home', ja: 'ホーム' },
  langLabel: { ko: '언어', en: 'Language', ja: '言語' },
};

const LANG_LABEL = { ko: '한국어', en: 'English', ja: '日本語' };

// Languages rendered by t() and the page switcher; the streaming page switches this to six.
let ACTIVE = LANGS;
let ACTIVE_LABEL = LANG_LABEL;
const STORE_LABEL = { appStore: 'App Store', googlePlay: 'Google Play', oneStore: 'ONE Store' };

const esc = (v) => String(v)
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

// One element per language; CSS shows the one matching <html data-lang>.
function t(map, tag = 'span') {
  return ACTIVE.map((l) => `<${tag} lang="${l}" data-l="${l}">${esc(map[l] ?? map.en)}</${tag}>`).join('');
}

function imageSize(file) {
  const b = readFileSync(file);
  if (b[0] === 0x89 && b.toString('ascii', 1, 4) === 'PNG') return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
  if (b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP') {
    const kind = b.toString('ascii', 12, 16);
    if (kind === 'VP8X') return { w: 1 + b.readUIntLE(24, 3), h: 1 + b.readUIntLE(27, 3) };
    if (kind === 'VP8L') {
      const bits = b.readUInt32LE(21);
      return { w: (bits & 0x3fff) + 1, h: ((bits >> 14) & 0x3fff) + 1 };
    }
    return { w: b.readUInt16LE(26) & 0x3fff, h: b.readUInt16LE(28) & 0x3fff };
  }
  let i = 2; // JPEG: walk segments to the first SOFn marker
  while (i < b.length) {
    const marker = b[i + 1];
    const len = b.readUInt16BE(i + 2);
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
      return { h: b.readUInt16BE(i + 5), w: b.readUInt16BE(i + 7) };
    }
    i += 2 + len;
  }
  throw new Error(`Unknown image size: ${file}`);
}

function bundlePath(game) {
  return game.bundle ?? `/assets/press/${game.slug}-press.zip`;
}

function buildBundles() {
  const outDir = join(PUBLIC, 'assets/press');
  mkdirSync(outDir, { recursive: true });
  const zip = (target, cwd, files) => {
    if (existsSync(target)) rmSync(target);
    execFileSync('zip', ['-q', '-X', '-j', target, ...files.map((f) => join(cwd, f))]);
  };
  for (const game of GAMES) {
    if (game.bundle) continue; // hand-made bundle already published
    zip(join(PUBLIC, bundlePath(game)), join(PUBLIC, 'assets', game.dir), [game.icon, ...game.images]);
  }
  zip(join(outDir, 'gosuni2025-logos.zip'), join(PUBLIC, 'assets'), [
    'logo-transparent-white.png', 'logo-transparent-black.png', 'logo-white-bg.png',
  ]);
}

function figure(game, file, index) {
  const src = `/assets/${game.dir}/${file}`;
  const { w, h } = imageSize(join(PUBLIC, src));
  const caption = game.captions?.[file]
    ?? Object.fromEntries(LANGS.map((l) => [l, `${UI.screenshot[l]} ${index + 1}`]));
  return `<figure><a href="${src}"><img src="${src}" width="${w}" height="${h}" loading="lazy" alt="${esc(`${game.name.en} – ${caption.en}`)}"></a><figcaption>${t(caption)} <small>${w}×${h}</small></figcaption></figure>`;
}

function gameSection(game, headingTag = 'h2') {
  const icon = `/assets/${game.dir}/${game.icon}`;
  const { w, h } = imageSize(join(PUBLIC, icon));
  const storeLinks = Object.entries(game.stores)
    .map(([key, url]) => `<a class="store" href="${url}" target="_blank" rel="noopener">${STORE_LABEL[key]}</a>`).join('');
  const platforms = Object.keys(game.stores).map((k) => STORE_LABEL[k]).join(' · ');
  const facts = [
    [UI.genre, t(game.genre)],
    [UI.platforms, esc(platforms)],
    [UI.price, t(game.price)],
    [UI.release, typeof game.release === 'string' ? `<time datetime="${game.release}">${game.release}</time>` : t(game.release)],
    game.languages ? [UI.languages, t(game.languages)] : null,
  ].filter(Boolean).map(([k, v]) => `<div><dt>${t(k)}</dt><dd>${v}</dd></div>`).join('');
  const shots = game.images.map((f, i) => figure(game, f, i)).join('\n        ');
  const page = game.page ? `<a href="${game.page}">${t(UI.officialPage)} ↗</a>` : '';
  return `
    <section class="game" id="${game.slug}" aria-labelledby="${game.slug}-title">
      <header class="game-head">
        <a href="${icon}"><img class="game-icon" src="${icon}" width="${w}" height="${h}" alt="${esc(game.name.en)} ${UI.icon.en}"></a>
        <div>
          <${headingTag} id="${game.slug}-title">${t(game.name)}</${headingTag}>
          <p class="tagline">${t(game.tagline)}</p>
        </div>
      </header>
      <div class="game-grid">
        <div class="game-copy">${t(game.body, 'p')}</div>
        <dl class="facts">${facts}</dl>
      </div>
      <p class="actions"><a class="download" href="${bundlePath(game)}" download>${t(UI.download)}</a>${storeLinks}${page}</p>
      <div class="gallery">
        ${shots}
      </div>
    </section>`;
}

function studioSection() {
  const facts = [
    [UI.developer, 'Gosuni2025 (고순이2025)'],
    [UI.basedIn, t(UI.basedInValue)],
    [UI.founded, '<time datetime="2025-12-02">2025-12-02</time>'],
    [UI.releases, t(UI.releasesValue)],
    [UI.website, `<a href="${STUDIO.website}">gosuni.com</a>`],
    [UI.storePages, `<a href="${STUDIO.appStoreDeveloper}">App Store</a> · <a href="${STUDIO.googlePlayDeveloper}">Google Play</a> · <a href="${STUDIO.oneStoreSeller}">ONE Store</a>`],
    [UI.pressContact, `<a href="mailto:${STUDIO.email}">${STUDIO.email}</a>`],
  ].map(([k, v]) => `<div><dt>${t(k)}</dt><dd>${v}</dd></div>`).join('');
  return `
    <section class="studio" aria-labelledby="studio-title">
      <h2 id="studio-title">${t(UI.studio)}</h2>
      ${t(UI.studioBody, 'p')}
      <dl class="facts">${facts}</dl>
      <p class="actions"><a class="download" href="/assets/press/gosuni2025-logos.zip" download>${t(UI.logos)}</a></p>
    </section>`;
}

function contactSection() {
  return `
    <section class="contact" aria-labelledby="contact-title">
      <h2 id="contact-title">${t(UI.contact)}</h2>
      ${t(UI.contactBody, 'p')}
      <p><a href="mailto:${STUDIO.email}">${STUDIO.email}</a> · <a href="${STUDIO.youtube}">YouTube</a> · <a href="${STUDIO.x}">X</a></p>
    </section>`;
}

function page({ path, title, description, image, body }) {
  const switcher = ACTIVE.map((l) => `<button type="button" data-set-lang="${l}" lang="${l}">${ACTIVE_LABEL[l]}</button>`).join('');
  return `<!doctype html>
<html lang="en" data-lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${SITE}${path}">
  <link rel="icon" type="image/png" href="/assets/logo-white-bg.png">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Gosuni2025">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${SITE}${path}">
  <meta property="og:image" content="${SITE}${image}">
  <meta name="twitter:card" content="summary_large_image">
  <script>
    // Language: ?lang= → saved site language → browser language → English.
    (function () {
      var supported = ${JSON.stringify(ACTIVE)};
      var pick = function (v) {
        v = String(v || '').replace('_', '-');
        if (supported.indexOf(v) >= 0) return v;
        var base = v.toLowerCase().slice(0, 2);
        if (base === 'zh') {
          var zh = /-(hant|tw|hk|mo)/i.test(v) ? 'zh-TW' : 'zh-CN';
          return supported.indexOf(zh) >= 0 ? zh : null;
        }
        return supported.indexOf(base) >= 0 ? base : null;
      };
      var saved = null;
      try { saved = localStorage.getItem('gosuni2025.language'); } catch (e) {}
      var lang = pick(new URLSearchParams(location.search).get('lang')) || pick(saved) || pick(navigator.language) || 'en';
      document.documentElement.setAttribute('data-lang', lang);
      document.documentElement.lang = lang;
    })();
  </script>
  <link rel="stylesheet" href="/src/press.css">
</head>
<body>
  <header class="topbar">
    <a href="/" class="brand"><img src="/assets/logo-transparent-white.png" alt="Gosuni2025" height="32"></a>
    <nav class="langs" aria-label="Language">${switcher}</nav>
  </header>
  <main>
${body}
  </main>
  <footer>
    <p>© 2025–2026 Gosuni2025 · <a href="/">gosuni.com</a> · <a href="/press.html">${t(UI.allGames)}</a> · <a href="/streaming.html">${t(STREAMING.pageTitle)}</a></p>
  </footer>
  <script>
    document.querySelectorAll('[data-set-lang]').forEach(function (button) {
      button.addEventListener('click', function () {
        var lang = button.getAttribute('data-set-lang');
        document.documentElement.setAttribute('data-lang', lang);
        document.documentElement.lang = lang;
        try { localStorage.setItem('gosuni2025.language', lang); } catch (e) {}
        var url = new URL(location.href);
        url.searchParams.set('lang', lang);
        history.replaceState(null, '', url);
      });
    });
  </script>
</body>
</html>
`;
}

function buildPressIndex() {
  const index = GAMES.map((g) => {
    const icon = `/assets/${g.dir}/${g.icon}`;
    return `<li><a href="#${g.slug}"><img src="${icon}" width="64" height="64" alt="" loading="lazy">${t(g.name)}</a></li>`;
  }).join('\n        ');
  const body = `
    <section class="hero">
      <p class="kicker">Gosuni2025</p>
      <h1>${t(UI.pageTitle)}</h1>
      ${t(UI.intro, 'p')}
    </section>
${studioSection()}
    <section class="game-index" aria-labelledby="games-title">
      <h2 id="games-title">${t(UI.games)}</h2>
      <ul>
        ${index}
      </ul>
    </section>
${GAMES.map((g) => gameSection(g)).join('\n')}
${contactSection()}`;
  return page({
    path: '/press.html',
    title: 'Press Kit | Gosuni2025',
    description: 'Press kit for Gosuni2025 games: fact sheets, store links, screenshots and icons in Korean, English and Japanese.',
    image: '/assets/tower-of-ill-stars/screenshot-1.jpg',
    body,
  });
}

function buildSinglePress(slug, path) {
  const game = GAMES.find((g) => g.slug === slug);
  const body = `
    <p class="crumb"><a href="/press.html">← ${t(UI.allGames)}</a></p>
${gameSection(game, 'h1')}
${contactSection()}`;
  return page({
    path,
    title: `${game.name.en} | Gosuni2025 Press Kit`,
    description: `Press kit for ${game.name.en}: description, store facts, screenshots and icon in Korean, English and Japanese.`,
    image: `/assets/${game.dir}/${game.images[0]}`,
    body,
  });
}

function buildStreaming() {
  ACTIVE = STREAM_LANGS;
  ACTIVE_LABEL = STREAM_LANG_LABEL;
  const S = STREAMING;
  const rows = S.summary.map((r) => `<li class="${r.ok ? 'yes' : 'none'}"><span class="mark" aria-hidden="true">${r.ok ? '○' : '—'}</span><span class="label">${t(r.label)}</span><strong>${t(r.ok ? S.ok : S.no)}</strong></li>`).join('\n        ');
  const sections = S.sections.map((sec, i) => `
    <section class="guide" aria-labelledby="guide-${i}">
      <h2 id="guide-${i}">${t(sec.title)}</h2>
      <ul>
        ${sec.items.map((it) => `<li>${t(it)}</li>`).join('\n        ')}
      </ul>
    </section>`).join('\n');
  const games = GAMES.map((g) => `<li><a href="/press.html#${g.slug}"><img src="/assets/${g.dir}/${g.icon}" width="48" height="48" alt="" loading="lazy">${t(g.name)}</a></li>`).join('\n        ');
  const body = `
    <section class="hero">
      <p class="kicker">Gosuni2025</p>
      <h1>${t(S.pageTitle)}</h1>
      ${t(S.intro, 'p')}
    </section>
    <section class="summary" aria-labelledby="summary-title">
      <h2 id="summary-title">${t(S.summaryTitle)}</h2>
      <ul class="checklist">
        ${rows}
      </ul>
    </section>
${sections}
    <section class="game-index" aria-labelledby="games-title">
      <h2 id="games-title">${t(S.gamesTitle)}</h2>
      <ul>
        ${games}
      </ul>
      <p class="actions"><a class="download" href="/press.html">${t(S.pressLink)}</a></p>
    </section>
    <section class="contact" aria-labelledby="contact-title">
      <h2 id="contact-title">${t(S.contactTitle)}</h2>
      <p><a href="mailto:${STUDIO.email}">${STUDIO.email}</a> · <a href="${STUDIO.x}">X @gosuni2025</a> · <a href="${STUDIO.youtube}">YouTube</a></p>
      ${t(S.revisions, 'p')}
    </section>`;
  const html = page({
    path: '/streaming.html',
    title: 'Streaming & Video Guidelines | 配信・動画投稿ガイドライン | Gosuni2025',
    description: 'Anyone may stream, clip and monetize videos of Gosuni2025 games. No permission needed for individuals or agency-affiliated creators.',
    image: '/assets/tower-of-ill-stars/screenshot-1.jpg',
    body,
  });
  ACTIVE = LANGS;
  ACTIVE_LABEL = LANG_LABEL;
  return html;
}

buildBundles();
writeFileSync(join(ROOT, 'press.html'), buildPressIndex());
writeFileSync(join(ROOT, 'solitaire-press.html'), buildSinglePress('solitaire-masquerade', '/solitaire-press.html'));
writeFileSync(join(ROOT, 'streaming.html'), buildStreaming());
console.log('press.html, solitaire-press.html, streaming.html and bundles written');
