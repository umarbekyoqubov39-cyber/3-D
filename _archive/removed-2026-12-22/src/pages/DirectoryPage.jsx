import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDirectory } from '../lib/directory.js';
import { usePageTitle } from '../lib/hooks.js';
import { useI18n } from '../i18n/I18nProvider.jsx';
import Rich from '../i18n/Rich.jsx';
import PeopleGrid from '../components/people/PeopleGrid.jsx';
import PeopleList from '../components/people/PeopleList.jsx';
import Tag from '../components/ui/Tag.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import SampleBadge from '../components/ui/SampleBadge.jsx';
import './pages.css';

/**
 * Filter state lives in the URL (?q=&practice=<id>&view=&sort=) so views can
 * be shared, survive a language switch, and map onto a future API.
 */
export default function DirectoryPage() {
  const { t, lang } = useI18n();
  usePageTitle(t('nav.people'));
  const [params, setParams] = useSearchParams();
  const { people, practices } = useDirectory();

  const q = params.get('q') || '';
  const practice = params.get('practice') || 'all';
  const view = params.get('view') === 'list' ? 'list' : 'grid';
  const sort = params.get('sort') === 'za' ? 'za' : 'az';

  const update = (key, value, fallback) => {
    const next = new URLSearchParams(params);
    if (!value || value === fallback) next.delete(key); else next.set(key, value);
    setParams(next, { replace: true });
  };

  const results = useMemo(() => {
    const term = q.trim().toLocaleLowerCase(lang);
    const list = people.filter((p) => {
      const matchPractice = practice === 'all' || p.practiceId === practice;
      const haystack = `${p.name} ${p.position} ${p.specialization} ${p.practice}`.toLocaleLowerCase(lang);
      return matchPractice && (!term || haystack.includes(term));
    });
    list.sort((a, b) => a.name.localeCompare(b.name, lang));
    if (sort === 'za') list.reverse();
    return list;
  }, [people, q, practice, sort, lang]);

  const filters = [{ id: 'all', label: t('directory.all') }, ...practices];

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Reveal><p className="eyebrow">{t('directory.eyebrow', { count: people.length })}</p></Reveal>
          <Reveal as="h1" className="display page-hero__title" delay={80}><Rich text={t('directory.title')} /></Reveal>
          <Reveal as="p" className="lead" delay={160}>{t('directory.lead')}</Reveal>
        </div>
      </section>

      <section className="directory">
        <div className="container">
          <div className="toolbar" role="search">
            <label className="search">
              <span className="visually-hidden">{t('directory.searchLabel')}</span>
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="5.5" fill="none" stroke="currentColor" /><path d="M11 11l4 4" stroke="currentColor" /></svg>
              <input type="search" placeholder={t('directory.searchPlaceholder')} value={q} onChange={(e) => update('q', e.target.value, '')} />
            </label>

            <div className="toolbar__controls">
              <button className="toolbar__btn" onClick={() => update('sort', sort === 'az' ? 'za' : 'az', 'az')} aria-label={t('directory.sortToggle')}>
                {sort === 'az' ? 'A — Z' : 'Z — A'}
              </button>
              <div className="view-toggle" role="group" aria-label={t('directory.view')}>
                <button className={view === 'grid' ? 'is-active' : ''} aria-pressed={view === 'grid'} onClick={() => update('view', 'grid', 'grid')}>
                  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><rect x="0.5" y="0.5" width="5" height="5" fill="none" stroke="currentColor" /><rect x="8.5" y="0.5" width="5" height="5" fill="none" stroke="currentColor" /><rect x="0.5" y="8.5" width="5" height="5" fill="none" stroke="currentColor" /><rect x="8.5" y="8.5" width="5" height="5" fill="none" stroke="currentColor" /></svg>
                  <span className="visually-hidden">{t('directory.grid')}</span>
                </button>
                <button className={view === 'list' ? 'is-active' : ''} aria-pressed={view === 'list'} onClick={() => update('view', 'list', 'grid')}>
                  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M0 2.5h14M0 7h14M0 11.5h14" stroke="currentColor" /></svg>
                  <span className="visually-hidden">{t('directory.list')}</span>
                </button>
              </div>
            </div>
          </div>

          <div className="filters">
            <span className="filters__label">{t('directory.practice')} <SampleBadge compact /></span>
            <div className="filters__tags">
              {filters.map((f) => (
                <Tag as="button" key={f.id} active={practice === f.id} aria-pressed={practice === f.id} onClick={() => update('practice', f.id, 'all')}>
                  {f.label}
                </Tag>
              ))}
            </div>
          </div>

          <p className="results-count" aria-live="polite">
            <Rich text={t('directory.showing', { shown: results.length, total: people.length })} />
          </p>

          {results.length === 0 ? (
            <div className="empty">
              <p className="display empty__title">{t('directory.empty')}</p>
              <button className="arrow-link arrow-link--button" onClick={() => setParams({}, { replace: true })}>{t('directory.clear')}</button>
            </div>
          ) : view === 'grid' ? (
            <PeopleGrid key={`${practice}-${sort}`} people={results} priorityCount={4} />
          ) : (
            <PeopleList people={results} />
          )}
        </div>
      </section>
    </>
  );
}
