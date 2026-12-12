import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'Stitches Handbook',
  tagline: 'AI-powered crafting guide — Stitches, techniques & patterns for the modern maker',
  favicon: 'img/logo.svg',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://your-crochet-knitting-site.example.com',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'your-org', // Usually your GitHub org/user name.
  projectName: 'crochet-knitting-book', // Usually your repo name.

  onBrokenLinks: 'throw',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
          // Useful options to enforce blogging best practices
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/logo.png',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Stitches Handbook',
      logo: {
        alt: 'Stitches Handbook by Farida Bano',
        src: 'img/logo.svg',
        srcDark: 'img/logo.svg',
        width: 32,
        height: 32,
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'bookSidebar',
          position: 'left',
          label: 'Book',
        },
        {to: '/blog', label: 'Blog', position: 'left'},
        {
          href: 'https://www.youtube.com/@CrochetKnitStudio',
          label: 'YouTube',
          position: 'right',
        },
        {
          href: 'https://x.com/FaridaBano12',
          label: 'X (Twitter)',
          position: 'right',
        },
        {
          href: 'https://www.facebook.com/profile.php?id=100010806577148',
          label: 'Facebook',
          position: 'right',
        },
        {
          href: 'https://www.linkedin.com/in/farida-bano-1b3b282b6/',
          label: 'LinkedIn',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Book',
          items: [
            {
              label: 'Chapters',
              to: '/docs/intro',
            },
            {
              label: 'Stitch Library',
              to: '/docs/part2-stitch-library/chapter-05-crochet-stitches',
            },
            {
              label: 'Techniques',
              to: '/docs/part3-techniques/chapter-09-shaping',
            },
          ],
        },
        {
          title: 'Social & Community',
          items: [
            {
              label: 'YouTube',
              href: 'https://www.youtube.com/@CrochetKnitStudio',
            },
            {
              label: 'X (Twitter)',
              href: 'https://x.com/FaridaBano12',
            },
            {
              label: 'Facebook',
              href: 'https://www.facebook.com/profile.php?id=100010806577148',
            },
            {
              label: 'LinkedIn',
              href: 'https://www.linkedin.com/in/farida-bano-1b3b282b6/',
            },
          ],
        },
        {
          title: 'More',
          items: [
            {
              label: 'Blog',
              to: '/blog',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Farida Bano. All rights reserved. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
