import { CardApp } from '../card/CardApp';
import type { CardConfig } from '../card/types';
import { dentistAnswerHeading, dentistCardTitle, dentistDisclaimer, dentistGroups, dentistIntro, dentistPhrases, dentistPickPrompt, dentistQuickHeading, dentistQuickPhrases } from '../../data/dentist';
import type { AnyLang } from '../../i18n/locales';

// 「歯医者で見せる」カードの島（client:load）。画面と状態は共通の CardApp。だれが・いつから・持病は薬剤師カードと共通。
const config: CardConfig = {
  groups: dentistGroups,
  requiredGroup: 'problem',
  pickPrompt: dentistPickPrompt,
  dangerGroups: ['conditions'],
  intro: dentistIntro,
  cardTitle: dentistCardTitle,
  cardAriaLabel: 'Card for the dentist',
  answerHeading: dentistAnswerHeading,
  phrases: dentistPhrases,
  quickPhrases: dentistQuickPhrases,
  quickHeading: dentistQuickHeading,
  disclaimer: dentistDisclaimer,
  storageKey: 'dentist-card-v1',
};

export default function DentistApp({ lang }: { lang: AnyLang }) {
  return <CardApp lang={lang} config={config} />;
}
