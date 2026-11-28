import { useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import Button from '../../components/Button/Button';
import { FilterModal } from '../../components/FiltersModal/FilterModal';
import { createDefaultFilters } from '../../components/FiltersModal/filterTypes';
import GameCard from '../../components/GameCard/GameCard';
import { GameDetailsContent } from '../../components/GameDetailsModal/GameDetailsModal';
import Icon from '../../components/Icon/Icon';
import Modal from '../../components/Modal/Modal';
import Tag from '../../components/Tag/Tag';
import TextField from '../../components/TextField/TextField';
import { SHOWCASE_FILTER_OPTIONS, SHOWCASE_GAMES } from './showcaseMockData';

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="showcase__section">
      <h2 className="showcase__heading">{title}</h2>
      {children}
    </section>
  );
}

export default function Components() {
  const { t } = useTranslation();
  const [selectedGameId, setSelectedGameId] = useState<string | null>(null);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [filters, setFilters] = useState(createDefaultFilters);
  const [platforms, setPlatforms] = useState<string[]>(['Windows']);
  const [title, setTitle] = useState('The Witcher 3: Wild Hunt');
  const [price, setPrice] = useState('9.99');
  const [query, setQuery] = useState('');
  const [cartMessage, setCartMessage] = useState<string | null>(null);

  const selectedGame = SHOWCASE_GAMES.find(({ id }) => id === selectedGameId) ?? null;
  const selectedFiltersCount =
    filters.genres.length + filters.categories.length + filters.platforms.length;

  function togglePlatform(platform: string) {
    setPlatforms((previous) =>
      previous.includes(platform)
        ? previous.filter((item) => item !== platform)
        : [...previous, platform],
    );
  }

  return (
    <div className="showcase">
      <header className="showcase__header">
        <h1 className="showcase__title">{t('showcase.title')}</h1>
        <p className="showcase__description">{t('showcase.description')}</p>
      </header>

      <Section title={t('showcase.buttons')}>
        <div className="showcase__row">
          <Button icon="icon-cart">{t('gameDetails.addToCart')}</Button>
          <Button variant="secondary" icon="icon-pencil">
            {t('showcase.editGame')}
          </Button>
          <Button variant="ghost" icon="icon-heart">
            {t('showcase.wishlist')}
          </Button>
          <Button variant="secondary" icon="icon-close" iconOnly aria-label={t('showcase.close')} />
        </div>
        <div className="showcase__row">
          <Button size="sm">{t('showcase.small')}</Button>
          <Button>{t('showcase.medium')}</Button>
          <Button size="lg">{t('showcase.large')}</Button>
          <Button disabled>{t('showcase.disabled')}</Button>
        </div>
      </Section>

      <Section title={t('showcase.statuses')}>
        <div className="showcase__row">
          <Tag variant="accent">RPG</Tag>
          <Tag variant="active">Windows</Tag>
          <Tag>{t('showcase.singlePlayer')}</Tag>
          <Tag variant="success">{t('showcase.paid')}</Tag>
          <Tag variant="danger">{t('showcase.error')}</Tag>
        </div>
        <p className="showcase__hint">{t('showcase.toggleHint')}</p>
        <div className="showcase__row" role="group" aria-label={t('gameDetails.platforms')}>
          {['Windows', 'macOS', 'Linux'].map((platform) => (
            <Tag
              key={platform}
              pressed={platforms.includes(platform)}
              onClick={() => togglePlatform(platform)}
            >
              {platform}
            </Tag>
          ))}
        </div>
      </Section>

      <Section title={t('showcase.fields')}>
        <div className="showcase__fields">
          <TextField
            label={t('showcase.gameTitle')}
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
          <TextField
            label={t('showcase.price')}
            type="number"
            inputMode="decimal"
            min={0}
            step={0.01}
            startAdornment="$"
            value={price}
            onChange={(event) => setPrice(event.target.value)}
          />
          <TextField
            label={t('showcase.search')}
            type="search"
            placeholder={t('showcase.searchPlaceholder')}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            startAdornment={<Icon name="icon-search" />}
            endAdornment={
              query && (
                <Button
                  variant="ghost"
                  size="sm"
                  icon="icon-close"
                  iconOnly
                  aria-label={t('showcase.clear')}
                  onClick={() => setQuery('')}
                />
              )
            }
          />
        </div>
      </Section>

      <Section title={t('showcase.cards')}>
        <p className="showcase__hint">{t('showcase.cardsHint')}</p>
        <div className="showcase__cards">
          {SHOWCASE_GAMES.map((game) => (
            <GameCard key={game.id} game={game} onSelect={setSelectedGameId} />
          ))}
        </div>
      </Section>

      <Section title={t('showcase.modals')}>
        <div className="showcase__row">
          <Button
            variant="secondary"
            size="lg"
            icon="icon-filter"
            onClick={() => setFiltersOpen(true)}
          >
            {t('catalog.filterButton')}
          </Button>
          <Button
            variant="secondary"
            size="lg"
            onClick={() => setSelectedGameId(SHOWCASE_GAMES[4].id)}
          >
            {t('showcase.openGame')}
          </Button>
          {selectedFiltersCount > 0 && (
            <Tag variant="accent">
              {t('filtersModal.selected', { count: selectedFiltersCount })}
            </Tag>
          )}
        </div>
      </Section>

      <FilterModal
        open={filtersOpen}
        options={SHOWCASE_FILTER_OPTIONS}
        value={filters}
        onApply={setFilters}
        onClose={() => setFiltersOpen(false)}
      />

      <Modal
        open={selectedGame != null}
        onClose={() => {
          setSelectedGameId(null);
          setCartMessage(null);
        }}
        title={selectedGame?.name ?? t('gameDetails.title')}
        closeLabel={t('gameDetails.close')}
        size="lg"
      >
        {selectedGame && (
          <>
            {cartMessage && (
              <p className="showcase__notice" role="status">
                {cartMessage}
              </p>
            )}
            <GameDetailsContent
              key={selectedGame.id}
              game={selectedGame}
              onAddToCart={(game) => setCartMessage(t('showcase.addedToCart', { name: game.name }))}
            />
          </>
        )}
      </Modal>
    </div>
  );
}
