import { CardApp } from '../card/CardApp';
import type { CardConfig } from '../card/types';
import { onsenAnswerHeading, onsenCardTitle, onsenGroups, onsenIntro, onsenPhrases, onsenPickPrompt, onsenQuickHeading, onsenQuickPhrases } from '../../data/onsen';
import type { AnyLang } from '../../i18n/locales';

// 「温泉・銭湯で見せる」カードの島（client:load）。画面と状態は共通の CardApp。
const config: CardConfig = {
  groups: onsenGroups,
  pickPrompt: onsenPickPrompt,
  intro: onsenIntro,
  cardTitle: onsenCardTitle,
  cardAriaLabel: 'Card for the onsen reception',
  answerHeading: onsenAnswerHeading,
  phrases: onsenPhrases,
  quickPhrases: onsenQuickPhrases,
  quickHeading: onsenQuickHeading,
  storageKey: 'onsen-card-v1',
};

export default function OnsenApp({ lang }: { lang: AnyLang }) {
  return <CardApp lang={lang} config={config} />;
}
