import Link from 'next/link';
import { FunctionComponent } from 'react';
import Hero from '../../components/hero';
import LandingCta from '../../components/landing-cta';
import Meta from '../../components/meta';
import Layout from '../../layout/layout';
import { ArticleList } from '../../models/common.model';
import { buildIndexStaticProps } from '../../utils/static-builders';
import { orderArticles } from '../../utils/utils';

const meta = {
  title: 'How does Mockoon compare to ...?',
  description:
    'Compare Mockoon desktop, CLI, and Pro with other API mocking tools: features, self-hosting, managed deployments, and more.'
};

export async function getStaticProps() {
  const staticProps = buildIndexStaticProps(
    require.context('../../content/compare/', false, /\.\/.+\.md$/)
  );

  staticProps.props.articles = orderArticles(staticProps.props.articles);

  return staticProps;
}

const Comparisons: FunctionComponent<{
  articles: ArticleList;
}> = function (props) {
  const visibleArticles = props.articles.filter(
    (article) => !article.data.hidden
  );

  return (
    <Layout footerBanner='download'>
      <Meta title={meta.title} description={meta.description} />
      <Hero
        title="How does <span class='text-primary'>Mockoon</span> compare?"
        subtitle={meta.description}
      />

      <section className='py-7 py-md-9 border-top border-bottom border-gray-300 bg-gradient-light-white'>
        <div className='container'>
          <div className='row g-4'>
            {visibleArticles.map((article) => (
              <div key={article.slug} className='col-12 col-md-6 col-lg-4'>
                <article className='card h-100 border border-gray-300 bg-white shadow-light-lg overflow-hidden d-flex flex-column'>
                  {article.data.image && (
                    <Link
                      href={`/compare/${article.slug}/`}
                      className='d-block border-bottom border-gray-200'
                    >
                      <img
                        src={`/images/compare/${article.data.image}`}
                        alt={article.data.imageAlt || article.data.title}
                        loading='lazy'
                        className='w-100'
                        style={{ aspectRatio: '3 / 1', objectFit: 'cover' }}
                      />
                    </Link>
                  )}
                  <div className='p-5 d-flex flex-column flex-grow-1'>
                    <h2 className='h5 fw-bold mb-2'>
                      <Link
                        href={`/compare/${article.slug}/`}
                        className='text-gray-900 text-decoration-none'
                      >
                        {article.data.shortTitle || article.data.title}
                      </Link>
                    </h2>
                    <p className='fs-sm text-gray-700 mb-4 flex-grow-1'>
                      {article.data.excerpt}
                    </p>
                    <Link
                      href={`/compare/${article.slug}/`}
                      className='fs-xs fw-semibold text-primary text-decoration-none mt-auto'
                    >
                      Read comparison →
                    </Link>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      <LandingCta />
    </Layout>
  );
};

export default Comparisons;
