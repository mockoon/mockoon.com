import Link from 'next/link';
import { FunctionComponent } from 'react';
import GitHub from '../components/github';
import Hero from '../components/hero';
import Meta from '../components/meta';
import Sponsors from '../components/sponsors';
import Layout from '../layout/layout';

const SponsorUs: FunctionComponent = function () {
  return (
    <Layout footerBanner='newsletter'>
      <Meta
        title='Support our work on Mockoon'
        description='Mockoon is an open-source project. You can help the maintainers by sponsoring the project through GitHub Sponsors or by subscribing to our Pro plans.'
        ogType='article'
      />

      <Hero
        title='<span class="text-primary">Support our work</span> on Mockoon'
        subtitle='Mockoon is an independent open-source project. You can support our work by sponsoring the project or by subscribing to our Pro plans.'
      />

      <section className='py-7 py-md-9 border-top border-bottom border-gray-300 bg-gradient-light-white'>
        <div className='container' style={{ maxWidth: '980px' }}>
          <div
            className='mx-auto mb-7 text-center'
            style={{ maxWidth: '760px' }}
          >
            <p className='text-gray-800 mb-3'>
              Mockoon is an <strong>independent open-source project</strong>{' '}
              launched in 2017 by{' '}
              <a href='https://github.com/255kb' target='_blank' rel='noopener'>
                Guillaume
              </a>{' '}
              with the help of{' '}
              <Link href='/about/'>
                <strong>dozens of contributors</strong>
              </Link>
              . Completely <strong>free</strong> to use, it saves time for
              thousands of developers every day and has been{' '}
              <strong>downloaded over 1 million times</strong>.
            </p>
            <p className='text-gray-700 mb-0'>
              Maintaining and improving tooling at this scale takes sustained
              effort. Your support directly funds full-time development,
              security updates, and long-term maintenance—while keeping our core
              applications free and open-source.
            </p>
          </div>

          <div className='row g-4'>
            <div className='col-12 col-lg-4'>
              <div className='card h-100 border border-gray-300 bg-white shadow-light-lg p-5 d-flex flex-column'>
                <div className='badge badge-lg badge-rounded-circle text-bg-primary-subtle mb-4 align-self-start'>
                  <i className='icon-savings' aria-hidden='true'></i>
                </div>
                <h2 className='h5 fw-bold mb-2'>Become a sponsor</h2>
                <p className='fs-sm text-gray-700 mb-4 flex-grow-1'>
                  Join our{' '}
                  <a
                    href='https://github.com/mockoon/mockoon/blob/main/backers.md'
                    target='_blank'
                    rel='noopener'
                  >
                    backers
                  </a>{' '}
                  with a one-time or monthly contribution on GitHub Sponsors.
                  Higher tiers put your company logo in front of thousands of
                  API developers.
                </p>
                <a
                  href='https://github.com/sponsors/mockoon'
                  target='_blank'
                  rel='noopener'
                  className='btn btn-primary btn-sm w-100 lift shadow-sm mt-auto'
                >
                  Sponsor on GitHub{' '}
                  <i className='icon-open ms-1' aria-hidden='true'></i>
                </a>
              </div>
            </div>

            <div className='col-12 col-lg-4'>
              <div className='card h-100 border border-primary bg-white shadow-light-lg p-5 d-flex flex-column'>
                <div className='badge badge-lg badge-rounded-circle text-bg-warning mb-4 align-self-start'>
                  <i className='icon-groups' aria-hidden='true'></i>
                </div>
                <h2 className='h5 fw-bold mb-2'>Subscribe to Mockoon Pro</h2>
                <p className='fs-sm text-gray-700 mb-4 flex-grow-1'>
                  Self-host real-time team collaboration, workspaces, an
                  embedded web app, remote mock deployments, and priority
                  support for your organization.
                </p>
                <Link
                  href='/pro/'
                  className='btn btn-outline-white bg-white btn-sm w-100 shadow-sm mt-auto'
                >
                  Discover Mockoon Pro →
                </Link>
              </div>
            </div>

            <div className='col-12 col-lg-4'>
              <div className='card h-100 border border-gray-300 bg-white shadow-light-lg p-5 d-flex flex-column'>
                <div className='badge badge-lg badge-rounded-circle text-bg-primary-subtle mb-4 align-self-start'>
                  <i className='icon-star' aria-hidden='true'></i>
                </div>
                <h2 className='h5 fw-bold mb-2'>Star &amp; spread the word</h2>
                <p className='fs-sm text-gray-700 mb-4 flex-grow-1'>
                  Not in a position to sponsor or subscribe? Starring our GitHub
                  repository and sharing Mockoon with your teammates helps the
                  project grow!
                </p>
                <div className='mt-auto'>
                  <GitHub />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className='py-8 py-lg-10'>
        <Sponsors showLink={false} />
      </section>
    </Layout>
  );
};

export default SponsorUs;
