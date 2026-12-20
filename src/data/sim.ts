import type { CardChoice, CardGroup, StaffPhrase } from '../components/card/types';
import type { Localized } from '../i18n/locales';

// 指差しカード（携帯ショップ・家電量販店の SIM 売り場で見せる）の文言データ。カードの画面は共通（src/components/card/）。
// 店名・通信会社名は書かない。

/** 訳を locales.ts と同じ並び（en, ja, ko, zh-tw, zh-cn, de, fr, it, es）で書くための短縮形。 */
const t = (en: string, ja: string, ko: string, zhTw: string, zhCn: string, de: string, fr: string, it: string, es: string): Localized => ({
  en, ja, ko, 'zh-tw': zhTw, 'zh-cn': zhCn, de, fr, it, es,
});
// pictogram は画面に出さない（はい・いいえの ○× だけ使う）
const c = (id: string, label: Localized): CardChoice => ({ id, pictogram: '', label });

export const simGroups: CardGroup[] = [
  {
    id: 'want', single: false,
    title: t('What I want', 'ほしいもの', '원하는 것', '想要的', '想要的', 'Was ich möchte', 'Ce que je veux', 'Cosa voglio', 'Lo que quiero'),
    cardHeading: 'ご希望',
    choices: [
      c('prepaid', t('A prepaid SIM for tourists', '旅行者用のプリペイドSIM', '여행자용 선불 SIM', '旅客用預付SIM卡', '游客用预付费SIM卡', 'Eine Prepaid-SIM für Touristen', 'Une carte SIM prépayée pour touristes', 'Una SIM prepagata per turisti', 'Una SIM prepago para turistas')),
      c('esim', t('An eSIM', 'eSIM', 'eSIM', 'eSIM', 'eSIM', 'Eine eSIM', 'Une eSIM', 'Una eSIM', 'Una eSIM')),
      c('data-only', t('Data only is fine', 'データ通信だけで大丈夫です', '데이터만 있으면 돼요', '只要上網就可以', '只要上网就可以', 'Nur Daten reicht', 'Les données seules suffisent', 'Solo dati va bene', 'Solo datos está bien')),
      c('number', t('I also need a phone number', '電話番号も必要です', '전화번호도 필요해요', '也需要電話號碼', '也需要电话号码', 'Ich brauche auch eine Telefonnummer', 'J’ai aussi besoin d’un numéro', 'Mi serve anche un numero', 'También necesito un número')),
      c('wifi', t('Rent a pocket Wi-Fi', 'ポケットWi-Fiを借りたい', '포켓 와이파이를 빌리고 싶어요', '想租行動Wi-Fi', '想租随身Wi-Fi', 'Einen Pocket-WLAN-Router mieten', 'Louer un pocket Wi-Fi', 'Noleggiare un pocket Wi-Fi', 'Alquilar un pocket wifi')),
      c('topup', t('Add more data', 'データ容量を追加したい', '데이터를 추가하고 싶어요', '想加購流量', '想加购流量', 'Mehr Datenvolumen', 'Ajouter des données', 'Aggiungere dati', 'Añadir más datos')),
      c('setup', t('Please set it up for me', '設定をお願いしたいです', '설정을 부탁드려요', '請幫我設定', '请帮我设置', 'Bitte richten Sie es für mich ein', 'Pouvez-vous le configurer pour moi ?', 'Me lo configura, per favore?', '¿Me lo configura, por favor?')),
    ],
  },
  {
    id: 'days', single: true,
    title: t('How long', '期間', '기간', '天數', '天数', 'Wie lange', 'Durée', 'Durata', 'Cuánto tiempo'),
    cardHeading: '期間',
    choices: [
      c('week', t('Up to 1 week', '1週間まで', '1주일까지', '1週以內', '1周以内', 'Bis 1 Woche', 'Jusqu’à 1 semaine', 'Fino a 1 settimana', 'Hasta 1 semana')),
      c('two-weeks', t('About 2 weeks', '2週間くらい', '2주 정도', '大約2週', '大约2周', 'Etwa 2 Wochen', 'Environ 2 semaines', 'Circa 2 settimane', 'Unas 2 semanas')),
      c('month', t('About 1 month or more', '1か月以上', '1개월 이상', '1個月以上', '1个月以上', 'Etwa 1 Monat oder länger', 'Environ 1 mois ou plus', 'Circa 1 mese o più', 'Un mes o más')),
    ],
  },
  {
    id: 'problem', single: false,
    title: t('Problem', '困っていること', '문제', '問題', '问题', 'Problem', 'Problème', 'Problema', 'Problema'),
    cardHeading: '困っていること',
    choices: [
      c('no-internet', t('The internet doesn’t work', 'インターネットにつながりません', '인터넷이 안 돼요', '無法上網', '无法上网', 'Das Internet geht nicht', 'Internet ne marche pas', 'Internet non funziona', 'No funciona internet')),
      c('no-sim', t('The SIM card isn’t recognized', 'SIMカードが認識されません', 'SIM 카드가 인식이 안 돼요', 'SIM卡讀不到', 'SIM卡读不到', 'Die SIM-Karte wird nicht erkannt', 'La carte SIM n’est pas reconnue', 'La SIM non viene riconosciuta', 'No reconoce la tarjeta SIM')),
      c('qr', t('The eSIM QR code doesn’t work', 'eSIM の QR コードが読み込めません', 'eSIM QR 코드가 안 돼요', 'eSIM 的 QR code 無法讀取', 'eSIM 的二维码无法读取', 'Der eSIM-QR-Code funktioniert nicht', 'Le QR code eSIM ne marche pas', 'Il QR code dell’eSIM non funziona', 'El código QR de la eSIM no funciona')),
      c('used-up', t('I used up my data', 'データ容量を使い切りました', '데이터를 다 썼어요', '流量用完了', '流量用完了', 'Mein Datenvolumen ist aufgebraucht', 'J’ai épuisé mes données', 'Ho finito i dati', 'Se me acabaron los datos')),
      c('broken', t('My phone is broken / the screen cracked', 'スマホが壊れた・画面が割れました', '휴대폰이 고장 났어요 · 화면이 깨졌어요', '手機壞了・螢幕破了', '手机坏了・屏幕碎了', 'Mein Handy ist kaputt / Display gebrochen', 'Mon téléphone est cassé / écran fissuré', 'Il telefono è rotto / schermo crepato', 'Se me rompió el móvil / la pantalla')),
      c('charger', t('I need a charger or cable', '充電器・ケーブルがほしいです', '충전기 · 케이블이 필요해요', '需要充電器或充電線', '需要充电器或数据线', 'Ich brauche ein Ladegerät oder Kabel', 'J’ai besoin d’un chargeur ou d’un câble', 'Mi serve un caricatore o un cavo', 'Necesito un cargador o un cable')),
    ],
  },
];

export const simIntro: Localized = t(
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

export const simCardTitle = 'スタッフの方へ';

export const simAnswerHeading: Localized = t(
  'Staff: point to answer', 'スタッフの方：指差しでお答えください', '직원분: 손가락으로 가리켜 답해 주세요', '店員：請用手指點選回答', '店员：请用手指点选回答',
  'Personal: Bitte auf die Antwort zeigen', 'Personnel : montrez la réponse du doigt', 'Personale: indichi la risposta', 'Personal: señale la respuesta',
);

export const simQuickHeading: Localized = t(
  'Tap to ask', '聞きたいこと', '눌러서 물어보기', '點一下詢問', '点一下询问',
  'Antippen und fragen', 'Touchez pour demander', 'Tocca per chiedere', 'Toque para preguntar',
);

export const simPickPrompt: Localized = t(
  'Pick at least one', '1つ以上選んでください', '하나 이상 고르세요', '請至少選擇一項', '请至少选择一项',
  'Wählen Sie mindestens eins', 'Choisissez au moins un élément', 'Scegli almeno una voce', 'Elige al menos una opción',
);

// ---- 本人が聞く一言 ----
export const simQuickPhrases: StaffPhrase[] = [
  { id: 'ask-price', ...t('How much is it?', 'いくらですか？', '얼마예요?', '多少錢？', '多少钱？', 'Was kostet das?', 'C’est combien ?', 'Quanto costa?', '¿Cuánto cuesta?') },
  { id: 'ask-cheapest', ...t('Which one is the cheapest?', 'いちばん安いのはどれですか？', '제일 싼 건 어느 거예요?', '哪一個最便宜？', '哪个最便宜？', 'Welches ist am günstigsten?', 'Lequel est le moins cher ?', 'Qual è il più economico?', '¿Cuál es el más barato?') },
  { id: 'ask-works', ...t('Will it work with my phone?', '私のスマホで使えますか？', '제 휴대폰에서 쓸 수 있나요?', '我的手機可以用嗎？', '我的手机可以用吗？', 'Funktioniert das mit meinem Handy?', 'Est-ce que ça marche avec mon téléphone ?', 'Funziona con il mio telefono?', '¿Funciona con mi móvil?') },
  { id: 'ask-card', ...t('Can I pay by credit card?', 'クレジットカードで払えますか？', '신용카드로 낼 수 있나요?', '可以刷信用卡嗎？', '可以刷信用卡吗？', 'Kann ich mit Kreditkarte zahlen?', 'Puis-je payer par carte ?', 'Posso pagare con carta di credito?', '¿Puedo pagar con tarjeta?') },
  { id: 'ask-where', ...t('Where can I buy a SIM card?', 'SIMカードはどこで買えますか？', 'SIM 카드는 어디서 살 수 있나요?', '哪裡可以買SIM卡？', '哪里可以买SIM卡？', 'Wo kann ich eine SIM-Karte kaufen?', 'Où puis-je acheter une carte SIM ?', 'Dove posso comprare una SIM?', '¿Dónde puedo comprar una SIM?') },
];

// ---- スタッフの方が指差す質問・説明と、本人が返す答え ----
const yes: CardChoice = { id: 'yes', pictogram: '⭕', label: t('Yes', 'はい', '예', '是', '是', 'Ja', 'Oui', 'Sì', 'Sí') };
const no: CardChoice = { id: 'no', pictogram: '❌', label: t('No', 'いいえ', '아니요', '不是', '不是', 'Nein', 'Non', 'No', 'No') };
const dunno = c('dunno', t('I don’t know', 'わかりません', '모르겠어요', '不知道', '不知道', 'Weiß ich nicht', 'Je ne sais pas', 'Non lo so', 'No lo sé'));

export const simPhrases: StaffPhrase[] = [
  { id: 'yes', ...yes.label },
  { id: 'no', ...no.label },
  { id: 'passport', ...t('Please show your passport.', 'パスポートを見せてください。', '여권을 보여 주세요.', '請出示護照。', '请出示护照。', 'Bitte zeigen Sie Ihren Reisepass.', 'Montrez votre passeport, s’il vous plaît.', 'Mi mostri il passaporto, per favore.', 'Muéstreme su pasaporte, por favor.') },
  { id: 'unlocked', ...t('Is your phone unlocked (SIM-free)?', 'お使いのスマホは SIM フリーですか？', '휴대폰이 언락(자급제) 폰인가요?', '您的手機是無鎖（SIM-free）的嗎？', '您的手机是无锁（SIM-free）的吗？', 'Ist Ihr Handy entsperrt (SIM-frei)?', 'Votre téléphone est-il débloqué ?', 'Il suo telefono è sbloccato?', '¿Su móvil está liberado?'), replies: [yes, no, dunno] },
  { id: 'esim-ok', ...t('Does your phone support eSIM?', 'お使いのスマホは eSIM に対応していますか？', '휴대폰이 eSIM을 지원하나요?', '您的手機支援eSIM嗎？', '您的手机支持eSIM吗？', 'Unterstützt Ihr Handy eSIM?', 'Votre téléphone accepte-t-il l’eSIM ?', 'Il suo telefono supporta l’eSIM?', '¿Su móvil admite eSIM?'), replies: [yes, no, dunno] },
  { id: 'data-only', ...t('This is data only. You cannot make normal phone calls.', 'これはデータ通信専用です。通常の電話はできません。', '이건 데이터 전용이에요. 일반 전화는 안 돼요.', '這是上網專用，不能打一般電話。', '这是上网专用，不能打普通电话。', 'Das ist nur für Daten. Normale Anrufe gehen nicht.', 'Données uniquement. Pas d’appels classiques.', 'Solo dati. Non si possono fare chiamate normali.', 'Es solo de datos. No se pueden hacer llamadas normales.') },
  { id: 'restart', ...t('Please restart your phone.', 'スマホを再起動してください。', '휴대폰을 다시 켜 주세요.', '請將手機重新開機。', '请将手机重启。', 'Bitte starten Sie Ihr Handy neu.', 'Redémarrez votre téléphone.', 'Riavvii il telefono, per favore.', 'Reinicie el móvil, por favor.') },
  { id: 'roaming', ...t('Please turn on data roaming in settings.', '設定でデータローミングをオンにしてください。', '설정에서 데이터 로밍을 켜 주세요.', '請在設定中開啟數據漫遊。', '请在设置中打开数据漫游。', 'Bitte schalten Sie in den Einstellungen Datenroaming ein.', 'Activez l’itinérance des données dans les réglages.', 'Attivi il roaming dati nelle impostazioni.', 'Active la itinerancia de datos en ajustes.') },
  { id: 'apn', ...t('You need to set the APN. I’ll show you.', 'APN の設定が必要です。お見せします。', 'APN 설정이 필요해요. 보여 드릴게요.', '需要設定APN，我示範給您看。', '需要设置APN，我演示给您看。', 'Sie müssen den APN einstellen. Ich zeige es Ihnen.', 'Il faut configurer l’APN. Je vous montre.', 'Bisogna impostare l’APN. Glielo mostro.', 'Hay que configurar el APN. Se lo enseño.') },
  { id: 'residents-only', ...t('Sorry, we can only sell this to residents of Japan.', '申し訳ありません、こちらは日本にお住まいの方のみの販売です。', '죄송합니다. 일본 거주자에게만 판매해요.', '不好意思，這個只賣給住在日本的人。', '不好意思，这个只卖给在日本居住的人。', 'Leider nur für Einwohner Japans.', 'Désolé, réservé aux résidents du Japon.', 'Mi dispiace, solo per residenti in Giappone.', 'Lo siento, solo para residentes en Japón.') },
  { id: 'try-elsewhere', ...t('Please try an electronics store or the airport counter.', '家電量販店か空港のカウンターでお試しください。', '가전제품 매장이나 공항 카운터에 가 보세요.', '請到家電量販店或機場櫃台看看。', '请到家电卖场或机场柜台看看。', 'Versuchen Sie es in einem Elektronikmarkt oder am Flughafenschalter.', 'Essayez un magasin d’électronique ou le comptoir de l’aéroport.', 'Provi in un negozio di elettronica o al banco dell’aeroporto.', 'Pruebe en una tienda de electrónica o en el mostrador del aeropuerto.') },
  { id: 'sold-out', ...t('Sorry, it’s sold out.', '申し訳ありません、売り切れです。', '죄송합니다. 품절이에요.', '不好意思，賣完了。', '不好意思，卖完了。', 'Leider ausverkauft.', 'Désolé, c’est épuisé.', 'Mi dispiace, è esaurito.', 'Lo siento, está agotado.') },
];
