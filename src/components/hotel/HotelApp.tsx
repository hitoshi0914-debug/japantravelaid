import { CardApp } from '../card/CardApp';
import type { CardConfig } from '../card/types';
import { hotelAnswerHeading, hotelCardTitle, hotelGroups, hotelIntro, hotelPhrases, hotelPickPrompt, hotelQuickHeading, hotelQuickPhrases, hotelRoom } from '../../data/hotel';
import type { AnyLang } from '../../i18n/locales';

// 「ホテルのフロントで見せる」カードの島（client:load）。部屋番号を書いてカードの一番上に出す。画面と状態は共通の CardApp。
const config: CardConfig = {
  groups: hotelGroups,
  pickPrompt: hotelPickPrompt,
  intro: hotelIntro,
  cardTitle: hotelCardTitle,
  cardAriaLabel: 'Card for the hotel front desk',
  answerHeading: hotelAnswerHeading,
  phrases: hotelPhrases,
  quickPhrases: hotelQuickPhrases,
  quickHeading: hotelQuickHeading,
  storageKey: 'hotel-card-v1',
  textField: hotelRoom,
};

export default function HotelApp({ lang }: { lang: AnyLang }) {
  return <CardApp lang={lang} config={config} />;
}
