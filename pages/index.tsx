import Link from 'next/link';
import { FunctionComponent, useEffect, useState } from 'react';
import AlternatedFeatures from '../components/alternated-features';
import CompanyLogos from '../components/company-logos';
import Hero from '../components/hero';
import LandingCta from '../components/landing-cta';
import Meta from '../components/meta';
import SocialProof from '../components/social-proof';
import Sponsors from '../components/sponsors';
import Testimonial from '../components/testimonial';
import Typed from '../components/typed';
import { testimonials } from '../data/testimonials';
import Layout from '../layout/layout';

const benefits = [
  {
    title: 'Instant & Local-First',
    description:
      'Start in seconds with zero account creation or cloud dependencies. Fast, zero-latency local execution.',
    icon: 'icon-speed',
    link: '/download/',
    linkText: 'Download desktop app'
  },
  {
    title: 'Realistic Scenarios',
    description:
      'Simulate real-world conditions with dynamic templating, Faker data, route rules, callbacks, and custom delays.',
    icon: 'icon-tune',
    link: '/features/',
    linkText: 'View all features'
  },
  {
    title: 'Automate CI & Tests',
    description:
      'Run headless mocks in CI/CD pipelines, Docker, or GitHub Actions using the lightweight open-source CLI.',
    icon: 'icon-code',
    link: '/cli/',
    linkText: 'Discover the CLI'
  },
  {
    title: 'Team Collaboration',
    description:
      'Synchronize mocks in real time, manage workspaces, and host remote deployments with self-hosted Mockoon Pro.',
    icon: 'icon-groups',
    link: '/pro/',
    linkText: 'Discover Mockoon Pro'
  }
];

const featuredCaseStudies = [
  {
    company: 'Impala',
    logoSrc: '/images/external/impala/logo-dark.svg',
    logoAlt: 'Impala logo',
    title: 'Conducting API UX research before writing backend code',
    description:
      'See how Impala prototypes hospitality APIs with Mockoon to run live developer user research and iterate on API ergonomics in hours instead of weeks.',
    href: '/case-studies/impala-api-ux-user-research/'
  },
  {
    company: 'Localazy',
    logoSrc: '/images/external/localazy/logo-dark.svg',
    logoAlt: 'Localazy logo',
    title: 'Speeding up application development and QA testing',
    description:
      'Learn how Localazy replaced brittle test fixtures with shared Mockoon environments to unblock frontend delivery and test edge cases reliably.',
    href: '/case-studies/localazy-speed-development-api-mocking/'
  }
];

const comparison = {
  without: [
    'Frontend teams blocked waiting for backend APIs to be ready',
    'Costly third-party API quotas and rate limits during development',
    'Flaky test environments and hard-to-reproduce edge cases',
    'Complex, fragile staging server and sandbox setups',
    'Slow feedback loops between API designers and frontend consumers'
  ],
  with: [
    'Parallel development with mock contracts from day one',
    'Unlimited local API calls with zero infrastructure cost',
    'Test any scenario: errors, timeouts, rate limits, and chaos',
    'Fast, isolated mocks runnable locally or in headless CI/CD',
    'Rapid feedback, live synchronization, and real-time collaboration'
  ]
};

const hpFeatures = [
  {
    title:
      'Create <span class="text-primary">realistic mock endpoints</span> instantly',
    description:
      'Build mock APIs with authentic REST endpoints, HTTP methods, and response codes. Define GET, POST, PUT, DELETE operations with dynamic JSON responses using templating helpers and Faker.js.',
    imgSrc: '/images/home/create-realistic-mock-endpoints.png',
    imgAlt: 'Mockoon application screenshot showing mock API creation',
    cta: 'View all features',
    ctaLink: '/features/'
  },
  {
    title:
      '<span class="text-primary">Simulate</span> complex scenarios and edge cases',
    description:
      'Define multiple responses per route and trigger them dynamically with rules matching headers, query params, body payloads, or cookies. Easily test errors, timeouts, and rate limits.',
    imgSrc: '/images/home/simulate-complex-scenarios.png',
    imgAlt:
      'Mockoon application screenshot showing response rules configuration',
    cta: 'Discover the rules system',
    ctaLink: '/tutorials/responses-and-rules/'
  },
  {
    title:
      '<span class="text-primary">Intercept</span> and record real API requests',
    description:
      'Forward requests to your real APIs, record them, and automatically generate mock routes from live traffic to inspect payloads or work offline without friction.',
    imgSrc: '/images/home/forward-debug-requests.png',
    imgAlt: 'Mockoon requests recording screenshot',
    cta: 'Discover request recording',
    ctaLink: '/tutorials/requests-recording-auto-mocking/'
  },
  {
    title:
      '<span class="text-primary">Automate testing</span> in CI/CD pipelines',
    description:
      'Use the lightweight CLI and official Docker image to run mock servers headlessly in GitHub Actions, GitLab CI, or local test suites with zero external dependencies.',
    imgSrc: '/images/home/api-mock-self-host-cli.png',
    imgAlt: 'Mockoon CLI start and list commands screenshot',
    cta: 'Discover the CLI',
    ctaLink: '/cli/'
  },
  {
    title:
      '<span class="text-primary">Collaborate</span> with your team in real time',
    description:
      'Self-host Mockoon Pro on your own infrastructure to synchronize mock APIs across teams, manage instances, and streamline organization-wide API governance.',
    imgSrc: '/images/home/mockoon-pro-real-time-collaboration.png',
    imgAlt: 'Mockoon Pro interface showing real-time team collaboration',
    cta: 'Discover Mockoon Pro',
    ctaLink: '/pro/'
  }
];

const homeStructuredData = [
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Mockoon',
    legalName: '1kB SARL-S',
    url: 'https://mockoon.com/',
    logo: 'https://mockoon.com/images/logo-square-website.png',
    foundingDate: '2017',
    sameAs: [
      'https://github.com/mockoon/mockoon',
      'https://www.linkedin.com/company/mockoon',
      'https://www.youtube.com/channel/UCzkVOmqzbh2CdSU4yHa54wg'
    ]
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Mockoon',
    url: 'https://mockoon.com/'
  }
];

const caseStudies = [
  {
    quotation:
      'Mockoon helped me bridge the gap with my fellow front-end developers during development. Being able to quickly mock the new/changed endpoints has made connecting frontend and backend bits a breeze.',
    link: '/blog/contributor-spotlight-lukas-spiss-onefootball/',
    authorImg: '/images/external/onefootball/lukas-spiss.jpg',
    authorImgAlt: 'Back-end Engineer at OneFootball',
    authorName: 'Lukas Spiss',
    authorPosition: 'Back-end Engineer',
    companyLogo: '/images/external/onefootball/logo.svg',
    companyLogoAlt: 'OneFootball logo'
  },
  {
    quotation:
      'Mockoon is an extremely easy and familiar tool to use which makes building up mock servers a breeze.',
    link: '/blog/contributor-spotlight-bradley-schofield-appwrite/',
    authorImg: '/images/external/appwrite/bradley-schofield.png',
    authorImgAlt: 'Full Stack Engineer at Appwrite',
    authorName: 'Bradley Schofield',
    authorPosition: 'Full Stack Engineer',
    companyLogo: '/images/external/appwrite/logo.svg',
    companyLogoAlt: 'Appwrite logo'
  },
  {
    quotation:
      'Mockoon is the answer to just about every mocking need you might have.',
    link: '/case-studies/impala-api-ux-user-research/',
    authorImg: '/images/external/impala/yasmin-desai.jpg',
    authorImgAlt: 'Senior Product Manager at Impala',
    authorName: 'Yasmin Desai',
    authorPosition: 'Senior Product Manager',
    companyLogo: '/images/external/impala/logo-dark.svg',
    companyLogoAlt: 'Impala logo'
  },
  {
    quotation:
      'Mockoon was easy to start with, was fast and lightweight. One clear purpose tool which immediately solved our problem.',
    link: '/case-studies/localazy-speed-development-api-mocking/',
    authorImg: '/images/external/localazy/jan-bilek.png',
    authorImgAlt: 'Product Manager at Localazy',
    authorName: 'Jan Bílek',
    authorPosition: 'Product Manager',
    companyLogo: '/images/external/localazy/logo-dark.svg',
    companyLogoAlt: 'Localazy logo'
  },
  {
    quotation:
      "We're using Mockoon to mock error scenarios and hard-to-reach situations. This allows us to test without a complicated setup and in a deterministic way.",
    link: '/blog/contributor-spotlight-harry-martland/',
    authorImg: '/images/external/bookingcom/harry-martland.jpg',
    authorImgAlt: 'Harry Martland, Principal Engineer at Booking.com',
    authorName: 'Harry Martland',
    authorPosition: 'Principal Engineer',
    companyLogo: '/images/external/bookingcom/logo.svg',
    companyLogoAlt: 'Booking.com logo'
  }
];

const HomePage: FunctionComponent = function () {
  const [selectedCaseStudies, setSelectedCaseStudies] = useState([]);

  useEffect(() => {
    setSelectedCaseStudies(
      [...caseStudies].sort(() => 0.5 - Math.random()).slice(0, 2)
    );
  }, []);

  return (
    <Layout
      footerBanner='newsletter'
      topBanner={{
        topBannerTimeEnd: new Date('2026-01-21T00:00:00Z'),
        content: (
          <>
            Join our <Link href={'/training/'}>live training session</Link> on{' '}
            <strong>Wednesday, January 21, 2026</strong> to master Mockoon and
            elevate your API mocking skills!{' '}
          </>
        )
      }}
    >
      <Meta
        title='Create mock APIs in seconds with Mockoon'
        description='Design and run mock APIs locally with our free open-source tools, or self-host Mockoon Pro for team collaboration and managed mock deployments.'
        structuredData={homeStructuredData}
      />

      <Hero
        title="Create <span class='text-primary'>mock APIs</span> in seconds"
        subtitle='Stop waiting on unfinished backends or unstable third parties. Build in parallel, test edge cases with confidence, and ship reliable software faster.'
        cta={[
          {
            text: 'Download',
            link: '/download/'
          },
          {
            text: 'What is Mockoon?',
            link: '/what-is-mockoon/'
          }
        ]}
        mainPicture='/images/home/home-hero.png'
        mainPictureAlt='Mockoon application interface showing mock API creation and testing'
        mainPictureWidth={1200}
        mainPictureHeight={783}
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
      <section className='pb-7 pb-md-8'>
        <div className='container'>
          <div className='card border border-gray-300 shadow-sm px-4 py-4 px-md-5'>
            <div className='row align-items-center g-3'>
              <div className='col-12 col-lg-9'>
                <div className='d-flex flex-wrap align-items-center gap-2 mb-1'>
                  <span className='badge rounded-pill text-bg-warning'>
                    Mockoon Pro
                  </span>
                  <span className='fw-bold text-gray-900'>
                    Self-hosted team collaboration &amp; mock deployments
                  </span>
                </div>
                <p className='fs-sm text-gray-700 mb-0'>
                  Mockoon Pro is generally available. Synchronize environments
                  in real time, manage workspaces, and deploy mock APIs on your
                  own infrastructure.
                </p>
              </div>
              <div className='col-12 col-lg-3 text-lg-end'>
                <Link
                  href='/blog/mockoon-pro-self-hosted-general-availability/'
                  className='btn btn-outline-white bg-white btn-sm px-4 shadow-sm'
                >
                  Read announcement →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className='py-6 py-md-7 border-top border-bottom border-gray-300 bg-gradient-light-white'>
        <CompanyLogos />
      </section>

      <section className='py-8 py-md-10 border-bottom border-gray-300'>
        <div className='container'>
          <div className='row justify-content-center mb-7'>
            <div className='col-12 col-lg-8 text-center'>
              <h2 className='fw-bold mb-2'>Why developers choose Mockoon</h2>
              <p className='text-gray-700 mb-0'>
                Fast local tooling that scales from solo prototyping to CI
                pipelines and enterprise teams.
              </p>
            </div>
          </div>

          <div className='row g-4 justify-content-center'>
            {benefits.map((benefit) => (
              <div key={benefit.title} className='col-12 col-md-6 col-xl-3'>
                <div className='card h-100 border border-gray-300 shadow-light-lg p-5 d-flex flex-column'>
                  <div className='badge badge-lg badge-rounded-circle text-bg-primary-subtle mb-4 align-self-start'>
                    <i className={benefit.icon} aria-hidden='true'></i>
                  </div>
                  <h3 className='h5 fw-bold mb-2'>{benefit.title}</h3>
                  <p className='fs-sm text-gray-700 mb-3 flex-grow-1'>
                    {benefit.description}
                  </p>
                  <Link
                    href={benefit.link}
                    className='fs-xs fw-semibold text-primary text-decoration-none mt-auto'
                  >
                    {benefit.linkText} →
                  </Link>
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
                Traditional development vs API mocking
              </h2>
              <p className='text-gray-700 mb-0'>
                See how Mockoon removes external bottlenecks and keeps your
                delivery moving.
              </p>
            </div>
          </div>

          <div className='row g-4 align-items-stretch'>
            <div className='col-12 col-lg-6'>
              <div className='card h-100 border border-gray-300 bg-white shadow-sm p-5 p-md-6'>
                <span className='badge rounded-pill text-bg-danger-subtle px-3 py-2 mb-3 align-self-start'>
                  Without Mockoon
                </span>
                <h3 className='h5 fw-bold text-gray-900 mb-4'>
                  Blocked by external dependencies
                </h3>
                <ul className='list-unstyled mb-0'>
                  {comparison.without.map((item, index) => (
                    <li
                      key={index}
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
                  With Mockoon
                </span>
                <h3 className='h5 fw-bold text-gray-900 mb-4'>
                  Fast, parallel API workflows
                </h3>
                <ul className='list-unstyled mb-0'>
                  {comparison.with.map((item, index) => (
                    <li
                      key={index}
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

      <section
        id='features'
        className='py-8 py-lg-10 border-bottom border-gray-300'
      >
        <div className='container'>
          <div className='row justify-content-center mb-4'>
            <div className='col-12 col-lg-8 text-center'>
              <h2 className='fw-bold mb-2'>
                Everything you need to mock, debug, and ship
              </h2>
              <p className='text-gray-700 mb-0'>
                Design rich mock endpoints locally, inspect live traffic, and
                automate tests across every environment.
              </p>
            </div>
          </div>
          <div className='text-lg-start text-center'>
            <AlternatedFeatures features={hpFeatures} imgSize={[800, 454]} />
          </div>
        </div>
      </section>

      <section className='py-8 py-lg-10 border-bottom border-gray-300 bg-gradient-light-white'>
        <div className='container' style={{ maxWidth: '980px' }}>
          <div className='row g-4 justify-content-center'>
            {selectedCaseStudies.map((caseStudy, caseStudyIndex) => (
              <div
                key={`caseStudy${caseStudyIndex}`}
                className='col-12 col-lg-6'
              >
                <blockquote className='card h-100 border border-gray-300 bg-white shadow-light-lg p-5 p-md-6 mb-0 d-flex flex-column justify-content-between'>
                  <div>
                    <div className='mb-4'>
                      <img
                        src={caseStudy.companyLogo}
                        alt={caseStudy.companyLogoAlt}
                        style={{ maxHeight: '1.6rem' }}
                      />
                    </div>
                    <p className='text-gray-800 mb-4'>
                      &ldquo;{caseStudy.quotation}&rdquo;
                    </p>
                  </div>

                  <div className='d-flex align-items-center justify-content-between flex-wrap gap-3 pt-4 border-top border-gray-200 mt-auto'>
                    <div className='d-flex align-items-center gap-3'>
                      <img
                        className='rounded-circle flex-shrink-0'
                        src={caseStudy.authorImg}
                        alt={caseStudy.authorImgAlt}
                        width={44}
                        height={44}
                        style={{ objectFit: 'cover' }}
                      />
                      <div>
                        <div className='fw-bold text-gray-900 fs-sm'>
                          {caseStudy.authorName}
                        </div>
                        <div className='text-gray-600 fs-xs'>
                          {caseStudy.authorPosition}
                        </div>
                      </div>
                    </div>
                    <Link
                      href={caseStudy.link}
                      className='fs-xs fw-semibold text-primary text-decoration-none'
                    >
                      Read story →
                    </Link>
                  </div>
                </blockquote>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className='py-8 py-lg-10 border-bottom border-gray-300'
        id='sponsors'
      >
        <Sponsors showLink={true} />
      </section>

      <section
        id='testimonials'
        className='border-bottom border-gray-300 bg-gradient-light-white py-8 py-lg-10'
      >
        <div className='container'>
          <div className='row justify-content-center mb-6'>
            <div className='col-12 col-lg-8 text-center'>
              <h2 className='fw-bold mb-0'>
                Trusted by thousands of
                <br />
                <span className='text-primary'>
                  <Typed
                    options={{
                      strings: [
                        'developers',
                        'testers',
                        'product managers',
                        'UX researchers',
                        'API designers',
                        'technical writers'
                      ],
                      typeSpeed: 50,
                      backSpeed: 50,
                      backDelay: 700,
                      loop: true
                    }}
                  />
                </span>
              </h2>
            </div>
          </div>

          <div className='row g-4 justify-content-center mb-4'>
            <div className='col-12 col-md-8 col-lg-6 d-flex' key='testimonial0'>
              <Testimonial
                imgSrc={testimonials[0].imgSrc}
                name={testimonials[0].name}
              >
                {testimonials[0].text}
              </Testimonial>
            </div>
          </div>

          <div className='row g-4 justify-content-center'>
            {testimonials.map(
              (testimonial, testimonialIndex) =>
                testimonialIndex > 0 && (
                  <div
                    className='col-12 col-md-6 col-lg-4 col-xl-3 d-flex'
                    key={`testimonial${testimonialIndex}`}
                  >
                    <Testimonial
                      imgSrc={testimonial.imgSrc}
                      name={testimonial.name}
                      small
                    >
                      {testimonial.text}
                    </Testimonial>
                  </div>
                )
            )}
          </div>
        </div>
      </section>

      <section
        id='case-studies'
        className='border-bottom border-gray-300 py-8 py-lg-10'
      >
        <div className='container' style={{ maxWidth: '980px' }}>
          <div className='row justify-content-center mb-7'>
            <div className='col-12 col-lg-8 text-center'>
              <h2 className='mb-2 fw-bold'>Case studies</h2>
              <p className='text-gray-700 mb-0'>
                Discover how engineering and product teams streamline their API
                design and testing workflows with Mockoon.
              </p>
            </div>
          </div>

          <div className='row g-4 justify-content-center'>
            {featuredCaseStudies.map((study) => (
              <div key={study.company} className='col-12 col-md-6'>
                <div className='card h-100 border border-gray-300 shadow-light-lg p-5 p-md-6 d-flex flex-column'>
                  <div className='mb-4'>
                    <img
                      src={study.logoSrc}
                      alt={study.logoAlt}
                      style={{ height: '28px', width: 'auto' }}
                    />
                  </div>
                  <h3 className='h5 fw-bold text-gray-900 mb-2'>
                    {study.title}
                  </h3>
                  <p className='fs-sm text-gray-700 mb-4 flex-grow-1'>
                    {study.description}
                  </p>
                  <Link
                    href={study.href}
                    className='fs-xs fw-semibold text-primary text-decoration-none mt-auto'
                  >
                    Read case study →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <LandingCta />
    </Layout>
  );
};

export default HomePage;
