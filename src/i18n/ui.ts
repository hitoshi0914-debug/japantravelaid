import type { Localized } from './locales';

// 画面の決まり文句。ja は「店員に見せる」ときにだけ使う。
export const ui = {
  // トップの説明。サイトの中心は「日本人スタッフに見せる指差しカード」（2026-10-09）。
  siteTagline: {
    en: 'Point-and-show cards for travelers in Japan: tap what you need, then show the big Japanese card to staff at drugstores, restaurants, stations, taxis and more. Works offline.',
    ja: '訪日旅行者のための指差しカード。必要なことをタップして、大きな日本語のカードをドラッグストア・飲食店・駅・タクシーなどの人に見せるだけ。オフラインでも使えます。',
    'zh-tw': '給訪日旅客的指示卡：點選需要的項目，把大字日文卡片給藥妝店、餐廳、車站、計程車等的人看就好。離線也能使用。',
    'zh-cn': '给访日游客的指示卡：点选需要的项目，把大字日文卡片给药妆店、餐厅、车站、出租车等的人看就行。离线也能使用。',
    ko: '일본 여행자를 위한 손가락 카드: 필요한 것을 누르고, 큰 일본어 카드를 드러그스토어 · 음식점 · 역 · 택시 등에서 보여주기만 하면 돼요. 오프라인에서도 쓸 수 있어요.',
    de: 'Zeigekarten für Japan-Reisende: Tippen Sie an, was Sie brauchen, und zeigen Sie die große japanische Karte dem Personal in Drogerie, Restaurant, Bahnhof, Taxi und mehr. Funktioniert auch offline.',
    fr: "Des cartes à montrer pour voyager au Japon : touchez ce dont vous avez besoin, puis montrez la grande carte en japonais au personnel de la pharmacie, du restaurant, de la gare, du taxi, etc. Fonctionne hors ligne.",
    it: 'Schede da mostrare per chi viaggia in Giappone: tocca ciò che ti serve e mostra la grande scheda in giapponese al personale di farmacia, ristorante, stazione, taxi e altro. Funziona anche offline.',
    es: 'Tarjetas para mostrar al viajar por Japón: toca lo que necesitas y enseña la tarjeta grande en japonés al personal de la farmacia, el restaurante, la estación, el taxi y más. Funciona sin conexión.',
  },
  tagline: {
    en: 'Point, show, and get help at Japanese drugstores and hospitals.',
    ja: '日本のドラッグストアや病院で、指差しで伝えるためのツールです。', 'zh-tw': '在日本的藥妝店和醫院，用手指點選就能溝通的工具。', 'zh-cn': '在日本的药妆店和医院，用手指点选就能沟通的工具。', ko: '일본 드러그스토어와 병원에서 손가락으로 가리켜 소통하는 도구입니다.', de: 'Zeigen, vorzeigen und Hilfe bekommen – in japanischen Drogerien und Krankenhäusern.', fr: 'Montrez du doigt, faites voir et obtenez de l\'aide dans les pharmacies et hôpitaux japonais.', it: 'Indica, mostra e fatti aiutare nelle farmacie e negli ospedali giapponesi.', es: 'Señala, muestra y consigue ayuda en farmacias y hospitales de Japón.'
  },
  emergencyAmbulance: { en: 'Ambulance / Fire', ja: '救急車・消防', 'zh-tw': '救護車・消防', 'zh-cn': '救护车・消防', ko: '구급차・소방', de: 'Rettungsdienst / Feuerwehr', fr: 'Ambulance / Pompiers', it: 'Ambulanza / Vigili del fuoco', es: 'Ambulancia / Bomberos' },
  emergencyAdvice: { en: 'Should I go to hospital?', ja: '救急安心センター', 'zh-tw': '該去醫院嗎？', 'zh-cn': '该去医院吗？', ko: '병원에 가야 할까요?', de: 'Muss ich ins Krankenhaus?', fr: 'Dois-je aller à l\'hôpital ?', it: 'Devo andare in ospedale?', es: '¿Debo ir al hospital?' },
  disclaimerShort: {
    en: 'Not medical advice. This tool only helps you talk to a pharmacist. Always follow the pharmacist or doctor and the package insert.',
    ja: 'このツールは医療行為・診断・薬の推奨を行うものではありません。購入・服用は必ず薬剤師または医師にご相談ください。', 'zh-tw': '本工具不提供醫療建議，只協助您與藥劑師溝通。請務必遵從藥劑師或醫師的指示及說明書。', 'zh-cn': '本工具不提供医疗建议，只协助您与药剂师沟通。请务必遵从药剂师或医生的指示及说明书。', ko: '의료 조언이 아닙니다. 약사와의 대화를 돕는 도구일 뿐입니다. 반드시 약사·의사의 지시와 첨부 문서를 따르세요.', de: 'Keine medizinische Beratung. Dieses Tool hilft Ihnen nur, sich mit dem Apotheker zu verständigen. Befolgen Sie immer die Anweisungen von Apotheker oder Arzt und die Packungsbeilage.', fr: 'Ceci n\'est pas un avis médical. Cet outil vous aide seulement à communiquer avec un pharmacien. Suivez toujours les indications du pharmacien ou du médecin et la notice.', it: 'Non è un consiglio medico. Questo strumento ti aiuta solo a comunicare con il farmacista. Segui sempre le indicazioni del farmacista o del medico e il foglietto illustrativo.', es: 'No es consejo médico. Esta herramienta solo te ayuda a hablar con el farmacéutico. Sigue siempre las indicaciones del farmacéutico o del médico y el prospecto.'
  },
  back: { en: 'Back', ja: '戻る', 'zh-tw': '返回', 'zh-cn': '返回', ko: '뒤로', de: 'Zurück', fr: 'Retour', it: 'Indietro', es: 'Volver' },
  home: { en: 'Home', ja: 'ホーム', 'zh-tw': '首頁', 'zh-cn': '首页', ko: '홈', de: 'Start', fr: 'Accueil', it: 'Home', es: 'Inicio' },
  about: { en: 'About & disclaimer', ja: '運営者情報・免責事項', 'zh-tw': '關於本站・免責聲明', 'zh-cn': '关于本站・免责声明', ko: '사이트 소개・면책 사항', de: 'Über uns & Haftungsausschluss', fr: 'À propos et avertissement', it: 'Chi siamo e avvertenze', es: 'Acerca de y aviso legal' },
  contact: { en: 'Contact', ja: 'お問い合わせ', 'zh-tw': '聯絡我們', 'zh-cn': '联系我们', ko: '문의하기', de: 'Kontakt', fr: 'Contact', it: 'Contatti', es: 'Contacto' },
  privacy: { en: 'Privacy policy', ja: 'プライバシーポリシー', 'zh-tw': '隱私權政策', 'zh-cn': '隐私政策', ko: '개인정보 처리방침', de: 'Datenschutzerklärung', fr: 'Politique de confidentialité', it: 'Informativa sulla privacy', es: 'Política de privacidad' },
  consentText: {
    en: 'We use cookies to measure how this site is used.',
    ja: 'サイトの利用状況を把握するために Cookie を使用します。', 'zh-tw': '我們使用 Cookie 來了解網站的使用情況。', 'zh-cn': '我们使用 Cookie 来了解网站的使用情况。', ko: '사이트 이용 현황을 파악하기 위해 쿠키를 사용합니다.', de: 'Wir verwenden Cookies, um zu messen, wie diese Website genutzt wird.', fr: 'Nous utilisons des cookies pour mesurer l\'utilisation de ce site.', it: 'Usiamo i cookie per misurare come viene utilizzato questo sito.', es: 'Usamos cookies para medir cómo se utiliza este sitio.'
  },
  consentTextAds: {
    en: 'We use cookies to measure how this site is used and to show ads.',
    ja: 'サイトの利用状況の把握と広告の表示のために Cookie を使用します。', 'zh-tw': '我們使用 Cookie 來了解網站的使用情況並顯示廣告。', 'zh-cn': '我们使用 Cookie 来了解网站的使用情况并显示广告。', ko: '사이트 이용 현황 파악과 광고 표시를 위해 쿠키를 사용합니다.', de: 'Wir verwenden Cookies, um zu messen, wie diese Website genutzt wird, und um Werbung anzuzeigen.', fr: 'Nous utilisons des cookies pour mesurer l\'utilisation de ce site et pour afficher des publicités.', it: 'Usiamo i cookie per misurare come viene utilizzato questo sito e per mostrare annunci.', es: 'Usamos cookies para medir cómo se utiliza este sitio y para mostrar anuncios.'
  },
  consentAccept: { en: 'Accept', ja: '同意する', 'zh-tw': '同意', 'zh-cn': '同意', ko: '동의', de: 'Akzeptieren', fr: 'Accepter', it: 'Accetta', es: 'Aceptar' },
  consentDecline: { en: 'Decline', ja: '拒否する', 'zh-tw': '拒絕', 'zh-cn': '拒绝', ko: '거부', de: 'Ablehnen', fr: 'Refuser', it: 'Rifiuta', es: 'Rechazar' },
  // 市販薬ガイドの指差しカード
  pointToAnswer: { en: 'Pharmacist: point to answer', ja: '薬剤師の方：指差しでお答えください', 'zh-tw': '藥劑師：請用手指點選回答', 'zh-cn': '药剂师：请用手指点选回答', ko: '약사: 손가락으로 가리켜 답해 주세요', de: 'Apotheker: Bitte auf die Antwort zeigen', fr: 'Pharmacien : montrez la réponse du doigt', it: 'Farmacista: indichi la risposta', es: 'Farmacéutico: señale la respuesta' },
  allQuestions: { en: 'All questions', ja: '質問一覧', 'zh-tw': '所有問題', 'zh-cn': '所有问题', ko: '질문 목록', de: 'Alle Fragen', fr: 'Toutes les questions', it: 'Tutte le domande', es: 'Todas las preguntas' },
  required: { en: 'required', ja: '必須', 'zh-tw': '必選', 'zh-cn': '必选', ko: '필수', de: 'Pflicht', fr: 'obligatoire', it: 'obbligatorio', es: 'obligatorio' },
  clear: { en: 'Clear', ja: 'クリア', 'zh-tw': '清除', 'zh-cn': '清除', ko: '지우기', de: 'Zurücksetzen', fr: 'Effacer', it: 'Cancella', es: 'Borrar' },
  showCard: { en: 'Show card', ja: 'カードを表示', 'zh-tw': '顯示卡片', 'zh-cn': '显示卡片', ko: '카드 보기', de: 'Karte zeigen', fr: 'Afficher la carte', it: 'Mostra la scheda', es: 'Mostrar tarjeta' },
  pickSymptom: { en: 'Pick at least one symptom', ja: '症状を1つ以上選んでください', 'zh-tw': '請至少選擇一個症狀', 'zh-cn': '请至少选择一个症状', ko: '증상을 하나 이상 고르세요', de: 'Wählen Sie mindestens ein Symptom', fr: 'Choisissez au moins un symptôme', it: 'Scegli almeno un sintomo', es: 'Elige al menos un síntoma' },
  closeCard: { en: 'Close card', ja: 'カードを閉じる', 'zh-tw': '關閉卡片', 'zh-cn': '关闭卡片', ko: '카드 닫기', de: 'Karte schließen', fr: 'Fermer la carte', it: 'Chiudi la scheda', es: 'Cerrar tarjeta' },
  getApp: { en: 'Get the app', ja: 'アプリをダウンロード', 'zh-tw': '下載 App', 'zh-cn': '下载 App', ko: '앱 다운로드', de: 'App herunterladen', fr: "Télécharger l'app", it: "Scarica l'app", es: 'Descarga la app' },
  donate: { en: 'Support us with a coffee', ja: 'コーヒー1杯で応援する', 'zh-tw': '請我們喝杯咖啡', 'zh-cn': '请我们喝杯咖啡', ko: '커피 한 잔으로 응원하기', de: 'Mit einem Kaffee unterstützen', fr: 'Nous offrir un café', it: 'Offrici un caffè', es: 'Invítanos a un café' },
  donateNote: {
    en: 'These tools are free. If they helped you, a small tip keeps them running.',
    ja: 'このツールは無料です。役に立ったら、少しの応援が運営の支えになります。',
    'zh-tw': '這些工具都是免費的。如果對您有幫助，小小的支持能讓我們持續經營。',
    'zh-cn': '这些工具都是免费的。如果对您有帮助，小小的支持能让我们持续运营。',
    ko: '이 도구들은 무료입니다. 도움이 되셨다면 작은 응원이 운영에 힘이 됩니다.',
    de: 'Diese Tools sind kostenlos. Wenn sie Ihnen geholfen haben, hilft ein kleiner Beitrag, sie weiter zu betreiben.',
    fr: "Ces outils sont gratuits. S'ils vous ont aidé, un petit geste nous aide à les faire vivre.",
    it: 'Questi strumenti sono gratuiti. Se ti sono stati utili, un piccolo contributo ci aiuta a mantenerli.',
    es: 'Estas herramientas son gratuitas. Si te han ayudado, un pequeño aporte nos ayuda a mantenerlas.',
  },
  groupHealth: { en: 'Health & emergency', ja: '医療・救急', 'zh-tw': '醫療・急救', 'zh-cn': '医疗・急救', ko: '의료・응급', de: 'Gesundheit & Notfall', fr: 'Santé & urgences', it: 'Salute ed emergenze', es: 'Salud y urgencias' },
  // トップの title・h1（2026-11-18 ユーザーの SEO 改善リスト: 「何のサイトか」を title と h1 で伝える）
  topTitle: { en: 'Point-and-Show Cards for Travelers in Japan | Drugstore, Hospital, Taxi', ja: '訪日外国人のための指差しカード｜薬局・病院・タクシーで見せるだけ', 'zh-tw': '訪日旅客指示卡｜在藥局・醫院・計程車只要出示就好', 'zh-cn': '访日游客指示卡｜在药店・医院・出租车只要出示就行', ko: '일본 여행자를 위한 손가락 카드｜약국・병원・택시에서 보여주기만', de: 'Zeigekarten für Japan-Reisende | Apotheke, Klinik, Taxi', fr: 'Cartes à montrer pour voyager au Japon | Pharmacie, hôpital, taxi', it: 'Schede da mostrare per viaggiare in Giappone | Farmacia, ospedale, taxi', es: 'Tarjetas para mostrar en Japón | Farmacia, hospital, taxi' },
  topH1: { en: 'No common language? Just show it.', ja: '言葉が通じなくても、見せれば伝わる。', 'zh-tw': '語言不通，給對方看就懂。', 'zh-cn': '语言不通，给对方看就懂。', ko: '말이 안 통해도, 보여주면 통해요.', de: 'Keine gemeinsame Sprache? Einfach zeigen.', fr: 'Pas de langue commune ? Montrez, tout simplement.', it: 'Nessuna lingua in comune? Basta mostrarla.', es: '¿No habla japonés? Solo muéstrela.' },
  healthNote: { en: 'These cards only help you communicate. If symptoms are serious, call 119 without hesitation.', ja: 'このカードは意思伝達の補助です。症状が重いときはためらわず119へ。', 'zh-tw': '這些卡片只是溝通的輔助。症狀嚴重時請立即撥打119。', 'zh-cn': '这些卡片只是沟通的辅助。症状严重时请立即拨打119。', ko: '이 카드는 의사 전달을 돕는 도구예요. 증상이 심하면 망설이지 말고 119로.', de: 'Die Karten helfen nur bei der Verständigung. Bei schweren Beschwerden sofort 119 anrufen.', fr: 'Ces cartes aident seulement à communiquer. En cas de symptômes graves, appelez le 119 sans attendre.', it: 'Queste schede aiutano solo a comunicare. Se i sintomi sono gravi, chiama subito il 119.', es: 'Estas tarjetas solo ayudan a comunicarse. Si los síntomas son graves, llame al 119 sin dudar.' },
  groupSearch: { en: 'Find nearby', ja: '探す', 'zh-tw': '尋找附近', 'zh-cn': '查找附近', ko: '주변 찾기', de: 'In der Nähe finden', fr: 'Trouver à proximité', it: 'Trova vicino', es: 'Buscar cerca' },
  howToUse: { en: 'How to use this site', ja: 'このサイトの使い方', 'zh-tw': '本網站的使用方法', 'zh-cn': '本网站的使用方法', ko: '이 사이트 사용법', de: 'So nutzen Sie diese Seite', fr: 'Comment utiliser ce site', it: 'Come usare questo sito', es: 'Cómo usar este sitio' },
  tryCard: { en: 'Try a card', ja: 'カードを使ってみる', ko: '카드 써 보기', 'zh-tw': '試用卡片', 'zh-cn': '试用卡片', de: 'Karte ausprobieren', fr: 'Essayer une carte', it: 'Prova una scheda', es: 'Probar una tarjeta' },
  groupDaily: { en: 'Everyday & getting around', ja: '飲食・美容・交通', 'zh-tw': '餐飲・美髮・交通', 'zh-cn': '餐饮・美发・交通', ko: '음식・미용・교통', de: 'Alltag & unterwegs', fr: 'Au quotidien & déplacements', it: 'Vita quotidiana e spostamenti', es: 'Día a día y transporte' },
  readAloud: { en: 'Read aloud', ja: '読み上げ', 'zh-tw': '朗讀', 'zh-cn': '朗读', ko: '읽어 주기', de: 'Vorlesen', fr: 'Lire à voix haute', it: 'Leggi ad alta voce', es: 'Leer en voz alta' },
  stopReading: { en: 'Stop', ja: '停止', 'zh-tw': '停止', 'zh-cn': '停止', ko: '정지', de: 'Stopp', fr: 'Arrêter', it: 'Ferma', es: 'Detener' },
  advice7119: { en: 'What is #7119?', ja: '#7119とは', 'zh-tw': '#7119 是什麼？', 'zh-cn': '#7119 是什么？', ko: '#7119란?', de: 'Was ist #7119?', fr: 'Qu’est-ce que le #7119 ?', it: 'Cos’è il #7119?', es: '¿Qué es el #7119?' },
  notLifeThreatening: { en: 'For when it is NOT life-threatening. In an emergency, call 119.', ja: '命に関わらないときの相談窓口です。緊急のときは119へ。', 'zh-tw': '用於「沒有生命危險」時的諮詢。緊急時請撥119。', 'zh-cn': '用于“没有生命危险”时的咨询。紧急时请拨119。', ko: '생명이 위급하지 않을 때의 상담 창구입니다. 위급하면 119로.', de: 'Für Fälle, die NICHT lebensbedrohlich sind. Im Notfall 119 anrufen.', fr: 'Pour les cas qui ne mettent PAS la vie en danger. En urgence, appelez le 119.', it: 'Per i casi NON pericolosi per la vita. In emergenza chiama il 119.', es: 'Para casos que NO ponen en peligro la vida. En una emergencia, llame al 119.' },
  language: { en: 'Language', ja: '言語', 'zh-tw': '語言', 'zh-cn': '语言', ko: '언어', de: 'Sprache', fr: 'Langue', it: 'Lingua', es: 'Idioma' },
} satisfies Record<string, Localized>;
