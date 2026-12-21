import Layout from '../layout/layout';
import AlternatedFeatures from './alternated-features';
import CompanyLogos from './company-logos';
import Hero from './hero';
import LandingCta from './landing-cta';
import Meta from './meta';
import SocialProof from './social-proof';

type IndustrySolutionPageData = {
  metaTitle: string;
  metaDescription: string;
  heroTitle: string;
  heroImage: string;
  heroImageAlt: string;
  industry: string;
  benefits: { title: string; description: string; icon: string }[];
  comparisonTitle: string;
  comparisonDescription: string;
  withoutTitle: string;
  without: string[];
  withTitle: string;
  with: string[];
  features: {
    title: string;
    description: string;
    imgSrc: string;
    imgAlt: string;
  }[];
};

export default function IndustrySolutionPage({
  data
}: {
  data: IndustrySolutionPageData;
}) {
  return (
    <Layout footerBanner='download'>
      <Meta title={data.metaTitle} description={data.metaDescription} />

      <Hero
        title={data.heroTitle}
        subtitle={data.metaDescription}
        mainPicture={data.heroImage}
        mainPictureAlt={data.heroImageAlt}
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
                Why teams choose Mockoon for {data.industry} APIs
              </h2>
              <p className='text-gray-700 mb-0'>
                Deliver reliable software faster without risking live systems or
                waiting on partner environments.
              </p>
            </div>
          </div>

          <div className='row g-4 justify-content-center'>
            {data.benefits.map((benefit) => (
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
              <h2 className='fw-bold mb-2'>{data.comparisonTitle}</h2>
              <p className='text-gray-700 mb-0'>{data.comparisonDescription}</p>
            </div>
          </div>

          <div className='row g-4 align-items-stretch'>
            <div className='col-12 col-lg-6'>
              <div className='card h-100 border border-gray-300 bg-white shadow-sm p-5 p-md-6'>
                <span className='badge rounded-pill text-bg-danger-subtle px-3 py-2 mb-3 align-self-start'>
                  {data.withoutTitle}
                </span>
                <h3 className='h5 fw-bold text-gray-900 mb-4'>
                  Bottlenecks &amp; operational risk
                </h3>
                <ul className='list-unstyled mb-0'>
                  {data.without.map((item, index) => (
                    <li
                      key={item}
                      className={`d-flex align-items-start ${
                        index < data.without.length - 1 ? 'mb-3' : 'mb-0'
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
                  {data.withTitle}
                </span>
                <h3 className='h5 fw-bold text-gray-900 mb-4'>
                  Controlled, repeatable workflows
                </h3>
                <ul className='list-unstyled mb-0'>
                  {data.with.map((item, index) => (
                    <li
                      key={item}
                      className={`d-flex align-items-start ${
                        index < data.with.length - 1 ? 'mb-3' : 'mb-0'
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
                Built for {data.industry} engineering teams
              </h2>
              <p className='text-gray-700 mb-0'>
                Simulate realistic contracts, edge cases, and partner journeys
                locally or across your organization.
              </p>
            </div>
          </div>
          <div className='text-lg-start text-center'>
            <AlternatedFeatures features={data.features} imgSize={[800, 454]} />
          </div>
        </div>
      </section>

      <LandingCta />
    </Layout>
  );
}
