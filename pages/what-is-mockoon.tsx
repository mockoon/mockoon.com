import Link from 'next/link';
import Hero from '../components/hero';
import Meta from '../components/meta';
import OssProComparison from '../components/oss-pro-comparison';
import Layout from '../layout/layout';

const benefits = [
  {
    title: 'Speed up development & integrations',
    description:
      'Reduce dependency on external services and their limitations: rate limits, usage costs, and unplanned downtime.',
    icon: 'icon-speed'
  },
  {
    title: 'Test in a controlled environment',
    description:
      'Use predictable responses, status codes, and custom latencies to simulate edge cases and failure scenarios on demand.',
    icon: 'icon-science'
  },
  {
    title: 'Onboard new team members faster',
    description:
      'Give every developer a consistent, self-contained local environment to run and test applications from day one.',
    icon: 'icon-groups'
  }
];

const mainFeatures = [
  'Powerful rule-based request matching',
  'Stateful responses with dynamic templating & Faker.js',
  'CRUD operations backed by JSON data buckets',
  'Automated mock creation with request recording',
  'OpenAPI / Swagger v2 and v3 import and export',
  'Asynchronous callbacks and webhooks simulation',
  'Proxying and partial mocking of live APIs',
  'Headless execution with the CLI and Docker image'
];

const ecosystemTools = [
  {
    badge: 'Open Source',
    badgeClass: 'text-bg-primary-subtle',
    title: 'Mockoon Desktop',
    description:
      'Design, debug, and run local mock APIs in seconds with an intuitive graphical interface on Windows, macOS, and Linux.',
    icon: 'icon-desktop_windows',
    href: '/download/',
    linkText: 'Download desktop app →'
  },
  {
    badge: 'Open Source',
    badgeClass: 'text-bg-primary-subtle',
    title: 'Mockoon CLI',
    description:
      'Run the exact same mock environments headlessly in CI/CD pipelines, containers, and GitHub Actions via NPM or Docker.',
    icon: 'icon-code',
    href: '/cli/',
    linkText: 'Discover the CLI →'
  },
  {
    badge: 'Commercial',
    badgeClass: 'text-bg-warning',
    title: 'Mockoon Pro',
    description:
      'Self-host real-time team collaboration, workspaces, an embedded web app, and managed mock deployments via Docker.',
    icon: 'icon-groups',
    href: '/pro/',
    linkText: 'Discover Mockoon Pro →'
  }
];

const proHighlights = [
  {
    title: 'Real-time collaboration',
    description:
      'Work on synchronized API mocks together with live presence and workspace-based access control.'
  },
  {
    title: 'One-click mock deployments',
    description:
      'Deploy mock APIs directly on your Mockoon Pro instance and share public or private endpoints with your team.'
  },
  {
    title: 'Embedded web application',
    description:
      'Create, edit, and deploy mocks from any browser with zero desktop installation required.'
  },
  {
    title: 'Enterprise governance & support',
    description:
      'Connect OIDC Single Sign-On, track changes in the audit trail, and get priority support from the Mockoon team.'
  }
];

export default function () {
  return (
    <Layout footerBanner='download'>
      <Meta
        title={'What is Mockoon?'}
        description='New to Mockoon? Learn more about our popular open-source API mocking tool and the benefits of API mocking.'
      />

      <Hero
        title='What is <span class="text-primary">Mockoon</span>?'
        subtitle='New to Mockoon? Learn more about our popular open-source API mocking tool and the benefits of API mocking.'
      />

      <section className='py-7 py-md-9 border-top border-bottom border-gray-300 bg-gradient-light-white'>
        <div className='container' style={{ maxWidth: '880px' }}>
          <div className='d-flex flex-wrap justify-content-center gap-2 mb-5'>
            <span className='badge rounded-pill text-bg-primary-subtle px-3 py-2'>
              Created in 2017
            </span>
            <span className='badge rounded-pill text-bg-primary-subtle px-3 py-2'>
              1M+ downloads
            </span>
            <span className='badge rounded-pill text-bg-primary-subtle px-3 py-2'>
              Open-source core (MIT)
            </span>
          </div>

          <div className='card border border-gray-300 bg-white shadow-sm p-5 p-md-6'>
            <p className='text-gray-800 mb-4'>
              Mockoon is an open-source API mocking platform{' '}
              <strong>created in 2017</strong>. It lets developers design and
              run mock APIs in seconds without relying on third-party services
              that may be unfinished, rate-limited, flaky, or expensive to call
              during development and testing.
            </p>
            <p className='text-gray-800 mb-4'>
              At its core is a local-first <strong>desktop application</strong>{' '}
              for Windows, macOS, and Linux,{' '}
              <strong>accompanied by a CLI and official Docker image</strong> so
              teams can run the exact same mock definitions on servers and in
              automated CI/CD pipelines.
            </p>
            <p className='text-gray-800 mb-0'>
              Trusted by{' '}
              <strong>thousands of developers and engineering teams</strong>{' '}
              worldwide and{' '}
              <strong>downloaded more than 1 million times</strong>, Mockoon
              combines fast solo workflows with self-hosted team collaboration
              through Mockoon Pro.
            </p>
          </div>
        </div>
      </section>

      <section className='py-8 py-md-10 border-bottom border-gray-300'>
        <div className='container'>
          <div className='row justify-content-center mb-7'>
            <div className='col-12 col-lg-8 text-center'>
              <h2 className='fw-bold mb-2'>
                Benefits of using Mockoon and API mocking
              </h2>
              <p className='text-gray-700 mb-0'>
                Unblock frontend, backend, and QA teams at every stage of the
                API lifecycle.
              </p>
            </div>
          </div>

          <div className='row g-4 justify-content-center'>
            {benefits.map((benefit) => (
              <div key={benefit.title} className='col-12 col-md-4'>
                <div className='card h-100 border border-gray-300 shadow-light-lg p-5'>
                  <div className='badge badge-lg badge-rounded-circle text-bg-primary-subtle mb-4 align-self-start'>
                    <i className={benefit.icon} aria-hidden='true'></i>
                  </div>
                  <h3 className='h5 fw-bold mb-2'>{benefit.title}</h3>
                  <p className='fs-sm text-gray-700 mb-0'>
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className='text-center mt-6'>
            <Link
              href='/use-cases/'
              className='btn btn-outline-white bg-white btn-sm px-4 shadow-sm lift'
            >
              View all use cases →
            </Link>
          </div>
        </div>
      </section>

      <section className='py-8 py-md-10 border-bottom border-gray-300 bg-gradient-light-white'>
        <div className='container' style={{ maxWidth: '880px' }}>
          <div className='row justify-content-center mb-6'>
            <div className='col-12 col-lg-8 text-center'>
              <h2 className='fw-bold mb-2'>Main features</h2>
              <p className='text-gray-700 mb-0'>
                Simulate realistic HTTP and WebSocket APIs without writing
                boilerplate code.
              </p>
            </div>
          </div>

          <div className='card border border-gray-300 bg-white shadow-sm p-5 p-md-6'>
            <div className='row g-3'>
              {mainFeatures.map((feature) => (
                <div key={feature} className='col-12 col-md-6'>
                  <div className='d-flex align-items-start'>
                    <div className='badge badge-rounded-circle text-bg-success-subtle mt-1 me-3 flex-shrink-0'>
                      <i className='icon icon-check' aria-hidden='true'></i>
                    </div>
                    <span className='fs-sm text-gray-800'>{feature}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className='text-center mt-6 pt-4 border-top border-gray-200'>
              <Link
                href='/features/'
                className='btn btn-primary btn-sm px-4 lift shadow-sm'
              >
                Discover all features →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className='py-8 py-md-10 border-bottom border-gray-300'>
        <div className='container'>
          <div className='row justify-content-center mb-7'>
            <div className='col-12 col-lg-8 text-center'>
              <h2 className='fw-bold mb-2'>Mockoon's ecosystem</h2>
              <p className='text-gray-700 mb-0'>
                One portable environment format across desktop, CI/CD, and your
                team's private infrastructure.
              </p>
            </div>
          </div>

          <div className='row g-4 justify-content-center mb-7'>
            {ecosystemTools.map((tool) => (
              <div key={tool.title} className='col-12 col-md-4'>
                <div className='card h-100 border border-gray-300 shadow-light-lg p-5 d-flex flex-column'>
                  <div className='d-flex align-items-center justify-content-between gap-2 mb-4'>
                    <div className='badge badge-lg badge-rounded-circle text-bg-primary-subtle'>
                      <i className={tool.icon} aria-hidden='true'></i>
                    </div>
                    <span className={`badge rounded-pill ${tool.badgeClass}`}>
                      {tool.badge}
                    </span>
                  </div>
                  <h3 className='h5 fw-bold mb-2'>{tool.title}</h3>
                  <p className='fs-sm text-gray-700 mb-4 flex-grow-1'>
                    {tool.description}
                  </p>
                  <Link
                    href={tool.href}
                    className='fs-xs fw-semibold text-primary text-decoration-none mt-auto'
                  >
                    {tool.linkText}
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className='text-center'>
            <img
              src='/images/what-is-mockoon/desktop-cli-screenshot.png'
              className='img-fluid w-md-75 rounded-4 shadow-sm'
              alt='Screenshot of the Mockoon desktop application and CLI'
            />
          </div>
        </div>
      </section>

      <section className='py-8 py-md-10 border-bottom border-gray-300 bg-gradient-light-white'>
        <div className='container' style={{ maxWidth: '980px' }}>
          <div className='row justify-content-center mb-7'>
            <div className='col-12 col-lg-8 text-center'>
              <h2 className='fw-bold mb-2'>What is Mockoon Pro?</h2>
              <p className='text-gray-700 mb-0'>
                Self-host a private API mocking platform via Docker on your own
                infrastructure (with an optional managed cloud for Enterprise
                customers).
              </p>
            </div>
          </div>

          <div className='row g-4 mb-7'>
            {proHighlights.map((item) => (
              <div key={item.title} className='col-12 col-md-6'>
                <div className='card h-100 border border-gray-300 bg-white shadow-sm p-5'>
                  <h3 className='h5 fw-bold text-gray-900 mb-2'>
                    {item.title}
                  </h3>
                  <p className='fs-sm text-gray-700 mb-0'>{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className='text-center'>
            <img
              src='/images/what-is-mockoon/pro-illustration.png'
              className='img-fluid w-md-75'
              alt='Illustration showing Mockoon Pro features'
            />
          </div>
        </div>
      </section>

      <section className='py-8 py-lg-10'>
        <div className='container text-lg-start text-center'>
          <OssProComparison />

          <div className='text-center mt-7'>
            <div className='d-flex flex-wrap justify-content-center gap-3'>
              <Link
                href='/download/'
                className='btn btn-primary px-5 lift shadow-sm'
              >
                Download desktop app{' '}
                <i className='icon-file_download ms-2' aria-hidden='true'></i>
              </Link>
              <Link
                href='/pro/'
                className='btn btn-outline-white bg-white px-5 lift shadow-sm'
              >
                Discover Mockoon Pro →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
