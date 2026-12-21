import { format } from 'date-fns';
import Link from 'next/link';
import { FunctionComponent } from 'react';
import Hero from '../../components/hero';
import Meta from '../../components/meta';
import Tags from '../../components/tags';
import Layout from '../../layout/layout';
import { ArticleList } from '../../models/common.model';
import { buildIndexStaticProps } from '../../utils/static-builders';

const meta = {
  title: "Mockoon's latest news and announcements",
  description:
    "Stay up to date with all Mockoon's news and announcements. Learn how to create free mock REST API servers in no time."
};

export async function getStaticProps() {
  const staticProps = buildIndexStaticProps(
    require.context('../../content/blog/', false, /\.\/.+\.md$/)
  );

  staticProps.props.articles = staticProps.props.articles.sort(
    (firstArticle, secondArticle) =>
      new Date(secondArticle.data.date).getTime() -
      new Date(firstArticle.data.date).getTime()
  );
  return staticProps;
}

const formatDate = (dateString?: string) => {
  if (!dateString) return null;
  const parsed = new Date(dateString);
  return Number.isNaN(parsed.getTime())
    ? dateString
    : format(parsed, 'MMMM d, yyyy');
};

const Blog: FunctionComponent<{
  articles: ArticleList;
}> = function (props) {
  const [featuredArticle, ...otherArticles] = props.articles;

  return (
    <Layout footerBanner='newsletter'>
      <Meta title={meta.title} description={meta.description} />
      <Hero
        title="Mockoon's latest <span class='text-primary'>news and announcements</span>"
        subtitle={meta.description}
      />

      <section className='py-7 py-md-9 border-top border-bottom border-gray-300 bg-gradient-light-white'>
        <div className='container'>
          {featuredArticle && (
            <div className='mb-6'>
              <div className='card border border-gray-300 bg-white shadow-light-lg overflow-hidden'>
                <div className='row g-0 align-items-stretch'>
                  {featuredArticle.data.image && (
                    <div className='col-12 col-lg-6'>
                      <Link
                        href={`/blog/${featuredArticle.slug}/`}
                        className='d-block h-100'
                      >
                        <img
                          src={`/images/blog/${featuredArticle.data.image}`}
                          alt={
                            featuredArticle.data.imageAlt ||
                            featuredArticle.data.title
                          }
                          className='w-100 h-100'
                          style={{ objectFit: 'cover', minHeight: '260px' }}
                        />
                      </Link>
                    </div>
                  )}
                  <div
                    className={`col-12 ${
                      featuredArticle.data.image ? 'col-lg-6' : ''
                    } p-5 p-md-6 d-flex flex-column`}
                  >
                    <div className='d-flex flex-wrap align-items-center gap-2 mb-3'>
                      {featuredArticle.data.date && (
                        <time
                          dateTime={featuredArticle.data.date}
                          className='fs-xs text-gray-600'
                        >
                          {formatDate(featuredArticle.data.date)}
                        </time>
                      )}
                      {featuredArticle.data.tags?.length > 0 && (
                        <div className='d-flex flex-wrap gap-1'>
                          <Tags tags={featuredArticle.data.tags} />
                        </div>
                      )}
                    </div>
                    <h2 className='h3 fw-bold mb-2'>
                      <Link
                        href={`/blog/${featuredArticle.slug}/`}
                        className='text-gray-900 text-decoration-none'
                      >
                        {featuredArticle.data.title}
                      </Link>
                    </h2>
                    <p className='fs-sm text-gray-700 mb-4 flex-grow-1'>
                      {featuredArticle.data.excerpt}
                    </p>
                    <Link
                      href={`/blog/${featuredArticle.slug}/`}
                      className='fs-xs fw-semibold text-primary text-decoration-none mt-auto'
                    >
                      Read article →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className='row g-4'>
            {otherArticles.map((article) => (
              <div key={article.slug} className='col-12 col-md-6 col-lg-4'>
                <article className='card h-100 border border-gray-300 bg-white shadow-light-lg overflow-hidden d-flex flex-column'>
                  {article.data.image && (
                    <Link
                      href={`/blog/${article.slug}/`}
                      className='d-block border-bottom border-gray-200'
                    >
                      <img
                        src={`/images/blog/${article.data.image}`}
                        alt={article.data.imageAlt || article.data.title}
                        loading='lazy'
                        className='w-100'
                        style={{
                          aspectRatio: '3 / 1',
                          objectFit: 'cover'
                        }}
                      />
                    </Link>
                  )}
                  <div className='p-5 d-flex flex-column flex-grow-1'>
                    <div className='d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2'>
                      {article.data.date && (
                        <time
                          dateTime={article.data.date}
                          className='fs-xs text-gray-600'
                        >
                          {formatDate(article.data.date)}
                        </time>
                      )}
                    </div>
                    <h2 className='h5 fw-bold mb-2'>
                      <Link
                        href={`/blog/${article.slug}/`}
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
                      href={`/blog/${article.slug}/`}
                      className='fs-xs fw-semibold text-primary text-decoration-none mt-auto'
                    >
                      Read article →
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

export default Blog;
