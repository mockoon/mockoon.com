import AlternatedFeatures from '../../components/alternated-features';
import CompanyLogos from '../../components/company-logos';
import Hero from '../../components/hero';
import LandingCta from '../../components/landing-cta';
import Meta from '../../components/meta';
import SocialProof from '../../components/social-proof';
import Layout from '../../layout/layout';

const apiVirtualizationFeatures = [
  {
    title:
      'Replace <span class="text-primary">external</span> service dependencies',
    description:
      'Create virtual copies of payment gateways, authentication services, and third-party APIs. Test your application logic without depending on external service availability or rate limits.',
    imgSrc:
      '/images/solutions/api-virtualization/virtualize-third-party-services.png',
    imgAlt:
      'Mockoon application screenshot showing third-party API virtualization'
  },
  {
    title:
      '<span class="text-primary">Isolate</span> components for unit testing',
    description:
      'Test individual microservices by virtualizing their downstream dependencies. Verify service behavior without requiring the entire application stack to be running.',
    imgSrc: '/images/solutions/api-virtualization/isolate-microservices.png',
    imgAlt: 'Mockoon application screenshot showing microservices isolation'
  },
  {
    title:
      '<span class="text-primary">Simulate</span> service failures and delays',
    description:
      'Test how your application handles network timeouts, service errors, and degraded performance. Virtualize realistic failure scenarios that are hard to reproduce with real services.',
    imgSrc: '/images/solutions/api-virtualization/control-service-behavior.png',
    imgAlt: 'Mockoon application screenshot showing service behavior controls'
  },
  {
    title: 'Create <span class="text-primary">stable</span> test environments',
    description:
      'Build consistent testing environments that mirror production without the complexity. Virtualize database APIs, message queues, and external integrations for reliable tests.',
    imgSrc:
      '/images/solutions/api-virtualization/realistic-test-environments.png',
    imgAlt: 'Mockoon application screenshot showing realistic test setup'
  }
];

const benefits = [
  {
    title: 'Test in Isolation',
    description:
      'Test components independently without setting up complex environments',
    icon: 'icon-device_hub'
  },
  {
    title: 'Control Service Behavior',
    description:
      'Simulate different response patterns, delays, and failure scenarios',
    icon: 'icon-tune'
  },
  {
    title: 'Reduce Test Complexity',
    description:
      'Eliminate the need to coordinate multiple services for testing',
    icon: 'icon-auto_fix_high'
  },
  {
    title: 'Accelerate CI/CD',
    description:
      'Run automated tests without external dependencies or service setup',
    icon: 'icon-speed'
  }
];

const comparison = {
  without: [
    'Complex environment setup with multiple live dependencies',
    'Tests fail whenever external services are unavailable',
    'Expensive infrastructure for realistic test environments',
    'Unpredictable test results caused by external state',
    'Difficult to reproduce error scenarios and latency spikes'
  ],
  with: [
    'Simple setup with lightweight virtualized dependencies',
    'Tests run reliably regardless of external service uptime',
    'Minimal infrastructure cost with maximum test coverage',
    'Consistent, deterministic test outcomes on every run',
    'On-demand simulation of failures, delays, and edge cases'
  ]
};

export default function ApiVirtualizationSolution() {
  return (
    <Layout footerBanner='download'>
      <Meta
        title={
          'Keep delivery moving when dependencies fail with API virtualization'
        }
        description='Virtualize third-party and internal services to remove bottlenecks, stabilize tests, and validate failure scenarios without complex environment setup'
      />

      <Hero
        title='<span class="text-primary">Keep delivery moving</span> when dependencies fail'
        subtitle='Virtualize third-party and internal services to remove bottlenecks, stabilize tests, and validate failure scenarios without complex environment setup'
        mainPicture='/images/solutions/api-virtualization/api-virtualization-hero.png'
        mainPictureAlt='API virtualization illustration with service dependencies'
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
                Benefits of API virtualization with Mockoon
              </h2>
              <p className='text-gray-700 mb-0'>
                Decouple microservices and external providers so automated tests
                stay fast and deterministic.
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
              <h2 className='fw-bold mb-2'>
                Traditional testing vs API virtualization
              </h2>
              <p className='text-gray-700 mb-0'>
                See how API virtualization transforms integration and CI
                testing.
              </p>
            </div>
          </div>

          <div className='row g-4 align-items-stretch'>
            <div className='col-12 col-lg-6'>
              <div className='card h-100 border border-gray-300 bg-white shadow-sm p-5 p-md-6'>
                <span className='badge rounded-pill text-bg-danger-subtle px-3 py-2 mb-3 align-self-start'>
                  Traditional Testing
                </span>
                <h3 className='h5 fw-bold text-gray-900 mb-4'>
                  Coupled to fragile live services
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
                  With API Virtualization
                </span>
                <h3 className='h5 fw-bold text-gray-900 mb-4'>
                  Isolated, deterministic test runs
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
                Virtualize downstream services with precision
              </h2>
              <p className='text-gray-700 mb-0'>
                Stand in for payment gateways, auth providers, and internal
                microservices locally or in headless CI.
              </p>
            </div>
          </div>
          <div className='text-lg-start text-center'>
            <AlternatedFeatures
              features={apiVirtualizationFeatures}
              imgSize={[800, 454]}
            />
          </div>
        </div>
      </section>

      <LandingCta />
    </Layout>
  );
}
