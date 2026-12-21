import { FunctionComponent } from 'react';
import EmailForm from '../components/email-form';
import Hero from '../components/hero';
import Meta from '../components/meta';
import PlansView from '../components/plans';
import SocialProof from '../components/social-proof';
import Layout from '../layout/layout';

const meta = {
  title: 'Mockoon Pro pricing and plans',
  description:
    'Explore Mockoon Pro pricing for self-hosted team deployments, flexible user and mock license pools, and Enterprise managed cloud options.'
};

const pricingSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Mockoon Pro',
  applicationCategory: 'DeveloperApplication',
  operatingSystem: 'Linux (Docker)',
  url: 'https://mockoon.com/pricing/',
  offers: {
    '@type': 'Offer',
    price: '120',
    priceCurrency: 'EUR'
  }
};

const Pricing: FunctionComponent = function () {
  return (
    <Layout footerBanner='contact'>
      <Meta
        title={meta.title}
        description={meta.description}
        structuredData={pricingSchema}
      />

      <Hero
        title='Mockoon Pro <span class="text-primary">pricing</span>'
        subtitle='Collaborate on mock APIs with self-hosted Mockoon Pro, with a managed cloud option for Enterprise customers'
        mainPicture='/images/pro-hero.png'
        mainPictureAlt='Mockoon Pro deployment and collaboration'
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

      <PlansView showTagline={true} />

      <section className='py-8 py-md-10' id='product-updates-subscribe'>
        <div className='container'>
          <div className='row justify-content-center'>
            <div className='col-12 col-lg-7 text-center'>
              <h2 className='fw-bold mb-2'>
                Stay up-to-date with Mockoon Pro feature releases
              </h2>
              <p className='text-gray-700 mb-5'>
                Receive occasional updates when new Mockoon Pro features and
                self-hosting improvements ship.
              </p>
              <div className='mx-auto w-100' style={{ maxWidth: '520px' }}>
                <EmailForm type='update' />
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Pricing;
