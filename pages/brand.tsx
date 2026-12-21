import { FunctionComponent } from 'react';
import Hero from '../components/hero';
import Meta from '../components/meta';
import Layout from '../layout/layout';

const logoAssets = [
  {
    title: 'Mockoon eyes logo (light backgrounds)',
    imageSrc: '/images/logo-eyes.svg',
    imageAlt: 'Mockoon eyes logo for light backgrounds',
    darkPreview: false,
    svgHref: 'https://mockoon.com/images/logo-eyes.svg?download=true',
    pngHref: 'https://mockoon.com/images/logo-eyes.png?download=true'
  },
  {
    title: 'Mockoon full logo (light backgrounds)',
    imageSrc: '/images/logo.svg',
    imageAlt: 'Mockoon full logo for light backgrounds',
    darkPreview: false,
    svgHref: 'https://mockoon.com/images/logo-text.svg?download=true',
    pngHref: 'https://mockoon.com/images/logo-text.png?download=true'
  },
  {
    title: 'Mockoon eyes logo (dark backgrounds)',
    imageSrc: '/images/logo-eyes-sticker.svg',
    imageAlt: 'Mockoon eyes logo for dark backgrounds',
    darkPreview: true,
    svgHref: 'https://mockoon.com/images/logo-eyes-sticker.svg?download=true',
    pngHref: 'https://mockoon.com/images/logo-eyes-sticker.png?download=true'
  },
  {
    title: 'Mockoon full logo (dark backgrounds)',
    imageSrc: '/images/logo-text-sticker.svg',
    imageAlt: 'Mockoon full logo for dark backgrounds',
    darkPreview: true,
    svgHref: 'https://mockoon.com/images/logo-text-sticker.svg?download=true',
    pngHref: 'https://mockoon.com/images/logo-text-sticker.png?download=true'
  }
];

const dos = [
  'Use the logos above to link to Mockoon',
  'Use the logos above to indicate that your project integrates with Mockoon',
  'Use the logos above in an article or blog post about Mockoon',
  'Use the logos less prominently than your company or brand logo'
];

const donts = [
  'Use Mockoon logos in a way that implies partnership, sponsorship, or endorsement',
  'Use Mockoon logos in a way that confuses Mockoon with another brand',
  "Use Mockoon logos as part of your own product, business, or service's name",
  'Alter the logos in any way, or combine them with any other logos, symbols, or icons'
];

const Brand: FunctionComponent = function () {
  return (
    <Layout footerBanner='newsletter'>
      <Meta
        title='Mockoon logo and usage'
        description='We have created a set of logos and guidelines to help you refer to the Mockoon brand in your projects and websites'
        ogType='article'
      />

      <Hero
        title='Mockoon <span class="text-primary">logo and usage</span>'
        subtitle='Please follow these guidelines when using Mockoon logos and brand.'
      />

      <section className='py-7 py-md-9 border-top border-bottom border-gray-300 bg-gradient-light-white'>
        <div className='container' style={{ maxWidth: '920px' }}>
          <div className='row g-4'>
            {logoAssets.map((asset) => (
              <div key={asset.title} className='col-12 col-md-6'>
                <div className='card h-100 border border-gray-300 bg-white shadow-light-lg overflow-hidden d-flex flex-column'>
                  <div
                    className={`d-flex align-items-center justify-content-center p-6 border-bottom border-gray-200 ${
                      asset.darkPreview ? 'bg-dark' : 'bg-white'
                    }`}
                    style={{ minHeight: '180px' }}
                  >
                    <img
                      src={asset.imageSrc}
                      alt={asset.imageAlt}
                      style={{ maxHeight: '72px', maxWidth: '80%' }}
                    />
                  </div>
                  <div className='p-5 d-flex flex-column flex-grow-1'>
                    <h2 className='h5 fw-bold text-gray-900 mb-4'>
                      {asset.title}
                    </h2>
                    <div className='d-flex gap-2 mt-auto'>
                      <a
                        href={asset.svgHref}
                        className='btn btn-outline-white bg-white btn-xs px-3 shadow-sm'
                      >
                        <i
                          className='icon-file_download me-1'
                          aria-hidden='true'
                        ></i>
                        SVG
                      </a>
                      <a
                        href={asset.pngHref}
                        className='btn btn-outline-white bg-white btn-xs px-3 shadow-sm'
                      >
                        <i
                          className='icon-file_download me-1'
                          aria-hidden='true'
                        ></i>
                        PNG
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className='py-8 py-md-10 border-bottom border-gray-300'>
        <div className='container' style={{ maxWidth: '920px' }}>
          <div className='row g-4 align-items-stretch'>
            <div className='col-12 col-md-6'>
              <div className='card h-100 border border-primary bg-white shadow-light-lg p-5 p-md-6'>
                <h2 className='h4 fw-bold text-gray-900 mb-4'>Dos</h2>
                <ul className='list-unstyled mb-0'>
                  {dos.map((item, index) => (
                    <li
                      key={item}
                      className={`d-flex align-items-start ${
                        index < dos.length - 1 ? 'mb-3' : 'mb-0'
                      }`}
                    >
                      <div className='badge badge-rounded-circle text-bg-success-subtle mt-1 me-3 flex-shrink-0'>
                        <i className='icon-check' aria-hidden='true'></i>
                      </div>
                      <span className='fs-sm text-gray-800'>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className='col-12 col-md-6'>
              <div className='card h-100 border border-gray-300 bg-white shadow-sm p-5 p-md-6'>
                <h2 className='h4 fw-bold text-gray-900 mb-4'>Don'ts</h2>
                <ul className='list-unstyled mb-0'>
                  {donts.map((item, index) => (
                    <li
                      key={item}
                      className={`d-flex align-items-start ${
                        index < donts.length - 1 ? 'mb-3' : 'mb-0'
                      }`}
                    >
                      <div className='badge badge-rounded-circle text-bg-danger-subtle mt-1 me-3 flex-shrink-0'>
                        <i className='icon-clear' aria-hidden='true'></i>
                      </div>
                      <span className='fs-sm text-gray-700'>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className='py-7'>
        <div className='container' style={{ maxWidth: '760px' }}>
          <p className='fs-sm text-center text-gray-600 mb-0'>
            Mockoon is a registered EU trademark under the number 018918009. If
            you have any questions about the usage of the Mockoon brand or
            logos, please contact us at{' '}
            <a href='mailto:team@mockoon.com'>team@mockoon.com</a>.
          </p>
        </div>
      </section>
    </Layout>
  );
};

export default Brand;
