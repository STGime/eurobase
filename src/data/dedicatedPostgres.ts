// Pro+ landing page (/dedicated-postgres): one source for the page, its
// pre-rendered meta (src/seo/routeMeta.ts) and its structured data.
// Every claim here must match what a Pro+ project actually gets; check
// euroback's plan_limits / dbprovider before changing numbers.

export const dedicatedPostgres = {
  path: '/dedicated-postgres',
  title: 'Dedicated PostgreSQL in the EU for €59/mo | Eurobase',
  description:
    'Your own PostgreSQL 16 instance in Paris, not a shared cluster: 25 GB, encrypted, daily backups, a direct connection URL and the backend around it. €59/month.',
  price: '59',

  headline: 'Your own PostgreSQL database in the EU, for €59 a month',
  intro:
    'Pro+ gives your project a PostgreSQL 16 instance of its own, not a place on a shared cluster. It runs in Paris, operated by an EU company, and comes with the whole Eurobase backend around it: auth, file storage, edge functions, cron jobs and realtime.',

  features: [
    {
      title: 'A whole instance, not a share of one',
      body: 'PostgreSQL 16 on 2 vCPU and 2 GB RAM, with 25 GB for your data. No other customer’s queries run on it, so its capacity is yours.',
    },
    {
      title: 'Connect anything that speaks Postgres',
      body: 'A direct connection URL over TLS, with full owner access and a separate read-only login. Use it with Prisma, Drizzle, Payload, Directus, psql or pg_dump.',
    },
    {
      title: 'Extensions on your terms',
      body: 'Create the supported extensions you need yourself, such as pgvector and PostGIS. No ticket, no waiting.',
    },
    {
      title: 'Backups you control',
      body: 'Daily automatic backups kept for 7 days, on-demand snapshots before a risky migration, and one restore per month included.',
    },
    {
      title: 'Encrypted at rest',
      body: 'The database volume and the project’s file storage are encrypted at rest from the moment they are created.',
    },
    {
      title: 'The backend comes with it',
      body: 'Auth for 250,000 monthly active users, 200 GB file storage, 500 GB bandwidth, edge functions, cron jobs, up to 25,000 realtime connections and built-in GDPR data exports.',
    },
  ],

  eu: {
    title: 'Your data stays in the EU',
    points: [
      'Eurobase is run by Eurobase OÜ, a company registered in Estonia.',
      'Your database, file storage and backups are hosted by Scaleway in Paris, France.',
      'Payments go through Mollie, an EU payment provider.',
      'Every sub-processor is listed publicly, with what it does and where.',
    ],
  },

  pricing: {
    title: 'One price, everything included',
    body: '€59 a month per project covers the instance, its storage, its backups, file storage, bandwidth and the whole backend. There is no separate compute bill and no add-on for backups. Billed monthly by card or PayPal. Cancel at any time; your project runs until the end of the paid month, and you then have 30 days to copy your data.',
  },

  compare: {
    title: 'Pro or Pro+?',
    rows: [
      { feature: 'Database', pro: 'Shared PostgreSQL cluster', proPlus: 'Your own PostgreSQL 16 instance' },
      { feature: 'Database size', pro: '5 GB', proPlus: '25 GB' },
      { feature: 'File storage', pro: '50 GB', proPlus: '200 GB' },
      { feature: 'Monthly active users', pro: '100,000', proPlus: '250,000' },
      { feature: 'Bandwidth', pro: '100 GB / month', proPlus: '500 GB / month' },
      { feature: 'Realtime connections', pro: 'Up to 10,000', proPlus: 'Up to 25,000' },
      { feature: 'Direct database URL', pro: '—', proPlus: 'Owner and read-only' },
      { feature: 'Backups', pro: 'Cluster-level, daily', proPlus: 'Per project: daily, snapshots, 1 restore / month' },
      { feature: 'Extensions', pro: 'On request', proPlus: 'Self-serve' },
      { feature: 'Price per project', pro: '€25 / month', proPlus: '€59 / month' },
    ],
  },

  faq: [
    {
      q: 'Is the database really mine alone?',
      a: 'Yes. Every Pro+ project gets its own PostgreSQL instance. Free and Pro projects share a cluster; Pro+ doesn’t.',
    },
    {
      q: 'Can I connect with Prisma, Drizzle or psql?',
      a: 'Yes. The console gives you a connection URL with full owner access and a read-only one, both over TLS. Anything that speaks PostgreSQL works, including pg_dump.',
    },
    {
      q: 'Where is my data stored?',
      a: 'In Paris, France: the database, its backups and the project’s file storage. Eurobase is an EU company and uses EU providers.',
    },
    {
      q: 'How do backups and restores work?',
      a: 'Your database is backed up automatically every day, and backups are kept for 7 days. You can also take a snapshot yourself before a risky change. One restore per month is included.',
    },
    {
      q: 'Can I move an existing Pro project to Pro+?',
      a: 'Pro+ is for new projects today. Moving an existing project is on the way; until then you can export the old project from the console (the schema as SQL, every table as JSON or CSV) and load it into the new database over its direct connection.',
    },
  ],
} as const
