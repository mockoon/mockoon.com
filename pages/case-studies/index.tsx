import Link from 'next/link';
import Hero from '../../components/hero';
import LandingCta from '../../components/landing-cta';
import Meta from '../../components/meta';
import Layout from '../../layout/layout';
import { ArticleList } from '../../models/common.model';
import { buildIndexStaticProps } from '../../utils/static-builders';
import { orderArticles } from '../../utils/utils';

const meta = {
  title: "Mockoon's users case studies",
  description:
    "Discover how Mockoon's users improve their API design and development workflows with our fast and easy to use API tooling."
};

export async function getStaticProps() {
  const staticProps = buildIndexStaticProps(
    require.context('../../content/case-studies/', false, /\.\/.+\.md$/)
  );

  staticProps.props.articles = orderArticles(staticProps.props.articles);

  return staticProps;
}

export default function CaseStudies(props: { articles: ArticleList }) {
  return (
    <Layout footerBanner='download'>
      <Meta title={meta.title} description={meta.description} />
      <Hero
        title="Mockoon's <span class='text-primary'>case studies</span>"
        subtitle={meta.description}
      />

      <section className='py-7 py-md-9 border-top border-bottom border-gray-300 bg-gradient-light-white'>
        <div className='container' style={{ maxWidth: '980px' }}>
          <div className='row g-4 justify-content-center'>
            {props.articles.map((article) => (
              <div key={article.slug} className='col-12 col-md-6'>
                <article className='card h-100 border border-gray-300 bg-white shadow-light-lg p-5 p-md-6 d-flex flex-column'>
                  <div className='d-flex align-items-center justify-content-between gap-3 mb-4'>
                    {article.data.image && (
                      <Link href={`/case-studies/${article.slug}/`}>
                        <img
                          src={`/images/external/${article.data.image}`}
                          alt={article.data.imageAlt || article.data.title}
                          style={{ height: '30px', width: 'auto' }}
                        />
                      </Link>
                    )}
                    {article.data.header?.industry && (
                      <span className='badge rounded-pill text-bg-gray-200'>
                        {article.data.header.industry}
                      </span>
                    )}
                  </div>
                  <h2 className='h4 fw-bold mb-2'>
                    <Link
                      href={`/case-studies/${article.slug}/`}
                      className='text-gray-900 text-decoration-none'
                    >
                      {article.data.title}
                    </Link>
                  </h2>
                  <p className='fs-sm text-gray-700 mb-4 flex-grow-1'>
                    {article.data.excerpt}
                  </p>
                  {article.data.header && (
                    <div className='d-flex flex-wrap gap-4 pt-3 mb-4 border-top border-gray-200 fs-xs text-gray-600'>
                      {article.data.header.employees && (
                        <span>
                          <strong className='text-gray-800'>Team size:</strong>{' '}
                          {article.data.header.employees}
                        </span>
                      )}
                      {article.data.header.linkAnchor && (
                        <span>
                          <strong className='text-gray-800'>Company:</strong>{' '}
                          {article.data.header.linkAnchor}
                        </span>
                      )}
                    </div>
                  )}
                  <Link
                    href={`/case-studies/${article.slug}/`}
                    className='fs-xs fw-semibold text-primary text-decoration-none mt-auto'
                  >
                    Read case study →
                  </Link>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      <LandingCta />
    </Layout>
  );
}
