import type { CardChoice, CardGroup, StaffPhrase } from '../components/card/types';
import type { Localized } from '../i18n/locales';

// 指差しカード（温泉・銭湯の受付で見せる）の文言データ。カードの画面は共通（src/components/card/）。
// タトゥー・タオル・貸切風呂・入り方など。持病については申告だけで、入浴の可否の助言はしない。

/** 訳を locales.ts と同じ並び（en, ja, ko, zh-tw, zh-cn, de, fr, it, es）で書くための短縮形。 */
const t = (en: string, ja: string, ko: string, zhTw: string, zhCn: string, de: string, fr: string, it: string, es: string): Localized => ({
  en, ja, ko, 'zh-tw': zhTw, 'zh-cn': zhCn, de, fr, it, es,
});
// pictogram は画面に出さない（はい・いいえの ○× だけ使う）
const c = (id: string, label: Localized): CardChoice => ({ id, pictogram: '', label });

export const onsenGroups: CardGroup[] = [
  {
    id: 'about', single: false,
    title: t('About me', '私について', '저에 대해', '關於我', '关于我', 'Über mich', 'À propos de moi', 'Su di me', 'Sobre mí'),
    cardHeading: '私について',
    choices: [
      c('tattoo', t('I have a tattoo', 'タトゥー（入れ墨）があります', '문신이 있어요', '我有刺青', '我有纹身', 'Ich habe ein Tattoo', 'J’ai un tatouage', 'Ho un tatuaggio', 'Tengo un tatuaje')),
      c('first', t('It’s my first time at an onsen / sento', '温泉・銭湯は初めてです', '온천 · 목욕탕은 처음이에요', '第一次來溫泉・澡堂', '第一次来温泉・澡堂', 'Ich bin zum ersten Mal in einem Onsen / Sento', 'C’est ma première fois dans un onsen / sento', 'È la mia prima volta in un onsen / sento', 'Es mi primera vez en un onsen / sento')),
      c('child', t('I’m with a child', '子どもと一緒です', '아이와 함께예요', '我帶著小孩', '我带着孩子', 'Ich bin mit einem Kind hier', 'Je suis avec un enfant', 'Sono con un bambino', 'Vengo con un niño')),
      c('no-towel', t('I didn’t bring a towel', 'タオルを持っていません', '수건이 없어요', '我沒帶毛巾', '我没带毛巾', 'Ich habe kein Handtuch dabei', 'Je n’ai pas de serviette', 'Non ho l’asciugamano', 'No traigo toalla')),
    ],
  },
  {
    id: 'ask', single: false,
    title: t('I’d like to ask', '聞きたいこと', '묻고 싶은 것', '想詢問', '想询问', 'Ich möchte fragen', 'Je voudrais demander', 'Vorrei chiedere', 'Quisiera preguntar'),
    cardHeading: 'お尋ね',
    choices: [
      c('tattoo-ok', t('Is it OK to enter with a tattoo?', 'タトゥーがあっても入れますか？', '문신이 있어도 들어갈 수 있나요?', '有刺青可以進去嗎？', '有纹身可以进去吗？', 'Darf ich mit Tattoo hinein?', 'Puis-je entrer avec un tatouage ?', 'Posso entrare con un tatuaggio?', '¿Puedo entrar con un tatuaje?')),
      c('cover', t('Is it OK if I cover it with a sticker?', 'シールで隠せば入れますか？', '스티커로 가리면 들어갈 수 있나요?', '用貼紙遮住可以嗎？', '用贴纸遮住可以吗？', 'Geht es, wenn ich es mit einem Pflaster abdecke?', 'Est-ce possible si je le couvre avec un autocollant ?', 'Va bene se lo copro con un adesivo?', '¿Vale si lo tapo con una pegatina?')),
      c('towel', t('Can I rent or buy a towel?', 'タオルを借りる・買うことはできますか？', '수건을 빌리거나 살 수 있나요?', '可以租或買毛巾嗎？', '可以租或买毛巾吗？', 'Kann ich ein Handtuch leihen oder kaufen?', 'Puis-je louer ou acheter une serviette ?', 'Posso noleggiare o comprare un asciugamano?', '¿Puedo alquilar o comprar una toalla?')),
      c('private', t('Is there a private bath?', '貸切風呂はありますか？', '전세 탕(프라이빗 욕실)이 있나요?', '有包租浴池嗎？', '有包场浴池吗？', 'Gibt es ein privates Bad?', 'Y a-t-il un bain privé ?', 'C’è un bagno privato?', '¿Hay un baño privado?')),
      c('how', t('Please show me how to use the bath', '入り方を教えてください', '이용 방법을 알려 주세요', '請告訴我怎麼泡', '请告诉我怎么泡', 'Bitte zeigen Sie mir, wie man badet', 'Pouvez-vous m’expliquer comment faire ?', 'Mi spiega come si usa il bagno?', 'Enséñeme cómo se usa el baño')),
      c('locker', t('Where are the lockers?', 'ロッカーはどこですか？', '사물함은 어디예요?', '置物櫃在哪裡？', '储物柜在哪里？', 'Wo sind die Schließfächer?', 'Où sont les casiers ?', 'Dove sono gli armadietti?', '¿Dónde están las taquillas?')),
      c('hours', t('What time do you close?', '何時まで開いていますか？', '몇 시까지 해요?', '營業到幾點？', '营业到几点？', 'Bis wann haben Sie geöffnet?', 'Jusqu’à quelle heure est-ce ouvert ?', 'Fino a che ora siete aperti?', '¿Hasta qué hora abren?')),
    ],
  },
];

export const onsenIntro: Localized = t(
  'I don’t speak Japanese.\nI’d like to use the bath. Please see below.',
  '日本語が話せません。\nお風呂を利用したいです。下をご覧ください。',
  '일본어를 못 합니다.\n목욕을 하고 싶어요. 아래를 봐 주세요.',
  '我不會說日語。\n我想泡澡，請看下面。',
  '我不会说日语。\n我想泡澡，请看下面。',
  'Ich spreche kein Japanisch.\nIch möchte baden. Bitte sehen Sie unten.',
  'Je ne parle pas japonais.\nJe voudrais prendre un bain. Voir ci-dessous.',
  'Non parlo giapponese.\nVorrei fare il bagno. Veda qui sotto.',
  'No hablo japonés.\nQuisiera usar el baño. Vea abajo.',
);

export const onsenCardTitle = '受付の方へ';

export const onsenAnswerHeading: Localized = t(
  'Staff: point to answer', '受付の方：指差しでお答えください', '직원분: 손가락으로 가리켜 답해 주세요', '工作人員：請用手指點選回答', '工作人员：请用手指点选回答',
  'Personal: Bitte auf die Antwort zeigen', 'Personnel : montrez la réponse du doigt', 'Personale: indichi la risposta', 'Personal: señale la respuesta',
);

export const onsenQuickHeading: Localized = t(
  'Tap to ask', '聞きたいこと', '눌러서 물어보기', '點一下詢問', '点一下询问',
  'Antippen und fragen', 'Touchez pour demander', 'Tocca per chiedere', 'Toque para preguntar',
);

export const onsenPickPrompt: Localized = t(
  'Pick at least one', '1つ以上選んでください', '하나 이상 고르세요', '請至少選擇一項', '请至少选择一项',
  'Wählen Sie mindestens eins', 'Choisissez au moins un élément', 'Scegli almeno una voce', 'Elige al menos una opción',
);

// ---- 本人が聞く一言 ----
export const onsenQuickPhrases: StaffPhrase[] = [
  { id: 'ask-mens', ...t('Which is the men’s bath?', '男湯はどちらですか？', '남탕은 어느 쪽이에요?', '男湯在哪一邊？', '男汤在哪一边？', 'Wo ist das Männerbad?', 'Où est le bain des hommes ?', 'Qual è il bagno degli uomini?', '¿Cuál es el baño de hombres?') },
  { id: 'ask-womens', ...t('Which is the women’s bath?', '女湯はどちらですか？', '여탕은 어느 쪽이에요?', '女湯在哪一邊？', '女汤在哪一边？', 'Wo ist das Frauenbad?', 'Où est le bain des femmes ?', 'Qual è il bagno delle donne?', '¿Cuál es el baño de mujeres?') },
  { id: 'ask-price', ...t('How much is it?', 'いくらですか？', '얼마예요?', '多少錢？', '多少钱？', 'Was kostet es?', 'C’est combien ?', 'Quanto costa?', '¿Cuánto cuesta?') },
  { id: 'ask-ticket', ...t('Where is the ticket machine?', '券売機はどこですか？', '발권기는 어디예요?', '售票機在哪裡？', '售票机在哪里？', 'Wo ist der Ticketautomat?', 'Où est le distributeur de tickets ?', 'Dov’è la biglietteria automatica?', '¿Dónde está la máquina de billetes?') },
  { id: 'ask-shampoo', ...t('Is there shampoo and soap inside?', '中にシャンプーと石けんはありますか？', '안에 샴푸와 비누가 있나요?', '裡面有洗髮精和肥皂嗎？', '里面有洗发水和肥皂吗？', 'Gibt es drinnen Shampoo und Seife?', 'Y a-t-il du shampoing et du savon ?', 'Dentro ci sono shampoo e sapone?', '¿Hay champú y jabón dentro?') },
];

// ---- 受付の方が指差す質問・説明と、本人が返す答え ----
const yes: CardChoice = { id: 'yes', pictogram: '⭕', label: t('Yes', 'はい', '예', '是', '是', 'Ja', 'Oui', 'Sì', 'Sí') };
const no: CardChoice = { id: 'no', pictogram: '❌', label: t('No', 'いいえ', '아니요', '不是', '不是', 'Nein', 'Non', 'No', 'No') };

export const onsenPhrases: StaffPhrase[] = [
  { id: 'yes', ...yes.label },
  { id: 'no', ...no.label },
  { id: 'no-tattoo', ...t('Sorry, people with tattoos cannot enter.', '申し訳ありません、タトゥーのある方は入れません。', '죄송합니다. 문신이 있으면 들어갈 수 없어요.', '不好意思，有刺青的客人不能進入。', '不好意思，有纹身的客人不能进入。', 'Leider ist der Zutritt mit Tattoo nicht erlaubt.', 'Désolé, les personnes tatouées ne peuvent pas entrer.', 'Mi dispiace, chi ha tatuaggi non può entrare.', 'Lo siento, no se permite la entrada con tatuajes.') },
  { id: 'cover-ok', ...t('It’s OK if you cover it with a sticker.', 'シールで隠せば大丈夫です。', '스티커로 가리면 괜찮아요.', '用貼紙遮住就可以。', '用贴纸遮住就可以。', 'Mit abgedecktem Tattoo ist es in Ordnung.', 'C’est possible s’il est couvert d’un autocollant.', 'Va bene se lo copre con un adesivo.', 'Vale si lo tapa con una pegatina.') },
  { id: 'ticket', ...t('Please buy a ticket from the machine.', '券売機でチケットを買ってください。', '발권기에서 티켓을 사 주세요.', '請在售票機買票。', '请在售票机买票。', 'Bitte kaufen Sie ein Ticket am Automaten.', 'Achetez un ticket au distributeur.', 'Compri il biglietto alla macchinetta.', 'Compre el billete en la máquina.') },
  { id: 'wash', ...t('Please wash your body before getting into the bath.', '湯船に入る前に体を洗ってください。', '탕에 들어가기 전에 몸을 씻어 주세요.', '進浴池前請先洗身體。', '进浴池前请先洗身体。', 'Bitte waschen Sie sich, bevor Sie ins Becken steigen.', 'Lavez-vous avant d’entrer dans le bain.', 'Si lavi prima di entrare nella vasca.', 'Lávese antes de entrar en la bañera.') },
  { id: 'no-towel-in', ...t('Please don’t put your towel in the bath water.', 'タオルを湯船に入れないでください。', '수건을 탕에 넣지 마세요.', '請不要把毛巾放進浴池。', '请不要把毛巾放进浴池。', 'Bitte das Handtuch nicht ins Wasser tauchen.', 'Ne mettez pas la serviette dans l’eau.', 'Non metta l’asciugamano nell’acqua.', 'No meta la toalla en el agua.') },
  { id: 'no-swimsuit', ...t('Swimsuits are not allowed. Bathe without clothes.', '水着では入れません。何も着ずに入ります。', '수영복은 안 돼요. 아무것도 입지 않고 들어가요.', '不能穿泳衣，要裸身入浴。', '不能穿泳衣，要裸身入浴。', 'Badekleidung ist nicht erlaubt. Man badet nackt.', 'Maillot de bain interdit. On se baigne nu.', 'Il costume non è ammesso. Si entra nudi.', 'No se permite bañador. Se entra sin ropa.') },
  { id: 'hair', ...t('Please tie up long hair.', '長い髪はまとめてください。', '긴 머리는 묶어 주세요.', '長髮請綁起來。', '长发请扎起来。', 'Bitte lange Haare zusammenbinden.', 'Attachez les cheveux longs.', 'Leghi i capelli lunghi.', 'Recójase el pelo largo.') },
  { id: 'no-photo', ...t('No photos in the changing room or the bath.', '脱衣所とお風呂での撮影は禁止です。', '탈의실과 욕실에서는 촬영 금지예요.', '更衣室和浴池內禁止拍照。', '更衣室和浴池内禁止拍照。', 'Keine Fotos im Umkleideraum oder Bad.', 'Photos interdites au vestiaire et au bain.', 'Vietato fotografare nello spogliatoio e nel bagno.', 'Prohibido hacer fotos en el vestuario y el baño.') },
  { id: 'towel-rent', ...t('Towels can be rented or bought here.', 'タオルはこちらで貸し出し・販売しています。', '수건은 여기서 대여 · 판매해요.', '毛巾可以在這裡租借或購買。', '毛巾可以在这里租借或购买。', 'Handtücher können Sie hier leihen oder kaufen.', 'On peut louer ou acheter des serviettes ici.', 'Gli asciugamani si noleggiano o si comprano qui.', 'Aquí se alquilan o venden toallas.') },
  { id: 'closing', ...t('Last entry is 30 minutes before closing.', '受付は閉店の30分前までです。', '입장은 영업 종료 30분 전까지예요.', '入場到打烊前30分鐘為止。', '入场到打烊前30分钟为止。', 'Letzter Einlass 30 Minuten vor Schluss.', 'Dernière entrée 30 minutes avant la fermeture.', 'Ultimo ingresso 30 minuti prima della chiusura.', 'Última entrada 30 minutos antes del cierre.') },
];
