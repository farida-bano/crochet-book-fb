import type {ReactNode} from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

type FeatureItem = {
  title: string;
  icon: string;
  description: ReactNode;
};

const FeatureList: FeatureItem[] = [
  {
    title: 'Stitch Library',
    icon: '🧶',
    description: (
      <>
        Comprehensive step-by-step instructions for foundational and advanced crochet and knitting stitches, complete with swatches and abbreviations.
      </>
    ),
  },
  {
    title: 'Pro Techniques & Shaping',
    icon: '✂️',
    description: (
      <>
        Master shaping, increases, decreases, colorwork techniques, blocking, and professional finishing methods for polished handmade projects.
      </>
    ),
  },
  {
    title: 'Curated Patterns & Tutorials',
    icon: '📖',
    description: (
      <>
        Step-by-step projects ranging from quick beginner accessories to detailed garments and home decor, backed by video tutorials on YouTube.
      </>
    ),
  },
];

function Feature({title, icon, description}: FeatureItem) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center" style={{fontSize: '3.5rem', marginBottom: '1rem'}}>
        {icon}
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
