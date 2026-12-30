import { tiles, type Tile } from './categories';
import { locales, type Lang } from '../i18n/locales';
import { isIosApp } from '../site.config';

// サイトのトップ（/en/・/ja/）に並べるツール。新しいツールを足すときはここに1行追加し、
// src/pages/[lang]/<id>/ にページを作る。langs はそのツールのページを生成する言語。
function allLangs(): readonly Lang[] {
  return locales.map((l) => l.code);
}

// 並び = トップでの並び。サイトの中心は「日本人スタッフに見せる指差しカード」（2026-10-09 ユーザー決定）。
// 喫煙所もトップの「飲食・美容・交通」に並べる（2026-11-18 ユーザーのデザイン改善）。
const card = (id: string) => tiles.find((t) => t.id === id)!;

const allTools: (Tile & { langs: readonly Lang[] })[] = [
  // 「探す」（2026-12-20 ユーザー: 喫煙所とドラッグストアは同じ「探す」の分類。今後も増やす）
  { ...card('drugstores'), tone: 'search', langs: allLangs() },
  {
    id: 'hospitals', kind: 'tool', icon: 'hospital', tone: 'search', path: 'medicine/hospitals/', langs: allLangs(),
    label: { en: 'Hospitals & Clinics', ja: '近くの病院', 'zh-tw': '附近的醫院', 'zh-cn': '附近的医院', ko: '가까운 병원', de: 'Ärzte & Kliniken', fr: 'Hôpitaux et cliniques', it: 'Ospedali e cliniche', es: 'Hospitales y clínicas' },
    hint: { en: 'Open the map', ja: '地図を開く', 'zh-tw': '開啟地圖', 'zh-cn': '打开地图', ko: '지도 열기', de: 'Karte öffnen', fr: 'Ouvrir la carte', it: 'Apri la mappa', es: 'Abrir el mapa' },
  },
  {
    id: 'koban', kind: 'tool', icon: 'shield', tone: 'search', path: 'koban/', langs: allLangs(),
    label: { en: 'Police Box (Koban)', ja: '近くの交番', 'zh-tw': '附近的派出所', 'zh-cn': '附近的派出所', ko: '가까운 파출소', de: 'Polizeiposten (Koban)', fr: 'Poste de police (koban)', it: 'Posto di polizia (koban)', es: 'Puesto de policía (koban)' },
    hint: { en: 'Open the map', ja: '地図を開く', 'zh-tw': '開啟地圖', 'zh-cn': '打开地图', ko: '지도 열기', de: 'Karte öffnen', fr: 'Ouvrir la carte', it: 'Apri la mappa', es: 'Abrir el mapa' },
  },
  { ...card('pharmacist'), langs: allLangs() },
  {
    id: 'salon', kind: 'tool', icon: 'scissors', tone: 'daily', path: 'salon/', langs: allLangs(),
    label: { en: 'Show to Hair Salon', ja: '美容院で見せる', 'zh-tw': '給美髮師看', 'zh-cn': '给理发师看', ko: '미용실에서 보여주기', de: 'Beim Friseur zeigen', fr: 'Montrer au coiffeur', it: 'Mostra al parrucchiere', es: 'Mostrar en la peluquería' },
    hint: { en: 'Length, bangs, color', ja: '長さ・前髪・カラー', 'zh-tw': '長度・瀏海・染髮', 'zh-cn': '长度・刘海・染发', ko: '길이・앞머리・염색', de: 'Länge, Pony, Farbe', fr: 'Longueur, frange, couleur', it: 'Lunghezza, frangia, colore', es: 'Largo, flequillo, color' },
  },
  {
    id: 'allergy', kind: 'tool', icon: 'utensils', tone: 'daily', path: 'allergy/', langs: allLangs(),
    short: { en: 'Allergy & Diet', ja: '飲食店（アレルギー）', 'zh-tw': '餐廳（過敏）', 'zh-cn': '餐厅（过敏）', ko: '음식점(알레르기)', de: 'Allergien & Ernährung', fr: 'Allergies & régime', it: 'Allergie e dieta', es: 'Alergias y dieta' },
    label: { en: 'Allergy & Diet', ja: 'アレルギー・苦手な食材を伝える', 'zh-tw': '告知過敏・忌口食材', 'zh-cn': '告知过敏・忌口食材', ko: '알레르기・못 먹는 음식 알리기', de: 'Allergien & Ernährung', fr: 'Allergies & régime', it: 'Allergie e dieta', es: 'Alergias y dieta' },
    hint: { en: 'Allergies, halal, vegan', ja: 'アレルギー・ハラール・ヴィーガン', 'zh-tw': '過敏・清真・純素', 'zh-cn': '过敏・清真・纯素', ko: '알레르기・할랄・비건', de: 'Allergien, halal, vegan', fr: 'Allergies, halal, végan', it: 'Allergie, halal, vegano', es: 'Alergias, halal, vegano' },
  },
  {
    id: 'taxi', kind: 'tool', icon: 'taxi', tone: 'daily', path: 'taxi/', langs: allLangs(),
    label: { en: 'Show to Taxi Driver', ja: 'タクシーで見せる', 'zh-tw': '給計程車司機看', 'zh-cn': '给出租车司机看', ko: '택시에서 보여주기', de: 'Dem Taxifahrer zeigen', fr: 'Montrer au taxi', it: 'Mostra al tassista', es: 'Mostrar al taxista' },
    hint: { en: 'Destination, stop here', ja: '行き先・ここで止めて', 'zh-tw': '目的地・在這裡停', 'zh-cn': '目的地・在这里停', ko: '목적지・여기서 세워 주세요', de: 'Ziel, hier halten', fr: 'Destination, arrêtez-vous ici', it: 'Destinazione, si fermi qui', es: 'Destino, pare aquí' },
  },
  {
    id: 'train', kind: 'tool', icon: 'train', tone: 'daily', path: 'train/', langs: allLangs(),
    label: { en: 'Show at Station', ja: '駅で見せる', 'zh-tw': '給站務員看', 'zh-cn': '给站务员看', ko: '역에서 보여주기', de: 'Am Bahnhof zeigen', fr: 'Montrer à la gare', it: 'Mostra in stazione', es: 'Mostrar en la estación' },
    hint: { en: 'Missed stop, IC card', ja: '乗り過ごし・ICカード', 'zh-tw': '坐過站・IC卡', 'zh-cn': '坐过站・IC卡', ko: '역 지나침・IC카드', de: 'Station verpasst, IC-Karte', fr: 'Arrêt raté, carte IC', it: 'Fermata saltata, carta IC', es: 'Parada perdida, tarjeta IC' },
  },
  {
    id: 'bus', kind: 'tool', icon: 'bus', tone: 'daily', path: 'bus/', langs: allLangs(),
    label: { en: 'Show to Bus Driver', ja: 'バスで見せる', 'zh-tw': '給公車司機看', 'zh-cn': '给公交车司机看', ko: '버스에서 보여주기', de: 'Dem Busfahrer zeigen', fr: 'Montrer au bus', it: 'Mostra all’autista', es: 'Mostrar al conductor' },
    hint: { en: 'Tell me my stop, fares', ja: '着いたら教えて・運賃', 'zh-tw': '到站提醒・車資', 'zh-cn': '到站提醒・车费', ko: '도착 알림・요금', de: 'Haltestelle, Fahrpreis', fr: 'Mon arrêt, tarif', it: 'Fermata, tariffa', es: 'Mi parada, tarifa' },
  },
  {
    id: 'hotel', kind: 'tool', icon: 'shop', tone: 'daily', path: 'hotel/', langs: allLangs(),
    short: { en: 'Hotel Front Desk', ja: 'ホテルのフロント', 'zh-tw': '飯店櫃台', 'zh-cn': '酒店前台', ko: '호텔 프런트', de: 'Hotelrezeption', fr: 'Réception d’hôtel', it: 'Reception hotel', es: 'Recepción del hotel' },
    label: { en: 'Show at Hotel Front Desk', ja: 'ホテルのフロントで見せる', 'zh-tw': '給飯店櫃台看', 'zh-cn': '给酒店前台看', ko: '호텔 프런트에서 보여주기', de: 'An der Hotelrezeption zeigen', fr: 'Montrer à la réception', it: 'Mostra alla reception', es: 'Mostrar en recepción' },
    hint: { en: 'Luggage, towels, no hot water', ja: '荷物・タオル・お湯が出ない', 'zh-tw': '行李・毛巾・沒熱水', 'zh-cn': '行李・毛巾・没热水', ko: '짐・수건・온수 안 나옴', de: 'Gepäck, Handtücher, kein Warmwasser', fr: 'Bagages, serviettes, pas d’eau chaude', it: 'Bagagli, asciugamani, niente acqua calda', es: 'Equipaje, toallas, sin agua caliente' },
  },
  {
    id: 'konbini', kind: 'tool', icon: 'shop', tone: 'daily', path: 'konbini/', langs: allLangs(),
    short: { en: 'Konbini & Luggage', ja: 'コンビニ・荷物', 'zh-tw': '便利商店・行李', 'zh-cn': '便利店・行李', ko: '편의점・짐', de: 'Konbini & Gepäck', fr: 'Konbini & bagages', it: 'Konbini e bagagli', es: 'Konbini y equipaje' },
    label: { en: 'Convenience Store & Luggage', ja: 'コンビニで見せる・荷物を送る', 'zh-tw': '便利商店・寄行李', 'zh-cn': '便利店・寄行李', ko: '편의점・짐 보내기', de: 'Konbini & Gepäckversand', fr: 'Supérette & envoi de bagages', it: 'Minimarket e spedizione bagagli', es: 'Tienda de conveniencia y equipaje' },
    hint: { en: 'Heat it up, send a suitcase', ja: '温め・袋・空港へ荷物', 'zh-tw': '加熱・袋子・寄到機場', 'zh-cn': '加热・袋子・寄到机场', ko: '데우기・봉투・공항으로 짐', de: 'Aufwärmen, Koffer schicken', fr: 'Réchauffer, envoyer une valise', it: 'Scaldare, spedire la valigia', es: 'Calentar, enviar la maleta' },
  },
  {
    id: 'onsen', kind: 'tool', icon: 'shop', tone: 'daily', path: 'onsen/', langs: allLangs(),
    short: { en: 'Onsen & Sento', ja: '温泉・銭湯', 'zh-tw': '溫泉・澡堂', 'zh-cn': '温泉・澡堂', ko: '온천・목욕탕', de: 'Onsen & Sento', fr: 'Onsen & sento', it: 'Onsen e sento', es: 'Onsen y sento' },
    label: { en: 'Show at Onsen / Sento', ja: '温泉・銭湯で見せる', 'zh-tw': '給溫泉・澡堂看', 'zh-cn': '给温泉・澡堂看', ko: '온천・목욕탕에서 보여주기', de: 'Im Onsen zeigen', fr: 'Montrer à l’onsen', it: 'Mostra all’onsen', es: 'Mostrar en el onsen' },
    hint: { en: 'Tattoo, towel, bath rules', ja: 'タトゥー・タオル・入り方', 'zh-tw': '刺青・毛巾・入浴方式', 'zh-cn': '纹身・毛巾・入浴方式', ko: '문신・수건・입욕 방법', de: 'Tattoo, Handtuch, Baderegeln', fr: 'Tatouage, serviette, règles', it: 'Tatuaggi, asciugamano, regole', es: 'Tatuaje, toalla, normas' },
  },
  {
    id: 'sim', kind: 'tool', icon: 'phone', tone: 'daily', path: 'sim/', langs: allLangs(),
    short: { en: 'SIM & Wi-Fi', ja: '携帯・SIM', 'zh-tw': '手機・SIM', 'zh-cn': '手机・SIM', ko: '휴대폰・SIM', de: 'SIM & WLAN', fr: 'SIM & Wi-Fi', it: 'SIM e Wi-Fi', es: 'SIM y wifi' },
    label: { en: 'Show at Phone Shop', ja: '携帯ショップで見せる', 'zh-tw': '給手機店看', 'zh-cn': '给手机店看', ko: '휴대폰 매장에서 보여주기', de: 'Im Handyladen zeigen', fr: 'Montrer en boutique mobile', it: 'Mostra al negozio di telefonia', es: 'Mostrar en la tienda de móviles' },
    hint: { en: 'Tourist SIM, eSIM, no internet', ja: '旅行者SIM・eSIM・つながらない', 'zh-tw': '旅客SIM・eSIM・上不了網', 'zh-cn': '游客SIM・eSIM・上不了网', ko: '여행자 SIM・eSIM・인터넷 안 됨', de: 'Touristen-SIM, eSIM, kein Netz', fr: 'SIM touriste, eSIM, pas d’internet', it: 'SIM turistica, eSIM, niente internet', es: 'SIM turista, eSIM, sin internet' },
  },
  {
    id: 'lost', kind: 'tool', icon: 'shield', tone: 'daily', path: 'lost/', langs: allLangs(),
    short: { en: 'Lost or Stolen', ja: '落とし物・盗難', 'zh-tw': '遺失・遭竊', 'zh-cn': '丢失・被盗', ko: '분실・도난', de: 'Verloren / gestohlen', fr: 'Perdu ou volé', it: 'Perso o rubato', es: 'Perdido o robado' },
    label: { en: 'Lost or Stolen', ja: '落とし物・盗難（交番で見せる）', 'zh-tw': '遺失・遭竊（給派出所看）', 'zh-cn': '丢失・被盗（给派出所看）', ko: '분실・도난 (파출소에서 보여주기)', de: 'Verloren oder gestohlen', fr: 'Perdu ou volé', it: 'Perso o rubato', es: 'Perdido o robado' },
    hint: { en: 'Police box, report number', ja: '交番・受理番号', 'zh-tw': '派出所・受理號碼', 'zh-cn': '派出所・受理号码', ko: '파출소・접수 번호', de: 'Polizeiposten, Aktenzeichen', fr: 'Poste de police, n° de déclaration', it: 'Polizia, numero di denuncia', es: 'Policía, número de denuncia' },
  },
  {
    id: 'medicine', kind: 'tool', icon: 'pill', path: 'medicine/', langs: allLangs(),
    label: { en: 'Medicine & Emergency', ja: '市販薬・救急', 'zh-tw': '藥品・急救', 'zh-cn': '药品・急救', ko: '의약품・응급', de: 'Medikamente & Notfall', fr: 'Médicaments & urgences', it: 'Farmaci ed emergenze', es: 'Medicinas y urgencias' },
    hint: { en: 'Drugstore card, 119', ja: '薬局の指差しカード・119', 'zh-tw': '藥妝店指示卡・119', 'zh-cn': '药妆店指示卡・119', ko: '약국 손가락 카드・119', de: 'Apotheken-Karte, 119', fr: 'Carte pharmacie, 119', it: 'Scheda farmacia, 119', es: 'Tarjeta de farmacia, 119' },
  },
  { ...card('emergency'), langs: allLangs() },
  {
    id: 'smoking', kind: 'tool', icon: 'cigarette', tone: 'search', path: 'smoking/', langs: allLangs(),
    label: { en: 'Smoking Areas', ja: '喫煙所マップ', 'zh-tw': '吸菸區', 'zh-cn': '吸烟区', ko: '흡연구역', de: 'Raucherbereiche', fr: 'Espaces fumeurs', it: 'Aree fumatori', es: 'Zonas de fumadores' },
    hint: { en: 'Nearest smoking spots', ja: '現在地から近くを探す', 'zh-tw': '附近的吸菸區', 'zh-cn': '附近的吸烟区', ko: '가까운 흡연구역', de: 'Raucherbereiche in der Nähe', fr: 'Espaces fumeurs proches', it: 'Aree fumatori vicine', es: 'Zonas para fumar cercanas' },
  },
];

// iPhone アプリには喫煙所を入れない（site.config.ts の isIosApp）。
export const tools = isIosApp ? allTools.filter((t) => t.id !== 'smoking') : allTools;


/** 言語の後ろのパス（例: "medicine/pharmacist/"）のページが生成される言語。 */
// Google に登録する言語（それ以外の言語のページは残したまま noindex・サイトマップ外・hreflang なし）。
// 2026-12-20 ユーザー決定「言語を一時的に減らす」: Search Console で検索から来ていたのは英語・日本語と、
// 繁体字中国語（台湾・香港の旅行者）の喫煙所ページだけだったので、そこだけ残す。AdSense に通ったら戻すか見直す。
// 2026-12-28 韓国語の喫煙所ページも残す（外したあとも /ko/smoking/ のクリックが週1→7と伸びていたため。オーナー承認）。
const SMOKING_EXTRA_LANGS: readonly Lang[] = ['zh-tw', 'ko'];
export function searchLangs(path: string): readonly Lang[] {
  const langs = langsForPath(path).filter((l) => l === 'en' || l === 'ja' || (SMOKING_EXTRA_LANGS.includes(l) && path.startsWith('smoking/')));
  return langs;
}

export function langsForPath(path: string): readonly Lang[] {
  // カードの説明ページ（/en/guide/）は英語だけ
  if (path.startsWith('guide/')) return ['en', 'ja'];
  return tools.find((t) => path.startsWith(t.path))?.langs ?? allLangs();
}
