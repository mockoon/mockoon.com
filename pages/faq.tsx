import Link from 'next/link';
import { FunctionComponent } from 'react';
import Accordion from '../components/accordion';
import Hero from '../components/hero';
import Meta from '../components/meta';
import Layout from '../layout/layout';
import { AccordionData } from '../models/common.model';

const faq: AccordionData = [
  {
    title: 'General',
    items: [
      {
        title: 'What is API mocking?',
        content: (
          <>
            To learn more about APIs and API mocking in general, you can read
            our <a href='/articles/api-guide-what-are-api/'>API</a> and{' '}
            <a href='/articles/what-is-api-mocking/'>API mocking</a> guides.
          </>
        )
      },
      {
        title: 'How does Mockoon mock API creation work?',
        content: (
          <>
            Unlike many other mocking tools, Mockoon is a desktop application
            using a local Node.js server to avoid latency and the hassle of
            deploying through a remote service. You can read our{' '}
            <a href='/tutorials/getting-started/'>getting started tutorial</a>{' '}
            for an overview of how Mockoon works.
          </>
        )
      },
      {
        title: 'Do you need an account to create mock APIs?',
        content:
          "No, you don't need to sign up or create an account to use Mockoon's open-source desktop application or CLI."
      },
      {
        title: 'Is Mockoon compatible with OpenAPI?',
        content: (
          <>
            Yes, Mockoon supports most of the OpenAPI specifications (v2 and v3)
            both for import and export. You can learn more on{' '}
            <a href='/docs/latest/openapi/import-export-openapi-format/'>
              Mockoon's OpenAPI documentation page
            </a>
            .
          </>
        )
      },
      {
        title: 'Is Mockoon free and/or open source?',
        content: (
          <>
            Mockoon is free AND open source (
            <a
              href='https://github.com/mockoon/mockoon/blob/main/LICENSE.md'
              target='_blank'
              rel='noopener'
            >
              MIT license
            </a>
            ). We also offer <Link href={'/pro/'}>Mockoon Pro</Link> for team
            collaboration, remote mock deployments, and an embedded web
            application.
          </>
        )
      }
    ]
  },
  {
    title: 'Mockoon Pro',
    items: [
      {
        title: 'Do you offer a team or self-hosted collaboration platform?',
        content: (
          <>
            Yes, <Link href='/pro/'>Mockoon Pro</Link> adds data
            synchronization, real-time collaboration, workspaces, remote mock
            deployments, OIDC SSO, and priority support. It is self-hosted via
            Docker by default, with an optional managed cloud deployment for
            Enterprise customers. See our <Link href='/pricing/'>pricing</Link>{' '}
            page for details and Pro-specific FAQs.
          </>
        )
      },
      {
        title: 'Do you offer a web application?',
        content: (
          <>
            Yes, a full browser-based web application is built directly into{' '}
            <Link href='/pro/'>Mockoon Pro</Link>—no desktop installation
            required.
          </>
        )
      },
      {
        title: 'Do you offer enterprise-grade support?',
        content: (
          <>
            Yes, you can get priority and enterprise-grade support with our{' '}
            <Link href='/pro/'>Mockoon Pro plans</Link>. We can also provide
            priority support separately through our{' '}
            <Link href='/custom-services/'>custom services</Link>.{' '}
            <Link href='/contact-form/'>Contact us</Link> for more information.
          </>
        )
      }
    ]
  },
  {
    title: 'Desktop application',
    items: [
      {
        title: 'Does Mockoon Desktop need elevated rights to run?',
        content:
          'No, Mockoon Desktop can be run in most environments by regular non-privileged users.'
      },
      {
        title: 'Does Mockoon work behind a company firewall?',
        content:
          'Mockoon creates a local mock server running on Node.js and does not require internet access. The server is then made available on all local network adapters (localhost, 127.0.0.1, 192.168.x.x, etc.) on the port you define. If the machine on which Mockoon is running has open ports on the local network, other users will be able to access it.'
      }
    ]
  },
  {
    title: 'CLI & headless deployment',
    items: [
      {
        title: 'Does Mockoon offer a CLI to run mocks headlessly?',
        content: (
          <>
            Yes, Mockoon has an <a href='/cli/'>official CLI</a> that allows you
            to run all your mock APIs in any headless or automated environment:
            servers, CI, GitHub Actions, Docker containers, etc. Official Docker
            images are available on{' '}
            <a
              href='https://hub.docker.com/u/mockoon'
              target='_blank'
              rel='noopener'
            >
              Docker Hub
            </a>{' '}
            and{' '}
            <a
              href='https://gallery.ecr.aws/mockoon/cli'
              target='_blank'
              rel='noopener'
            >
              AWS Public ECR
            </a>
            , alongside a{' '}
            <a
              href='https://github.com/marketplace/actions/mockoon-cli'
              target='_blank'
              rel='noopener'
            >
              GitHub Action
            </a>
            .
            <br />
            You can read our{' '}
            <Link href={'/tutorials/self-host-mock-api-server-cli/'}>
              CLI getting started tutorial
            </Link>{' '}
            for more information.
          </>
        )
      }
    ]
  },
  {
    title: 'Privacy',
    items: [
      {
        title: 'Where are my data stored?',
        content: (
          <>
            <p>
              Mockoon desktop application data and settings are stored in your
              operating system user data folder:
            </p>
            <ul className='text-break'>
              <li>
                Windows:{' '}
                <code>c:/Users/xxx/AppData/Roaming/mockoon/storage</code>
              </li>
              <li>
                Linux: <code>~/.config/mockoon/storage</code>
              </li>
              <li>
                macOS:{' '}
                <code>~/Library/Application Support/mockoon/storage</code>
              </li>
            </ul>
            <p>
              If you use the Windows portable version, your data will be stored
              next to the executable in a <code>./mockoon-data/storage</code>{' '}
              folder. The <code>./mockoon-data</code> folder also contains all
              the files necessary to run the application.
            </p>
            <p>
              Mockoon's <code>storage</code> folder contains a{' '}
              <code>settings.json</code> file with your{' '}
              <Link href='/docs/latest/mockoon-data-files/settings-and-logs/'>
                application settings and preferences
              </Link>{' '}
              and multiple{' '}
              <Link href='/docs/latest/mockoon-data-files/data-files-location/'>
                environment files
              </Link>{' '}
              containing your API mocks data.
            </p>
            <p>
              <Link href='/docs/latest/mockoon-data-files/data-files-location/'>
                Learn more about Mockoon's data storage
              </Link>
            </p>
            <p className='text-gray-700 mb-0'>
              When using <Link href={'/pro/'}>Mockoon Pro</Link>, your data is
              stored on your own infrastructure when self-hosting, or in an
              isolated single-tenant environment when opting for Enterprise
              managed cloud. In both cases, none of your data is shared with
              third parties nor used for any purpose other than providing the
              service.
            </p>
          </>
        )
      },
      {
        title: 'Do you use my data or content for AI training?',
        content:
          "No. We do not use your mock API data or content for AI training and won't ever use it for that purpose. We have a strict privacy policy and we are committed to protecting your data and content. When using our Cloud AI features, only your prompts and the generated content will be kept for a limited time in case an issue occurs and we need to investigate."
      },
      {
        title: 'Is the application collecting usage data?',
        content: (
          <>
            <p className='text-gray-700'>
              No, Mockoon desktop, web, CLI or Docker image do not collect any
              usage data or telemetry. There is no need to opt-out of any data
              collection.
            </p>
            <p className='text-gray-700'>
              Note: Until May 2026, the desktop and web applications were
              collecting anonymous telemetry data to help us improve the
              product. This data collection was opt-out and could be disabled in
              the application settings. The data collection officially stopped
              on May 6, 2026 and all collected data was deleted. The telemetry
              settings are still visible in the application settings up to
              v9.6.0 but they are now non-functional.
            </p>
            <p className='mb-0'>
              Our Mockoon Pro self-hosted and managed cloud services do not
              collect any usage data or telemetry either.
            </p>
          </>
        )
      }
    ]
  }
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How does Mockoon mock API creation work?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Mockoon is a desktop application using a local Node.js server to avoid latency and the hassle of deploying through a remote service.'
      }
    },
    {
      '@type': 'Question',
      name: 'Do you need an account to create mock APIs?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "No, you don't need to sign up or create an account to use Mockoon's open-source desktop application or CLI."
      }
    },
    {
      '@type': 'Question',
      name: 'Is Mockoon compatible with OpenAPI?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes, Mockoon supports OpenAPI v2 and v3 specifications for both import and export.'
      }
    },
    {
      '@type': 'Question',
      name: 'Is Mockoon free and open source?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Mockoon Desktop and CLI are free and open source under the MIT license. Mockoon Pro adds self-hosted team collaboration, remote mock deployments, and an embedded web application.'
      }
    },
    {
      '@type': 'Question',
      name: 'Does Mockoon collect usage data or telemetry?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No, Mockoon Desktop, web application, CLI, Docker image, and Mockoon Pro do not collect any usage data or telemetry.'
      }
    }
  ]
};

const Faq: FunctionComponent = function () {
  return (
    <Layout footerBanner='download'>
      <Meta
        title='Frequently asked questions (FAQ)'
        description='Find the most frequently asked questions about Mockoon, the free cross-platform desktop mock REST API servers creation tool.'
        ogType='article'
        structuredData={faqSchema}
      />

      <Hero
        title='Frequently asked <span class="text-primary">questions</span>'
        subtitle='Quick answers about Mockoon Desktop, the CLI, Mockoon Pro, and how your data is handled.'
      />

      <section className='py-7 py-md-9 border-top border-bottom border-gray-300 bg-gradient-light-white'>
        <div className='container'>
          <div className='row justify-content-center'>
            <div className='col-12 col-lg-8'>
              <Accordion data={faq} />

              <div className='text-center pt-5 mt-6 border-top border-gray-300'>
                <h3 className='h5 fw-bold text-gray-900 mb-2'>
                  Still have questions?
                </h3>
                <p className='fs-sm text-gray-700 mb-4'>
                  Browse our documentation, check Mockoon Pro licensing FAQs, or
                  get in touch with the team.
                </p>
                <div className='d-flex flex-wrap justify-content-center gap-2'>
                  <Link
                    href='/docs/latest/about/'
                    className='btn btn-outline-white bg-white btn-sm px-4 shadow-sm'
                  >
                    Documentation
                  </Link>
                  <Link
                    href='/pricing/#faq'
                    className='btn btn-outline-white bg-white btn-sm px-4 shadow-sm'
                  >
                    Mockoon Pro FAQ
                  </Link>
                  <Link
                    href='/contact/'
                    className='btn btn-primary btn-sm px-4 lift shadow-sm'
                  >
                    Contact us →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Faq;
