import type { CardChoice, CardGroup, StaffPhrase } from '../components/card/types';
import type { Localized } from '../i18n/locales';
import { groups as pharmacistGroups } from './pharmacist';

// 指差しカード（歯医者・歯科医院の受付と診察室で見せる）の文言データ。カードの画面は共通（src/components/card/）。
// 【医師法・歯科医師法の注意】ここに書くのは「本人の状態の申告」と「受付・支払い・治療の希望」だけ。診断・治療の推奨にあたる文言は書かない。
// だれが・いつから・持病は薬剤師カードのデータを使い回す。

/** 訳を locales.ts と同じ並び（en, ja, ko, zh-tw, zh-cn, de, fr, it, es）で書くための短縮形。 */
const t = (en: string, ja: string, ko: string, zhTw: string, zhCn: string, de: string, fr: string, it: string, es: string): Localized => ({
  en, ja, ko, 'zh-tw': zhTw, 'zh-cn': zhCn, de, fr, it, es,
});

// pictogram は画面に出さない（はい・いいえの ○× だけ使う）
const c = (id: string, label: Localized): CardChoice => ({ id, pictogram: '', label });
const pharmacist = (id: string) => pharmacistGroups.find((g) => g.id === id)!;

export const dentistGroups: CardGroup[] = [
  {
    ...pharmacist('who'),
    title: t('Who is the patient?', '診てもらう人', '진료받을 사람', '看診的人', '看病的人', 'Wer ist der Patient?', 'Qui est le patient ?', 'Chi è il paziente?', '¿Quién es el paciente?'),
    cardHeading: '患者',
  },
  {
    id: 'problem', single: false,
    title: t('What’s wrong', '困っていること', '증상', '症狀', '症状', 'Beschwerden', 'Problème', 'Problema', 'Problema'),
    cardHeading: '症状',
    choices: [
      c('toothache', t('Toothache', '歯が痛い', '이가 아파요', '牙齒痛', '牙疼', 'Zahnschmerzen', 'Mal de dents', 'Mal di denti', 'Dolor de muelas')),
      c('swelling', t('Swollen gum or face', '歯ぐき・顔が腫れている', '잇몸 · 얼굴이 부었어요', '牙齦・臉腫起來', '牙龈・脸肿了', 'Geschwollenes Zahnfleisch oder Gesicht', 'Gencive ou visage gonflé', 'Gengiva o viso gonfio', 'Encía o cara hinchada')),
      c('broken', t('Broken or chipped tooth', '歯が欠けた・折れた', '이가 깨졌어요 · 부러졌어요', '牙齒缺角・斷掉', '牙齿缺角・断了', 'Abgebrochener Zahn', 'Dent cassée ou ébréchée', 'Dente rotto o scheggiato', 'Diente roto o astillado')),
      c('filling', t('A filling or crown came out', '詰め物・かぶせ物が取れた', '때운 것 · 씌운 것이 빠졌어요', '補牙的填充物・牙套掉了', '补牙的填充物・牙冠掉了', 'Füllung oder Krone ist herausgefallen', 'Un plombage ou une couronne est tombé', 'È caduta un’otturazione o una corona', 'Se cayó un empaste o una corona')),
      c('sensitive', t('Hurts with cold or hot', '冷たい物・熱い物がしみる', '차갑거나 뜨거운 게 시려요', '冷熱會痠痛', '冷热会酸痛', 'Schmerzt bei Kälte oder Hitze', 'Sensible au froid ou au chaud', 'Fa male con freddo o caldo', 'Duele con frío o calor')),
      c('bleeding', t('Bleeding gums', '歯ぐきから血が出る', '잇몸에서 피가 나요', '牙齦出血', '牙龈出血', 'Zahnfleischbluten', 'Gencives qui saignent', 'Gengive che sanguinano', 'Encías que sangran')),
      c('wisdom', t('Wisdom tooth pain', '親知らずが痛い', '사랑니가 아파요', '智齒痛', '智齿疼', 'Weisheitszahn schmerzt', 'Douleur de dent de sagesse', 'Dolore al dente del giudizio', 'Dolor de muela del juicio')),
      c('injury', t('Hit my mouth / tooth knocked out', '口をぶつけた・歯が抜けた', '입을 부딪쳤어요 · 이가 빠졌어요', '撞到嘴巴・牙齒掉了', '撞到嘴巴・牙齿掉了', 'Mund angeschlagen / Zahn ausgeschlagen', 'Choc à la bouche / dent tombée', 'Colpo alla bocca / dente caduto', 'Golpe en la boca / se me cayó un diente')),
      c('denture', t('Broken denture or braces', '入れ歯・矯正装置が壊れた', '틀니 · 교정 장치가 망가졌어요', '假牙・牙套（矯正器）壞了', '假牙・牙套（矫正器）坏了', 'Prothese oder Zahnspange kaputt', 'Dentier ou appareil cassé', 'Dentiera o apparecchio rotto', 'Dentadura o brackets rotos')),
    ],
  },
  {
    id: 'where', single: false,
    title: t('Where', '場所', '위치', '位置', '位置', 'Wo', 'Où', 'Dove', 'Dónde'),
    cardHeading: '場所',
    choices: [
      c('upper-right', t('Upper right', '右上', '오른쪽 위', '右上', '右上', 'Oben rechts', 'En haut à droite', 'In alto a destra', 'Arriba a la derecha')),
      c('upper-left', t('Upper left', '左上', '왼쪽 위', '左上', '左上', 'Oben links', 'En haut à gauche', 'In alto a sinistra', 'Arriba a la izquierda')),
      c('lower-right', t('Lower right', '右下', '오른쪽 아래', '右下', '右下', 'Unten rechts', 'En bas à droite', 'In basso a destra', 'Abajo a la derecha')),
      c('lower-left', t('Lower left', '左下', '왼쪽 아래', '左下', '左下', 'Unten links', 'En bas à gauche', 'In basso a sinistra', 'Abajo a la izquierda')),
      c('front', t('Front teeth', '前歯', '앞니', '門牙', '门牙', 'Vorderzähne', 'Dents de devant', 'Denti davanti', 'Dientes de delante')),
    ],
  },
  pharmacist('since'),
  {
    id: 'request', single: false,
    title: t('Requests & payment', '希望・支払い', '희망 · 결제', '希望・付款', '希望・付款', 'Wünsche & Zahlung', 'Souhaits et paiement', 'Richieste e pagamento', 'Peticiones y pago'),
    cardHeading: 'ご希望・お支払い',
    choices: [
      c('temporary', t('I’m traveling: only emergency treatment today, please', '旅行中です。今日は応急処置だけお願いします', '여행 중이에요. 오늘은 응급 처치만 부탁해요', '我在旅行中，今天只想做緊急處理', '我在旅行中，今天只想做应急处理', 'Ich bin auf Reisen: heute bitte nur eine Notbehandlung', 'Je suis en voyage : seulement un soin d’urgence aujourd’hui', 'Sono in viaggio: oggi solo un trattamento d’urgenza', 'Estoy de viaje: hoy solo un tratamiento de urgencia')),
      c('leaving', t('I’m leaving Japan soon and can’t come back', 'もうすぐ帰国するので、通院できません', '곧 귀국해서 다시 올 수 없어요', '我快要回國了，沒辦法再回診', '我快要回国了，没办法再复诊', 'Ich reise bald ab und kann nicht wiederkommen', 'Je quitte bientôt le Japon et ne pourrai pas revenir', 'Lascio presto il Giappone e non posso tornare', 'Me voy pronto de Japón y no puedo volver')),
      c('no-insurance', t('No Japanese health insurance (I’ll pay the full cost)', '日本の健康保険はありません（全額自己負担で払います）', '일본 건강보험이 없어요 (전액 본인 부담으로 낼게요)', '我沒有日本的健康保險（全額自費）', '我没有日本的医疗保险（全额自费）', 'Keine japanische Krankenversicherung (ich zahle alles selbst)', 'Pas d’assurance maladie japonaise (je paie la totalité)', 'Nessuna assicurazione sanitaria giapponese (pago tutto io)', 'Sin seguro médico japonés (pago el total)')),
      c('travel-insurance', t('I have travel insurance (please give me documents for a claim)', '海外旅行保険に入っています（請求用の書類をください）', '여행자 보험이 있어요 (청구용 서류를 주세요)', '我有旅遊保險（請給我申請理賠用的文件）', '我有旅游保险（请给我理赔用的文件）', 'Ich habe eine Reiseversicherung (bitte Unterlagen für die Erstattung)', 'J’ai une assurance voyage (merci de me donner les documents pour le remboursement)', 'Ho un’assicurazione di viaggio (mi servono i documenti per il rimborso)', 'Tengo seguro de viaje (necesito los documentos para reclamar)')),
      c('cost-first', t('Please tell me the cost before treatment', '治療の前に費用を教えてください', '치료 전에 비용을 알려 주세요', '治療前請先告訴我費用', '治疗前请先告诉我费用', 'Bitte nennen Sie mir vorher die Kosten', 'Dites-moi le prix avant le soin, s’il vous plaît', 'Mi dica il costo prima del trattamento', 'Dígame el precio antes del tratamiento')),
      c('card-pay', t('I’d like to pay by credit card', 'クレジットカードで払いたいです', '신용카드로 내고 싶어요', '我想刷信用卡', '我想刷信用卡', 'Ich möchte mit Kreditkarte zahlen', 'Je voudrais payer par carte', 'Vorrei pagare con carta di credito', 'Quisiera pagar con tarjeta')),
    ],
  },
  pharmacist('conditions'),
];

export const dentistIntro: Localized = t(
  'I don’t speak Japanese.\nI’d like to see a dentist about the following.',
  '日本語が話せません。\n次のことで歯の診察を受けたいです。',
  '일본어를 못 합니다.\n다음 증상으로 치과 진료를 받고 싶어요.',
  '我不會說日語。\n我想因為下面的問題看牙醫。',
  '我不会说日语。\n我想因为下面的问题看牙医。',
  'Ich spreche kein Japanisch.\nIch möchte wegen Folgendem zum Zahnarzt.',
  'Je ne parle pas japonais.\nJe voudrais voir un dentiste pour ce qui suit.',
  'Non parlo giapponese.\nVorrei farmi visitare dal dentista per quanto segue.',
  'No hablo japonés.\nQuisiera ver a un dentista por lo siguiente.',
);

export const dentistCardTitle = '歯科医院の方へ';

export const dentistAnswerHeading: Localized = t(
  'Staff: point to answer', 'スタッフの方：指差しでお答えください', '직원분: 손가락으로 가리켜 답해 주세요', '工作人員：請用手指點選回答', '工作人员：请用手指点选回答',
  'Personal: Bitte auf die Antwort zeigen', 'Personnel : montrez la réponse du doigt', 'Personale: indichi la risposta', 'Personal: señale la respuesta',
);

export const dentistQuickHeading: Localized = t(
  'Tap to say', '伝えたいこと', '눌러서 말하기', '點一下表達', '点一下表达',
  'Antippen und sagen', 'Touchez pour dire', 'Tocca per dire', 'Toque para decir',
);

export const dentistPickPrompt: Localized = t(
  'Pick at least one', '1つ以上選んでください', '하나 이상 고르세요', '請至少選擇一項', '请至少选择一项',
  'Wählen Sie mindestens eins', 'Choisissez au moins un élément', 'Scegli almeno una voce', 'Elige al menos una opción',
);

export const dentistDisclaimer: Localized = t(
  'Not medical advice. This card only helps you talk to dental staff. In an emergency, call 119.',
  'このカードは診断・治療を行うものではなく、歯科医院の方と話すための補助です。緊急のときは119番に電話してください。',
  '의료 조언이 아닙니다. 치과 직원과 대화를 돕는 카드일 뿐입니다. 응급 시에는 119에 전화하세요.',
  '本卡片不提供醫療建議，只協助您與牙科人員溝通。緊急時請撥打119。',
  '本卡片不提供医疗建议，只协助您与牙科人员沟通。紧急时请拨打119。',
  'Keine medizinische Beratung. Diese Karte hilft nur bei der Verständigung mit dem Praxispersonal. Im Notfall 119 anrufen.',
  'Ceci n’est pas un avis médical. Cette carte aide seulement à communiquer avec le cabinet dentaire. En cas d’urgence, appelez le 119.',
  'Non è un consiglio medico. Questa scheda aiuta solo a comunicare con lo studio dentistico. In caso di emergenza, chiama il 119.',
  'No es consejo médico. Esta tarjeta solo ayuda a hablar con el personal de la clínica dental. En una emergencia, llame al 119.',
);

// ---- 本人が見せる一言（診察台の上でも使う） ----
export const dentistQuickPhrases: StaffPhrase[] = [
  { id: 'say-hurts', ...t('It hurts.', '痛いです。', '아파요.', '會痛。', '疼。', 'Das tut weh.', 'Ça fait mal.', 'Fa male.', 'Me duele.') },
  { id: 'say-stop', ...t('Please stop for a moment.', '少し止めてください。', '잠깐 멈춰 주세요.', '請先停一下。', '请先停一下。', 'Bitte kurz aufhören.', 'Arrêtez un instant, s’il vous plaît.', 'Si fermi un attimo, per favore.', 'Pare un momento, por favor.') },
  { id: 'say-english', ...t('Is there a dentist who speaks English?', '英語が話せる先生はいますか？', '영어를 할 수 있는 선생님이 있나요?', '有會說英語的醫師嗎？', '有会说英语的医生吗？', 'Gibt es einen Zahnarzt, der Englisch spricht?', 'Y a-t-il un dentiste qui parle anglais ?', 'C’è un dentista che parla inglese?', '¿Hay algún dentista que hable inglés?') },
  { id: 'say-cost', ...t('About how much will it cost?', '費用はだいたいいくらですか？', '비용은 대략 얼마인가요?', '費用大概多少？', '费用大概多少？', 'Was kostet es ungefähr?', 'Combien cela coûtera-t-il environ ?', 'Quanto costerà più o meno?', '¿Cuánto costará más o menos?') },
  { id: 'say-eat', ...t('When can I eat and drink?', 'いつから食べたり飲んだりできますか？', '언제부터 먹고 마실 수 있나요?', '什麼時候可以吃東西、喝水？', '什么时候可以吃东西、喝水？', 'Wann darf ich wieder essen und trinken?', 'Quand puis-je manger et boire ?', 'Quando posso mangiare e bere?', '¿Cuándo puedo comer y beber?') },
];

// ---- スタッフ・先生が指差す質問・説明と、本人が返す答え ----
const yes: CardChoice = { id: 'yes', pictogram: '⭕', label: t('Yes', 'はい', '예', '是', '是', 'Ja', 'Oui', 'Sì', 'Sí') };
const no: CardChoice = { id: 'no', pictogram: '❌', label: t('No', 'いいえ', '아니요', '不是', '不是', 'Nein', 'Non', 'No', 'No') };
const yesNo = [yes, no];

export const dentistPhrases: StaffPhrase[] = [
  { id: 'yes', ...yes.label },
  { id: 'no', ...no.label },
  { id: 'insurance', ...t('Do you have a health insurance card?', '保険証はお持ちですか？', '보험증 있으세요?', '請問有健保卡嗎？', '请问有医保卡吗？', 'Haben Sie eine Versichertenkarte?', 'Avez-vous une carte d’assurance maladie ?', 'Ha la tessera dell’assicurazione sanitaria?', '¿Tiene tarjeta de seguro médico?'), replies: [
    c('travel', t('Travel insurance only', '海外旅行保険だけです', '여행자 보험만 있어요', '只有旅遊保險', '只有旅游保险', 'Nur Reiseversicherung', 'Seulement une assurance voyage', 'Solo assicurazione di viaggio', 'Solo seguro de viaje')),
    c('none', t('No insurance', '保険はありません', '보험이 없어요', '沒有保險', '没有保险', 'Keine Versicherung', 'Pas d’assurance', 'Nessuna assicurazione', 'Sin seguro')),
  ] },
  { id: 'form', ...t('Please fill in this form. I’ll help by pointing.', 'この用紙に記入してください。指差しでお手伝いします。', '이 용지를 작성해 주세요. 손으로 가리켜 도와드릴게요.', '請填寫這張表格，我會用手指幫您。', '请填写这张表格，我会用手指帮您。', 'Bitte füllen Sie dieses Formular aus. Ich helfe durch Zeigen.', 'Remplissez ce formulaire. Je vous aide en montrant du doigt.', 'Compili questo modulo. La aiuto indicando.', 'Rellene este formulario. Le ayudo señalando.') },
  { id: 'open', ...t('Please open your mouth wide.', '口を大きく開けてください。', '입을 크게 벌려 주세요.', '請把嘴巴張大。', '请把嘴张大。', 'Bitte den Mund weit öffnen.', 'Ouvrez grand la bouche, s’il vous plaît.', 'Apra bene la bocca, per favore.', 'Abra bien la boca, por favor.') },
  { id: 'does-hurt', ...t('Does this hurt?', 'ここは痛みますか？', '여기 아프세요?', '這裡會痛嗎？', '这里疼吗？', 'Tut das weh?', 'Est-ce que ça fait mal ici ?', 'Fa male qui?', '¿Le duele aquí?'), replies: yesNo },
  { id: 'xray', ...t('We will take an X-ray.', 'レントゲンを撮ります。', '엑스레이를 찍을게요.', '我們要照X光。', '我们要拍X光。', 'Wir machen ein Röntgenbild.', 'Nous allons faire une radio.', 'Facciamo una radiografia.', 'Vamos a hacer una radiografía.'), replies: [
    yes,
    c('pregnant', t('I may be pregnant', '妊娠しているかもしれません', '임신했을 수도 있어요', '我可能懷孕了', '我可能怀孕了', 'Ich bin vielleicht schwanger', 'Je suis peut-être enceinte', 'Potrei essere incinta', 'Puede que esté embarazada')),
  ] },
  { id: 'anesthesia', ...t('We will use a local anesthetic. Is that OK?', '麻酔をします。よろしいですか？', '마취를 할게요. 괜찮으세요?', '要打麻醉，可以嗎？', '要打麻药，可以吗？', 'Wir geben eine örtliche Betäubung. Ist das in Ordnung?', 'Nous allons faire une anesthésie locale. D’accord ?', 'Facciamo un’anestesia locale. Va bene?', 'Vamos a poner anestesia local. ¿De acuerdo?'), replies: [
    yes,
    c('anesthesia-trouble', t('I had a problem with anesthesia before', '以前、麻酔で具合が悪くなりました', '전에 마취로 문제가 있었어요', '我以前打麻醉不舒服過', '我以前打麻药不舒服过', 'Ich hatte schon einmal Probleme mit Betäubung', 'J’ai déjà eu un problème avec une anesthésie', 'Ho già avuto problemi con l’anestesia', 'Ya tuve un problema con la anestesia')),
  ] },
  { id: 'temporary-done', ...t('Today we did a temporary treatment. Please see a dentist again at home.', '今日は応急処置をしました。帰国後に歯科で続きの治療を受けてください。', '오늘은 응급 처치를 했어요. 귀국 후 치과에서 계속 치료를 받으세요.', '今天做了緊急處理，回國後請再去看牙醫。', '今天做了应急处理，回国后请再去看牙医。', 'Heute gab es eine vorläufige Behandlung. Bitte gehen Sie zu Hause wieder zum Zahnarzt.', 'Aujourd’hui c’était un soin provisoire. Consultez un dentiste chez vous.', 'Oggi abbiamo fatto un trattamento provvisorio. Vada di nuovo dal dentista a casa.', 'Hoy hicimos un tratamiento provisional. Vuelva al dentista en su país.') },
  { id: 'come-back', ...t('Please come back on another day.', '後日もう一度来てください。', '다른 날 다시 와 주세요.', '請改天再來一次。', '请改天再来一次。', 'Bitte kommen Sie an einem anderen Tag wieder.', 'Revenez un autre jour, s’il vous plaît.', 'Torni un altro giorno, per favore.', 'Vuelva otro día, por favor.'), replies: [
    yes,
    c('cannot', t('I can’t, I’m leaving Japan', '帰国するので来られません', '귀국해서 올 수 없어요', '我要回國了，沒辦法來', '我要回国了，没办法来', 'Das geht nicht, ich reise ab', 'Impossible, je quitte le Japon', 'Non posso, lascio il Giappone', 'No puedo, me voy de Japón')),
  ] },
  { id: 'no-eat', ...t('Please don’t eat or drink for one hour.', '1時間は飲んだり食べたりしないでください。', '1시간 동안 먹거나 마시지 마세요.', '一小時內請不要吃東西或喝水。', '一小时内请不要吃东西或喝水。', 'Bitte eine Stunde nichts essen oder trinken.', 'Ne mangez et ne buvez pas pendant une heure.', 'Non mangi né beva per un’ora.', 'No coma ni beba durante una hora.') },
  { id: 'appointment', ...t('We are fully booked today. Without an appointment, you may need to wait.', '本日は予約でいっぱいです。予約がないとお待ちいただくことがあります。', '오늘은 예약이 다 찼어요. 예약이 없으면 기다리실 수 있어요.', '今天預約已滿，沒有預約可能要等。', '今天预约已满，没有预约可能要等。', 'Heute sind wir ausgebucht. Ohne Termin müssen Sie eventuell warten.', 'Nous sommes complets aujourd’hui. Sans rendez-vous, il faudra peut-être attendre.', 'Oggi siamo al completo. Senza appuntamento potrebbe dover aspettare.', 'Hoy estamos completos. Sin cita quizá tenga que esperar.') },
  { id: 'cash-only', ...t('Sorry, cash only.', '申し訳ありません、現金のみです。', '죄송합니다. 현금만 가능해요.', '不好意思，只收現金。', '不好意思，只收现金。', 'Leider nur Barzahlung.', 'Désolé, espèces uniquement.', 'Mi dispiace, solo contanti.', 'Lo siento, solo efectivo.') },
];
