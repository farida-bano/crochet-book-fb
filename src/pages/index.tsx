import type {ReactNode, CSSProperties} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import Heading from '@theme/Heading';

import styles from './index.module.css';

// TODO: yahan apne AI Stitch Assistant ka link likhein.
// Khali rakha to is section ka button nahi dikhega.
const ASSISTANT_URL = '';

const sectionStyle: CSSProperties = {padding: '3rem 0'};
const gridStyle: CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
  gap: '1.25rem',
  marginTop: '1.5rem',
};
const cardStyle: CSSProperties = {
  background: 'var(--ifm-card-background-color)',
  border: '1px solid var(--ifm-color-emphasis-300)',
  borderRadius: '16px',
  padding: '1.5rem',
};

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <div style={{fontSize: '3.5rem', marginBottom: '0.5rem'}}>🧶 🪡 ✨</div>
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons} style={{display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginTop: '1.5rem'}}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/intro">
            Start Reading Handbook 📖
          </Link>
          <a
            className="button button--outline button--light button--lg"
            href="https://www.youtube.com/@CrochetKnitStudio"
            target="_blank"
            rel="noopener noreferrer">
            Watch on YouTube 🎥
          </a>
        </div>
        <div style={{marginTop: '2rem', display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap'}}>
          <a
            className="button button--sm button--secondary"
            href="https://x.com/FaridaBano12"
            target="_blank"
            rel="noopener noreferrer">
            Follow on X
          </a>
          <a
            className="button button--sm button--secondary"
            href="https://www.facebook.com/profile.php?id=100010806577148"
            target="_blank"
            rel="noopener noreferrer">
            Facebook
          </a>
          <a
            className="button button--sm button--secondary"
            href="https://www.linkedin.com/in/farida-bano-1b3b282b6/"
            target="_blank"
            rel="noopener noreferrer">
            LinkedIn
          </a>
        </div>
      </div>
    </header>
  );
}

function AssistantBanner() {
  return (
    <section style={{...sectionStyle, textAlign: 'center', background: 'var(--ifm-color-emphasis-100)'}}>
      <div className="container">
        <div style={{fontSize: '2.5rem'}}>🤖🧶</div>
        <Heading as="h2">Ask the Stitch AI Assistant</Heading>
        <p style={{maxWidth: 640, margin: '0 auto 1.5rem'}}>
          Stitches, yarn, patterns ya handmade business ke baare mein koi bhi sawal poochein, aur foran jawab payein.
        </p>
        {ASSISTANT_URL ? (
          <a
            className="button button--primary button--lg"
            href={ASSISTANT_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{fontSize: '1.25rem', padding: '1rem 2.5rem'}}>
            Ask AI Stitch Assistant 💬
          </a>
        ) : null}
      </div>
    </section>
  );
}

function AboutAuthor() {
  return (
    <section style={sectionStyle}>
      <div className="container" style={{display: 'flex', gap: '2rem', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center'}}>
        {/* Apni photo lagani ho to is emoji ki jagah <img src="/img/farida.jpg" alt="Farida Bano" /> likhein */}
        <div
          style={{
            width: 160,
            height: 160,
            borderRadius: '50%',
            background: 'var(--ifm-color-emphasis-200)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '4rem',
          }}>
          🧵
        </div>
        <div style={{maxWidth: 620}}>
          <Heading as="h2">Meet the author</Heading>
          <p>
            Main Farida Bano hoon, Karachi se. Crochet maine apni ammi se seekha. Meri pehchaan dulhan ke gajray aur mehndi, mayoun ke accessories hain.
          </p>
          <p>
            Yeh handbook maine isliye banayi ke beginners ko asaan aur saaf guide mil sake. Umeed hai yeh aap ke kaam aaye. 💜
          </p>
          <Link to="/blog/meri-crochet-ki-kahani">Meri poori kahani parhein →</Link>
        </div>
      </div>
    </section>
  );
}

function WhoIsItFor() {
  const items = [
    {icon: '🌱', title: 'Beginners', text: 'Pehli baar crochet ya knitting seekh rahi hain? Step by step guide se shuru karein.'},
    {icon: '🏠', title: 'Home business', text: 'Ghar se handmade kaam shuru karna chahti hain? Qeemat aur selling ki guide dekhein.'},
    {icon: '🌸', title: 'Gajray makers', text: 'Dulhan ke gajray aur mayoun, mehndi ke accessories banana seekhein.'},
  ];
  return (
    <section style={{...sectionStyle, background: 'var(--ifm-color-emphasis-100)'}}>
      <div className="container">
        <Heading as="h2" style={{textAlign: 'center'}}>Yeh book kis ke liye hai?</Heading>
        <div style={gridStyle}>
          {items.map((item) => (
            <div key={item.title} style={cardStyle}>
              <div style={{fontSize: '2rem'}}>{item.icon}</div>
              <Heading as="h3">{item.title}</Heading>
              <p style={{margin: 0}}>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PakistaniProjects() {
  const items = [
    {icon: '🌺', title: 'Crochet Gajra', text: 'Mayoun aur mehndi ke liye handmade gajray.', to: '/docs/gajray-bridal/gajra-pattern'},
    {icon: '💰', title: 'Qeemat kaise rakhein', text: 'Apne handmade items ki sahi price tay karein.', to: '/docs/business-guide/pricing'},
    {icon: '📸', title: 'Photos aur selling', text: 'WhatsApp aur Instagram par becheinay ke tips.', to: '/docs/business-guide/selling-and-photos'},
    {icon: '📝', title: 'Cheat sheets', text: 'Printable abbreviations aur hook size chart.', to: '/docs/cheat-sheets/abbreviations'},
  ];
  return (
    <section style={sectionStyle}>
      <div className="container">
        <Heading as="h2" style={{textAlign: 'center'}}>Pakistani projects aur business</Heading>
        <div style={gridStyle}>
          {items.map((item) => (
            <Link key={item.title} to={item.to} style={{textDecoration: 'none', color: 'inherit'}}>
              <div style={{...cardStyle, height: '100%'}}>
                <div style={{fontSize: '2rem'}}>{item.icon}</div>
                <Heading as="h3">{item.title}</Heading>
                <p style={{margin: 0}}>{item.text}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={siteConfig.title}
      description="A chapter-based comprehensive handbook for crochet and knitting stitches, techniques, and patterns.">
      <HomepageHeader />
      <main>
        <AssistantBanner />
        <HomepageFeatures />
        <AboutAuthor />
        <WhoIsItFor />
        <PakistaniProjects />
      </main>
    </Layout>
  );
}