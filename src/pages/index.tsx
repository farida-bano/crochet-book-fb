import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import Heading from '@theme/Heading';

import styles from './index.module.css';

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

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={siteConfig.title}
      description="A chapter-based comprehensive handbook for crochet and knitting stitches, techniques, and patterns.">
      <HomepageHeader />
      <main>
        <HomepageFeatures />
      </main>
    </Layout>
  );
}
