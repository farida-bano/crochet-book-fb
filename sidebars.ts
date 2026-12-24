import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */
const sidebars: SidebarsConfig = {
  bookSidebar: [
    'intro',
    {
      type: 'category',
      label: 'Part 1: Basics',
      items: [
        'part1-basics/chapter-01-tools-materials',
        'part1-basics/chapter-02-reading-patterns',
        'part1-basics/chapter-03-basic-stitches-crochet',
        'part1-basics/chapter-04-basic-stitches-knitting',
      ],
    },
    {
      type: 'category',
      label: 'Part 2: Stitch Library',
      items: [
        'part2-stitch-library/chapter-05-crochet-stitches',
        'part2-stitch-library/chapter-06-knitting-stitches',
        'part2-stitch-library/chapter-07-texture-stitches',
        'part2-stitch-library/chapter-08-colorwork-stitches',
      ],
    },
    {
      type: 'category',
      label: 'Part 3: Techniques',
      items: [
        'part3-techniques/chapter-09-shaping',
        'part3-techniques/chapter-10-finishing',
        'part3-techniques/chapter-11-troubleshooting',
      ],
    },
    {
      type: 'category',
      label: 'Part 4: Projects',
      items: [
        'part4-projects/chapter-12-accessories',
        'part4-projects/chapter-13-garments',
        'part4-projects/chapter-14-home-decor',
      ],
    },
    {
      type: 'category',
      label: '2027 Innovation & Tech',
      items: [
        'chapter-15-future-tech',
      ],
    },
    {
      type: 'category',
      label: 'Chapter 16: Bridal Gajray & Accessories',
      items: [
        'gajray-bridal/gajra-pattern',
      ],
    },
    {
      type: 'category',
      label: 'Chapter 17: The Handmade Business Guide',
      items: [
        'business-guide/pricing',
        'business-guide/selling-and-photos',
      ],
    },
    {
      type: 'category',
      label: 'Chapter 18: Printable Cheat Sheets',
      items: [
        'cheat-sheets/abbreviations',
        'cheat-sheets/hook-yarn-sizes',
      ],
    },
    {
      type: 'category',
      label: 'Appendices',
      items: [
        'folder-structure',
      ],
    },
  ],
};

export default sidebars;