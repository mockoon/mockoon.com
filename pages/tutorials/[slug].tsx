import matter from 'gray-matter';
import Link from 'next/link';
import Article from '../../components/article';
import Breadcrumb from '../../components/breadcrumb';
import Meta from '../../components/meta';
import Layout from '../../layout/layout';
import { ArticleData } from '../../models/common.model';
import {
  buildIndexStaticProps,
  buildSlugStaticPaths
} from '../../utils/static-builders';

type SuggestedTutorial = {
  slug: string;
  title: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
};

export async function getStaticProps({ params }) {
  const tutorialsList = buildIndexStaticProps(
    require.context('../../content/tutorials/', false, /\.\/.+\.md$/)
  );
  // randomize
  const suggestedArticles: SuggestedTutorial[] = tutorialsList.props.articles
    .filter(
      (article) =>
        !article.data.hidden &&
        article.slug !== params.slug &&
        article.data.tags?.includes('mockoon')
    )
    .sort(() => Math.random() - 0.5)
    .slice(0, 3)
    .map((article) => ({
      slug: article.slug,
      title: article.data.title,
      description: article.data.excerpt,
      imageSrc: article.data.image
        ? `/images/tutorials/${article.data.image}`
        : null,
      imageAlt: article.data.imageAlt || article.data.title
    }));
  const fileContent = await require(
    `../../content/tutorials/${params.slug}.md`
  );
  const parsedContent = matter(fileContent.default);

  return {
    props: {
      slug: `tutorials/${params.slug}`,
      articleData: parsedContent.data,
      articleBody: parsedContent.content,
      suggestedArticles
    }
  };
}

export const getStaticPaths = buildSlugStaticPaths('tutorials');

export default function Tutorial(props: {
  slug: string;
  articleData: ArticleData;
  articleBody: string;
  suggestedArticles: SuggestedTutorial[];
}) {
  const hasPrevNext = Boolean(
    props.articleData.previousLink || props.articleData.nextLink
  );

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: props.articleData.title,
    description: props.articleData.meta.description,
    image: props.articleData.image
      ? `https://mockoon.com/images/tutorials/${props.articleData.image}`
      : 'https://mockoon.com/images/og-image.png',
    ...(props.articleData.date
      ? { datePublished: props.articleData.date }
      : {}),
    author: {
      '@type': 'Organization',
      name: 'Mockoon',
      url: 'https://mockoon.com/'
    },
    publisher: {
      '@type': 'Organization',
      name: 'Mockoon',
      logo: {
        '@type': 'ImageObject',
        url: 'https://mockoon.com/images/logo-square-website.png'
      }
    },
    mainEntityOfPage: `https://mockoon.com/${props.slug}/`
  };

  return (
    <Layout footerBanner='download'>
      <Meta
        title={props.articleData.meta.title}
        description={props.articleData.meta.description}
        ogType='article'
        url={`/${props.slug}/`}
        canonicalUrl={props.articleData.canonical}
        image={`tutorials/${props.articleData.image}`}
        structuredData={articleSchema}
      />

      <Breadcrumb
        currentTitle={props.articleData.title}
        parentLink='/tutorials/'
        parentTitle='Tutorials'
      />

      <Article
        slug={props.slug}
        path='tutorials'
        articleBody={props.articleBody}
        articleData={props.articleData}
        displayDate={false}
      />

      {hasPrevNext && (
        <div className='container pb-7'>
          <div className='row justify-content-center'>
            <div className='col-12 col-lg-9 d-flex flex-wrap gap-3 justify-content-between pt-4 border-top border-gray-300'>
              <div>
                {props.articleData.previousLink && (
                  <Link
                    href={`/tutorials/${props.articleData.previousLink}/`}
                    className='btn btn-outline-white bg-white btn-sm px-4 shadow-sm'
                  >
                    ← {props.articleData.previousText}
                  </Link>
                )}
              </div>
              <div>
                {props.articleData.nextLink && (
                  <Link
                    href={`/tutorials/${props.articleData.nextLink}/`}
                    className='btn btn-outline-white bg-white btn-sm px-4 shadow-sm'
                  >
                    {props.articleData.nextText} →
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <section className='py-8 border-top border-bottom border-gray-300 bg-gradient-light-white'>
        <div className='container'>
          <h2 className='h3 fw-bold text-center mb-6'>
            You might also be interested in these tutorials
          </h2>
          <div className='row g-4'>
            {props.suggestedArticles.map((article) => (
              <div key={article.slug} className='col-12 col-md-6 col-lg-4'>
                <article className='card h-100 border border-gray-300 bg-white shadow-light-lg overflow-hidden d-flex flex-column'>
                  {article.imageSrc && (
                    <Link
                      href={`/tutorials/${article.slug}/`}
                      className='d-block border-bottom border-gray-200'
                    >
                      <img
                        src={article.imageSrc}
                        alt={article.imageAlt}
                        loading='lazy'
                        className='w-100'
                        style={{ aspectRatio: '3 / 1', objectFit: 'cover' }}
                      />
                    </Link>
                  )}
                  <div className='p-5 d-flex flex-column flex-grow-1'>
                    <h3 className='h5 fw-bold mb-2'>
                      <Link
                        href={`/tutorials/${article.slug}/`}
                        className='text-gray-900 text-decoration-none'
                      >
                        {article.title}
                      </Link>
                    </h3>
                    {article.description && (
                      <p className='fs-sm text-gray-700 mb-4 flex-grow-1'>
                        {article.description}
                      </p>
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
}
