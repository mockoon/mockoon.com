import Link from 'next/link';
import { FunctionComponent } from 'react';
import Hero from '../../components/hero';
import Meta from '../../components/meta';
import Tags from '../../components/tags';
import Layout from '../../layout/layout';
import { ArticleList } from '../../models/common.model';
import { buildIndexStaticProps } from '../../utils/static-builders';
import { orderArticles } from '../../utils/utils';

const meta = {
  title: "Learn with Mockoon's tutorials",
  description:
    'Learn how to get started with Mockoon and create mock APIs for your favorite languages and frameworks'
};

export async function getStaticProps() {
  const staticProps = buildIndexStaticProps(
    require.context('../../content/tutorials/', false, /\.\/.+\.md$/)
  );

  staticProps.props.articles = orderArticles(staticProps.props.articles);

  return staticProps;
}

const Tutorials: FunctionComponent<{
  articles: ArticleList;
}> = function (props) {
  const visibleArticles = props.articles.filter(
    (article) => !article.data.hidden
  );

  return (
    <Layout footerBanner='download'>
      <Meta title={meta.title} description={meta.description} />
      <Hero
        title="Learn with Mockoon's <span class='text-primary'>tutorials</span>"
        subtitle={meta.description}
      />

      <section className='py-7 py-md-9 border-top border-bottom border-gray-300 bg-gradient-light-white'>
        <div className='container'>
          <div className='card border border-gray-300 bg-white shadow-sm px-4 py-4 px-md-5 mb-6'>
            <div className='row align-items-center g-3'>
              <div className='col-12 col-md-8'>
                <div className='d-flex align-items-center gap-2 mb-1'>
                  <i className='icon-youtube fs-4' aria-hidden='true'></i>
                  <span className='fw-bold text-gray-900'>
                    Prefer watching video guides?
                  </span>
                </div>
                <p className='fs-sm text-gray-700 mb-0'>
                  Browse our step-by-step video tutorials covering installation,
                  rules, templating, proxy mode, and the CLI.
                </p>
              </div>
              <div className='col-12 col-md-4 text-md-end'>
                <Link
                  href='/video-tutorials/'
                  className='btn btn-outline-white bg-white btn-sm px-4 shadow-sm'
                >
                  Watch video tutorials →
                </Link>
              </div>
            </div>
          </div>

          <div className='row g-4'>
            {visibleArticles.map((article) => (
              <div key={article.slug} className='col-12 col-md-6 col-lg-4'>
                <article className='card h-100 border border-gray-300 bg-white shadow-light-lg overflow-hidden d-flex flex-column'>
                  {article.data.image && (
                    <Link
                      href={`/tutorials/${article.slug}/`}
                      className='d-block border-bottom border-gray-200'
                    >
                      <img
                        src={`/images/tutorials/${article.data.image}`}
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
                        href={`/tutorials/${article.slug}/`}
                        className='text-gray-900 text-decoration-none'
                      >
                        {article.data.title}
                      </Link>
                    </h2>
                    <p className='fs-sm text-gray-700 mb-4 flex-grow-1'>
                      {article.data.excerpt}
                    </p>
                    {article.data.tags?.length > 0 && (
                      <div className='mb-3'>
                        <Tags tags={article.data.tags} />
                      </div>
                    )}
                    <Link
                      href={`/tutorials/${article.slug}/`}
                      className='fs-xs fw-semibold text-primary text-decoration-none mt-auto'
                    >
                      Read tutorial →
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

export default Tutorials;
