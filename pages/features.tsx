import Link from 'next/link';
import { FunctionComponent } from 'react';
import Hero from '../components/hero';
import LandingCta from '../components/landing-cta';
import Meta from '../components/meta';
import Layout from '../layout/layout';
import { CardData } from '../models/common.model';

const features: CardData[] = [
  {
    title: 'Unlimited mocking',
    description:
      'Create an unlimited number of mock APIs with an unlimited number of routes and run them in parallel.'
  },
  {
    title: 'Embedded web application',
    topTag: 'Pro',
    topTagClasses: 'text-bg-warning',
    description:
      'Create and edit mock APIs directly in your browser without installing the desktop application.',
    links: [
      {
        src: '/pro/docs/latest/clients/embedded-web-application/',
        text: 'Documentation →'
      }
    ]
  },
  {
    title: 'Private and sovereign deployment',
    topTag: 'Pro',
    topTagClasses: 'text-bg-warning',
    description:
      'Self-host Mockoon Pro on-premises, in your private cloud, or on an isolated or air-gapped network with full control over your data.',
    links: [
      {
        src: '/pro/docs/latest/self-hosting/installation/',
        text: 'Installation guide →'
      }
    ]
  },
  {
    title: 'Headless CLI execution',
    description:
      'Use the CLI to run your mock APIs in any headless or automated environment: CI, GitHub Actions, Docker containers, etc.',
    links: [{ src: '/cli/', text: 'Discover the CLI →' }]
  },
  {
    title: 'OpenAPI import / export',
    description:
      'Mock API import and export with Swagger / OpenAPI v2 and v3 format support.',
    links: [
      {
        src: '/docs/latest/openapi/import-export-openapi-format/',
        text: 'Documentation →'
      }
    ]
  },
  {
    title: 'Mock API deployments',
    topTag: 'Pro',
    topTagClasses: 'text-bg-warning',
    description:
      'Deploy and manage running mock APIs on your private infrastructure with subdomain or path-based routing.',
    links: [
      {
        src: '/pro/docs/latest/features/api-mock-deployments/',
        text: 'Documentation →'
      }
    ]
  },
  {
    title: 'Authentication and user management',
    topTag: 'Pro',
    topTagClasses: 'text-bg-warning',
    description:
      'Manage invitations and users with local accounts (including TOTP 2FA) or OpenID Connect (OIDC) Single Sign-On.',
    links: [
      {
        src: '/pro/docs/latest/administration/authentication/',
        text: 'Documentation →'
      }
    ]
  },
  {
    title: 'Automation API',
    topTag: 'Pro',
    topTagClasses: 'text-bg-warning',
    description:
      'List environments, inspect deployment URLs, and pull saved definitions directly into CI/CD jobs with workspace-scoped tokens.',
    links: [
      {
        src: '/pro/docs/latest/features/automation-api/',
        text: 'Documentation →'
      }
    ]
  },
  {
    title: 'Route regex & parameters',
    description:
      'Route parameters, wildcards, and regex patterns supported, based on Express syntax.',
    links: [
      {
        src: '/docs/latest/api-endpoints/routing/',
        text: 'Documentation →'
      }
    ]
  },
  {
    title: 'Multiple responses per route',
    description:
      'Serve multiple rule-triggered, sequential, random, or weighted responses with any headers, body, or HTTP status codes.',
    links: [
      {
        src: '/docs/latest/route-responses/multiple-responses/',
        text: 'Documentation →'
      }
    ]
  },
  {
    title: 'Data synchronization and collaboration',
    topTag: 'Pro',
    topTagClasses: 'text-bg-warning',
    description:
      'Synchronize mock APIs across devices and collaborate with your team in real time.',
    links: [
      {
        src: '/pro/docs/latest/features/data-synchronization-team-collaboration/',
        text: 'Documentation →'
      }
    ]
  },
  {
    title: 'Workspaces and access control',
    topTag: 'Pro',
    topTagClasses: 'text-bg-warning',
    description:
      'Organize synchronized mock APIs into workspaces and control which team members can access, edit, and deploy them.',
    links: [
      {
        src: '/pro/docs/latest/features/workspaces/',
        text: 'Documentation →'
      }
    ]
  },
  {
    title: 'CORS',
    description:
      'Automatically send CORS headers (<code>Access-Control-Allow-Origin</code>, etc.) for OPTIONS preflight requests.',
    links: [
      {
        src: '/docs/latest/server-configuration/cors/',
        text: 'Documentation →'
      }
    ]
  },
  {
    title: 'HTTPS',
    description:
      'Serve your mock API over TLS with custom or self-signed certificates.',
    links: [
      {
        src: '/docs/latest/server-configuration/serving-over-tls/',
        text: 'Documentation →'
      }
    ]
  },
  {
    title: 'Audit trail',
    topTag: 'Pro',
    topTagClasses: 'text-bg-warning',
    description:
      'Track administrative, security, token, and workspace events across your Mockoon Pro instance.',
    links: [
      {
        src: '/pro/docs/latest/administration/audit-trail/',
        text: 'Documentation →'
      }
    ]
  },
  {
    title: 'Response headers',
    description:
      'Add any response headers to your routes and mock APIs with auto-completion.',
    links: [
      {
        src: '/docs/latest/response-configuration/response-headers/',
        text: 'Documentation →'
      }
    ]
  },
  {
    title: 'Simulated latency',
    description:
      'Add global latency at the environment level, per route response, or both.'
  },
  {
    title: 'Stateful CRUD operations',
    description:
      'Perform RESTful CRUD operations and filtering on JSON data buckets.',
    links: [
      {
        src: '/docs/latest/api-endpoints/crud-routes/',
        text: 'Documentation →'
      }
    ]
  },
  {
    title: 'Callbacks / webhooks support',
    description:
      'Trigger outgoing HTTP callbacks and webhooks after mock responses.',
    links: [
      {
        src: '/docs/latest/callbacks/overview/',
        text: 'Documentation →'
      }
    ]
  },
  {
    title: 'Requests and responses logs',
    description:
      'Inspect incoming requests, outgoing callback calls, and export captured transactions as HAR files.',
    links: [
      {
        src: '/docs/latest/logging-and-recording/requests-logging/',
        text: 'Documentation →'
      }
    ]
  },
  {
    title: 'Auto-mocking & recording',
    description:
      'Auto-mock your API by recording live requests and responses from an upstream service.',
    links: [
      {
        src: '/docs/latest/logging-and-recording/auto-mocking-and-recording/',
        text: 'Documentation →'
      }
    ]
  },
  {
    title: 'Proxy mode',
    description:
      "Forward unmatched routes to an upstream host for partial mocking with Mockoon's proxy mode.",
    links: [
      {
        src: '/docs/latest/server-configuration/proxy-mode/',
        text: 'Documentation →'
      }
    ]
  },
  {
    title: 'WebSockets support',
    description:
      'Simulate real-time bidirectional and streaming communication over WebSockets.',
    links: [
      {
        src: '/docs/latest/api-endpoints/websockets/',
        text: 'Documentation →'
      }
    ]
  },
  {
    title: 'File serving',
    description:
      'Serve static or templated files with automatic MIME type detection.',
    links: [
      {
        src: '/docs/latest/response-configuration/file-serving/',
        text: 'Documentation →'
      }
    ]
  },
  {
    title: 'Rich code editor',
    description:
      'Built-in editor for response bodies with syntax highlighting and validation (JSON, XML, HTML, YAML, etc.).'
  },
  {
    title: 'Dynamic templating & Faker.js',
    description:
      'Use templating helpers across bodies, files, and headers: URL/query params, JSONPath/JMESPath lookups, Faker.js data, and more.',
    links: [
      { src: '/docs/latest/templating/overview/', text: 'Documentation →' }
    ]
  },
  {
    title: 'Programmable variables',
    description:
      'Store and mutate local, global, and environment variables across requests.',
    links: [
      {
        src: '/docs/latest/variables/global-variables/',
        text: 'Documentation →'
      }
    ]
  },
  {
    title: 'Auto-save & file watching',
    description:
      'Real-time auto-save as you type and automatic reload when environment JSON files change in Git.'
  },
  {
    title: 'Docker support for the CLI',
    description:
      'Run the CLI via NPM or pull official container images from Docker Hub and AWS Public ECR.',
    links: [
      {
        src: 'https://github.com/mockoon/mockoon/tree/main/packages/cli#docker-image',
        text: 'Documentation →',
        blank: true
      }
    ]
  },
  {
    title: 'Privacy friendly',
    description:
      'Zero telemetry or usage tracking, making Mockoon ideal for regulated and high-security environments.'
  },
  {
    title: 'Offline first',
    description: 'No account, no sign-up, and no cloud connection required.'
  }
];

const nonProFeatures = features.filter((feature) => feature.topTag !== 'Pro');
const proFeatures = features.filter((feature) => feature.topTag === 'Pro');

const FeatureItemCard: FunctionComponent<{ feature: CardData }> = function ({
  feature
}) {
  const link = feature.links?.[0];

  return (
    <div className='card h-100 border border-gray-300 bg-white shadow-light-lg p-5 d-flex flex-column'>
      <div className='d-flex align-items-start justify-content-between gap-2 mb-2'>
        <h3 className='h5 fw-bold text-gray-900 mb-0'>{feature.title}</h3>
        {feature.topTag && (
          <span
            className={`badge rounded-pill flex-shrink-0 ${
              feature.topTagClasses ?? 'text-bg-primary-subtle'
            }`}
          >
            {feature.topTag}
          </span>
        )}
      </div>
      {feature.description && (
        <p
          className={`fs-sm text-gray-700 ${
            link ? 'mb-4' : 'mb-0'
          } flex-grow-1`}
          dangerouslySetInnerHTML={{ __html: feature.description }}
        ></p>
      )}
      {link &&
        (link.blank ? (
          <a
            href={link.src}
            target='_blank'
            rel='noopener'
            className='fs-xs fw-semibold text-primary text-decoration-none mt-auto'
          >
            {link.text.replace(' →', '')}{' '}
            <i className='icon-open ms-1' aria-hidden='true'></i>
          </a>
        ) : (
          <Link
            href={link.src}
            className='fs-xs fw-semibold text-primary text-decoration-none mt-auto'
          >
            {link.text}
          </Link>
        ))}
    </div>
  );
};

const Features: FunctionComponent = function () {
  return (
    <Layout footerBanner='download'>
      <Meta
        title='Mockoon complete list of features'
        description='List of all features offered by Mockoon, the API sandboxing and mock API creation tool compatible with Windows, Mac and Linux.'
        ogType='article'
      />
      <Hero
        title='Why <span class="text-primary">Mockoon</span>?'
        subtitle='Explore everything included in our open-source core and self-hosted Mockoon Pro platform.'
      />

      <section className='py-8 py-md-10 border-top border-bottom border-gray-300 bg-gradient-light-white'>
        <div className='container'>
          <div className='row justify-content-center mb-7'>
            <div className='col-12 col-lg-8 text-center'>
              <h2 className='fw-bold mb-2'>Open-source features</h2>
              <p className='text-gray-700 mb-0'>
                Included for free in Mockoon Desktop and the CLI (MIT license).
              </p>
            </div>
          </div>

          <div className='row g-4'>
            {nonProFeatures.map((feature) => (
              <div key={feature.title} className='col-12 col-md-6 col-lg-4'>
                <FeatureItemCard feature={feature} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className='py-8 py-md-10 border-bottom border-gray-300'>
        <div className='container'>
          <div className='row justify-content-center mb-7'>
            <div className='col-12 col-lg-8 text-center'>
              <h2 className='fw-bold mb-2'>Mockoon Pro features</h2>
              <p className='text-gray-700 mb-0'>
                Self-hosted collaboration, mock deployments, browser access, and
                enterprise administration on your infrastructure.
              </p>
            </div>
          </div>

          <div className='row g-4'>
            {proFeatures.map((feature) => (
              <div key={feature.title} className='col-12 col-md-6 col-lg-4'>
                <FeatureItemCard feature={feature} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <LandingCta />
    </Layout>
  );
};

export default Features;
