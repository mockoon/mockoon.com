import { FunctionComponent } from 'react';
import DownloadSection from '../components/download-section';
import Meta from '../components/meta';
import Layout from '../layout/layout';
import { getDesktopLatestVersion } from '../utils/utils';

export async function getStaticProps() {
  return { props: { version: await getDesktopLatestVersion() } };
}

const benefits = [
  {
    title: 'Instant & Local-First',
    description:
      'Spin up mock REST and WebSocket APIs in seconds with an intuitive desktop interface. No account, no cloud, zero latency.',
    icon: 'icon-speed'
  },
  {
    title: 'Realistic Scenarios',
    description:
      'Simulate real-world conditions with dynamic templating, Faker.js data, route rules, callbacks, and custom delays.',
    icon: 'icon-tune'
  },
  {
    title: 'OpenAPI & CLI Ready',
    description:
      'Import and export OpenAPI specifications, version JSON files with Git, and run the exact same mocks anywhere with the CLI.',
    icon: 'icon-sync_alt'
  },
  {
    title: '100% Privacy Friendly',
    description:
      'Your environments stay on your machine. Mockoon works completely offline with no tracking on your mock traffic.',
    icon: 'icon-security'
  }
];

const Download: FunctionComponent<{ version: string }> = function ({
  version
}) {
  const downloadSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Mockoon',
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'Windows, macOS, Linux',
    softwareVersion: version,
    url: 'https://mockoon.com/download/',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'EUR'
    }
  };

  return (
    <Layout footerBanner='newsletter'>
      <Meta
        title='Download Mockoon, the best API mocking tool'
        description='Download Mockoon for Windows, macOS, and Linux. Free, open-source, offline-first API mocking desktop application and CLI.'
        structuredData={downloadSchema}
      />

      <DownloadSection version={version} />

      <section className='py-8 py-md-10 bg-gradient-light-white'>
        <div className='container'>
          <div className='row justify-content-center mb-7'>
            <div className='col-12 col-lg-8 text-center'>
              <h2 className='fw-bold mb-2'>
                Why developers choose Mockoon Desktop
              </h2>
              <p className='text-gray-700 mb-0'>
                Everything you need to design, debug, and share mock APIs
                without friction.
              </p>
            </div>
          </div>

          <div className='row g-4 justify-content-center'>
            {benefits.map((benefit) => (
              <div key={benefit.title} className='col-12 col-md-6 col-xl-3'>
                <div className='card h-100 border shadow-light-lg p-5'>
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
    </Layout>
  );
};

export default Download;
