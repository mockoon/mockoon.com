import AlternatedFeatures from '../../components/alternated-features';
import CompanyLogos from '../../components/company-logos';
import Hero from '../../components/hero';
import LandingCta from '../../components/landing-cta';
import Meta from '../../components/meta';
import SocialProof from '../../components/social-proof';
import Layout from '../../layout/layout';

const apiMockingFeatures = [
  {
    title:
      'Create <span class="text-primary">realistic</span> mock endpoints instantly',
    description:
      'Build mock APIs with authentic REST endpoints, HTTP methods, and response codes. Define GET, POST, PUT, DELETE operations with realistic JSON responses that match your API contracts.',
    imgSrc: '/images/solutions/api-mocking/create-realistic-mock-apis.png',
    imgAlt: 'Mockoon application screenshot showing mock API creation'
  },
  {
    title: '<span class="text-primary">Mock</span> complex API scenarios',
    description:
      'Simulate authentication flows, pagination, filtering, and search operations. Test how your frontend handles different response structures, error codes, and business logic scenarios.',
    imgSrc: '/images/solutions/api-mocking/simulate-api-behavior.png',
    imgAlt:
      'Mockoon application screenshot showing response rules configuration'
  },
  {
    title: 'Generate <span class="text-primary">realistic</span> test data',
    description:
      'Use templating helpers to create dynamic user profiles, product catalogs, and business data. Generate thousands of unique records with faker.js integration for comprehensive testing.',
    imgSrc: '/images/solutions/api-mocking/generate-dynamic-data.png',
    imgAlt: 'Mockoon application screenshot showing templating helpers'
  },
  {
    title:
      '<span class="text-primary">Prototype</span> APIs before development',
    description:
      'Design and validate API contracts with stakeholders before writing code. Import OpenAPI specs, share mock endpoints with frontend teams, and iterate on API design quickly.',
    imgSrc: '/images/solutions/api-mocking/import-openapi-specs.png',
    imgAlt: 'Mockoon application screenshot showing OpenAPI import'
  }
];

const benefits = [
  {
    title: 'Start Development Immediately',
    description:
      'Begin frontend development without waiting for backend APIs to be ready',
    icon: 'icon-play_arrow'
  },
  {
    title: 'Test API Integration',
    description:
      'Validate how your application handles different API responses and error scenarios',
    icon: 'icon-api'
  },
  {
    title: 'Prototype User Experiences',
    description:
      'Design and test user workflows with realistic API data before implementation',
    icon: 'icon-design_services'
  },
  {
    title: 'Validate API Contracts',
    description:
      'Ensure API specifications meet frontend requirements before backend development',
    icon: 'icon-verified'
  }
];

const comparison = {
  without: [
    'Waiting for backend APIs to be ready',
    'Expensive third-party API calls during testing',
    'Difficulty testing error scenarios and edge cases',
    'Unstable test environments and flaky tests',
    'Team dependencies and development bottlenecks'
  ],
  with: [
    'Parallel development with no waiting on backend readiness',
    'Zero-cost testing with unlimited local API calls',
    'Test any scenario including errors, rate limits, and timeouts',
    'Reliable, consistent test environments everywhere',
    'Independent teams and faster release cycles'
  ]
};

export default function ApiMockingSolution() {
  const metaDescription =
    'Mock realistic endpoints, generate dynamic data, and validate API contracts early so frontend and backend teams can ship faster together';

  return (
    <Layout footerBanner='download'>
      <Meta
        title={
          'Stop waiting on backend APIs. Build in parallel with API mocking.'
        }
        description={metaDescription}
      />

      <Hero
        title='Stop waiting on backend APIs<br><span class="text-primary">Build in parallel</span>'
        subtitle={metaDescription}
        mainPicture='/images/solutions/api-mocking/api-mocking-hero.png'
        mainPictureAlt='API mocking illustration with Mockoon interface'
      >
        <SocialProof />
      </Hero>

      <section className='py-6 py-md-7 border-top border-bottom border-gray-300 bg-gradient-light-white'>
        <CompanyLogos />
      </section>

      <section className='py-8 py-md-10 border-bottom border-gray-300'>
        <div className='container'>
          <div className='row justify-content-center mb-7'>
            <div className='col-12 col-lg-8 text-center'>
              <h2 className='fw-bold mb-2'>
                Why developers choose Mockoon for API mocking
              </h2>
              <p className='text-gray-700 mb-0'>
                Design contracts early, unblock frontend teams, and test every
                response path locally or in CI.
              </p>
            </div>
          </div>

          <div className='row g-4 justify-content-center'>
            {benefits.map((benefit) => (
              <div key={benefit.title} className='col-12 col-md-6 col-xl-3'>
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
        </div>
      </section>

      <section className='py-8 py-md-10 border-bottom border-gray-300 bg-gradient-light-white'>
        <div className='container' style={{ maxWidth: '980px' }}>
          <div className='row justify-content-center mb-7'>
            <div className='col-12 col-lg-8 text-center'>
              <h2 className='fw-bold mb-2'>Common API mocking challenges</h2>
              <p className='text-gray-700 mb-0'>
                See how Mockoon solves the most common bottlenecks in API
                development.
              </p>
            </div>
          </div>

          <div className='row g-4 align-items-stretch'>
            <div className='col-12 col-lg-6'>
              <div className='card h-100 border border-gray-300 bg-white shadow-sm p-5 p-md-6'>
                <span className='badge rounded-pill text-bg-danger-subtle px-3 py-2 mb-3 align-self-start'>
                  Without API Mocking
                </span>
                <h3 className='h5 fw-bold text-gray-900 mb-4'>
                  Blocked teams &amp; flaky environments
                </h3>
                <ul className='list-unstyled mb-0'>
                  {comparison.without.map((item, index) => (
                    <li
                      key={item}
                      className={`d-flex align-items-start ${
                        index < comparison.without.length - 1 ? 'mb-3' : 'mb-0'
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
                  With Mockoon API Mocking
                </span>
                <h3 className='h5 fw-bold text-gray-900 mb-4'>
                  Fast, parallel development
                </h3>
                <ul className='list-unstyled mb-0'>
                  {comparison.with.map((item, index) => (
                    <li
                      key={item}
                      className={`d-flex align-items-start ${
                        index < comparison.with.length - 1 ? 'mb-3' : 'mb-0'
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
                Everything you need to mock REST &amp; WebSocket APIs
              </h2>
              <p className='text-gray-700 mb-0'>
                Combine OpenAPI imports, dynamic Faker.js data, and conditional
                rules in an intuitive visual editor.
              </p>
            </div>
          </div>
          <div className='text-lg-start text-center'>
            <AlternatedFeatures features={apiMockingFeatures} />
          </div>
        </div>
      </section>

      <LandingCta />
    </Layout>
  );
}
