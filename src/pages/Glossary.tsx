import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { PageHead, Patch, rich, usePageMeta } from '../components/ui';
import { categoryById, fold, glossary, href, resolve, slug, techniqueById } from '../content';
import { GLOSSARY_GROUPS } from '../content/taxonomy';
import type { GlossaryGroup } from '../content/types';
import { getLocale, tx } from '../i18n';
import { groupLabel } from '../i18n/labels';
import { sectionMeta } from '../seo/meta';

export function Glossary() {
  usePageMeta(sectionMeta(getLocale(), 'glossary'));
  const [q, setQ] = useState('');
  const [group, setGroup] = useState<GlossaryGroup | ''>('');

  const list = useMemo(() => {
    const fq = fold(q.trim());
    return glossary().filter((g) => (!group || g.group === group) && (!fq || fold(`${g.term} ${g.vi ?? ''} ${g.def}`).includes(fq)));
  }, [q, group]);

  const letters = useMemo(() => {
    const m = new Map<string, typeof list>();
    for (const g of list) {
      const l = fold(g.term)[0]?.toUpperCase() ?? '#';
      const k = /[A-Z]/.test(l) ? l : '#';
      m.set(k, [...(m.get(k) ?? []), g]);
    }
    return [...m.entries()];
  }, [list]);

  return (
    <>
      <PageHead
        crumbs={<span>{tx('Thuật ngữ', 'Glossary')}</span>}
        title={tx('Thuật ngữ trên phim trường', 'The language of the set')}
        vi
        lead={tx(
          `${glossary().length} từ nghề người làm phim dùng hằng ngày, giải thích ngắn gọn, kèm cách gọi tiếng Việt và liên kết tới kỹ thuật liên quan.`,
          `${glossary().length} words filmmakers use every day, explained briefly, with their Vietnamese names and links to related techniques.`,
        )}
      />
      <div className="wrap">
        <div className="toolbar">
          <input
            className="field"
            type="search"
            placeholder={tx('Tìm thuật ngữ…', 'Search terms…')}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            aria-label={tx('Tìm thuật ngữ', 'Search terms')}
            style={{ minWidth: '15rem' }}
          />
          <fieldset className="chips" aria-label={tx('Lọc theo nhóm thuật ngữ', 'Filter by group')}>
            <button type="button" className="chip" aria-pressed={!group} onClick={() => setGroup('')}>
              {tx('Tất cả', 'All')}
            </button>
            {(Object.keys(GLOSSARY_GROUPS) as GlossaryGroup[]).map((g) => (
              <button key={g} type="button" className="chip" aria-pressed={group === g} onClick={() => setGroup(group === g ? '' : g)}>
                {groupLabel(g)}
              </button>
            ))}
          </fieldset>
        </div>
        <nav className="chips gl-letters" aria-label={tx('Nhảy theo chữ cái', 'Jump to letter')}>
          {letters.map(([l]) => (
            <a key={l} href={`#chu-${l}`}>
              {l}
            </a>
          ))}
        </nav>
        <div className="gl">
          {letters.map(([l, terms]) => (
            <section key={l} id={`chu-${l}`} className="gl-letter">
              <h2 className="d2">{l}</h2>
              <dl>
                {terms.map((g) => (
                  <div key={g.term} id={slug(g.term)} className="gl-term">
                    <dt>
                      <b>{g.term}</b>
                      {g.vi && <span className="it muted"> {g.vi}</span>}
                      <span className="cap">{groupLabel(g.group)}</span>
                    </dt>
                    <dd>
                      <p>{rich(g.def)}</p>
                      {g.see && g.see.length > 0 && (
                        <div className="chips" style={{ marginTop: '0.45rem' }}>
                          {g.see.map((id) => {
                            const t = techniqueById.get(id);
                            // "see" also names movements and people: each goes to its own kind of page
                            const target = resolve(id);
                            return (
                              <Link key={id} to={target?.href ?? href.technique(id)} className="chip">
                                <Patch color={t ? categoryById.get(t.category)?.patch : undefined} />
                                {target?.label ?? id.replace(/-/g, ' ')}
                              </Link>
                            );
                          })}
                        </div>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
          {!list.length && <p className="empty">{tx(`Không có thuật ngữ nào khớp “${q}”.`, `No term matches “${q}”.`)}</p>}
        </div>
      </div>
    </>
  );
}
