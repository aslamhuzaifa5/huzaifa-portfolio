import { getContent } from "../lib/sanity";

export const revalidate = 60;

function NameLetters({ text, className = "" }) {
  return (
    <span className={`name-letters ${className}`} aria-label={text}>
      {text.split("").map((ch, i) =>
        i === 0 ? (
          <span key={i} className="script-h" style={{ animationDelay: `${i * 0.09}s` }}>{ch}</span>
        ) : (
          <span key={i} className="letter" style={{ animationDelay: `${i * 0.09}s` }}>{ch}</span>
        )
      )}
    </span>
  );
}

export default async function Home() {
  const c = await getContent();
  const s = c.settings;
  const wa = (msg) => `https://wa.me/${s.whatsapp}?text=${encodeURIComponent(msg)}`;

  return (
    <main>
      <header className="nav">
        <a href="#top" className="wordmark"><span className="script-h small">H</span>uzaifa</a>
        <nav className="pills">
          {c.sections.map((sec) => (
            <a key={sec.category} href={`#${sec.category}`}>{sec.title.replace(" Videos", "")}</a>
          ))}
          <a href="#services">Services</a>
          <a href="#about">About</a>
        </nav>
        <a className="btn dark" href={wa("Assalam-o-Alaikum Huzaifa, mujhe video editing ke liye baat karni hai.")} target="_blank">WhatsApp</a>
      </header>

      <section className="hero" id="top">
        <p className="greeting fade-up">{c.hero.greeting}</p>
        <h1 className="hero-name"><NameLetters text={c.hero.headline} /></h1>
        <p className="role-line fade-up delay-1">{c.hero.roleLine}</p>
        <div className="hero-grid">
          <div className="hero-copy fade-up delay-2">
            <p>{c.hero.subline}</p>
            <div className="hero-ctas">
              <a className="btn dark" href="#long-form">▶&nbsp; Watch my work</a>
              <a className="btn light" href={s.cvUrl} target="_blank">Download CV</a>
            </div>
            <div className="socials">
              <a href={s.instagram} target="_blank">Instagram</a>
              <a href={s.linkedin} target="_blank">LinkedIn</a>
              <a href={s.youtube} target="_blank">YouTube</a>
              <a href={`mailto:${s.email}`}>Email</a>
            </div>
          </div>
          <div className="portrait-wrap">
            <div className="big-h" aria-hidden="true">H</div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="portrait" src={s.portraitUrl} alt={`${s.name} — ${s.role}`} />
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...c.marquee, ...c.marquee].map((m, i) => <span key={i}>{m} ✦</span>)}
        </div>
      </div>

      {c.sections.map((sec, idx) => {
        const vids = c.videos.filter((v) => v.category === sec.category);
        return (
          <section key={sec.category} id={sec.category} className="section">
            <div className="section-head">
              <span className="section-num">{String(idx + 1).padStart(2, "0")}</span>
              <div>
                <h2>{sec.title}</h2>
                <p>{sec.description}</p>
              </div>
            </div>
            <div className="video-grid">
              {vids.map((v) => (
                <a key={v._id || v.title} className="video-card" href={v.url} target="_blank" rel="noreferrer">
                  <div className="thumb" style={v.thumbnailUrl ? { backgroundImage: `url(${v.thumbnailUrl})` } : undefined}>
                    <span className="play">▶</span>
                  </div>
                  <h3>{v.title}</h3>
                </a>
              ))}
              {vids.length === 0 && <p className="empty">Videos jald aa rahi hain.</p>}
            </div>
            <a className="btn grey" href={s.youtube} target="_blank">▶&nbsp; Visit my channel on YouTube</a>
          </section>
        );
      })}

      <div className="marquee tools" aria-hidden="true">
        <div className="marquee-track reverse">
          {[...c.tools, ...c.tools].map((t, i) => <span key={i}>{t} ✦</span>)}
        </div>
      </div>

      <section id="services" className="section">
        <div className="section-head"><span className="section-num">06</span><div><h2>Services</h2><p>Jo chahiye, wohi milega — ek hi editor, poora package.</p></div></div>
        <div className="services-grid">
          {c.services.map((sv, i) => (
            <article key={sv.title} className="service-card">
              <span className="service-num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{sv.title}</h3><p>{sv.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head"><span className="section-num">07</span><div><h2>Why work with me</h2></div></div>
        <div className="bento">
          {c.benefits.map((b, i) => (
            <article key={b.title} className={`bento-card ${i === 0 ? "wide" : ""}`}>
              <h3>{b.title}</h3><p>{b.description}</p>
            </article>
          ))}
        </div>
        <div className="stats">
          {c.achievements.map((a) => (
            <div key={a.label} className="stat"><strong>{a.value}</strong><span>{a.label}</span></div>
          ))}
        </div>
      </section>

      <section id="about" className="section about">
        <div className="about-grid">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="about-portrait" src={s.portraitUrl} alt={s.name} />
          <div>
            <h2>{c.about.heading}</h2>
            <p>{c.about.text}</p>
            <p className="muted">{s.role} · {s.location}</p>
            <div className="hero-ctas">
              <a className="btn dark" href={s.cvUrl} target="_blank">Download CV</a>
              <a className="btn light" href={s.linkedin} target="_blank">LinkedIn</a>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="section contact">
        <h2>{c.contact.heading}</h2>
        <p>{c.contact.text}</p>
        <div className="chips">
          {(c.contact.chips || []).map((chip) => (
            <a key={chip} className="chip" href={wa(`Assalam-o-Alaikum Huzaifa, mujhe ${chip} ke liye editing chahiye.`)} target="_blank">{chip}</a>
          ))}
        </div>
        <p className="muted">
          <a href={`mailto:${s.email}`}>{s.email}</a> · <a href={wa("Assalam-o-Alaikum Huzaifa")} target="_blank">WhatsApp +{s.whatsapp}</a>
        </p>
      </section>

      <footer className="footer">
        <div className="footer-name" aria-hidden="true">
          {"Huzaifa".split("").map((ch, i) => (
            <span key={i} className={i % 2 ? "grey-letter" : ""} style={i === 6 ? { transform: "rotate(8deg)", display: "inline-block" } : undefined}>
              {i === 0 ? <span className="script-h footer-h">H</span> : ch}
            </span>
          ))}
        </div>
        <div className="footer-links">
          <a href={s.instagram} target="_blank">Instagram</a>
          <a href={s.linkedin} target="_blank">LinkedIn</a>
          <a href={s.youtube} target="_blank">YouTube</a>
          <a href={s.cvUrl} target="_blank">CV</a>
        </div>
        <p className="muted">© {new Date().getFullYear()} {s.name} — {s.location}</p>
      </footer>
    </main>
  );
}
