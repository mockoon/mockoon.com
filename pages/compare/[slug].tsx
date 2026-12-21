import matter from 'gray-matter';
import Link from 'next/link';
import Article from '../../components/article';
import Breadcrumb from '../../components/breadcrumb';
import LandingCta from '../../components/landing-cta';
import Meta from '../../components/meta';
import Layout from '../../layout/layout';
import { ArticleData, ArticleList } from '../../models/common.model';
import {
  buildIndexStaticProps,
  buildSlugStaticPaths
} from '../../utils/static-builders';
import { orderArticles } from '../../utils/utils';

export async function getStaticProps({ params }) {
  const fileContent = await require(`../../content/compare/${params.slug}.md`);
  const parsedContent = matter(fileContent.default);
  const {
    props: { articles }
  } = buildIndexStaticProps(
    require.context('../../content/compare/', false, /\.\/.+\.md$/)
  );

  return {
    props: {
      slug: `compare/${params.slug}`,
      currentSlug: params.slug,
      articleData: parsedContent.data,
      articleBody: parsedContent.content,
      articles: orderArticles(articles)
    }
  };
}

export const getStaticPaths = buildSlugStaticPaths('compare');

export default function ComparisonGuide(props: {
  slug: string;
  currentSlug: string;
  articleData: ArticleData;
  articleBody: string;
  articles: ArticleList;
}) {
  const otherComparisons = props.articles.filter(
    (article) => !article.data.hidden && article.slug !== props.currentSlug
  );

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: props.articleData.title,
    description: props.articleData.meta.description,
    image: props.articleData.image
      ? `https://mockoon.com/images/compare/${props.articleData.image}`
      : 'https://mockoon.com/images/og-image.png',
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
        image={`compare/${props.articleData.image}`}
        structuredData={articleSchema}
      />

      <Breadcrumb
        currentTitle={props.articleData.shortTitle || props.articleData.title}
        parentLink='/compare/'
        parentTitle='Comparisons'
      />

      <Article
        slug={props.slug}
        path='compare'
        articleBody={props.articleBody}
        articleData={props.articleData}
      />

      {otherComparisons.length > 0 && (
        <section className='py-8 border-top border-bottom border-gray-300 bg-gradient-light-white'>
          <div className='container text-center' style={{ maxWidth: '920px' }}>
            <h2 className='h4 fw-bold mb-2'>Compare Mockoon with others</h2>
            <p className='fs-sm text-gray-700 mb-4'>
              Explore side-by-side comparisons between Mockoon and other API
              mocking tools.
            </p>
            <div className='d-flex flex-wrap justify-content-center gap-2'>
              {otherComparisons.map((article) => (
                <Link
                  key={article.slug}
                  href={`/compare/${article.slug}/`}
                  className='btn btn-outline-white bg-white btn-xs px-3 shadow-sm'
                >
                  {article.data.shortTitle || article.data.title}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <LandingCta />
    </Layout>
  );
}
