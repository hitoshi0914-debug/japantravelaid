// 空港のある地域の喫煙所ページ（/[lang]/smoking/<slug>/）に出す「ターミナル別の喫煙所」（2026-12-28 追加）。
// 年末年始の出入国で「成田空港 喫煙所」「羽田 喫煙所」の検索が増えたため。検索に出している言語（en・ja・ko・zh-tw）だけ書く。
// 空港の公式サイトで確かめた内容だけを書く（数・階・保安検査の前後）。ゲート番号や店の名前など変わりやすい細部は書かず、
// 公式の地図へのリンクで補う。喫煙所は増減するので、確かめた日（checked）と出典（sources）を必ず残す。
// 関西空港は、市町村の境（泉佐野市・田尻町）にまたがり spots.json の件数が少ないので、地域ページがなく未対応。

type AirportLang = 'en' | 'ja' | 'ko' | 'zh-tw';

export interface AirportText {
  heading: string;
  intro: string;
  terminals: { name: string; text: string }[];
  tips: string[];
}

export interface AirportGuide {
  checked: string;
  text: Record<AirportLang, AirportText>;
  sources: { label: string; url: string }[];
}

export const airportGuides: Record<string, AirportGuide> = {
  'chiba-narita': {
    checked: '2026-12-28',
    text: {
      en: {
        heading: 'Smoking at Narita Airport, by terminal',
        intro: 'At Narita Airport you can smoke only in the smoking rooms inside the terminals; smoking outside the buildings is not allowed either. Heated tobacco and e-cigarettes also go in the smoking rooms.',
        terminals: [
          { name: 'Terminal 1', text: '14 smoking areas in the terminal. Before security, use the ones on the 4th floor (the check-in / departure floor). There are more in the gate area after security.' },
          { name: 'Terminal 2', text: '19 smoking areas, the most of the three terminals. Before security, they are on the 3rd floor (check-in / departure floor); there are also some in the gate area after security.' },
          { name: 'Terminal 3 (low-cost airlines)', text: 'Before security, on the 2nd floor (check-in floor). After security, on the 2nd and 3rd floors. On arrival, there is one on the 1st floor on the bus-stop side.' },
        ],
        tips: [
          'Terminal 2 and Terminal 3 are connected by a walkway, and free shuttle buses run between all terminals. If your terminal is crowded, you can smoke in the next one before checking in.',
          'The train stations under the terminals (Narita Airport Terminal 1 and Terminal 2·3) are non-smoking. Go up to the terminal to smoke.',
          'Once you pass security you cannot come back out to smoke, so smoke before security if your flight is soon.',
        ],
      },
      ja: {
        heading: '成田空港のターミナル別の喫煙所',
        intro: '成田空港では、建物の外も含めて、ターミナル内の喫煙所以外では吸えません。加熱式たばこ・電子たばこも喫煙所で吸ってください。',
        terminals: [
          { name: '第1ターミナル', text: 'ターミナル内に14か所。保安検査の前は4階（出発・チェックインの階）の喫煙所を使います。保安検査後の搭乗口のエリアにもあります。' },
          { name: '第2ターミナル', text: '3つのターミナルでいちばん多い19か所。保安検査の前は3階（出発・チェックインの階）、保安検査後の搭乗口のエリアにもあります。' },
          { name: '第3ターミナル（LCC）', text: '保安検査の前は2階（チェックインの階）、保安検査後は2階と3階にあります。到着したときは1階のバス乗り場側に1か所あります。' },
        ],
        tips: [
          '第2と第3ターミナルは歩いて行き来でき、全ターミナルの間を無料のシャトルバスが走っています。混んでいるときは、チェックイン前にとなりのターミナルで吸うこともできます。',
          'ターミナルの地下の駅（成田空港駅・空港第2ビル駅）は禁煙です。ターミナルに上がってから吸ってください。',
          '保安検査を通ったあとは外に戻れないので、出発が近いときは検査の前に吸っておくのがおすすめです。',
        ],
      },
      ko: {
        heading: '나리타공항 터미널별 흡연구역',
        intro: '나리타공항에서는 건물 밖을 포함해 터미널 안의 흡연실 외에는 흡연할 수 없습니다. 가열식 담배·전자담배도 흡연실에서만 이용해 주세요.',
        terminals: [
          { name: '제1터미널', text: '터미널 안에 흡연구역 14곳. 보안검색 전에는 4층(출발·체크인 층)의 흡연실을 이용하세요. 보안검색 후 탑승구 구역에도 있습니다.' },
          { name: '제2터미널', text: '세 터미널 중 가장 많은 19곳. 보안검색 전에는 3층(출발·체크인 층)에 있고, 보안검색 후 탑승구 구역에도 있습니다.' },
          { name: '제3터미널(저비용항공사)', text: '보안검색 전에는 2층(체크인 층), 보안검색 후에는 2층과 3층에 있습니다. 도착했을 때는 1층 버스 승강장 쪽에 1곳 있습니다.' },
        ],
        tips: [
          '제2터미널과 제3터미널은 걸어서 이동할 수 있고, 모든 터미널 사이에 무료 셔틀버스가 다닙니다. 붐빌 때는 체크인 전에 옆 터미널에서 흡연할 수도 있습니다.',
          '터미널 지하의 역(나리타공항역·공항제2빌딩역)은 금연입니다. 터미널로 올라가서 흡연해 주세요.',
          '보안검색을 통과하면 다시 밖으로 나올 수 없으니, 출발이 가까우면 검색 전에 흡연해 두세요.',
        ],
      },
      'zh-tw': {
        heading: '成田機場各航廈的吸菸區',
        intro: '成田機場包括建築物外面在內，只能在航廈內的吸菸室吸菸。加熱菸、電子菸也請在吸菸室使用。',
        terminals: [
          { name: '第1航廈', text: '航廈內共14處。安檢前請使用4樓（出發・報到樓層）的吸菸室，安檢後的登機門區域也有。' },
          { name: '第2航廈', text: '三個航廈中最多，共19處。安檢前在3樓（出發・報到樓層），安檢後的登機門區域也有。' },
          { name: '第3航廈（廉價航空）', text: '安檢前在2樓（報到樓層），安檢後在2樓和3樓。抵達時，1樓巴士乘車處那一側有1處。' },
        ],
        tips: [
          '第2和第3航廈之間可以步行往來，所有航廈之間都有免費接駁巴士。人多時，也可以在報到前到隔壁航廈吸菸。',
          '航廈地下的車站（成田機場站・機場第2大樓站）全面禁菸，請上到航廈再吸菸。',
          '通過安檢後就不能再出來，如果快要登機，建議在安檢前先吸。',
        ],
      },
    },
    sources: [
      { label: '成田空港 喫煙所', url: 'https://www.narita-airport.jp/ja/service/other/smoking/' },
      { label: 'Narita Airport Smoking Area', url: 'https://www.narita-airport.jp/en/service/other/smoking/' },
    ],
  },
  'tokyo-ota': {
    checked: '2026-12-28',
    text: {
      en: {
        heading: 'Smoking at Haneda Airport, by terminal',
        intro: 'Haneda Airport is in Ota City. Smoke only in the designated smoking rooms in the terminals. Heated tobacco and e-cigarettes also go in the smoking rooms.',
        terminals: [
          { name: 'Terminal 1 (domestic)', text: 'After security: 3 smoking rooms in the gate area on the 2nd floor. Before security: 2 on the 1st floor (arrivals), 2 on the 2nd floor (departure lobby), and 1 each on the 3rd to 6th floors (shops, restaurants, observation deck).' },
          { name: 'Terminal 2 (domestic, some international flights)', text: 'After security on the 2nd floor: 3 in the domestic gate area and 1 in the international gate area. Before security: 1 on B1, 2 on the 1st floor, 1 on the 2nd floor, 3 on the 3rd floor, 2 on the 4th floor and 2 on the 5th floor.' },
          { name: 'Terminal 3 (international)', text: 'After departure immigration: 6 on the 3rd floor, so it is easy to smoke before boarding. Before security: 6 on the 1st floor (arrivals), 2 on the 2nd floor, 2 in the 3rd-floor departure lobby, 2 on the 4th floor and 1 on the 5th floor.' },
        ],
        tips: [
          'At Terminal 1 and 2 there are only a few smoking rooms after security, so if your gate is far, smoke before security.',
          'The Keikyu Line and Tokyo Monorail stations and trains are non-smoking.',
        ],
      },
      ja: {
        heading: '羽田空港のターミナル別の喫煙所',
        intro: '羽田空港は大田区にあります。ターミナル内の指定の喫煙所だけで吸ってください。加熱式たばこ・電子たばこも喫煙所で吸ってください。',
        terminals: [
          { name: '第1ターミナル（国内線）', text: '保安検査後は2階の搭乗口のエリアに3か所。保安検査の前は1階（到着）に2か所、2階（出発ロビー）に2か所、3階〜6階（お店・レストラン・展望デッキ）に1か所ずつあります。' },
          { name: '第2ターミナル（国内線・一部の国際線）', text: '保安検査後は2階に、国内線の搭乗口のエリアに3か所、国際線の搭乗口のエリアに1か所。保安検査の前は地下1階に1か所、1階に2か所、2階に1か所、3階に3か所、4階に2か所、5階に2か所あります。' },
          { name: '第3ターミナル（国際線）', text: '出国手続き後は3階に6か所あり、搭乗前にも吸いやすいターミナルです。保安検査の前は1階（到着）に6か所、2階に2か所、3階の出発ロビーに2か所、4階に2か所、5階に1か所あります。' },
        ],
        tips: [
          '第1・第2ターミナルは保安検査後の喫煙所が少ないので、搭乗口が遠いときは検査の前に吸っておくのがおすすめです。',
          '京急線・東京モノレールの駅と電車の中は禁煙です。',
        ],
      },
      ko: {
        heading: '하네다공항 터미널별 흡연구역',
        intro: '하네다공항은 오타구에 있습니다. 터미널 안의 지정 흡연실에서만 흡연해 주세요. 가열식 담배·전자담배도 흡연실에서만 이용해 주세요.',
        terminals: [
          { name: '제1터미널(국내선)', text: '보안검색 후에는 2층 탑승구 구역에 3곳. 보안검색 전에는 1층(도착)에 2곳, 2층(출발 로비)에 2곳, 3~6층(상점·레스토랑·전망대)에 1곳씩 있습니다.' },
          { name: '제2터미널(국내선·일부 국제선)', text: '보안검색 후 2층에 국내선 탑승구 구역 3곳, 국제선 탑승구 구역 1곳. 보안검색 전에는 지하 1층 1곳, 1층 2곳, 2층 1곳, 3층 3곳, 4층 2곳, 5층 2곳이 있습니다.' },
          { name: '제3터미널(국제선)', text: '출국심사 후 3층에 6곳이 있어 탑승 전에도 흡연하기 쉽습니다. 보안검색 전에는 1층(도착) 6곳, 2층 2곳, 3층 출발 로비 2곳, 4층 2곳, 5층 1곳이 있습니다.' },
        ],
        tips: [
          '제1·제2터미널은 보안검색 후 흡연실이 적으니, 탑승구가 멀면 검색 전에 흡연해 두세요.',
          '게이큐선·도쿄모노레일의 역과 열차 안은 금연입니다.',
        ],
      },
      'zh-tw': {
        heading: '羽田機場各航廈的吸菸區',
        intro: '羽田機場位於大田區。請只在航廈內的指定吸菸室吸菸，加熱菸、電子菸也請在吸菸室使用。',
        terminals: [
          { name: '第1航廈（國內線）', text: '安檢後在2樓登機門區域有3處。安檢前在1樓（入境）2處、2樓（出發大廳）2處，3樓至6樓（商店・餐廳・觀景台）各1處。' },
          { name: '第2航廈（國內線・部分國際線）', text: '安檢後在2樓，國內線登機門區域3處、國際線登機門區域1處。安檢前在地下1樓1處、1樓2處、2樓1處、3樓3處、4樓2處、5樓2處。' },
          { name: '第3航廈（國際線）', text: '出境審查後在3樓有6處，登機前也方便吸菸。安檢前在1樓（入境）6處、2樓2處、3樓出發大廳2處、4樓2處、5樓1處。' },
        ],
        tips: [
          '第1、第2航廈安檢後的吸菸室較少，如果登機門較遠，建議在安檢前先吸。',
          '京急線、東京單軌電車的車站和車廂內全面禁菸。',
        ],
      },
    },
    sources: [
      { label: '羽田空港旅客ターミナル 喫煙所', url: 'https://tokyo-haneda.com/service/facilities/smoking_place.html' },
    ],
  },
};
