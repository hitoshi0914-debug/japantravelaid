import type { CardChoice, CardGroup, CardTextField, StaffPhrase } from '../components/card/types';
import type { Localized } from '../i18n/locales';

// 指差しカード（ホテル・旅館のフロントで見せる）の文言データ。カードの画面は共通（src/components/card/）。
// 部屋番号は自由に書ける欄（textField）。お願いと部屋の困りごとを選んでカードに出す。

/** 訳を locales.ts と同じ並び（en, ja, ko, zh-tw, zh-cn, de, fr, it, es）で書くための短縮形。 */
const t = (en: string, ja: string, ko: string, zhTw: string, zhCn: string, de: string, fr: string, it: string, es: string): Localized => ({
  en, ja, ko, 'zh-tw': zhTw, 'zh-cn': zhCn, de, fr, it, es,
});
// pictogram は画面に出さない（はい・いいえの ○× だけ使う）
const c = (id: string, label: Localized): CardChoice => ({ id, pictogram: '', label });

export const hotelRoom: CardTextField = {
  label: t('Room number / name', '部屋番号・お名前', '방 번호 · 이름', '房號・姓名', '房号・姓名', 'Zimmernummer / Name', 'Numéro de chambre / nom', 'Numero di camera / nome', 'Número de habitación / nombre'),
  hint: t(
    'Write your room number or the name on your booking if you like. You can leave it empty.',
    'よければ部屋番号か予約の名前を書いてください。空のままでも使えます。',
    '원하면 방 번호나 예약자 이름을 적어 주세요. 비워 둬도 돼요.',
    '可以寫下房號或訂房姓名，不填也可以使用。',
    '可以写下房号或订房姓名，不填也可以使用。',
    'Schreiben Sie bei Bedarf Zimmernummer oder Buchungsnamen. Sie können es auch leer lassen.',
    'Indiquez si vous voulez le numéro de chambre ou le nom de la réservation. Vous pouvez laisser vide.',
    'Se vuoi, scrivi il numero di camera o il nome della prenotazione. Puoi lasciarlo vuoto.',
    'Si quiere, escriba el número de habitación o el nombre de la reserva. Puede dejarlo vacío.',
  ),
  placeholder: t('e.g. 805 / SMITH', '例: 805号室 / SMITH', '예: 805 / KIM', '例：805 / CHEN', '例：805 / WANG', 'z. B. 805 / MÜLLER', 'ex. 805 / MARTIN', 'es. 805 / ROSSI', 'p. ej. 805 / GARCÍA'),
  cardHeading: '部屋番号・お名前',
};

export const hotelGroups: CardGroup[] = [
  {
    id: 'request', single: false,
    title: t('Requests', 'お願い', '부탁', '請求', '请求', 'Wünsche', 'Demandes', 'Richieste', 'Peticiones'),
    cardHeading: 'お願い',
    choices: [
      c('keep-before', t('Please keep my luggage until check-in', 'チェックインまで荷物を預かってください', '체크인 전까지 짐을 맡아 주세요', '入住前請幫我寄放行李', '入住前请帮我寄存行李', 'Bitte bewahren Sie mein Gepäck bis zum Check-in auf', 'Pouvez-vous garder mes bagages jusqu’à l’arrivée ?', 'Può tenere i bagagli fino al check-in?', 'Guárdeme el equipaje hasta el check-in')),
      c('keep-after', t('Please keep my luggage after check-out', 'チェックアウト後に荷物を預かってください', '체크아웃 후에 짐을 맡아 주세요', '退房後請幫我寄放行李', '退房后请帮我寄存行李', 'Bitte bewahren Sie mein Gepäck nach dem Check-out auf', 'Pouvez-vous garder mes bagages après le départ ?', 'Può tenere i bagagli dopo il check-out?', 'Guárdeme el equipaje después del check-out')),
      c('late-out', t('Can I check out later?', 'チェックアウトを遅らせられますか？', '체크아웃을 늦출 수 있나요?', '可以延後退房嗎？', '可以延迟退房吗？', 'Kann ich später auschecken?', 'Puis-je partir plus tard ?', 'Posso fare il check-out più tardi?', '¿Puedo salir más tarde?')),
      c('early-in', t('Can I check in early?', '早めにチェックインできますか？', '일찍 체크인할 수 있나요?', '可以提早入住嗎？', '可以提前入住吗？', 'Kann ich früher einchecken?', 'Puis-je arriver plus tôt ?', 'Posso fare il check-in prima?', '¿Puedo entrar antes?')),
      c('towels', t('Extra towels, please', 'タオルを追加でください', '수건을 더 주세요', '請多給我毛巾', '请多给我毛巾', 'Bitte zusätzliche Handtücher', 'Des serviettes en plus, s’il vous plaît', 'Altri asciugamani, per favore', 'Más toallas, por favor')),
      c('bedding', t('Extra pillow or blanket, please', '枕か毛布を追加でください', '베개나 담요를 더 주세요', '請多給我枕頭或毯子', '请多给我枕头或毯子', 'Bitte ein zusätzliches Kissen oder eine Decke', 'Un oreiller ou une couverture en plus', 'Un cuscino o una coperta in più', 'Otra almohada o manta, por favor')),
      c('no-cleaning', t('No room cleaning today, please', '今日は部屋の掃除は不要です', '오늘은 방 청소 안 해도 돼요', '今天不需要打掃房間', '今天不需要打扫房间', 'Heute bitte keine Zimmerreinigung', 'Pas de ménage aujourd’hui, merci', 'Oggi niente pulizia della camera', 'Hoy no hace falta limpiar la habitación')),
      c('taxi', t('Please call a taxi for me', 'タクシーを呼んでください', '택시를 불러 주세요', '請幫我叫計程車', '请帮我叫出租车', 'Bitte rufen Sie mir ein Taxi', 'Pouvez-vous m’appeler un taxi ?', 'Mi chiama un taxi, per favore?', 'Pídame un taxi, por favor')),
      c('borrow', t('Can I borrow a charger or adapter?', '充電器・変換プラグを借りられますか？', '충전기 · 변환 플러그를 빌릴 수 있나요?', '可以借充電器或轉接頭嗎？', '可以借充电器或转换插头吗？', 'Kann ich ein Ladegerät oder einen Adapter leihen?', 'Puis-je emprunter un chargeur ou un adaptateur ?', 'Posso avere in prestito un caricatore o un adattatore?', '¿Me prestan un cargador o un adaptador?')),
    ],
  },
  {
    id: 'problem', single: false,
    title: t('Problem in the room', '部屋の困りごと', '객실 문제', '房間的問題', '房间的问题', 'Problem im Zimmer', 'Problème dans la chambre', 'Problema in camera', 'Problema en la habitación'),
    cardHeading: '部屋の困りごと',
    choices: [
      c('aircon', t('Air conditioner / heater doesn’t work', 'エアコン・暖房が動きません', '에어컨 · 난방이 안 돼요', '冷氣・暖氣不能用', '空调・暖气不能用', 'Klimaanlage / Heizung geht nicht', 'La clim / le chauffage ne marche pas', 'Aria condizionata / riscaldamento non funziona', 'El aire / la calefacción no funciona')),
      c('hot-water', t('No hot water', 'お湯が出ません', '온수가 안 나와요', '沒有熱水', '没有热水', 'Kein warmes Wasser', 'Pas d’eau chaude', 'Non c’è acqua calda', 'No hay agua caliente')),
      c('toilet', t('Toilet problem', 'トイレの調子が悪いです', '화장실에 문제가 있어요', '馬桶有問題', '马桶有问题', 'Problem mit der Toilette', 'Problème de toilettes', 'Problema con il bagno', 'Problema con el inodoro')),
      c('wifi', t('Wi-Fi doesn’t connect', 'Wi-Fi がつながりません', '와이파이가 안 돼요', 'Wi-Fi 連不上', 'Wi-Fi 连不上', 'WLAN funktioniert nicht', 'Le Wi-Fi ne marche pas', 'Il Wi-Fi non si connette', 'El wifi no conecta')),
      c('smell', t('The room smells of smoke', '部屋がたばこ臭いです', '방에서 담배 냄새가 나요', '房間有菸味', '房间有烟味', 'Das Zimmer riecht nach Rauch', 'La chambre sent la fumée', 'La camera puzza di fumo', 'La habitación huele a tabaco')),
      c('noise', t('It’s noisy', 'うるさいです', '시끄러워요', '很吵', '很吵', 'Es ist laut', 'C’est bruyant', 'C’è rumore', 'Hay mucho ruido')),
      c('locked-out', t('I’m locked out / lost my key', '鍵を部屋に置いたまま閉めた・鍵をなくしました', '열쇠를 두고 문을 닫았어요 · 열쇠를 잃어버렸어요', '鑰匙鎖在房裡・鑰匙不見了', '钥匙锁在房里・钥匙丢了', 'Ich habe mich ausgesperrt / Schlüssel verloren', 'Je suis enfermé(e) dehors / j’ai perdu la clé', 'Sono rimasto chiuso fuori / ho perso la chiave', 'Me quedé fuera / perdí la llave')),
      c('change-room', t('I’d like to change rooms', '部屋を替えてほしいです', '방을 바꾸고 싶어요', '我想換房間', '我想换房间', 'Ich möchte das Zimmer wechseln', 'Je voudrais changer de chambre', 'Vorrei cambiare camera', 'Quisiera cambiar de habitación')),
    ],
  },
];

export const hotelIntro: Localized = t(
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

export const hotelCardTitle = 'フロントの方へ';

export const hotelAnswerHeading: Localized = t(
  'Staff: point to answer', 'フロントの方：指差しでお答えください', '직원분: 손가락으로 가리켜 답해 주세요', '櫃台人員：請用手指點選回答', '前台人员：请用手指点选回答',
  'Personal: Bitte auf die Antwort zeigen', 'Personnel : montrez la réponse du doigt', 'Personale: indichi la risposta', 'Personal: señale la respuesta',
);

export const hotelQuickHeading: Localized = t(
  'Tap to ask', '聞きたいこと', '눌러서 물어보기', '點一下詢問', '点一下询问',
  'Antippen und fragen', 'Touchez pour demander', 'Tocca per chiedere', 'Toque para preguntar',
);

export const hotelPickPrompt: Localized = t(
  'Pick at least one', '1つ以上選んでください', '하나 이상 고르세요', '請至少選擇一項', '请至少选择一项',
  'Wählen Sie mindestens eins', 'Choisissez au moins un élément', 'Scegli almeno una voce', 'Elige al menos una opción',
);

// ---- 本人が聞く一言 ----
export const hotelQuickPhrases: StaffPhrase[] = [
  { id: 'ask-breakfast', ...t('Where and what time is breakfast?', '朝食はどこで、何時からですか？', '조식은 어디서 몇 시부터예요?', '早餐在哪裡？幾點開始？', '早餐在哪里？几点开始？', 'Wo und wann gibt es Frühstück?', 'Où et à quelle heure est le petit-déjeuner ?', 'Dove e a che ora è la colazione?', '¿Dónde y a qué hora es el desayuno?') },
  { id: 'ask-wifi', ...t('What is the Wi-Fi password?', 'Wi-Fi のパスワードを教えてください。', '와이파이 비밀번호를 알려 주세요.', 'Wi-Fi 密碼是什麼？', 'Wi-Fi 密码是什么？', 'Wie lautet das WLAN-Passwort?', 'Quel est le mot de passe du Wi-Fi ?', 'Qual è la password del Wi-Fi?', '¿Cuál es la contraseña del wifi?') },
  { id: 'ask-konbini', ...t('Is there a convenience store nearby?', '近くにコンビニはありますか？', '근처에 편의점 있나요?', '附近有便利商店嗎？', '附近有便利店吗？', 'Gibt es in der Nähe einen Konbini (24-h-Laden)?', 'Y a-t-il une supérette près d’ici ?', 'C’è un minimarket qui vicino?', '¿Hay una tienda de conveniencia cerca?') },
  { id: 'ask-laundry', ...t('Is there a laundry room?', 'コインランドリーはありますか？', '코인 세탁실 있나요?', '有投幣式洗衣房嗎？', '有投币洗衣房吗？', 'Gibt es eine Waschküche?', 'Y a-t-il une laverie ?', 'C’è una lavanderia?', '¿Hay lavandería?') },
  { id: 'ask-send', ...t('Can I send my luggage to the airport from here?', 'ここから空港へ荷物を送れますか？', '여기서 공항으로 짐을 보낼 수 있나요?', '可以從這裡把行李寄到機場嗎？', '可以从这里把行李寄到机场吗？', 'Kann ich mein Gepäck von hier zum Flughafen schicken?', 'Puis-je envoyer mes bagages à l’aéroport d’ici ?', 'Posso spedire i bagagli all’aeroporto da qui?', '¿Puedo enviar mi equipaje al aeropuerto desde aquí?') },
];

// ---- フロントの方が指差す質問・説明と、本人が返す答え ----
const yes: CardChoice = { id: 'yes', pictogram: '⭕', label: t('Yes', 'はい', '예', '是', '是', 'Ja', 'Oui', 'Sì', 'Sí') };
const no: CardChoice = { id: 'no', pictogram: '❌', label: t('No', 'いいえ', '아니요', '不是', '不是', 'Nein', 'Non', 'No', 'No') };

export const hotelPhrases: StaffPhrase[] = [
  { id: 'yes', ...yes.label },
  { id: 'no', ...no.label },
  { id: 'wait', ...t('Please wait a moment.', '少々お待ちください。', '잠시만 기다려 주세요.', '請稍等一下。', '请稍等一下。', 'Bitte warten Sie einen Moment.', 'Veuillez patienter un instant.', 'Attenda un momento, per favore.', 'Espere un momento, por favor.') },
  { id: 'passport', ...t('Please show your passport.', 'パスポートを見せてください。', '여권을 보여 주세요.', '請出示護照。', '请出示护照。', 'Bitte zeigen Sie Ihren Reisepass.', 'Montrez votre passeport, s’il vous plaît.', 'Mi mostri il passaporto, per favore.', 'Muéstreme su pasaporte, por favor.') },
  { id: 'room-ready', ...t('Your room will be ready at 3 pm.', 'お部屋の準備は15時にできます。', '객실은 오후 3시에 준비돼요.', '房間下午3點可以入住。', '房间下午3点可以入住。', 'Ihr Zimmer ist um 15 Uhr fertig.', 'Votre chambre sera prête à 15 h.', 'La camera sarà pronta alle 15.', 'Su habitación estará lista a las 15:00.') },
  { id: 'tag', ...t('Here is your luggage tag. Please show it when you pick up your bags.', 'こちらが荷物の札です。受け取るときに見せてください。', '짐표예요. 찾으실 때 보여 주세요.', '這是行李牌，取行李時請出示。', '这是行李牌，取行李时请出示。', 'Hier ist Ihr Gepäckschein. Bitte beim Abholen zeigen.', 'Voici votre ticket de bagage. Montrez-le pour récupérer vos sacs.', 'Ecco lo scontrino dei bagagli. Lo mostri al ritiro.', 'Aquí tiene su ticket de equipaje. Muéstrelo al recogerlo.') },
  { id: 'charge', ...t('There is an extra charge. Is that OK?', '追加料金がかかります。よろしいですか？', '추가 요금이 있어요. 괜찮으세요?', '需要額外收費，可以嗎？', '需要额外收费，可以吗？', 'Das kostet extra. Ist das in Ordnung?', 'Il y a un supplément. D’accord ?', 'C’è un supplemento. Va bene?', 'Tiene un cargo extra. ¿De acuerdo?'), replies: [
    yes,
    c('no-thanks', t('No, thank you', 'では結構です', '그럼 괜찮아요', '那就不用了', '那就不用了', 'Dann nicht, danke', 'Non, merci', 'No, grazie', 'No, gracias')),
  ] },
  { id: 'come-room', ...t('Someone will come to your room shortly.', 'すぐに係の者がお部屋に伺います。', '곧 직원이 방으로 갈게요.', '馬上會有人到您房間。', '马上会有人到您房间。', 'Gleich kommt jemand zu Ihrem Zimmer.', 'Quelqu’un va venir à votre chambre.', 'Arriva subito qualcuno in camera.', 'Enseguida irá alguien a su habitación.') },
  { id: 'new-room', ...t('We will change your room.', 'お部屋をお取り替えします。', '방을 바꿔 드릴게요.', '我們幫您換房間。', '我们帮您换房间。', 'Wir geben Ihnen ein anderes Zimmer.', 'Nous allons vous changer de chambre.', 'Le cambiamo camera.', 'Le cambiamos de habitación.') },
  { id: 'full', ...t('Sorry, we are fully booked.', '申し訳ありません、満室です。', '죄송합니다. 만실이에요.', '不好意思，已經客滿了。', '不好意思，已经客满了。', 'Leider sind wir ausgebucht.', 'Désolé, c’est complet.', 'Mi dispiace, siamo al completo.', 'Lo siento, estamos completos.') },
  { id: 'checkout-time', ...t('Check-out is at 11 am.', 'チェックアウトは11時です。', '체크아웃은 오전 11시예요.', '退房時間是上午11點。', '退房时间是上午11点。', 'Check-out ist um 11 Uhr.', 'Le départ est à 11 h.', 'Il check-out è alle 11.', 'La salida es a las 11:00.') },
  { id: 'tax', ...t('A local accommodation tax is charged separately.', '宿泊税を別にいただきます。', '숙박세를 별도로 받아요.', '住宿稅另外收取。', '住宿税另外收取。', 'Die örtliche Übernachtungssteuer wird extra berechnet.', 'La taxe de séjour est facturée en plus.', 'La tassa di soggiorno si paga a parte.', 'El impuesto de alojamiento se cobra aparte.') },
];
