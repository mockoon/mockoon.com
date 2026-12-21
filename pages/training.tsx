import Link from 'next/link';
import { FunctionComponent } from 'react';
import Accordion from '../components/accordion';
import CompanyLogos from '../components/company-logos';
import Hero from '../components/hero';
import Meta from '../components/meta';
import Layout from '../layout/layout';
import { AccordionData } from '../models/common.model';

const meta = {
  title: "Mockoon's Live Training",
  description:
    'Get started with Mockoon applications (desktop and CLI), and learn how to make the most of API mocking. Training delivered by the creator of Mockoon!'
};

const keyPoints = [
  'Get started with Mockoon applications (desktop and CLI).',
  'Learn how to use advanced key features.',
  'Step-by-step progression from beginner to advanced user.',
  'Training delivered by the creator of Mockoon!'
];

const faq: AccordionData = [
  {
    items: [
      {
        title: 'How long does the training last?',
        content:
          'The training lasts 2 hours (see schedule above). We can also accommodate custom training schedules. <a href="/contact-form/">Contact us</a> for more information.'
      },
      {
        title: 'How many participants will attend the training?',
        content:
          'Ideal group size is below 10 participants. If you have a larger team, we can accommodate custom training schedules. <a href="/contact-form/">Contact us</a> for more information.'
      },
      {
        title: 'Do you provide a certificate of completion?',
        content:
          'Yes, we will provide you with a certificate of completion for the training.'
      },
      {
        title: 'Do I need to have any prior knowledge to attend the training?',
        content: 'Basic knowledge of programming and APIs is recommended.'
      },
      {
        title: 'Do you offer discounts?',
        content:
          'We offer a discount on the course price for students and non-profit organizations. Do not hesitate to <a href="/contact-form/">contact us</a> to get a discount.'
      }
    ]
  }
];

const courseContent: AccordionData = [
  {
    items: [
      {
        title: 'Getting started with Mockoon',
        content: [
          'Introduction to Mockoon and installation',
          'Discover the main features of the application',
          'Create your first mock API',
          'Configure your server settings',
          'Further configuration of your mock API (headers, query parameters, etc.)'
        ]
      },
      {
        title: 'Craft realistic scenarios',
        content: [
          'Use templating to create dynamic and realistic responses',
          'Create multiple responses for a route',
          'Chaos testing with random and sequential modes',
          'Add rules to serve the right response at the right time'
        ]
      },
      {
        title: 'Integrate into your workflow',
        content: [
          'Partial mocking with the proxy mode',
          'Record and replay requests to create mocks',
          'Import an OpenAPI or Swagger file to create mocks',
          'Deploy your mocks anywhere with the CLI',
          'Discover the Docker image and GitHub Actions integration'
        ]
      },
      {
        title: 'Advanced features',
        content: [
          'Create reusable mock data with the data buckets',
          'Create automated CRUD endpoints',
          'Trigger callbacks and webhooks',
          'Create global rules and route guards',
          'Simulate complex scenarios with variables'
        ]
      }
    ]
  }
];

const Training: FunctionComponent = function () {
  return (
    <Layout footerBanner='download'>
      <Meta title={meta.title} description={meta.description} />

      <Hero
        title='🎓 Mockoon <span class="text-primary">Live Training</span>'
        subtitle='Schedule a live training session for yourself or your team and learn how to make the most of Mockoon applications'
      />

      <section className='py-7 py-md-9 border-top border-bottom border-gray-300 bg-gradient-light-white'>
        <div className='container'>
          <div className='row justify-content-center g-6'>
            <div className='col-12 col-lg-7'>
              <p className='text-gray-800 mb-4'>
                This <strong>live training</strong> is crafted to kickstart your
                journey with Mockoon applications (desktop and CLI), helping you{' '}
                <strong>harness the full potential of API mocking</strong>. It
                guides you step by step from fundamentals to advanced
                workflows—so you can{' '}
                <strong>create, optimize, and deploy</strong> realistic mock
                APIs with confidence.
              </p>
              <ul className='list-unstyled mb-7'>
                {keyPoints.map((keyPoint, keyPointIndex) => (
                  <li
                    key={`taskcomingsoon${keyPointIndex}`}
                    className={`d-flex align-items-start ${
                      keyPointIndex < keyPoints.length - 1 ? 'mb-3' : 'mb-0'
                    }`}
                  >
                    <div className='badge badge-rounded-circle text-bg-success-subtle mt-1 me-3 flex-shrink-0'>
                      <i className='icon icon-check' aria-hidden='true'></i>
                    </div>
                    <span className='text-gray-800'>{keyPoint}</span>
                  </li>
                ))}
              </ul>

              <h2 className='h3 fw-bold mb-4'>Training schedule</h2>

              <Accordion
                data={courseContent}
                openFirst
                counterSuffix={{ singular: 'topic', plural: 'topics' }}
              />
            </div>

            <div className='col-12 col-lg-5'>
              <div className='sticky-top pt-lg-2'>
                <div className='card border border-primary bg-white shadow-light-lg overflow-hidden'>
                  <img
                    src='/images/official-online-course/mockoon-official-online-course.png'
                    className='img-fluid border-bottom border-gray-200'
                    alt='screenshot of Mockoon desktop application'
                    width='1400'
                    height='797'
                  />
                  <div className='p-5'>
                    <div className='d-flex align-items-center justify-content-between gap-3 pb-4 mb-4 border-bottom border-gray-200'>
                      <div className='d-flex align-items-center gap-3'>
                        <img
                          className='rounded-circle flex-shrink-0'
                          src='/images/about/guillaume.jpg'
                          alt='Creator of Mockoon'
                          width={44}
                          height={44}
                        />
                        <div>
                          <div className='fs-sm fw-bold text-gray-900'>
                            Guillaume
                          </div>
                          <div className='fs-xs text-gray-600'>
                            Creator of Mockoon
                          </div>
                        </div>
                      </div>
                      <div className='text-end'>
                        <div className='h3 fw-bold text-gray-900 mb-0'>
                          $199
                        </div>
                        <div className='fs-xs text-gray-600'>
                          excl. taxes / seat
                        </div>
                      </div>
                    </div>

                    <a
                      href='https://book.stripe.com/28E9AT7rqaKZeI59gX7g404'
                      className='btn btn-primary btn-sm w-100 lift shadow-sm mb-4'
                    >
                      Book live session →
                    </a>

                    <p className='fs-xs text-gray-600 mb-2'>
                      2-hour virtual class. Enter a valid email address at
                      checkout—we will follow up directly to schedule a time
                      that works for you.
                    </p>
                    <p className='fs-xs text-gray-600 mb-0'>
                      Looking for a private team workshop?{' '}
                      <Link href='/contact-form/'>Contact us</Link> for group
                      bookings or custom curricula.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className='py-6 py-md-7 border-bottom border-gray-300'>
        <CompanyLogos />
      </section>

      <section className='py-8 py-md-10 bg-gradient-light-white' id='faq'>
        <div className='container'>
          <div className='row justify-content-center'>
            <div className='col-12 col-lg-8'>
              <h2 className='fw-bold mb-6 text-center'>Training FAQ</h2>
              <Accordion data={faq} />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Training;
