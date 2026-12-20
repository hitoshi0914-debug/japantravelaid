// 各カードのページの下に出す説明（使う場面・役に立つ一言・コツ）。英語・日本語だけ。
// 2026-12-17 AdSense 2回目の不承認（有用性の低いコンテンツ）を受けて、操作画面だけで文章がなかったカードのページに追加。
// 診断・処方・薬の推奨にあたる表現は書かない。

export interface Phrase { ja: string; romaji: string; en: string }
interface Text { when: string[]; tips: string[] }
export interface CardAbout { phrases: Phrase[]; en: Text; ja: Text }

export const cardAboutUi = {
  en: { h: 'About this card', when: 'When to use it', phrases: 'Useful phrases', tips: 'Tips' },
  ja: { h: 'このカードについて', when: '使う場面', phrases: '覚えておくと便利な一言', tips: 'コツ' },
} as const;

export const cardAbout: Record<string, CardAbout> = {
  pharmacist: {
    phrases: [
      { ja: '薬剤師さんはいますか？', romaji: 'Yakuzaishi-san wa imasu ka?', en: 'Is there a pharmacist here?' },
      { ja: '眠くならない薬はありますか？', romaji: 'Nemuku naranai kusuri wa arimasu ka?', en: 'Is there one that does not make you drowsy?' },
      { ja: '一日何回飲みますか？', romaji: 'Ichinichi nankai nomimasu ka?', en: 'How many times a day do I take it?' },
      { ja: 'アレルギーがあります', romaji: 'Arerugī ga arimasu', en: 'I have an allergy.' },
    ],
    en: {
      when: [
        'You have a cold, headache, stomach trouble, a skin problem or another minor symptom, and the drugstore staff do not speak English.',
        'You want to tell staff who will take the medicine (an adult, a child or an older person), how long you have had the symptoms, and whether you are pregnant, have allergies or take other medicine.',
        'A pharmacist (薬剤師) or registered seller (登録販売者) asks you questions and you want to answer by pointing.',
      ],
      tips: [
        'Prepare your answers before you go in. Your choices stay on your phone, so you only need to show the screen at the counter.',
        'Some medicine (Class 1, 第1類) can only be sold when a pharmacist is on duty, which is often not the case late at night.',
        'The card only passes on what you tap. Which product to buy is decided with the staff; always follow the directions on the box.',
        'If symptoms are severe or getting worse, see a doctor. In an emergency call 119.',
      ],
    },
    ja: {
      when: [
        'かぜ・頭痛・胃の不調・皮膚のトラブルなどの軽い症状で、ドラッグストアの店員に英語が通じないとき。',
        '誰が飲むのか（大人・子ども・高齢の人）、いつからか、妊娠中か、アレルギーやほかに飲んでいる薬があるかを伝えたいとき。',
        '薬剤師・登録販売者から質問され、指差しで答えたいとき。',
      ],
      tips: [
        'お店に入る前に選んでおきましょう。選んだ内容はスマホに残るので、レジでは画面を見せるだけです。',
        '第1類医薬品は薬剤師がいるときしか買えず、夜遅くは薬剤師がいないことがよくあります。',
        'カードはタップした内容を伝えるだけです。どの製品にするかは店員と決め、箱の用法・用量に従ってください。',
        '症状が重い・悪くなっているときは医師に相談を。緊急時は 119 です。',
      ],
    },
  },
  salon: {
    phrases: [
      { ja: '予約していません。今できますか？', romaji: 'Yoyaku shite imasen. Ima dekimasu ka?', en: 'I have no reservation. Can you do it now?' },
      { ja: 'この写真のようにしてください', romaji: 'Kono shashin no yō ni shite kudasai', en: 'Please make it like this photo.' },
      { ja: '少しだけ切ってください', romaji: 'Sukoshi dake kitte kudasai', en: 'Just a little off, please.' },
      { ja: 'いくらですか？', romaji: 'Ikura desu ka?', en: 'How much is it?' },
    ],
    en: {
      when: [
        'You want a haircut, color, perm or shave at a Japanese beauty salon (美容室) or barber (理容室) and cannot explain the details in Japanese.',
        'You want to show length, bangs, sides and back, top and finishing clearly, so the result matches what you want.',
        'The stylist asks a question and you want to answer by tapping.',
      ],
      tips: [
        'Show a photo of the style you want together with the card.',
        'Beauty salons usually need a reservation; quick cut shops and barbers often take walk-ins.',
        'Tell the stylist about a sensitive scalp or an allergy to hair dye before color or a perm.',
        'Prices are normally shown before you start. Tipping is not expected in Japan.',
      ],
    },
    ja: {
      when: [
        '日本の美容室や理容室でカット・カラー・パーマ・顔そりを頼みたいが、細かいことを日本語で説明できないとき。',
        '長さ・前髪・横と後ろ・上・仕上げをはっきり伝えて、思いどおりにしたいとき。',
        '美容師から質問され、タップで答えたいとき。',
      ],
      tips: [
        '希望の髪型の写真もカードと一緒に見せましょう。',
        '美容室はふつう予約が必要です。カット専門店や床屋は予約なしで入れることが多いです。',
        'カラーやパーマの前に、頭皮が敏感なことやカラー剤のアレルギーを伝えましょう。',
        '料金はふつう始める前に示されます。日本ではチップは不要です。',
      ],
    },
  },
  allergy: {
    phrases: [
      { ja: 'これに〇〇は入っていますか？', romaji: 'Kore ni ... wa haitte imasu ka?', en: 'Does this contain ...?' },
      { ja: '抜いて作れますか？', romaji: 'Nuite tsukuremasu ka?', en: 'Can you make it without it?' },
      { ja: '少しでも食べられません', romaji: 'Sukoshi demo taberaremasen', en: 'I cannot eat even a small amount.' },
      { ja: 'アレルギー表はありますか？', romaji: 'Arerugī-hyō wa arimasu ka?', en: 'Do you have an allergen chart?' },
    ],
    en: {
      when: [
        'You have a food allergy and want to ask a restaurant whether a dish contains it, and whether shared oil or utensils are a problem.',
        'You eat halal, vegan, vegetarian, pescatarian or gluten-free and need to explain what you cannot eat.',
        'You want staff to answer clearly by pointing: "it contains it", "it does not", or "we can make it without".',
      ],
      tips: [
        'Ask before you order, ideally when the restaurant is not busy.',
        'Watch for hidden ingredients: soy sauce contains wheat, dashi is usually made from fish, and mirin contains alcohol.',
        'Chain restaurants often have an allergen chart on request; small restaurants usually do not.',
        'If the staff are not sure, choose another dish or restaurant. In an emergency call 119.',
      ],
    },
    ja: {
      when: [
        '食物アレルギーがあり、料理に入っているか、揚げ油や調理器具の共用が問題ないかを飲食店に聞きたいとき。',
        'ハラール・ヴィーガン・ベジタリアン・ペスカタリアン・グルテンフリーで、食べられないものを伝えたいとき。',
        '店員に「入っています」「入っていません」「抜いて作れます」を指差しで答えてほしいとき。',
      ],
      tips: [
        '注文の前に、できれば混んでいない時間に聞きましょう。',
        '隠れた材料に注意。醤油には小麦、だしにはたいてい魚、みりんにはアルコールが入っています。',
        'チェーン店では頼めばアレルギー表を見せてくれることが多く、小さなお店にはないのがふつうです。',
        '店員がはっきりわからないときは、別の料理か別のお店に。緊急時は 119 です。',
      ],
    },
  },
  taxi: {
    phrases: [
      { ja: 'ここまでお願いします', romaji: 'Koko made onegai shimasu', en: 'To this place, please.' },
      { ja: 'ここで止めてください', romaji: 'Koko de tomete kudasai', en: 'Please stop here.' },
      { ja: 'カードで払えますか？', romaji: 'Kādo de haraemasu ka?', en: 'Can I pay by card?' },
      { ja: '領収書をください', romaji: 'Ryōshūsho o kudasai', en: 'A receipt, please.' },
    ],
    en: {
      when: [
        'The driver does not recognise the English name of your hotel or destination.',
        'You want to ask about paying by card or IC card before the ride starts.',
        'During the ride you want to say "stop here", "a little further", "I am in a hurry" or "no toll roads, please".',
      ],
      tips: [
        'Paste the destination name and address in Japanese, or its phone number, which drivers can enter into the navigation system.',
        'The rear left door opens and closes automatically. Let the driver do it.',
        'Late at night (about 22:00 to 5:00) a surcharge usually applies. Tipping is not expected.',
        'Keep the receipt: it shows the taxi company and car number if you leave something behind.',
      ],
    },
    ja: {
      when: [
        'ホテルや行き先の英語名が運転手さんに通じないとき。',
        '走り出す前に、カードや IC カードで払えるか聞きたいとき。',
        '乗車中に「ここで止めて」「もう少し先」「急いでいます」「有料道路は使わないで」と伝えたいとき。',
      ],
      tips: [
        '行き先の名前と住所を日本語で、または電話番号を入れましょう。電話番号はカーナビに入れられます。',
        '後ろの左のドアは自動で開け閉めします。運転手さんにまかせましょう。',
        '深夜（おおむね22時〜5時）は割増があります。チップは不要です。',
        '領収書を取っておきましょう。忘れ物をしたときにタクシー会社と車の番号がわかります。',
      ],
    },
  },
  train: {
    phrases: [
      { ja: '乗り過ごしました', romaji: 'Norisugoshimashita', en: 'I missed my stop.' },
      { ja: 'この電車は〇〇に止まりますか？', romaji: 'Kono densha wa ... ni tomarimasu ka?', en: 'Does this train stop at ...?' },
      { ja: '電車に忘れ物をしました', romaji: 'Densha ni wasuremono o shimashita', en: 'I left something on the train.' },
      { ja: '改札が通れません', romaji: 'Kaisatsu ga tōremasen', en: 'I cannot get through the gate.' },
    ],
    en: {
      when: [
        'The ticket gate will not open, or your IC card balance is too low to exit.',
        'You missed your stop, took the wrong train or lost your ticket.',
        'You left something on the train, missed the last train, or want to ask about the Shinkansen, a JR Pass or a refund.',
      ],
      tips: [
        'Go to the staffed window (有人改札) next to the gates; staff can usually fix fare problems on the spot.',
        'Top up an IC card at the fare adjustment machine (精算機) near the gates.',
        'For a lost item, tell staff the time, line, direction and car number as soon as possible.',
        'Most city lines stop around midnight. Check the last train before you go out.',
      ],
    },
    ja: {
      when: [
        '改札が開かない、IC カードの残高が足りずに出られないとき。',
        '乗り過ごした、違う電車に乗った、切符をなくしたとき。',
        '電車に忘れ物をした、終電を逃した、新幹線・JR パス・払い戻しについて聞きたいとき。',
      ],
      tips: [
        '改札横の有人改札へ。運賃のトラブルはたいていその場で直してもらえます。',
        'IC カードのチャージは改札近くの精算機でできます。',
        '忘れ物は、時刻・路線・方向・号車をできるだけ早く駅員に伝えましょう。',
        '都市部の多くの路線は0時ごろに終わります。出かける前に終電を確かめましょう。',
      ],
    },
  },
  hospital: {
    phrases: [
      { ja: '英語が話せる医師はいますか？', romaji: 'Eigo ga hanaseru ishi wa imasu ka?', en: 'Is there a doctor who speaks English?' },
      { ja: '日本の保険はありません', romaji: 'Nihon no hoken wa arimasen', en: 'I do not have Japanese health insurance.' },
      { ja: 'クレジットカードは使えますか？', romaji: 'Kurejitto kādo wa tsukaemasu ka?', en: 'Can I pay by credit card?' },
      { ja: '診断書と領収書をください', romaji: 'Shindansho to ryōshūsho o kudasai', en: 'Please give me a medical certificate and a receipt.' },
    ],
    en: {
      when: [
        'You arrive at the reception desk of a clinic or hospital and the staff do not speak English.',
        'You want to tell them your symptoms and since when, that you have no Japanese insurance, and that you need documents for a travel insurance claim.',
        'Staff ask about insurance, your passport or the medical questionnaire (問診票) and you want to answer by pointing.',
      ],
      tips: [
        'Bring your passport and, if you have it, your travel insurance details. Reception usually asks for both.',
        'Without Japanese insurance you pay the full cost yourself, and some hospitals charge visitors more. Ask about the cost first if you are worried.',
        'Smaller clinics often accept cash only. Carry enough yen, or ask before you are seen.',
        'The card only passes on what you tap. It does not diagnose anything. If someone is seriously ill or injured, call 119.',
      ],
    },
    ja: {
      when: [
        'クリニックや病院の受付に着いたが、受付の人に英語が通じないとき。',
        '症状といつからか、日本の保険がないこと、旅行保険の請求用の書類がほしいことを伝えたいとき。',
        '保険証・パスポート・問診票について聞かれ、指差しで答えたいとき。',
      ],
      tips: [
        'パスポートと、あれば海外旅行保険の情報を持って行きましょう。受付でたいてい両方聞かれます。',
        '日本の保険がないと全額自己負担で、旅行者には割増の料金を設定している病院もあります。心配なら先に費用を聞きましょう。',
        '小さなクリニックは現金だけのことが多いです。円を多めに持つか、診察の前に確かめましょう。',
        'カードはタップした内容を伝えるだけで、診断はしません。重い病気やけがのときは119番へ。',
      ],
    },
  },
  lost: {
    phrases: [
      { ja: '財布をなくしました', romaji: 'Saifu o nakushimashita', en: 'I lost my wallet.' },
      { ja: '盗まれました', romaji: 'Nusumaremashita', en: 'It was stolen.' },
      { ja: '受理番号を書いてください', romaji: 'Juri bangō o kaite kudasai', en: 'Please write down the report number.' },
      { ja: '交番はどこですか？', romaji: 'Kōban wa doko desu ka?', en: 'Where is the police box?' },
    ],
    en: {
      when: [
        'You lost your wallet, phone, passport or bag, or something was stolen, and the officer at the police box (交番) does not speak English.',
        'You left something on a train, bus or taxi and want to ask whether it has been handed in.',
        'You need a report number (受理番号) for a travel insurance claim, or you found something and want to hand it in.',
      ],
      tips: [
        'Write down where and when you last had the item before you go. Station or shop names copied from Google Maps are easiest for staff to read.',
        'For things left on a train or bus, ask the railway or bus company first; they keep items for a few days before passing them to the police.',
        'Call your card company to stop a lost credit card, and contact your embassy if you lost your passport.',
        'For a crime happening now or an emergency, call 110 (police).',
      ],
    },
    ja: {
      when: [
        '財布・スマホ・パスポート・かばんをなくした、盗まれたが、交番のお巡りさんに英語が通じないとき。',
        '電車・バス・タクシーに忘れ物をして、届いていないか聞きたいとき。',
        '海外旅行保険の請求に使う受理番号がほしいとき、落とし物を拾って届けたいとき。',
      ],
      tips: [
        '行く前に、最後に持っていた場所と時間を書いておきましょう。Google マップからコピーした駅名・店名だと読み取ってもらいやすいです。',
        '電車・バスの忘れ物は、まず鉄道・バス会社に問い合わせを。数日保管したあと警察に届けられます。',
        'クレジットカードはカード会社に電話して止め、パスポートは大使館・領事館に連絡しましょう。',
        'いま起きている事件や緊急のときは110番（警察）へ。',
      ],
    },
  },
  dentist: {
    phrases: [
      { ja: '歯が痛いです', romaji: 'Ha ga itai desu', en: 'I have a toothache.' },
      { ja: '詰め物が取れました', romaji: 'Tsumemono ga toremashita', en: 'My filling came out.' },
      { ja: '応急処置だけお願いします', romaji: 'Ōkyū shochi dake onegai shimasu', en: 'Only emergency treatment, please.' },
      { ja: '痛いです。少し止めてください', romaji: 'Itai desu. Sukoshi tomete kudasai', en: 'It hurts. Please stop for a moment.' },
    ],
    en: {
      when: [
        'You get a toothache, a swollen gum, a broken tooth or a lost filling or crown while traveling, and the dental staff do not speak English.',
        'You want to say which tooth (upper or lower, left or right), since when, and that you only want emergency treatment because you are leaving Japan soon.',
        'In the chair, you want to say “it hurts” or “please stop”, or answer questions about X-rays and anesthesia by pointing.',
      ],
      tips: [
        'Japan has many small dental clinics (歯科). Most work by appointment, so calling ahead or asking your hotel to call saves waiting.',
        'Treatment in Japan often takes several visits. If you are leaving soon, say so first and ask for temporary treatment only.',
        'Without Japanese insurance you pay the full cost. Ask about the price before treatment and keep the receipt for your insurance.',
        'The card only passes on what you tap; the dentist decides the treatment. For a serious injury to the face or jaw, call 119.',
      ],
    },
    ja: {
      when: [
        '旅行中に歯が痛い・歯ぐきが腫れた・歯が欠けた・詰め物が取れたが、歯科医院の人に英語が通じないとき。',
        'どの歯か（上下・左右）、いつからか、もうすぐ帰国するので応急処置だけにしてほしいことを伝えたいとき。',
        '診察台の上で「痛い」「少し止めて」と伝えたい、レントゲンや麻酔について指差しで答えたいとき。',
      ],
      tips: [
        '日本には小さな歯科医院がたくさんあります。予約制が多いので、事前に電話するかホテルの人に頼むと待ち時間が減ります。',
        '日本の歯の治療は何回か通うことが多いです。帰国が近いなら最初に伝えて、応急処置だけをお願いしましょう。',
        '日本の保険がないと全額自己負担です。治療の前に費用を聞き、保険のために領収書をもらいましょう。',
        'カードはタップした内容を伝えるだけで、治療は歯科医師が決めます。顔やあごの大きなけがは119番へ。',
      ],
    },
  },
  hotel: {
    phrases: [
      { ja: '荷物を預かってもらえますか？', romaji: 'Nimotsu o azukatte moraemasu ka?', en: 'Can you keep my luggage?' },
      { ja: 'お湯が出ません', romaji: 'Oyu ga demasen', en: 'There is no hot water.' },
      { ja: 'タオルをもう一枚ください', romaji: 'Taoru o mō ichimai kudasai', en: 'One more towel, please.' },
      { ja: 'タクシーを呼んでください', romaji: 'Takushī o yonde kudasai', en: 'Please call a taxi.' },
    ],
    en: {
      when: [
        'You arrive before check-in or leave after check-out and want the front desk to keep your luggage.',
        'You want a later check-out, extra towels or a blanket, or no room cleaning today.',
        'Something in the room is wrong (no hot water, the air conditioner, the toilet, Wi-Fi, a smoky smell) and the staff do not speak much English.',
      ],
      tips: [
        'Write your room number on the card so staff can help you right away.',
        'Most hotels keep luggage for free on the day of check-in and check-out. Keep the tag they give you.',
        'Late check-out often costs extra. The card shows their answer, and you can say “no, thank you”.',
        'The front desk can also call a taxi, help you send luggage to the airport, and tell you where the nearest convenience store or laundry is.',
      ],
    },
    ja: {
      when: [
        'チェックイン前に着いた、チェックアウト後も荷物を預けたいとき。',
        'チェックアウトを遅らせたい、タオルや毛布がほしい、今日は掃除が要らないとき。',
        'お湯が出ない・エアコン・トイレ・Wi-Fi・たばこの臭いなど部屋の困りごとがあり、スタッフに英語があまり通じないとき。',
      ],
      tips: [
        'カードに部屋番号を書いておくと、すぐに対応してもらえます。',
        '多くのホテルはチェックイン・チェックアウトの日は無料で荷物を預かってくれます。もらった札はなくさずに。',
        'レイトチェックアウトは追加料金のことが多いです。答えはカードに出るので、「では結構です」も伝えられます。',
        'フロントではタクシーを呼ぶ、空港へ荷物を送る、近くのコンビニやコインランドリーを教えてもらうこともできます。',
      ],
    },
  },
  konbini: {
    phrases: [
      { ja: '温めてください', romaji: 'Atatamete kudasai', en: 'Please heat it up.' },
      { ja: '袋はいりません', romaji: 'Fukuro wa irimasen', en: 'No bag, thank you.' },
      { ja: '空港へ荷物を送りたいです', romaji: 'Kūkō e nimotsu o okuritai desu', en: 'I want to send luggage to the airport.' },
      { ja: 'トイレを借りてもいいですか？', romaji: 'Toire o karite mo ii desu ka?', en: 'May I use the toilet?' },
    ],
    en: {
      when: [
        'At the register, staff ask quick questions (heat it up? a bag? chopsticks? a point card?) and you want to answer by pointing.',
        'You want to top up your IC card with cash, pay with your phone, or find an ATM that takes foreign cards.',
        'You want to send your suitcase to the airport or your next hotel, or pick up a package, and need help with the shipping form.',
      ],
      tips: [
        'Bags cost a few yen in Japan, so staff will ask whether you need one.',
        'Many convenience stores can send luggage by home-delivery service (宅配便). For the airport, send it at least two days before your flight.',
        'Write the airport and terminal or the hotel address on the card; copying the Japanese from your booking is easiest.',
        'Age checks for alcohol and tobacco are done by tapping the screen at the register.',
      ],
    },
    ja: {
      when: [
        'レジで「温めますか」「袋は」「お箸は」「ポイントカードは」と聞かれ、指差しで答えたいとき。',
        'ICカードに現金でチャージしたい、スマホで払いたい、海外のカードが使える ATM を探したいとき。',
        'スーツケースを空港や次のホテルへ送りたい、荷物を受け取りたいが、送り状の書き方がわからないとき。',
      ],
      tips: [
        '日本ではレジ袋が有料なので、袋が要るか聞かれます。',
        '多くのコンビニで宅配便が送れます。空港へは飛行機の2日前までに送りましょう。',
        'カードに空港とターミナル、またはホテルの住所を書きましょう。予約の日本語をコピーすると確実です。',
        'お酒・たばこの年齢確認は、レジの画面をタッチして行います。',
      ],
    },
  },
  onsen: {
    phrases: [
      { ja: 'タトゥーがあっても入れますか？', romaji: 'Tatū ga atte mo hairemasu ka?', en: 'Can I enter with a tattoo?' },
      { ja: 'タオルを借りられますか？', romaji: 'Taoru o kariraremasu ka?', en: 'Can I rent a towel?' },
      { ja: '男湯／女湯はどちらですか？', romaji: 'Otokoyu / onnayu wa dochira desu ka?', en: 'Which is the men’s / women’s bath?' },
      { ja: '貸切風呂はありますか？', romaji: 'Kashikiri buro wa arimasu ka?', en: 'Is there a private bath?' },
    ],
    en: {
      when: [
        'You want to ask at the reception of a hot spring (温泉) or public bath (銭湯) whether you can enter with a tattoo, or whether covering it with a sticker is enough.',
        'You did not bring a towel, are with a child, or it is your first time and you want staff to explain how it works.',
        'Staff tell you a bath rule in Japanese and you want to understand it.',
      ],
      tips: [
        'Rules on tattoos differ from place to place. Many public baths (sento) accept them, while some hot spring resorts do not, or allow small ones covered by a sticker.',
        'Wash your body at the shower seats before getting into the bath, and keep your towel out of the water.',
        'Baths are separated by gender and you bathe without a swimsuit. The curtains are often blue (男, men) and red (女, women).',
        'If you have a heart condition or high blood pressure, or have been drinking, take care with hot water; ask a doctor if you are unsure.',
      ],
    },
    ja: {
      when: [
        '温泉や銭湯の受付で、タトゥーがあっても入れるか、シールで隠せばよいかを聞きたいとき。',
        'タオルを持っていない、子ども連れ、初めてで入り方を教えてほしいとき。',
        '入浴のマナーを日本語で言われ、意味を知りたいとき。',
      ],
      tips: [
        'タトゥーの扱いは施設によって違います。銭湯は入れることが多く、温泉施設では断られたり、小さければシールで隠せば入れたりします。',
        '湯船に入る前に洗い場で体を洗い、タオルはお湯に入れないようにしましょう。',
        '男女別で、水着は着ずに入ります。のれんは青（男）と赤（女）のことが多いです。',
        '心臓の病気や高血圧のある人、お酒を飲んだあとは熱いお湯に気をつけて。心配なら医師に相談しましょう。',
      ],
    },
  },
  sim: {
    phrases: [
      { ja: '旅行者用のSIMはありますか？', romaji: 'Ryokōsha-yō no shimu wa arimasu ka?', en: 'Do you have a SIM for tourists?' },
      { ja: 'インターネットにつながりません', romaji: 'Intānetto ni tsunagarimasen', en: 'The internet does not work.' },
      { ja: '設定をお願いできますか？', romaji: 'Settei o onegai dekimasu ka?', en: 'Could you set it up for me?' },
      { ja: '充電器はありますか？', romaji: 'Jūdenki wa arimasu ka?', en: 'Do you have a charger?' },
    ],
    en: {
      when: [
        'You want to buy a prepaid SIM or eSIM for tourists, or rent a pocket Wi-Fi, at a phone shop, an electronics store or the airport.',
        'Your SIM is not recognized, the eSIM QR code does not work, or you ran out of data, and you need help in Japanese.',
        'You need a charger or cable, or your phone is broken.',
      ],
      tips: [
        'Tourist SIMs and eSIMs are easiest to buy at airport counters and large electronics stores. Some phone carrier shops only sell to residents.',
        'Check that your phone is unlocked (SIM-free) and, for an eSIM, that it supports eSIM.',
        'Most tourist plans are data only. For calls, use internet calling apps.',
        'Bring your passport; some shops ask for it.',
      ],
    },
    ja: {
      when: [
        '携帯ショップ・家電量販店・空港で、旅行者用のプリペイド SIM や eSIM を買いたい、ポケット Wi-Fi を借りたいとき。',
        'SIM が認識されない、eSIM の QR コードが使えない、データを使い切ったなどで、日本語で相談したいとき。',
        '充電器やケーブルがほしい、スマホが壊れたとき。',
      ],
      tips: [
        '旅行者用の SIM・eSIM は空港のカウンターや大型の家電量販店が買いやすいです。通信会社のショップには日本に住む人にしか売らないところもあります。',
        'スマホが SIM フリーか、eSIM なら対応しているかを確かめておきましょう。',
        '旅行者向けはデータ通信だけのプランが多いです。電話はネット通話アプリを使いましょう。',
        'パスポートを持って行きましょう。求められることがあります。',
      ],
    },
  },
  bus: {
    phrases: [
      { ja: '〇〇に着いたら教えてください', romaji: '... ni tsuitara oshiete kudasai', en: 'Please tell me when we reach ...' },
      { ja: 'このバスは〇〇に行きますか？', romaji: 'Kono basu wa ... ni ikimasu ka?', en: 'Does this bus go to ...?' },
      { ja: '整理券を取り忘れました', romaji: 'Seiriken o toriwasuremashita', en: 'I forgot to take a numbered ticket.' },
      { ja: '一万円札しかありません', romaji: 'Ichiman-en satsu shika arimasen', en: 'I only have a 10,000 yen bill.' },
    ],
    en: {
      when: [
        'You are on a local bus in the countryside and want the driver to tell you when you reach your stop.',
        'You are not sure which bus goes to your destination, or where to catch the bus back.',
        'You forgot to take a numbered ticket (整理券), only have a large bill, or want to ask whether your IC card works.',
      ],
      tips: [
        'On many local buses you get on at the middle or rear door, take a numbered ticket, and pay at the front when you get off.',
        'The fare display at the front shows the fare for each ticket number; it rises as the bus travels.',
        'Carry coins and 1,000 yen bills. The fare box can usually change 1,000 yen bills, but not larger ones.',
        'Rural buses may run only a few times a day. Check the time of the last bus back before you go.',
      ],
    },
    ja: {
      when: [
        '地方の路線バスで、降りるバス停に着いたら運転手さんに教えてほしいとき。',
        'どのバスが行き先に行くか、帰りのバスにどこで乗るかがわからないとき。',
        '整理券を取り忘れた、大きなお札しかない、IC カードが使えるか聞きたいとき。',
      ],
      tips: [
        '多くの路線バスは中央か後ろのドアから乗って整理券を取り、降りるときに前で払います。',
        '前の運賃表示で、整理券の番号ごとの運賃がわかります。バスが進むと上がります。',
        '小銭と千円札を持っておきましょう。運賃箱の両替機はふつう千円札までです。',
        '地方のバスは1日数本のこともあります。出かける前に帰りの最終バスを確かめましょう。',
      ],
    },
  },
};
