import Link from 'next/link';
import { FunctionComponent } from 'react';
import Hero from '../components/hero';
import Meta from '../components/meta';
import Layout from '../layout/layout';
import { useCurrentUser } from '../utils/queries';

const Contact: FunctionComponent = function () {
  const { isLoading, data: userData } = useCurrentUser();

  return (
    <Layout footerBanner='newsletter'>
      <Meta
        title='Request support'
        description='Found an issue? Wondering how to use Mockoon for your specific use case or how to create awesome mock APIs? Contact us!'
      />

      <Hero
        title='Feedback? <span class="text-primary">Questions?</span>'
        subtitle='We are always here to help—choose the support channel that fits your needs.'
      />

      <section className='py-7 py-md-9 border-top border-bottom border-gray-300 bg-gradient-light-white'>
        <div className='container' style={{ maxWidth: '1040px' }}>
          <div className='row g-4 justify-content-center'>
            <div className='col-12 col-lg-4'>
              <div className='card h-100 border border-gray-300 bg-white shadow-light-lg p-5 d-flex flex-column'>
                <div className='mb-4'>
                  <img
                    src='/images/illustrations/chat.svg'
                    alt='support forums'
                    style={{ height: '56px', width: 'auto' }}
                  />
                </div>
                <h2 className='h5 fw-bold mb-2'>Community support</h2>
                <p className='fs-sm text-gray-700 mb-4 flex-grow-1'>
                  Ask questions, report issues, or discuss ideas and
                  improvements with maintainers and other users on GitHub
                  Discussions.
                </p>
                <a
                  href='https://github.com/mockoon/mockoon/discussions'
                  target='_blank'
                  rel='noopener'
                  className='btn btn-outline-white bg-white btn-sm w-100 shadow-sm mt-auto'
                >
                  Open GitHub Discussions{' '}
                  <i className='icon-open ms-1' aria-hidden='true'></i>
                </a>
              </div>
            </div>

            {!isLoading && (!userData || userData.plan === 'FREE') && (
              <div className='col-12 col-lg-4'>
                <div className='card h-100 border border-primary bg-white shadow-light-lg p-5 d-flex flex-column'>
                  <div className='d-flex align-items-start justify-content-between gap-2 mb-4'>
                    <img
                      src='/images/illustrations/visio.svg'
                      alt='dedicated support'
                      style={{ height: '56px', width: 'auto' }}
                    />
                    <span className='badge rounded-pill text-bg-warning'>
                      Mockoon Pro
                    </span>
                  </div>
                  <h2 className='h5 fw-bold mb-2'>
                    Priority &amp; enterprise support
                  </h2>
                  <p className='fs-sm text-gray-700 mb-4 flex-grow-1'>
                    Get direct email and enterprise support with guaranteed
                    response times from the Mockoon team with Mockoon Pro.
                  </p>
                  <Link
                    href='/pro/'
                    className='btn btn-primary btn-sm w-100 lift shadow-sm mt-auto'
                  >
                    Discover Mockoon Pro →
                  </Link>
                </div>
              </div>
            )}

            {!isLoading && userData?.plan === 'SOLO' && (
              <div className='col-12 col-lg-4'>
                <div className='card h-100 border border-primary bg-white shadow-light-lg p-5 d-flex flex-column'>
                  <div className='d-flex align-items-start justify-content-between gap-2 mb-4'>
                    <img
                      src='/images/illustrations/visio.svg'
                      alt='dedicated support'
                      style={{ height: '56px', width: 'auto' }}
                    />
                    <span className='badge rounded-pill text-bg-warning'>
                      Your plan
                    </span>
                  </div>
                  <h2 className='h5 fw-bold mb-2'>Email support</h2>
                  <p className='fs-sm text-gray-700 mb-4 flex-grow-1'>
                    Get email support from the Mockoon team. We will help you
                    with any issue you may have with the product.
                  </p>
                  <Link
                    href='/account/support/'
                    className='btn btn-primary btn-sm w-100 lift shadow-sm mt-auto'
                  >
                    Get email support →
                  </Link>
                </div>
              </div>
            )}

            {!isLoading && userData?.plan === 'TEAM' && (
              <div className='col-12 col-lg-4'>
                <div className='card h-100 border border-primary bg-white shadow-light-lg p-5 d-flex flex-column'>
                  <div className='d-flex align-items-start justify-content-between gap-2 mb-4'>
                    <img
                      src='/images/illustrations/visio.svg'
                      alt='dedicated support'
                      style={{ height: '56px', width: 'auto' }}
                    />
                    <span className='badge rounded-pill text-bg-warning'>
                      Your plan
                    </span>
                  </div>
                  <h2 className='h5 fw-bold mb-2'>Priority email support</h2>
                  <p className='fs-sm text-gray-700 mb-4 flex-grow-1'>
                    Get priority email support from the Mockoon team. We will
                    help you with any issue you may have with the product.
                  </p>
                  <Link
                    href='/account/support/'
                    className='btn btn-primary btn-sm w-100 lift shadow-sm mt-auto'
                  >
                    Get priority email support →
                  </Link>
                </div>
              </div>
            )}

            {!isLoading && userData?.plan === 'ENTERPRISE' && (
              <div className='col-12 col-lg-4'>
                <div className='card h-100 border border-primary bg-white shadow-light-lg p-5 d-flex flex-column'>
                  <div className='d-flex align-items-start justify-content-between gap-2 mb-4'>
                    <img
                      src='/images/illustrations/visio.svg'
                      alt='dedicated support'
                      style={{ height: '56px', width: 'auto' }}
                    />
                    <span className='badge rounded-pill text-bg-warning'>
                      Your plan
                    </span>
                  </div>
                  <h2 className='h5 fw-bold mb-2'>Enterprise support</h2>
                  <p className='fs-sm text-gray-700 mb-4 flex-grow-1'>
                    Get enterprise-grade support with guaranteed response time
                    from the Mockoon team. We will help you with any issue you
                    may have with the product.
                  </p>
                  <Link
                    href='/account/support/'
                    className='btn btn-primary btn-sm w-100 lift shadow-sm mt-auto'
                  >
                    Get enterprise support →
                  </Link>
                </div>
              </div>
            )}

            <div className='col-12 col-lg-4'>
              <div className='card h-100 border border-gray-300 bg-white shadow-light-lg p-5 d-flex flex-column'>
                <div className='mb-4'>
                  <img
                    src='/images/illustrations/form.svg'
                    alt='other enquiries'
                    style={{ height: '56px', width: 'auto' }}
                  />
                </div>
                <h2 className='h5 fw-bold mb-2'>Other inquiries</h2>
                <p className='fs-sm text-gray-700 mb-4 flex-grow-1'>
                  For Mockoon Pro licensing, AWS Marketplace private offers,
                  sponsorships, or general inquiries, reach out via our contact
                  form.
                </p>
                <Link
                  href='/contact-form/'
                  className='btn btn-outline-white bg-white btn-sm w-100 shadow-sm mt-auto'
                >
                  Contact us →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
