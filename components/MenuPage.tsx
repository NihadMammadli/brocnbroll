import { allergens, menu, words, type Lang } from '@/content';
import { MenuBoard } from './MenuBoard';
import { Page } from './Page';
import { Rich } from './Rich';

export function MenuPage({ lang }: { lang: Lang }) {
  const t = words(lang);
  return (
    <div className="menupage">
      <header className="menupage__head damask">
        <h1>
          <Rich>{t('menu.title')}</Rich>
        </h1>
        <p>
          <a href="#allergens">{t('menu.key')}</a>
        </p>
      </header>
      <MenuBoard
        sections={menu(lang)}
        allergens={allergens(lang)}
        text={{
          food: t('menu.food'),
          drinks: t('menu.drinks'),
          filter: t('menu.filter'),
          help: t('menu.filterHelp'),
          clear: t('menu.filterClear'),
          hidden: t('menu.hidden'),
          list: t('menu.allergens'),
          advice: t('menu.advice'),
          label: t('a11y.allergens'),
        }}
      />
      <Page />
    </div>
  );
}
