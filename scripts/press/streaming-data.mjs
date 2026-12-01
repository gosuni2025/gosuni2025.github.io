// Streaming and video guideline copy for streaming.html, in every site language.
// Edit here, then run `npm run press`. Policy set on 2026-12-01: open to everyone, no contact needed.

export const STREAM_LANGS = ['ko', 'ja', 'en', 'zh-CN', 'zh-TW', 'es'];

export const STREAM_LANG_LABEL = {
  ko: '한국어', ja: '日本語', en: 'English', 'zh-CN': '简体中文', 'zh-TW': '繁體中文', es: 'Español',
};

export const EFFECTIVE = '2026-12-01';

export const STREAMING = {
  pageTitle: {
    ko: '방송·영상 가이드라인',
    ja: '配信・動画投稿ガイドライン',
    en: 'Streaming & Video Guidelines',
    'zh-CN': '直播与视频投稿指南',
    'zh-TW': '直播與影片投稿指南',
    es: 'Guía para streaming y vídeos',
  },
  intro: {
    ko: 'Gosuni2025의 모든 게임은 누구나 자유롭게 방송하고 영상으로 올릴 수 있습니다. 개인이든 기업·사무소 소속이든 사전 연락이나 허가 신청은 필요 없습니다.',
    ja: 'Gosuni2025のすべてのゲームは、どなたでも自由に配信・動画投稿していただけます。個人の方も、企業・事務所に所属する方も、事前のご連絡や許諾申請は不要です。',
    en: 'Anyone may stream and post videos of every Gosuni2025 game. Whether you are an individual creator or part of a company or agency, you do not need to contact us or ask for permission first.',
    'zh-CN': 'Gosuni2025 的所有游戏，任何人都可以自由直播和投稿视频。无论是个人还是企业、经纪公司所属的主播，都无需事先联系或申请许可。',
    'zh-TW': 'Gosuni2025 的所有遊戲，任何人都可以自由直播與投稿影片。無論是個人或企業、經紀公司所屬的實況主，都不需要事先聯絡或申請許可。',
    es: 'Cualquier persona puede hacer streaming y publicar vídeos de todos los juegos de Gosuni2025. Tanto creadores independientes como quienes pertenecen a una empresa o agencia pueden hacerlo sin contactarnos ni pedir permiso previo.',
  },
  summaryTitle: {
    ko: '한눈에 보기', ja: 'ひと目でわかる早見表', en: 'At a glance', 'zh-CN': '一览', 'zh-TW': '一覽', es: 'Resumen',
  },
  ok: { ko: '가능', ja: 'OK', en: 'Yes', 'zh-CN': '可以', 'zh-TW': '可以', es: 'Sí' },
  no: { ko: '필요 없음', ja: '不要', en: 'Not needed', 'zh-CN': '不需要', 'zh-TW': '不需要', es: 'No es necesario' },
  summary: [
    {
      ok: true,
      label: {
        ko: '개인 방송·영상 투고', ja: '個人での配信・動画投稿', en: 'Streams and videos by individuals',
        'zh-CN': '个人直播与视频投稿', 'zh-TW': '個人直播與影片投稿', es: 'Streams y vídeos de creadores independientes',
      },
    },
    {
      ok: true,
      label: {
        ko: '기업·사무소 소속 방송(VTuber 포함)', ja: '企業・事務所所属の方の配信（VTuberを含む）', en: 'Creators signed to a company or agency (including VTubers)',
        'zh-CN': '企业、经纪公司所属主播（含 VTuber）', 'zh-TW': '企業、經紀公司所屬實況主（含 VTuber）', es: 'Creadores de empresas o agencias (incluidos VTubers)',
      },
    },
    {
      ok: true,
      label: {
        ko: '수익화(광고, 후원·슈퍼챗, 멤버십)', ja: '収益化（広告、投げ銭・スーパーチャット、メンバーシップ）', en: 'Monetization (ads, tips and Super Chats, memberships)',
        'zh-CN': '收益化（广告、打赏/超级留言、会员）', 'zh-TW': '營利（廣告、斗內/超級留言、會員）', es: 'Monetización (anuncios, donaciones y Super Chats, membresías)',
      },
    },
    {
      ok: true,
      label: {
        ko: '클립·쇼츠·하이라이트(제3자 편집 포함)', ja: '切り抜き・ショート動画（第三者による切り抜きを含む）', en: 'Clips, Shorts and highlights (including by third parties)',
        'zh-CN': '切片、短视频、精华（含第三方剪辑）', 'zh-TW': '精華剪輯、短影音（含第三方剪輯）', es: 'Clips, Shorts y resúmenes (también de terceros)',
      },
    },
    {
      ok: true,
      label: {
        ko: '엔딩까지 전체 플레이', ja: 'エンディングまでの全編プレイ', en: 'Full playthroughs, including endings',
        'zh-CN': '包括结局在内的完整流程', 'zh-TW': '包含結局的完整流程', es: 'Partidas completas, finales incluidos',
      },
    },
    {
      ok: true,
      label: {
        ko: '썸네일에 게임 화면·아이콘·로고 사용', ja: 'サムネイルへのゲーム画面・アイコン・ロゴの使用', en: 'Game footage, icons and logos in thumbnails',
        'zh-CN': '在封面中使用游戏画面、图标和标志', 'zh-TW': '在縮圖中使用遊戲畫面、圖示與標誌', es: 'Imágenes del juego, iconos y logotipos en miniaturas',
      },
    },
    {
      ok: false,
      label: {
        ko: '사전 연락·허가 신청', ja: '事前連絡・許諾申請', en: 'Contacting us or asking permission first',
        'zh-CN': '事先联系或申请许可', 'zh-TW': '事先聯絡或申請許可', es: 'Contactarnos o pedir permiso antes',
      },
    },
  ],
  sections: [
    {
      title: {
        ko: '대상 게임과 플랫폼', ja: '対象タイトルとプラットフォーム', en: 'Games and platforms',
        'zh-CN': '适用游戏与平台', 'zh-TW': '適用遊戲與平台', es: 'Juegos y plataformas',
      },
      items: [
        {
          ko: 'Gosuni2025가 개발·출시한 모든 게임이 대상입니다. 앞으로 나올 게임에도 같은 가이드라인이 적용됩니다.',
          ja: 'Gosuni2025が開発・配信するすべてのゲームが対象です。今後リリースするタイトルにも同じガイドラインを適用します。',
          en: 'These guidelines cover every game developed and published by Gosuni2025, including future releases.',
          'zh-CN': '适用于 Gosuni2025 开发并发行的所有游戏，今后推出的游戏也同样适用。',
          'zh-TW': '適用於 Gosuni2025 開發並發行的所有遊戲，今後推出的遊戲也同樣適用。',
          es: 'Esta guía se aplica a todos los juegos desarrollados y publicados por Gosuni2025, incluidos los futuros lanzamientos.',
        },
        {
          ko: 'YouTube, Twitch, 치지직, SOOP, 니코니코 동화, TikTok, X, 빌리빌리 등 플랫폼에 제한이 없습니다. 라이브 방송과 녹화 영상 모두 가능합니다.',
          ja: 'YouTube、Twitch、ニコニコ動画、TikTok、X、CHZZK、SOOP、bilibiliなど、プラットフォームの制限はありません。生配信・録画動画のどちらも可能です。',
          en: 'Any platform is fine, including YouTube, Twitch, TikTok, X, Niconico, CHZZK, SOOP and bilibili. Live streams and recorded videos are both welcome.',
          'zh-CN': 'YouTube、Twitch、bilibili、抖音/TikTok、X、niconico 等平台均不受限制。直播与录播视频皆可。',
          'zh-TW': 'YouTube、Twitch、bilibili、TikTok、X、niconico 等平台皆不受限制。直播與錄影影片皆可。',
          es: 'Puedes usar cualquier plataforma: YouTube, Twitch, TikTok, X, Kick, Niconico, bilibili y otras. Se permiten directos y vídeos grabados.',
        },
      ],
    },
    {
      title: {
        ko: '수익화', ja: '収益化', en: 'Monetization', 'zh-CN': '收益化', 'zh-TW': '營利', es: 'Monetización',
      },
      items: [
        {
          ko: '광고 수익, 후원(슈퍼챗·별풍선·치즈·비츠 등), 채널 멤버십과 구독 수익을 모두 받으셔도 됩니다.',
          ja: '広告収益、投げ銭（スーパーチャット・スーパーサンクス・ギフト等）、チャンネルメンバーシップやサブスクリプションによる収益化はすべて可能です。',
          en: 'Ad revenue, tips and donations (Super Chat, Bits, gifts and so on), channel memberships and subscriptions are all allowed.',
          'zh-CN': '广告收益、打赏（超级留言、礼物、充电等）、频道会员与订阅收益均可。',
          'zh-TW': '廣告收益、斗內（超級留言、Bits、禮物等）、頻道會員與訂閱收益皆可。',
          es: 'Puedes monetizar con anuncios, donaciones (Super Chat, Bits, regalos, etc.), membresías del canal y suscripciones.',
        },
        {
          ko: '다른 회사의 광고·협찬 방송에서 저희 게임을 플레이하셔도 됩니다. 다만 Gosuni2025와 공식 제휴나 협찬 관계인 것처럼 보이게 하지는 말아 주세요.',
          ja: '他社の案件・スポンサー付き配信の中で当社ゲームをプレイすることも可能です。ただし、Gosuni2025との公式な提携・協賛であるかのように見せる表現はお控えください。',
          en: 'You may play our games in streams sponsored by other companies. Please do not suggest that Gosuni2025 officially partners with or sponsors you.',
          'zh-CN': '也可以在其他公司的商单或赞助直播中游玩我们的游戏。但请勿让人误以为是与 Gosuni2025 的官方合作或赞助。',
          'zh-TW': '也可以在其他公司的業配或贊助直播中遊玩我們的遊戲。但請勿讓人誤以為是與 Gosuni2025 的官方合作或贊助。',
          es: 'Puedes jugar a nuestros juegos en emisiones patrocinadas por otras empresas, pero no des a entender que Gosuni2025 colabora oficialmente contigo o te patrocina.',
        },
      ],
    },
    {
      title: {
        ko: '클립과 스포일러', ja: '切り抜きとネタバレ', en: 'Clips and spoilers',
        'zh-CN': '切片与剧透', 'zh-TW': '精華剪輯與劇透', es: 'Clips y spoilers',
      },
      items: [
        {
          ko: '방송을 편집한 클립·쇼츠는 방송하신 분이든 제3자든 자유롭게 만들고 올리셔도 됩니다. 수익화도 가능합니다. 원 방송인의 규칙이 따로 있다면 그쪽을 따라 주세요.',
          ja: '配信を編集した切り抜き・ショート動画は、配信者ご本人・第三者を問わず自由に制作・投稿・収益化していただけます。元の配信者さまに独自のルールがある場合は、そちらに従ってください。',
          en: 'Anyone, not only the original streamer, may make, post and monetize clips and Shorts from streams. If the original creator has their own clipping rules, please follow those too.',
          'zh-CN': '无论是主播本人还是第三方，都可以自由制作、投稿并通过切片与短视频获得收益。若原主播另有切片规则，也请一并遵守。',
          'zh-TW': '無論是實況主本人或第三方，都可以自由製作、投稿精華剪輯與短影音並獲得收益。若原實況主另有剪輯規則，也請一併遵守。',
          es: 'Cualquiera, no solo quien hizo el directo, puede crear, publicar y monetizar clips y Shorts. Si el creador original tiene sus propias normas sobre clips, respétalas también.',
        },
        {
          ko: '엔딩과 숨은 요소를 포함해 공개하면 안 되는 구간은 없습니다. 제목이나 썸네일에 큰 스포일러를 넣을 때는 시청자를 위해 배려해 주시면 감사하겠습니다.',
          ja: 'エンディングや隠し要素を含め、公開を禁止する範囲はありません。タイトルやサムネイルに大きなネタバレを含める場合は、視聴者の方へのご配慮をいただけると幸いです。',
          en: 'Nothing is off limits, endings and secrets included. If a title or thumbnail gives away a big spoiler, a little care for your viewers is appreciated.',
          'zh-CN': '包括结局与隐藏要素在内，没有禁止公开的范围。若在标题或封面中包含重大剧透，还请为观众多加考虑。',
          'zh-TW': '包含結局與隱藏要素在內，沒有禁止公開的範圍。若在標題或縮圖中包含重大劇透，還請為觀眾多加考量。',
          es: 'No hay partes prohibidas, ni siquiera finales o secretos. Si un título o una miniatura revela algo importante, agradeceremos que lo tengas en cuenta por tus espectadores.',
        },
      ],
    },
    {
      title: {
        ko: '표기와 소재', ja: '表記と素材', en: 'Credits and assets',
        'zh-CN': '标注与素材', 'zh-TW': '標註與素材', es: 'Créditos y recursos',
      },
      items: [
        {
          ko: '표기는 필수가 아니지만, 설명란에 게임 이름과 스토어 링크를 적어 주시면 큰 도움이 됩니다. 예: 「흉성의 탑」 © Gosuni2025 https://gosuni.com/',
          ja: '表記は必須ではありませんが、概要欄にゲーム名とストアへのリンクを記載いただけると大変助かります。例：『凶星の塔』 © Gosuni2025 https://gosuni.com/',
          en: 'Credits are optional, but listing the game title and a store link in the description helps us a lot. Example: “Tower of Ill Stars” © Gosuni2025 https://gosuni.com/',
          'zh-CN': '标注并非必须，但若能在简介中写上游戏名称与商店链接，将对我们帮助很大。例：《凶星之塔》 © Gosuni2025 https://gosuni.com/',
          'zh-TW': '標註並非必要，但若能在說明欄寫上遊戲名稱與商店連結，將對我們幫助很大。例：《凶星之塔》 © Gosuni2025 https://gosuni.com/',
          es: 'Los créditos son opcionales, pero nos ayuda mucho que pongas el nombre del juego y un enlace a la tienda en la descripción. Ejemplo: «Tower of Ill Stars» © Gosuni2025 https://gosuni.com/',
        },
        {
          ko: '해시태그를 쓰신다면 #Gosuni2025 를 붙여 주시면 감사하겠습니다.',
          ja: 'ハッシュタグをお使いの場合は #Gosuni2025 を付けていただけると幸いです。',
          en: 'If you use hashtags, adding #Gosuni2025 is appreciated.',
          'zh-CN': '若使用话题标签，欢迎加上 #Gosuni2025。',
          'zh-TW': '若使用主題標籤，歡迎加上 #Gosuni2025。',
          es: 'Si usas hashtags, te agradeceremos que añadas #Gosuni2025.',
        },
        {
          ko: '썸네일·배너·오버레이에 게임 화면, 아이콘, 로고, 프레스킷 이미지를 쓰셔도 됩니다. 프레스킷에서 고해상도 이미지를 내려받을 수 있습니다.',
          ja: 'サムネイル・バナー・配信画面に、ゲーム画面、アイコン、ロゴ、プレスキットの画像を使用していただけます。高解像度の画像はプレスキットからダウンロードできます。',
          en: 'You may use gameplay footage, icons, logos and press kit images in thumbnails, banners and overlays. High-resolution files are in the press kit.',
          'zh-CN': '可以在封面、横幅和直播画面中使用游戏画面、图标、标志及媒体资料中的图片。高清图片可在媒体资料页下载。',
          'zh-TW': '可以在縮圖、橫幅與直播畫面中使用遊戲畫面、圖示、標誌及媒體資料中的圖片。高解析度圖片可在媒體資料頁下載。',
          es: 'Puedes usar imágenes del juego, iconos, logotipos y material del kit de prensa en miniaturas, banners y overlays. Los archivos en alta resolución están en el kit de prensa.',
        },
        {
          ko: '게임 속 BGM과 효과음이 나오는 상태로 방송하셔도 됩니다. 저작권 신고(Content ID 등)를 받으셨다면 메일로 알려 주세요. 해결을 도와드리겠습니다.',
          ja: 'ゲーム内のBGM・効果音が流れた状態での配信・投稿に問題はありません。万一、著作権の申し立て（Content IDなど）を受けた場合はメールでお知らせください。解決に向けて対応します。',
          en: 'Streaming with the in-game music and sound effects is fine. If you ever receive a copyright claim (Content ID or similar), email us and we will help resolve it.',
          'zh-CN': '可以在播放游戏内背景音乐和音效的状态下直播或投稿。若收到版权申诉（如 Content ID），请发邮件告知，我们会协助处理。',
          'zh-TW': '可以在播放遊戲內背景音樂與音效的狀態下直播或投稿。若收到版權申訴（如 Content ID），請來信告知，我們會協助處理。',
          es: 'Puedes emitir con la música y los efectos de sonido del juego. Si recibes una reclamación de derechos de autor (Content ID u otra), escríbenos y te ayudaremos a resolverla.',
        },
      ],
    },
    {
      title: {
        ko: '삼가 주실 것', ja: 'ご遠慮いただきたいこと', en: 'Please don’t',
        'zh-CN': '请勿', 'zh-TW': '請勿', es: 'Por favor, no',
      },
      items: [
        {
          ko: '불법 복제판, 치트, 데이터 변조를 사용하거나 그 방법을 알리는 방송',
          ja: '不正コピー版、チート、データ改ざんの使用や、その方法を広める配信',
          en: 'Use pirated copies, cheats or modified game data, or show people how to',
          'zh-CN': '使用盗版、外挂、篡改数据，或传播其方法的直播',
          'zh-TW': '使用盜版、外掛、竄改資料，或散布其方法的直播',
          es: 'Usar copias piratas, trucos o datos modificados, ni enseñar a hacerlo',
        },
        {
          ko: 'BGM·그림 등 게임 데이터를 추출해 그대로 재배포하는 것',
          ja: 'BGMや画像などのゲームデータを抽出し、そのまま再配布すること',
          en: 'Extract game files such as music or artwork and redistribute them as is',
          'zh-CN': '提取背景音乐、图片等游戏数据并直接二次分发',
          'zh-TW': '擷取背景音樂、圖片等遊戲資料並直接再散布',
          es: 'Extraer archivos del juego, como música o ilustraciones, y redistribuirlos tal cual',
        },
        {
          ko: '공식 계정이나 공식 방송처럼 보이게 하는 것',
          ja: '公式アカウントや公式配信であるかのように見せること',
          en: 'Present your channel or stream as official',
          'zh-CN': '冒充官方账号或官方直播',
          'zh-TW': '冒充官方帳號或官方直播',
          es: 'Hacer pasar tu canal o emisión por oficiales',
        },
        {
          ko: '법령이나 각 플랫폼 규약을 어기는 것, 다른 사람이나 게임을 부당하게 깎아내리려고 편집하는 것',
          ja: '法令や各プラットフォームの規約に違反すること、他者やゲームを不当に貶める目的での編集',
          en: 'Break the law or platform rules, or edit footage to unfairly disparage others or the games',
          'zh-CN': '违反法律或各平台规定，或为不当贬低他人或游戏而进行剪辑',
          'zh-TW': '違反法律或各平台規範，或為不當貶低他人或遊戲而進行剪輯',
          es: 'Incumplir la ley o las normas de la plataforma, o editar el material para desprestigiar injustamente a otras personas o a los juegos',
        },
      ],
    },
  ],
  revisions: {
    ko: `이 가이드라인은 바뀔 수 있습니다. 바뀌더라도 그 전에 올린 영상은 내리지 않으셔도 됩니다. 시행일: ${EFFECTIVE}`,
    ja: `本ガイドラインは変更される場合があります。変更前に公開された動画を取り下げていただく必要はありません。施行日：${EFFECTIVE}`,
    en: `These guidelines may change. Videos published before a change can stay up. Effective: ${EFFECTIVE}`,
    'zh-CN': `本指南可能会有所变更。变更前已发布的视频无需下架。施行日期：${EFFECTIVE}`,
    'zh-TW': `本指南可能會有所變更。變更前已發布的影片無需下架。施行日期：${EFFECTIVE}`,
    es: `Esta guía puede cambiar. Los vídeos publicados antes de un cambio pueden seguir publicados. Vigente desde: ${EFFECTIVE}`,
  },
  contactTitle: {
    ko: '문의', ja: 'お問い合わせ', en: 'Contact', 'zh-CN': '联系我们', 'zh-TW': '聯絡我們', es: 'Contacto',
  },
  gamesTitle: {
    ko: '대상 게임', ja: '対象タイトル', en: 'Covered games', 'zh-CN': '适用游戏', 'zh-TW': '適用遊戲', es: 'Juegos incluidos',
  },
  pressLink: {
    ko: '프레스킷 (스크린샷·아이콘)', ja: 'プレスキット（スクリーンショット・アイコン）', en: 'Press kit (screenshots and icons)',
    'zh-CN': '媒体资料（截图与图标）', 'zh-TW': '媒體資料（截圖與圖示）', es: 'Kit de prensa (capturas e iconos)',
  },
};
