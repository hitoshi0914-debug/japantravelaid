import { CardApp } from '../card/CardApp';
import type { CardConfig } from '../card/types';
import { simAnswerHeading, simCardTitle, simGroups, simIntro, simPhrases, simPickPrompt, simQuickHeading, simQuickPhrases } from '../../data/sim';
import type { AnyLang } from '../../i18n/locales';

// 「携帯ショップで見せる（SIM・Wi-Fi）」カードの島（client:load）。画面と状態は共通の CardApp。
const config: CardConfig = {
  groups: simGroups,
  pickPrompt: simPickPrompt,
  intro: simIntro,
  cardTitle: simCardTitle,
  cardAriaLabel: 'Card for phone shop staff',
  answerHeading: simAnswerHeading,
  phrases: simPhrases,
  quickPhrases: simQuickPhrases,
  quickHeading: simQuickHeading,
  storageKey: 'sim-card-v1',
};

export default function SimApp({ lang }: { lang: AnyLang }) {
  return <CardApp lang={lang} config={config} />;
}
