import Link from 'next/link';
import AlternatedFeatures from '../../components/alternated-features';
import CompanyLogos from '../../components/company-logos';
import Hero from '../../components/hero';
import Meta from '../../components/meta';
import OssProComparison from '../../components/oss-pro-comparison';
import SocialProof from '../../components/social-proof';
import Layout from '../../layout/layout';

const proFeatures = [
  {
    title:
      '<span class="text-primary">Collaborate</span> with your team in real time',
    description:
      'Invite your team members to collaborate on your mock APIs in real time. Avoid conflicts and keep your team in sync. ',
    imgSrc: '/images/pro/mockoon-pro-real-time-collaboration-presence.png',
    imgAlt: 'mockoon application screenshot showing users collaborating',
    cta: 'Read the documentation',
    ctaLink:
      '/pro/docs/latest/features/data-synchronization-team-collaboration/'
  },
  {
    title: 'Instantly <span class="text-primary">deploy</span> your mock APIs',
    description:
      'Deploy your mock APIs with a single click and share them with your team, clients, or class. Say goodbye to complex deployment configurations.',
    imgSrc: '/images/pro/mockoon-pro-api-mock-deployment.png',
    imgAlt: 'mockoon application screenshot showing list of deployed APIs',
    cta: 'Read the documentation',
    ctaLink: '/pro/docs/latest/features/api-mock-deployments/'
  },
  {
    title:
      'Give everyone a <span class="text-primary">full API mocking workspace</span>',
    description:
      'Let developers, QA, and product teams, create, test, and deploy mock APIs from any browser. The full web app is built into your Mockoon Pro instance: no installation or desktop access required.',
    imgSrc: '/images/pro/mockoon-pro-web-application.png',
    imgAlt:
      'Mockoon Pro embedded web application showing a mock API workspace in a browser',
    cta: 'Explore the embedded web app',
    ctaLink: '/pro/docs/latest/clients/embedded-web-application/'
  },
  {
    title:
      'Stay in control with <span class="text-primary">enterprise access and oversight</span>',
    description:
      'Manage users, invitations, roles, and approved email domains from one place. Connect your identity provider with OIDC SSO and keep a searchable audit trail of administrative, security, and workspace activity, all hosted on your infrastructure.',
    imgSrc: '/images/pro/mockoon-pro-users-and-audit-trail.png',
    imgAlt:
      'Mockoon Pro audit trail showing user, security, and workspace activity',
    cta: 'Explore Pro administration',
    ctaLink: '/pro/docs/latest/administration/authentication/'
  },
  {
    title: 'Get <span class="text-primary">help</span> when you need it',
    description:
      'Enjoy priority support from our team of experts. Get help with your setup, your integrations, or any other questions you may have.',
    imgSrc: '/images/pro/mockoon-pro-enterprise-priority-support.png',
    imgAlt: 'mockoon application screenshot showing support tickets'
  }
];

const proComparison = {
  without: [
    'Tedious third-party API setup, credentials, and provisioning',
    'Unstable and costly shared testing environments',
    'Untested failure scenarios and hard-to-reproduce edge cases',
    'Team bottlenecks waiting on upstream API availability'
  ],
  with: [
    'Accelerate delivery with parallel frontend and backend work',
    'Thorough, deterministic API and integration testing',
    'Predictable, surprise-free shared mock environments',
    'Faster developer onboarding from browser or desktop'
  ]
};

const proSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Mockoon Pro',
  applicationCategory: 'DeveloperApplication',
  operatingSystem: 'Linux (Docker)',
  url: 'https://mockoon.com/pro/',
  description:
    'Run a private API mocking platform on your infrastructure. Collaborate in real time, work from any browser, and deploy mock APIs in one click.',
  offers: {
    '@type': 'Offer',
    price: '120',
    priceCurrency: 'EUR'
  }
};

export default function () {
  return (
    <Layout footerBanner='download'>
      <Meta
        title='Mockoon Pro: Self-hosted API mocking & team collaboration'
        description='Run a private API mocking platform on your infrastructure. Collaborate in real time, work from any browser, and deploy mock APIs in one click.'
        structuredData={proSchema}
      />

      <Hero
        title='Never let <span class="text-primary">API integration</span> slow you down again'
        subtitle='Give your whole team one private place to design, collaborate on, and deploy mock APIs, from the browser or desktop app.'
        mainPicture='/images/pro-hero.png'
        mainPictureAlt='Mockoon logo in the cloud interconnected with other services'
      >
        <SocialProof />
        <p className='text-gray-600 mb-0 mt-6'>
          <img
            src='/images/eu-flag.svg'
            alt='EU'
            width={30}
            className='me-2 align-middle'
          />
          Proudly built and operated in Europe, with privacy and transparency at
          the core.
        </p>
      </Hero>

      <section className='py-6 py-md-7 border-top border-bottom border-gray-300 bg-gradient-light-white'>
        <CompanyLogos />
      </section>

      <section className='py-8 py-md-10 border-bottom border-gray-300'>
        <div className='container' style={{ maxWidth: '980px' }}>
          <div className='row justify-content-center mb-7'>
            <div className='col-12 col-lg-8 text-center'>
              <h2 className='fw-bold mb-2'>
                Benefits of using Mockoon Pro and API mocking
              </h2>
              <p className='text-gray-700 mb-0'>
                Replace fragile sandboxes and manual file sharing with a
                centralized, self-hosted mocking platform.
              </p>
            </div>
          </div>

          <div className='row g-4 align-items-stretch'>
            <div className='col-12 col-lg-6'>
              <div className='card h-100 border border-gray-300 bg-white shadow-sm p-5 p-md-6'>
                <span className='badge rounded-pill text-bg-danger-subtle px-3 py-2 mb-3 align-self-start'>
                  Without Mockoon Pro
                </span>
                <h3 className='h5 fw-bold text-gray-900 mb-4'>
                  Siloed mocks &amp; fragile test setups
                </h3>
                <ul className='list-unstyled mb-0'>
                  {proComparison.without.map((item, index) => (
                    <li
                      key={item}
                      className={`d-flex align-items-start ${
                        index < proComparison.without.length - 1
                          ? 'mb-3'
                          : 'mb-0'
                      }`}
                    >
                      <div className='badge badge-rounded-circle text-bg-danger-subtle mt-1 me-3 flex-shrink-0'>
                        <i className='icon icon-remove' aria-hidden='true'></i>
                      </div>
                      <span className='fs-sm text-gray-700'>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className='col-12 col-lg-6'>
              <div className='card h-100 border border-primary bg-white shadow-light-lg p-5 p-md-6'>
                <span className='badge rounded-pill text-bg-success-subtle px-3 py-2 mb-3 align-self-start'>
                  With Mockoon Pro
                </span>
                <h3 className='h5 fw-bold text-gray-900 mb-4'>
                  Shared, self-hosted API mocking
                </h3>
                <ul className='list-unstyled mb-0'>
                  {proComparison.with.map((item, index) => (
                    <li
                      key={item}
                      className={`d-flex align-items-start ${
                        index < proComparison.with.length - 1 ? 'mb-3' : 'mb-0'
                      }`}
                    >
                      <div className='badge badge-rounded-circle text-bg-success-subtle mt-1 me-3 flex-shrink-0'>
                        <i className='icon icon-check' aria-hidden='true'></i>
                      </div>
                      <span className='fs-sm text-gray-800'>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className='py-8 py-lg-10 border-bottom border-gray-300'>
        <div className='container'>
          <div className='row justify-content-center mb-4'>
            <div className='col-12 col-lg-8 text-center'>
              <h2 className='fw-bold mb-2'>
                Everything your team needs in one private workspace
              </h2>
              <p className='text-gray-700 mb-0'>
                Run Mockoon Pro as a Docker container on your own infrastructure
                with full control over your data and access policies.
              </p>
            </div>
          </div>

          <div className='text-lg-start text-center'>
            <AlternatedFeatures features={proFeatures} imgSize={[800, 454]} />
          </div>
        </div>
      </section>

      <section className='py-8 py-md-10 border-bottom border-gray-300 bg-gradient-light-white'>
        <div className='container'>
          <div className='row justify-content-center'>
            <div className='col-12 col-lg-7 text-center'>
              <div className='mb-4'>
                <img
                  src='/images/eu-flag.svg'
                  alt='European Union flag'
                  width={54}
                  height={36}
                />
              </div>
              <h2 className='fw-bold mb-2'>Built in Europe, for everyone</h2>
              <p className='text-gray-700 mb-5'>
                Mockoon Pro is built by an independent European company.
                Privacy-first, openly developed, and committed to a public
                roadmap—with zero telemetry on your self-hosted mock traffic.
              </p>
              <div className='d-flex flex-wrap justify-content-center gap-3'>
                <Link
                  href='/pro/checkout/?mode=trial'
                  className='btn btn-primary px-5 lift shadow-sm'
                >
                  Try Mockoon Pro for free{' '}
                  <i className='icon-arrow_forward ms-2' aria-hidden='true'></i>
                </Link>
                <Link
                  href='/pricing/'
                  className='btn btn-outline-white bg-white px-5 lift shadow-sm'
                >
                  View pricing
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className='py-8 py-lg-10 border-bottom border-gray-300'>
        <div className='container text-lg-start text-center'>
          <OssProComparison />
        </div>
      </section>

      <section className='py-8 py-md-10'>
        <div className='container'>
          <div className='row justify-content-center'>
            <div className='col-12 col-lg-8 text-center'>
              <h2 className='fw-bold mb-2'>
                Ready to self-host Mockoon Pro for your team?
              </h2>
              <p className='text-gray-700 mb-5'>
                Request a free 14-day self-hosted trial with 5 license slots—no
                credit card or Mockoon account required.
              </p>
              <div className='d-flex flex-wrap justify-content-center gap-3'>
                <Link
                  href='/pro/checkout/?mode=trial'
                  className='btn btn-primary px-5 lift shadow-sm'
                >
                  Try Mockoon Pro for free{' '}
                  <i className='icon-arrow_forward ms-2' aria-hidden='true'></i>
                </Link>
                <Link
                  href='/pro/docs/latest/self-hosting/installation/'
                  className='btn btn-outline-white bg-white px-5 lift shadow-sm'
                >
                  Self-hosting documentation
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
