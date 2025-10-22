// keystatic.config.ts
import { config, fields, singleton, collection } from '@keystatic/core';

export default config({
  storage: {
    kind: 'local',
  },

  ui: {
    brand: {
      name: 'Creos Admin',
    },
    navigation: {
      publishing: ['articles', 'pages'],
      settings: ['homepage', 'contact','settings'],
      'image gallery': ['posts'],
    },
  },

  // Singletons
  singletons: {


    homepage: singleton({
      label: 'Homepage',
      path: 'src/content/homepage/homepage',
      schema: {
        hero: fields.object({
          image: fields.image({ label: 'Hero image' }),
          heading: fields.text({ label: 'Heading', multiline: true }),
          subheading: fields.text({ label: 'Subheading', multiline: true }),
          ctaLeft: fields.object({
            label: fields.text({ label: 'Left CTA label' }),
            url: fields.url({ label: 'Left CTA URL' }),
          }),
          ctaRight: fields.object({
            label: fields.text({ label: 'Right CTA label' }),
            url: fields.url({ label: 'Right CTA URL' }),
          }),
          paragraphs: fields.array(
            fields.text({ label: 'Paragraph' }),
            {
              label: 'Right side text paragraphs',
              itemLabel: (props) => props.value?.slice(0, 20) ?? 'Unnamed',
            }
          ),

        }),

        featuresSection: fields.array(
          fields.object({
            image: fields.image({ label: 'Image' }),
            title: fields.text({ label: 'Title' }),
            description: fields.text({ label: 'Description', multiline: true }),
          }),
          { label: 'Feature Blocks' }
        ),

        articlesSection: fields.object({
          title: fields.text({ label: 'Articles section title' }),
          showCount: fields.number({ label: 'Number of articles to show', defaultValue: 3 }),
        }),
      },
    }),


    contact: singleton({
      label: 'Contact',
      path: 'src/content/contact/contact',
      schema: {
        heading: fields.text({ label: 'Main Heading' }),
        subheading: fields.text({ label: 'Subheading', multiline: true }),

        companyName: fields.text({ label: 'Company name' }),
        address: fields.text({ label: 'Registered address' }),
        ico: fields.text({ label: 'IČO' }),
  dic: fields.text({ label: 'DIČ / VAT ID' }),
  ic_dph: fields.text({ label: 'IČ DPH' }),
        email: fields.text({ label: 'Contact email' }),
        web: fields.url({ label: 'Website' }),
        phone: fields.text({ label: 'Phone' }),
        linktree: fields.url({ label: 'Linktree' }),

        labels: fields.object({
          companyName: fields.text({ label: 'Label: Company name', defaultValue: 'Company name:' }),
          address: fields.text({ label: 'Label: Registered address', defaultValue: 'Registered address:' }),
          ico: fields.text({ label: 'Label: IČO', defaultValue: 'IČO:' }),
          dic: fields.text({ label: 'Label: DIČ / VAT ID', defaultValue: 'DIČ / VAT ID:' }),
          email: fields.text({ label: 'Label: Email', defaultValue: 'Email:' }),
          web: fields.text({ label: 'Label: Web', defaultValue: 'Web:' }),
          phone: fields.text({ label: 'Label: Phone', defaultValue: 'Phone:' }),
          linktree: fields.text({ label: 'Label: Linktree', defaultValue: 'Linktree:' }),
          registryNote: fields.text({ label: 'Label: Registry note', defaultValue: 'Registry info:' }),
          gdprEn: fields.text({ label: 'Label: GDPR [EN]', defaultValue: 'Data protection and privacy' }),
          gdprSk: fields.text({ label: 'Label: GDPR [SK]', defaultValue: 'Ochrana údajov' }),
        }, { label: 'Left column labels' }),

        // rows removed: use top-level fields (companyName..linktree, ic_dph etc.)

        registryNote: fields.text({
          label: 'Registry info (text)',
          multiline: true,
        }),

        gdprEn: fields.text({
          label: '[EN] GDPR note',
          multiline: true,
        }),
        gdprSk: fields.text({
          label: '[SK] GDPR note',
          multiline: true,
        }),
      },
    }),



    settings: singleton({
      label: 'Settings',
      path: 'src/data/settings',
      format: 'json',
      schema: {
        title: fields.text({ label: 'Default Title' }),
        description: fields.text({ label: 'Default Description', multiline: true }),
        author: fields.object({
          name: fields.text({ label: 'Author Name' }),
          email: fields.text({ label: 'Author Email' }),
          image: fields.image({ label: 'Author Image' }),
        }, { label: 'Author' }),
        colors: fields.object({
          primary: fields.text({
            label: 'Primary Color',
            description: 'Vyberte primárnu farbu (hex formát, napr. #1a73e8). Použite color picker v prehliadači.',
            defaultValue: '#1a73e8',
            validation: {
              length: { min: 1 },
            },
          }),
          secondary: fields.text({ label: 'Secondary Color' }),
          background: fields.text({ label: 'Background Color' }),
          text: fields.text({ label: 'Text Color' }),
          link: fields.text({ label: 'Link Color' }),
          linkHover: fields.text({ label: 'Link Hover Color' }),
          heroBg1: fields.text({ label: 'Hero Background 1' }),
          heroBg2: fields.text({ label: 'Hero Background 2' }),
          heroBg3: fields.text({ label: 'Hero Background 3' }),
          heroBg4: fields.text({ label: 'Hero Background 4' }),
        }, { label: 'Colors' }),
        logo1: fields.image({ label: 'Logo 1' }),
        logo2: fields.image({ label: 'Logo 2' }),
      },
    }),
  },

  // Collections
  collections: {
    articles: collection({
      label: 'Articles',
      slugField: 'title',
      path: 'src/content/articles/*',
      format: {
        contentField: 'content',
      },
      entryLayout: 'content',
      schema: {
        title: fields.slug({
          name: {
            label: 'Article name',
          },
        }),
        publishedDate: fields.date({
          label: 'Pub Date',
        }),
        published: fields.checkbox({
          label: 'Published',
          description: 'Check to mark this article as published on the website.',
          defaultValue: true,
        }),
        coverImage: fields.image({
          label: 'Article Image',
          directory: 'public/images',
          publicPath: '/images',
        }),
        description: fields.text({
          label: 'Excerpt',
          multiline: true,
        }),
        content: fields.markdoc({
          label: 'Content',
          options: {
            image: {
              directory: 'src/content/articles/images',
              publicPath: '/articles/images',
            },
          },
        }),
      },
    }),

    pages: collection({
      label: 'Sites',
      slugField: 'title',
      path: 'src/pages/*',
      format: {
        contentField: 'content',
      },
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        content: fields.markdoc({ label: 'Content' }),
      },
    }),

    posts: collection({
      label: 'Posts',
      slugField: 'title',
      path: 'src/content/posts/*',
      format: {
        contentField: 'content',
      },
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        content: fields.markdoc({ label: 'Content' }),
      },
    }),
  },
});
