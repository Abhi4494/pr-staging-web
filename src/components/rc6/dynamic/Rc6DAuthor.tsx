/* eslint-disable @next/next/no-img-element, @next/next/no-html-link-for-pages, react/no-unescaped-entities -- dynamic port of the static v6 section; markup kept 1:1 */

import { tr, type RcWords } from "@/lib/rc/tr";

import type { Author } from "@/lib/author/api";

const initialsOf = (n: string) => n.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]?.toUpperCase()).join("");

/** Dynamic author card(s) from the author API (already filtered to authors with a public profile). */
export default function Rc6DAuthor({ authors, w }: { authors: Author[]; w?: RcWords }) {
  return (
    <>
      
    <section id="author">
      <div className="section-head">
        <h2>{tr(w, "about_the_author", "About the Author")}</h2>
      </div>
      
      {authors.map((a) => (
        <div key={a.id} style={{ marginBottom: 16 }}>
        <div className="author">
        <div className="author-photo">
          <div className="avatar">{initialsOf(a.author_name)}{a.profile_image ? <img src={a.profile_image} alt={a.author_name} width="384" height="384" loading="lazy" /> : null}</div>
          <span className="author-star" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.8l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 16.8 6.6 19.7l1-6.1-4.4-4.3 6.1-.9z" /></svg></span>
        </div>
        <div className="author-body">
          <h3>{a.author_name}</h3>
          {a.designation ? <span className="role">{a.designation}</span> : null}
          <p>{a.short_description}</p>
          <div className="links">
            <a className="bio" href={`/author/${a.author_slug}`}>{tr(w, "read_full_bio", "Read Full Bio")} <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
            <a className="in" href={a.linkedin_url ?? undefined} target="_blank" rel="noopener" aria-label={`${a.author_name} on LinkedIn`} title="LinkedIn"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" /></svg></a>
          </div>
        </div>
      </div>
        </div>
      ))}
    </section>

    
    </>
  );
}
