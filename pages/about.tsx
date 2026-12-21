import Link from 'next/link';
import { FunctionComponent } from 'react';
import Hero from '../components/hero';
import Meta from '../components/meta';
import Layout from '../layout/layout';

export async function getStaticProps() {
  let contributors = [];

  try {
    const res = await fetch(
      'https://api.github.com/repos/mockoon/mockoon/contributors?per_page=100',
      {
        headers: {
          Accept: 'application/vnd.github+json'
        }
      }
    );
    const data = await res.json();

    contributors = data.map((contributor) => {
      return {
        username: contributor.login,
        avatarUrl: contributor.avatar_url
      };
    });

    contributors = contributors.filter(
      (contributor) =>
        contributor.username !== '255kb' &&
        contributor.username !== 'dependabot[bot]'
    );
  } catch (error) {
    console.error(error);
  }

  return {
    props: {
      contributors
    }
  };
}

const About: FunctionComponent<{
  contributors: { username: string; avatarUrl: string }[];
}> = function ({ contributors }) {
  return (
    <Layout footerBanner='download'>
      <Meta
        title="About Mockoon's team"
        description='Mockoon is the fastest and easiest way to create API sandboxes and mock API servers. Free and open-source.'
      />

      <Hero
        title='Meet the <span class="text-primary">team and contributors</span>'
        subtitle='&#8220;We want to craft the best API tools on the market!&#8221;'
      />

      <section className='py-7 py-md-9 border-top border-bottom border-gray-300 bg-gradient-light-white'>
        <div className='container' style={{ maxWidth: '920px' }}>
          <div className='row align-items-center g-5 mb-8'>
            <div className='col-12 col-md-4 text-center'>
              <a
                href='https://github.com/255kb'
                target='_blank'
                rel='noopener'
                className='d-inline-block mb-3'
              >
                <img
                  className='rounded-circle border border-gray-300 shadow-sm'
                  src='/images/about/guillaume.jpg'
                  alt='Guillaume, Mockoon founder and main maintainer'
                  width={96}
                  height={96}
                />
              </a>
              <h3 className='h5 fw-bold text-gray-900 mb-1'>Guillaume</h3>
              <p className='fs-xs text-gray-600 mb-0'>
                Founder &amp; main maintainer
              </p>
            </div>
            <div className='col-12 col-md-8'>
              <h2 className='h3 fw-bold mb-3'>Who are we?</h2>
              <p className='text-gray-700 mb-3'>
                Mockoon is a <strong>free and open-source</strong> API mocking
                tool created in 2017 by{' '}
                <a
                  href='https://github.com/255kb'
                  target='_blank'
                  rel='noopener'
                >
                  Guillaume
                </a>
                , a developer passionate about APIs and crafting dependable
                tools for fellow engineers. Since day one, the goal has been
                clear: make API mocking, sandboxing, and virtualization{' '}
                <strong>simple</strong>, <strong>fast</strong>, and{' '}
                <strong>accessible</strong> to everyone.
              </p>
              <p className='text-gray-700 mb-0'>
                Helped by <strong>dozens of amazing contributors</strong>,
                Guillaume maintains and grows the project with a strong focus on
                simplicity, speed, and developer experience. Today, Mockoon is
                trusted by{' '}
                <strong>thousands of developers and teams worldwide</strong>
                —from solo builders to global enterprises—and has been
                downloaded over <strong>1 million times</strong>.
              </p>
            </div>
          </div>

          {contributors.length > 0 && (
            <div className='pt-7 border-top border-gray-300'>
              <div className='text-center mb-5'>
                <h2 className='h4 fw-bold mb-1'>Community contributors</h2>
                <p className='fs-sm text-gray-700 mb-0'>
                  Thank you to everyone who has contributed code, fixes, and
                  security reports to Mockoon.
                </p>
              </div>
              <div className='d-flex flex-wrap justify-content-center gap-2'>
                {contributors.map((contributor) => (
                  <a
                    key={contributor.username}
                    href={`https://github.com/${contributor.username}`}
                    target='_blank'
                    rel='noopener'
                    title={`@${contributor.username}`}
                  >
                    <img
                      className='rounded-circle border border-gray-300 bg-white'
                      src={contributor.avatarUrl}
                      alt={`Contributor ${contributor.username}`}
                      loading='lazy'
                      width={48}
                      height={48}
                    />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className='py-8 py-md-10'>
        <div className='container' style={{ maxWidth: '920px' }}>
          <div className='text-center mb-6'>
            <h2 className='fw-bold mb-2'>How do we finance Mockoon?</h2>
            <p
              className='text-gray-700 mx-auto mb-0'
              style={{ maxWidth: '720px' }}
            >
              Mockoon is an <strong>independent open-source project</strong>,
              maintained without external funding or venture capital, sustained
              through community sponsorships and Mockoon Pro subscriptions.
            </p>
          </div>

          <div className='row g-4'>
            <div className='col-12 col-md-6'>
              <div className='card h-100 border border-gray-300 bg-white shadow-light-lg p-5 d-flex flex-column'>
                <h3 className='h5 fw-bold mb-2'>Sponsor open-source work</h3>
                <p className='fs-sm text-gray-700 mb-4 flex-grow-1'>
                  Join our{' '}
                  <a
                    href='https://github.com/mockoon/mockoon/blob/main/backers.md'
                    target='_blank'
                    rel='noopener'
                  >
                    community of backers
                  </a>{' '}
                  on GitHub Sponsors to directly fund maintenance, security
                  hardening, and new open-source features.
                </p>
                <a
                  href='https://github.com/sponsors/mockoon'
                  target='_blank'
                  rel='noopener'
                  className='btn btn-outline-white bg-white btn-sm px-4 shadow-sm align-self-start'
                >
                  Sponsor on GitHub{' '}
                  <i className='icon-open ms-1' aria-hidden='true'></i>
                </a>
              </div>
            </div>
            <div className='col-12 col-md-6'>
              <div className='card h-100 border border-primary bg-white shadow-light-lg p-5 d-flex flex-column'>
                <h3 className='h5 fw-bold mb-2'>Subscribe to Mockoon Pro</h3>
                <p className='fs-sm text-gray-700 mb-4 flex-grow-1'>
                  Self-host real-time team collaboration, workspaces, an
                  embedded web app, and remote mock deployments while funding
                  the core open-source tools.
                </p>
                <Link
                  href='/pro/'
                  className='btn btn-primary btn-sm px-4 lift shadow-sm align-self-start'
                >
                  Discover Mockoon Pro →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
