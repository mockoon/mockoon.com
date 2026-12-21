import AlternatedFeatures from '../../components/alternated-features';
import CompanyLogos from '../../components/company-logos';
import Hero from '../../components/hero';
import LandingCta from '../../components/landing-cta';
import Meta from '../../components/meta';
import SocialProof from '../../components/social-proof';
import Layout from '../../layout/layout';

const apiSandboxingFeatures = [
  {
    title:
      'Create <span class="text-primary">isolated</span> testing environments',
    description:
      'Build completely isolated sandbox environments that mirror production without affecting live systems. Test risky operations, data modifications, and integrations safely.',
    imgSrc:
      '/images/solutions/api-sandboxing/isolated-testing-environments.png',
    imgAlt: 'Mockoon application screenshot showing sandbox environment setup'
  },
  {
    title:
      '<span class="text-primary">Simulate</span> production-like conditions',
    description:
      'Create realistic sandbox APIs that behave like production systems. Test with production-like data, configurations, and behavior patterns without any risk to live infrastructure.',
    imgSrc:
      '/images/solutions/api-sandboxing/simulate-production-conditions.png',
    imgAlt: 'Mockoon application screenshot showing production simulation'
  },
  {
    title:
      'Safely <span class="text-primary">experiment</span> with new features',
    description:
      'Test experimental features, alpha APIs, and breaking changes in isolation. Validate new functionality with users or stakeholders in a controlled sandbox environment.',
    imgSrc: '/images/solutions/api-sandboxing/experiment-safely.png',
    imgAlt:
      'Mockoon application screenshot showing experimental feature testing'
  },
  {
    title:
      'Enable <span class="text-primary">risk-free</span> developer exploration',
    description:
      'Allow developers to explore APIs, test integrations, and learn without fear. Sandbox environments provide a safe space for experimentation and skill development.',
    imgSrc: '/images/solutions/api-sandboxing/safe-exploration.png',
    imgAlt: 'Mockoon application screenshot showing API exploration'
  }
];

const benefits = [
  {
    title: 'Risk-Free Testing',
    description:
      'Test any scenario without affecting production systems or live data',
    icon: 'icon-security'
  },
  {
    title: 'Parallel Development',
    description:
      'Multiple teams can test independently without interfering with each other',
    icon: 'icon-groups'
  },
  {
    title: 'Cost Reduction',
    description:
      'Eliminate expensive production infrastructure needed for testing',
    icon: 'icon-savings'
  },
  {
    title: 'Compliance & Security',
    description:
      'Meet security requirements by keeping test data separate from production',
    icon: 'icon-https'
  }
];

const comparison = {
  without: [
    'Risk of affecting production systems or live records',
    'Expensive production-like staging and sandbox infrastructure',
    'Teams blocking each other on shared test environments',
    'Compliance and data privacy exposure in non-prod setups',
    'Inability to safely experiment with breaking API changes'
  ],
  with: [
    'Completely isolated from production systems and live data',
    'Minimal infrastructure footprint locally or via Docker',
    'Independent parallel testing and exploration per team',
    'Full compliance and synthetic data privacy control',
    'Safe experimentation, demos, and pre-release validation'
  ]
};

export default function ApiSandboxingSolution() {
  return (
    <Layout footerBanner='download'>
      <Meta
        title={
          'Test risky API changes without production risk with API sandboxing'
        }
        description='Create isolated sandbox environments to experiment safely, validate edge cases early, and give teams confidence before every release.'
      />

      <Hero
        title='Test risky API changes <span class="text-primary">without production risk.</span>'
        subtitle='Create isolated sandbox environments to experiment safely, validate edge cases early, and give teams confidence before every release.'
        mainPicture='/images/solutions/api-sandboxing/api-sandboxing-hero.png'
        mainPictureAlt='API sandboxing illustration with isolated environment'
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
                Why developers choose Mockoon for API sandboxing
              </h2>
              <p className='text-gray-700 mb-0'>
                Spin up disposable, isolated API sandboxes for development,
                onboarding, and partner demos.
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
                Production testing vs API sandboxing
              </h2>
              <p className='text-gray-700 mb-0'>
                See how isolated API sandboxes protect live systems while
                speeding up iteration.
              </p>
            </div>
          </div>

          <div className='row g-4 align-items-stretch'>
            <div className='col-12 col-lg-6'>
              <div className='card h-100 border border-gray-300 bg-white shadow-sm p-5 p-md-6'>
                <span className='badge rounded-pill text-bg-danger-subtle px-3 py-2 mb-3 align-self-start'>
                  Without Sandboxing
                </span>
                <h3 className='h5 fw-bold text-gray-900 mb-4'>
                  Shared staging bottlenecks &amp; risk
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
                  With API Sandboxing
                </span>
                <h3 className='h5 fw-bold text-gray-900 mb-4'>
                  Safe, self-contained sandboxes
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
                Experiment, validate, and demo with confidence
              </h2>
              <p className='text-gray-700 mb-0'>
                Give developers, QA, and external partners realistic sandbox
                endpoints without exposing production systems.
              </p>
            </div>
          </div>
          <div className='text-lg-start text-center'>
            <AlternatedFeatures features={apiSandboxingFeatures} />
          </div>
        </div>
      </section>

      <LandingCta />
    </Layout>
  );
}
