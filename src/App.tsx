import { Reveal } from "./components/Reveal";
import { ParallaxImage } from "./components/ParallaxImage";

const img151 = "/assets/image151.png";
const img152 = "/assets/image152.png";
const img155 = "/assets/image155.png";
const img156 = "/assets/image156.png";

const GAZE = ["His feelings", "His joy", "His love", "her time"];

export default function App() {
  return (
    <main className="page">
      {/* ---------------- masthead ---------------- */}
      <header className="masthead">
        <Reveal className="logo">
          <span>
            Colette<sup>®</sup>
          </span>
        </Reveal>

        <Reveal className="lede" delay={0.05}>
          We are specialised in art directed content production for high end
          fashion and lifestyle brands. Working from beautiful Paris.
        </Reveal>

        <Reveal className="nav" delay={0.1}>
          Work, Services, About
        </Reveal>

        <Reveal className="reach" delay={0.15}>
          <a href="#">Reach out to us</a>
        </Reveal>
      </header>

      {/* ---------------- hero ---------------- */}
      <section className="hero">
        <ParallaxImage
          className="hero__imgA"
          src={img151}
          alt="Art directed editorial — figure in a sunlit field"
          strength={70}
        />

        <ParallaxImage
          className="hero__imgB"
          src={img152}
          alt="Group seated on a wildflower hillside beneath a tiled sky"
          strength={110}
          delay={0.15}
        />

        <div className="hero__capRight mono">
          <Reveal className="cap-block">
            <p>nostalgia is going to kill us.</p>
            <p>A classic love roamnce along the riverbanks covered in graffiti.</p>
            <p>&nbsp;</p>
            <p>
              This one was not slippery, it's a must do event of love mixed with
              small juju
            </p>
          </Reveal>

          <Reveal className="her-gaze" delay={0.1}>
            Her Gaze
          </Reveal>

          <div className="mini-list">
            {GAZE.map((g) => (
              <Reveal key={g}>{g}</Reveal>
            ))}
          </div>
        </div>

        <div className="hero__capLeft mono">
          <Reveal className="swiss" asWords="Coming from the Swiss Alps into Italy, we spent time in Florence before heading south to Naples. It was a bit of shock to the system. Where the Nordics were cold, Italy was hot; Where the Nordics were modern, Italy was ancient." />
          <div className="rule" />
          <div className="mini-list">
            {GAZE.map((g) => (
              <Reveal key={g}>{g}</Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- editorial cards ---------------- */}
      <section className="cards">
        <article className="card">
          <ParallaxImage
            className="card__img"
            src={img155}
            alt="Two cyclists riding down a golden forest path"
            strength={60}
          />
          <div className="card__caption mono">
            <div className="card__labels">
              <div className="rule" />
              <div className="list">
                <Reveal>Best friends for life</Reveal>
                <Reveal>Everlasting joy and peace</Reveal>
              </div>
            </div>
            <Reveal className="card__body">
              This gnarly bank to brick ledge in Shepherd's Bush slid but only
              after putting a massive dent in my backslide groove.
            </Reveal>
          </div>
        </article>

        <article className="card">
          <ParallaxImage
            className="card__img"
            src={img156}
            alt="Motion-blurred runners crossing a summer field"
            strength={60}
          />
          <div className="card__caption mono">
            <div className="card__labels">
              <div className="rule" />
              <div className="list">
                <Reveal>Life time</Reveal>
                <Reveal>Bundle of joy</Reveal>
              </div>
            </div>
            <Reveal className="card__body">
              This gnarly bank to brick ledge in Shepherd's Bush slid but only
              after putting a massive dent in my backslide groove.
            </Reveal>
          </div>
        </article>
      </section>

      <footer className="footer mono">
        <span>Colette® — Paris</span>
        <span>© {new Date().getFullYear()}</span>
      </footer>
    </main>
  );
}
