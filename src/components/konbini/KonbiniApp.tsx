import { CardApp } from '../card/CardApp';
import type { CardConfig } from '../card/types';
import { konbiniAnswerHeading, konbiniCardTitle, konbiniGroups, konbiniIntro, konbiniPhrases, konbiniPickPrompt, konbiniQuickHeading, konbiniQuickPhrases, konbiniSendTo } from '../../data/konbini';
import type { AnyLang } from '../../i18n/locales';

// 「コンビニで見せる・荷物を送る」カードの島（client:load）。送り先を書いてカードの一番上に出す。画面と状態は共通の CardApp。
const config: CardConfig = {
  groups: konbiniGroups,
  pickPrompt: konbiniPickPrompt,
  intro: konbiniIntro,
  cardTitle: konbiniCardTitle,
  cardAriaLabel: 'Card for convenience store staff',
  answerHeading: konbiniAnswerHeading,
  phrases: konbiniPhrases,
  quickPhrases: konbiniQuickPhrases,
  quickHeading: konbiniQuickHeading,
  storageKey: 'konbini-card-v1',
  textField: konbiniSendTo,
};

export default function KonbiniApp({ lang }: { lang: AnyLang }) {
  return <CardApp lang={lang} config={config} />;
}
