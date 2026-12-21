import Link from 'next/link';
import { FunctionComponent } from 'react';
import Hero from '../../components/hero';
import Meta from '../../components/meta';
import Layout from '../../layout/layout';
import { ArticleList } from '../../models/common.model';
import { buildIndexStaticProps } from '../../utils/static-builders';
import { orderArticles } from '../../utils/utils';

const meta = {
  title: "Mockoon's API related articles",
  description:
    'Learn more about APIs, REST API servers, API mocking, HTTP, headers, status codes, methods, proxies and more, with this series of articles and guides'
};

export async function getStaticProps() {
  const staticProps = buildIndexStaticProps(
    require.context('../../content/articles/', false, /\.\/.+\.md$/)
  );

  staticProps.props.articles = orderArticles(staticProps.props.articles);

  return staticProps;
}

const Articles: FunctionComponent<{
  articles: ArticleList;
}> = function (props) {
  const visibleArticles = props.articles.filter(
    (article) => !article.data.hidden
  );

  return (
    <Layout footerBanner='download'>
      <Meta title={meta.title} description={meta.description} />
      <Hero
        title="Mockoon's <span class='text-primary'>API guides &amp; articles</span>"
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
                      href={`/articles/${article.slug}/`}
                      className='d-block border-bottom border-gray-200'
                    >
                      <img
                        src={`/images/articles/${article.data.image}`}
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
                        href={`/articles/${article.slug}/`}
                        className='text-gray-900 text-decoration-none'
                      >
                        {article.data.title}
                      </Link>
                    </h2>
                    <p className='fs-sm text-gray-700 mb-4 flex-grow-1'>
                      {article.data.excerpt}
                    </p>
                    <Link
                      href={`/articles/${article.slug}/`}
                      className='fs-xs fw-semibold text-primary text-decoration-none mt-auto'
                    >
                      Read guide →
                    </Link>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Articles;
