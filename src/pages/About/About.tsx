import type { CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import Container from '../../components/Container/Container';
import List from '../../components/List/List';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import Icon from '../../components/Icon/Icon';
import { GOALS_DATA, TEAM_DATA, TECH_STACK_DATA } from './aboutData';
import AboutFooter from './AboutFooter';

export default function About() {
  const { t } = useTranslation();

  return (
    <div className="about">
      <Container>
        <header className="about__header">
          <Breadcrumbs
            items={[
              { label: 'about.breadcrumbsLink1', to: '/home' },
              { label: 'about.breadcrumbsLink2' },
            ]}
          />
          <h1 className="about__title">{t('about.aboutTitle')}</h1>
          <div className="about__description">{t('about.aboutDescription')}</div>
        </header>
        <section className="about__section">
          <h2 className="about__section-title">{t('about.heading1')}</h2>
          <List data={GOALS_DATA} className="about__list-goals" isIcon />
        </section>
        <section className="about__section">
          <h2 className="about__section-title">{t('about.heading2')}</h2>
          <List data={TEAM_DATA} className="about__list-team" />
        </section>
        <section className="about__section">
          <h2 className="about__section-title">{t('about.heading3')}</h2>
          <p className="about__section-description">{t('about.techDescription')}</p>
          <ul className="about__badges">
            {TECH_STACK_DATA.map(({ label, color, icon }) => (
              <li
                key={label}
                className="about__badge"
                style={{ '--badge-color': color } as CSSProperties}
              >
                <Icon name={icon} className="about__badge-icon" />
                {label}
              </li>
            ))}
          </ul>
        </section>
        <AboutFooter />
      </Container>
    </div>
  );
}
