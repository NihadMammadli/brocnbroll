import { allergens, labels, menu, picture, words, type Lang } from '@/content';
import { MenuBoard } from './MenuBoard';
import { Photo } from './Photo';
import { Rich } from './Rich';

export function MenuPage({ lang }: { lang: Lang }) {
  const t = words(lang);
  return (
    <div className="menupage">
      <header className="menupage__head">
        <Photo picture={picture('roses')} sizes="34vw" className="menupage__roses menupage__roses--l" priority decorative />
        <Photo picture={picture('roses')} sizes="34vw" className="menupage__roses menupage__roses--r" priority decorative />
        <h1 className="display display--xl">
          <Rich>{t('menu.title')}</Rich>
        </h1>
      </header>
      <MenuBoard
        sections={menu(lang)}
        names={labels(lang)}
        wine={{ title: t('wine.title'), roses: [picture('wine-roses-left'), picture('wine-roses-right')], glass: t('wine.glass'), bottle: t('wine.bottle') }}
        allergens={allergens(lang)}
        text={{
          food: t('menu.food'),
          drinks: t('menu.drinks'),
          filter: t('menu.filter'),
          help: t('menu.filterHelp'),
          clear: t('menu.filterClear'),
          done: t('menu.filterDone'),
          hidden: t('menu.hidden'),
          list: t('menu.allergens'),
          advice: t('menu.advice'),
          label: t('a11y.allergens'),
        }}
      />
    </div>
  );
}
