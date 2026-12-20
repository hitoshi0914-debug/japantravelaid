import type { CardChoice, CardGroup, CardTextField, StaffPhrase } from '../components/card/types';
import type { Localized } from '../i18n/locales';

// 指差しカード（コンビニのレジで見せる・荷物を送る）の文言データ。カードの画面は共通（src/components/card/）。
// 荷物の送り先（空港・ホテル・日時）は自由に書ける欄（textField）。店名・ブランド名は書かない。

/** 訳を locales.ts と同じ並び（en, ja, ko, zh-tw, zh-cn, de, fr, it, es）で書くための短縮形。 */
const t = (en: string, ja: string, ko: string, zhTw: string, zhCn: string, de: string, fr: string, it: string, es: string): Localized => ({
  en, ja, ko, 'zh-tw': zhTw, 'zh-cn': zhCn, de, fr, it, es,
});
// pictogram は画面に出さない（はい・いいえの ○× だけ使う）
const c = (id: string, label: Localized): CardChoice => ({ id, pictogram: '', label });

export const konbiniSendTo: CardTextField = {
  label: t('Send to (for luggage)', '荷物の送り先', '짐 보낼 곳', '行李寄送地址', '行李寄送地址', 'Empfänger (für Gepäck)', 'Destinataire (bagages)', 'Destinatario (bagagli)', 'Destino (equipaje)'),
  hint: t(
    'Only if you send luggage: write the airport and terminal or the hotel address, plus your flight or check-in date. Copying Japanese text from your booking is easiest.',
    '荷物を送るときだけ: 空港とターミナル、またはホテルの住所と、飛行機の日時・チェックインの日を書いてください。予約の日本語をコピーすると伝わりやすいです。',
    '짐을 보낼 때만: 공항과 터미널 또는 호텔 주소, 비행기 날짜 · 체크인 날짜를 적어 주세요. 예약 내용의 일본어를 복사하면 가장 잘 통해요.',
    '只有寄行李時填寫：機場與航廈或飯店地址，以及班機日期或入住日期。複製訂房資料上的日文最容易溝通。',
    '只有寄行李时填写：机场与航站楼或酒店地址，以及航班日期或入住日期。复制预订信息上的日文最容易沟通。',
    'Nur beim Gepäckversand: Flughafen und Terminal oder Hoteladresse sowie Flug- oder Check-in-Datum. Japanischen Text aus der Buchung zu kopieren ist am einfachsten.',
    'Seulement pour envoyer des bagages : aéroport et terminal ou adresse de l’hôtel, avec la date du vol ou de l’arrivée. Copier le texte japonais de la réservation est le plus simple.',
    'Solo per spedire bagagli: aeroporto e terminal o indirizzo dell’hotel, con la data del volo o del check-in. Copiare il testo giapponese della prenotazione è più facile.',
    'Solo para enviar equipaje: aeropuerto y terminal o dirección del hotel, con la fecha del vuelo o de entrada. Copiar el texto japonés de la reserva es lo más fácil.',
  ),
  placeholder: t('e.g. 成田空港 第1ターミナル / flight Dec 24, 10:00', '例: 成田空港 第1ターミナル / 12月24日 10:00の便', '예: 成田空港 第1ターミナル / 12월 24일 10:00 비행기', '例：成田空港 第1ターミナル／12月24日 10:00的班機', '例：成田空港 第1ターミナル／12月24日 10:00的航班', 'z. B. 成田空港 第1ターミナル / Flug 24.12., 10:00', 'ex. 成田空港 第1ターミナル / vol le 24/12 à 10 h', 'es. 成田空港 第1ターミナル / volo 24/12 ore 10', 'p. ej. 成田空港 第1ターミナル / vuelo 24/12 10:00'),
  cardHeading: '荷物の送り先・日時',
};

export const konbiniGroups: CardGroup[] = [
  {
    id: 'register', single: false,
    title: t('At the register', 'レジで', '계산대에서', '在收銀台', '在收银台', 'An der Kasse', 'À la caisse', 'Alla cassa', 'En la caja'),
    cardHeading: 'レジで',
    choices: [
      c('heat', t('Please heat it up', '温めてください', '데워 주세요', '請幫我加熱', '请帮我加热', 'Bitte aufwärmen', 'Pouvez-vous le réchauffer ?', 'Me lo scaldi, per favore', 'Caliéntemelo, por favor')),
      c('no-heat', t('No need to heat it', '温めなくていいです', '안 데워도 돼요', '不用加熱', '不用加热', 'Nicht aufwärmen', 'Pas besoin de réchauffer', 'Non serve scaldarlo', 'No hace falta calentarlo')),
      c('chopsticks', t('Chopsticks or a spoon, please', 'お箸かスプーンをください', '젓가락이나 숟가락 주세요', '請給我筷子或湯匙', '请给我筷子或勺子', 'Bitte Stäbchen oder einen Löffel', 'Des baguettes ou une cuillère, svp', 'Bacchette o un cucchiaio, per favore', 'Palillos o una cuchara, por favor')),
      c('no-bag', t('No bag, thank you', '袋はいりません', '봉투는 필요 없어요', '不用袋子', '不用袋子', 'Keine Tüte, danke', 'Pas de sac, merci', 'Niente sacchetto, grazie', 'Sin bolsa, gracias')),
      c('bag', t('A bag, please', '袋をください', '봉투 주세요', '請給我袋子', '请给我袋子', 'Eine Tüte, bitte', 'Un sac, s’il vous plaît', 'Un sacchetto, per favore', 'Una bolsa, por favor')),
      c('ic-pay', t('I’ll pay with my IC card / phone', 'ICカード・スマホで払います', 'IC카드 · 휴대폰으로 낼게요', '我用IC卡・手機付款', '我用IC卡・手机付款', 'Ich zahle mit IC-Karte / Handy', 'Je paie avec ma carte IC / mon téléphone', 'Pago con carta IC / telefono', 'Pago con tarjeta IC / móvil')),
      c('charge-ic', t('I’d like to top up my IC card (cash)', 'ICカードにチャージしたいです（現金で）', 'IC카드를 충전하고 싶어요 (현금으로)', '我想儲值IC卡（付現金）', '我想给IC卡充值（付现金）', 'Ich möchte meine IC-Karte aufladen (bar)', 'Je voudrais recharger ma carte IC (en espèces)', 'Vorrei ricaricare la carta IC (in contanti)', 'Quiero recargar mi tarjeta IC (en efectivo)')),
    ],
  },
  {
    id: 'send', single: false,
    title: t('Sending luggage', '荷物を送る', '짐 보내기', '寄行李', '寄行李', 'Gepäck schicken', 'Envoyer des bagages', 'Spedire bagagli', 'Enviar equipaje'),
    cardHeading: '荷物を送る',
    choices: [
      c('send-airport', t('I want to send luggage to the airport', '空港へ荷物を送りたいです', '공항으로 짐을 보내고 싶어요', '我想把行李寄到機場', '我想把行李寄到机场', 'Ich möchte Gepäck zum Flughafen schicken', 'Je veux envoyer des bagages à l’aéroport', 'Voglio spedire i bagagli all’aeroporto', 'Quiero enviar equipaje al aeropuerto')),
      c('send-hotel', t('I want to send luggage to my next hotel', '次のホテルへ荷物を送りたいです', '다음 호텔로 짐을 보내고 싶어요', '我想把行李寄到下一間飯店', '我想把行李寄到下一家酒店', 'Ich möchte Gepäck zum nächsten Hotel schicken', 'Je veux envoyer des bagages à mon prochain hôtel', 'Voglio spedire i bagagli al prossimo hotel', 'Quiero enviar equipaje a mi próximo hotel')),
      c('send-help-form', t('Please help me fill in the form', '送り状の書き方を手伝ってください', '송장 쓰는 걸 도와주세요', '請幫我填寫託運單', '请帮我填写快递单', 'Bitte helfen Sie mir beim Formular', 'Pouvez-vous m’aider à remplir le bordereau ?', 'Mi aiuta a compilare il modulo?', 'Ayúdeme a rellenar el formulario')),
      c('pickup', t('I want to pick up a package', '荷物を受け取りたいです', '택배를 찾고 싶어요', '我想領取包裹', '我想取包裹', 'Ich möchte ein Paket abholen', 'Je veux retirer un colis', 'Voglio ritirare un pacco', 'Quiero recoger un paquete')),
      c('print', t('I want to print from the copy machine', 'コピー機で印刷したいです', '복사기로 인쇄하고 싶어요', '我想用影印機列印', '我想用复印机打印', 'Ich möchte am Kopierer drucken', 'Je veux imprimer avec la photocopieuse', 'Voglio stampare con la fotocopiatrice', 'Quiero imprimir en la fotocopiadora')),
    ],
  },
];

export const konbiniIntro: Localized = t(
  'I don’t speak Japanese.\nCould you help me with the following?',
  '日本語が話せません。\n次のことをお願いできますか？',
  '일본어를 못 합니다.\n다음 일을 부탁드릴 수 있을까요?',
  '我不會說日語。\n可以幫我處理下面的事嗎？',
  '我不会说日语。\n可以帮我处理下面的事吗？',
  'Ich spreche kein Japanisch.\nKönnen Sie mir bei Folgendem helfen?',
  'Je ne parle pas japonais.\nPouvez-vous m’aider pour ce qui suit ?',
  'Non parlo giapponese.\nPuò aiutarmi con quanto segue?',
  'No hablo japonés.\n¿Me puede ayudar con lo siguiente?',
);

export const konbiniCardTitle = '店員さんへ';

export const konbiniAnswerHeading: Localized = t(
  'Staff: point to answer', '店員さん：指差しでお答えください', '점원분: 손가락으로 가리켜 답해 주세요', '店員：請用手指點選回答', '店员：请用手指点选回答',
  'Personal: Bitte auf die Antwort zeigen', 'Personnel : montrez la réponse du doigt', 'Personale: indichi la risposta', 'Personal: señale la respuesta',
);

export const konbiniQuickHeading: Localized = t(
  'Tap to ask', '聞きたいこと', '눌러서 물어보기', '點一下詢問', '点一下询问',
  'Antippen und fragen', 'Touchez pour demander', 'Tocca per chiedere', 'Toque para preguntar',
);

export const konbiniPickPrompt: Localized = t(
  'Pick at least one', '1つ以上選んでください', '하나 이상 고르세요', '請至少選擇一項', '请至少选择一项',
  'Wählen Sie mindestens eins', 'Choisissez au moins un élément', 'Scegli almeno una voce', 'Elige al menos una opción',
);

// ---- 本人が聞く一言 ----
export const konbiniQuickPhrases: StaffPhrase[] = [
  { id: 'ask-toilet', ...t('May I use the toilet?', 'トイレを借りてもいいですか？', '화장실을 써도 될까요?', '可以借用廁所嗎？', '可以借用厕所吗？', 'Darf ich die Toilette benutzen?', 'Puis-je utiliser les toilettes ?', 'Posso usare il bagno?', '¿Puedo usar el baño?') },
  { id: 'ask-atm', ...t('Is there an ATM that takes foreign cards?', '海外のカードが使える ATM はありますか？', '해외 카드를 쓸 수 있는 ATM이 있나요?', '有可以用國外卡片的ATM嗎？', '有可以用境外卡的ATM吗？', 'Gibt es einen Geldautomaten für ausländische Karten?', 'Y a-t-il un distributeur qui accepte les cartes étrangères ?', 'C’è un bancomat che accetta carte straniere?', '¿Hay un cajero que acepte tarjetas extranjeras?') },
  { id: 'ask-card', ...t('Can I pay by credit card?', 'クレジットカードで払えますか？', '신용카드로 낼 수 있나요?', '可以刷信用卡嗎？', '可以刷信用卡吗？', 'Kann ich mit Kreditkarte zahlen?', 'Puis-je payer par carte ?', 'Posso pagare con carta di credito?', '¿Puedo pagar con tarjeta?') },
  { id: 'ask-where', ...t('Where can I find this?', 'これはどこにありますか？', '이거 어디에 있어요?', '這個在哪裡？', '这个在哪里？', 'Wo finde ich das?', 'Où puis-je trouver ceci ?', 'Dove trovo questo?', '¿Dónde está esto?') },
  { id: 'ask-arrive', ...t('When will the luggage arrive?', '荷物はいつ届きますか？', '짐은 언제 도착하나요?', '行李什麼時候會到？', '行李什么时候会到？', 'Wann kommt das Gepäck an?', 'Quand les bagages arriveront-ils ?', 'Quando arrivano i bagagli?', '¿Cuándo llegará el equipaje?') },
];

// ---- 店員さんが指差す質問・説明と、本人が返す答え ----
const yes: CardChoice = { id: 'yes', pictogram: '⭕', label: t('Yes', 'はい', '예', '是', '是', 'Ja', 'Oui', 'Sì', 'Sí') };
const no: CardChoice = { id: 'no', pictogram: '❌', label: t('No', 'いいえ', '아니요', '不是', '不是', 'Nein', 'Non', 'No', 'No') };
const yesNo = [yes, no];

export const konbiniPhrases: StaffPhrase[] = [
  { id: 'yes', ...yes.label },
  { id: 'no', ...no.label },
  { id: 'heat', ...t('Shall I heat it up?', '温めますか？', '데워 드릴까요?', '需要加熱嗎？', '需要加热吗？', 'Soll ich es aufwärmen?', 'Je le réchauffe ?', 'Lo scaldo?', '¿Se lo caliento?'), replies: yesNo },
  { id: 'bag', ...t('Do you need a bag? (it costs a few yen)', '袋はご利用ですか？（有料です）', '봉투 필요하세요? (유료예요)', '需要袋子嗎？（要收費）', '需要袋子吗？（收费）', 'Brauchen Sie eine Tüte? (kostet ein paar Yen)', 'Voulez-vous un sac ? (payant)', 'Le serve un sacchetto? (a pagamento)', '¿Necesita bolsa? (cuesta unos yenes)'), replies: yesNo },
  { id: 'chopsticks', ...t('Do you need chopsticks?', 'お箸はおつけしますか？', '젓가락 드릴까요?', '需要筷子嗎？', '需要筷子吗？', 'Brauchen Sie Stäbchen?', 'Voulez-vous des baguettes ?', 'Le servono le bacchette?', '¿Necesita palillos?'), replies: yesNo },
  { id: 'point-card', ...t('Do you have a point card?', 'ポイントカードはお持ちですか？', '포인트 카드 있으세요?', '有集點卡嗎？', '有积分卡吗？', 'Haben Sie eine Punktekarte?', 'Avez-vous une carte de fidélité ?', 'Ha una carta fedeltà?', '¿Tiene tarjeta de puntos?'), replies: yesNo },
  { id: 'age', ...t('Please tap the screen to confirm your age.', '画面をタッチして年齢確認をお願いします。', '화면을 눌러 나이를 확인해 주세요.', '請觸碰螢幕確認年齡。', '请点击屏幕确认年龄。', 'Bitte bestätigen Sie Ihr Alter auf dem Bildschirm.', 'Touchez l’écran pour confirmer votre âge.', 'Tocchi lo schermo per confermare l’età.', 'Toque la pantalla para confirmar su edad.') },
  { id: 'pay-how', ...t('Please choose how to pay on the screen.', 'お支払い方法を画面で選んでください。', '결제 방법을 화면에서 골라 주세요.', '請在螢幕上選擇付款方式。', '请在屏幕上选择付款方式。', 'Bitte wählen Sie die Zahlungsart auf dem Bildschirm.', 'Choisissez le mode de paiement à l’écran.', 'Scelga il metodo di pagamento sullo schermo.', 'Elija la forma de pago en la pantalla.') },
  { id: 'form', ...t('Please fill in this shipping form. I’ll help by pointing.', 'この送り状に記入してください。指差しでお手伝いします。', '이 송장을 작성해 주세요. 손으로 가리켜 도와드릴게요.', '請填寫這張託運單，我會用手指幫您。', '请填写这张快递单，我会用手指帮您。', 'Bitte füllen Sie diesen Versandschein aus. Ich helfe durch Zeigen.', 'Remplissez ce bordereau. Je vous aide en montrant du doigt.', 'Compili questo modulo di spedizione. La aiuto indicando.', 'Rellene esta guía de envío. Le ayudo señalando.') },
  { id: 'size', ...t('I’ll measure the size. The price depends on the size and place.', 'サイズを測ります。料金は大きさと送り先で決まります。', '크기를 잴게요. 요금은 크기와 보낼 곳에 따라 달라요.', '我量一下尺寸。費用依大小和寄送地點而定。', '我量一下尺寸。费用按大小和寄送地点而定。', 'Ich messe die Größe. Der Preis hängt von Größe und Ziel ab.', 'Je mesure la taille. Le prix dépend de la taille et de la destination.', 'Misuro le dimensioni. Il prezzo dipende da misura e destinazione.', 'Voy a medirlo. El precio depende del tamaño y del destino.') },
  { id: 'airport-days', ...t('For the airport, please send it at least 2 days before your flight.', '空港へは、飛行機の2日前までに送ってください。', '공항으로는 비행기 2일 전까지 보내 주세요.', '寄到機場請在班機前2天以前寄出。', '寄到机场请在航班前2天以前寄出。', 'Zum Flughafen bitte mindestens 2 Tage vor dem Flug schicken.', 'Pour l’aéroport, envoyez-le au moins 2 jours avant le vol.', 'Per l’aeroporto, spedisca almeno 2 giorni prima del volo.', 'Al aeropuerto, envíelo al menos 2 días antes del vuelo.') },
  { id: 'cannot-send', ...t('Sorry, we can’t send this here.', '申し訳ありません、こちらでは送れません。', '죄송합니다. 여기서는 보낼 수 없어요.', '不好意思，這裡沒辦法寄。', '不好意思，这里没办法寄。', 'Leider können wir das hier nicht verschicken.', 'Désolé, nous ne pouvons pas l’envoyer d’ici.', 'Mi dispiace, qui non possiamo spedirlo.', 'Lo siento, aquí no podemos enviarlo.') },
  { id: 'cash-only', ...t('Sorry, this can only be paid in cash.', '申し訳ありません、これは現金のみです。', '죄송합니다. 이건 현금만 가능해요.', '不好意思，這個只能付現金。', '不好意思，这个只能付现金。', 'Das geht leider nur bar.', 'Désolé, seulement en espèces.', 'Mi dispiace, solo in contanti.', 'Lo siento, esto solo en efectivo.') },
];
