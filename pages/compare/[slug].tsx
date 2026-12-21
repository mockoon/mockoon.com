import matter from 'gray-matter';
import Head from 'next/head';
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

  return (
    <Layout footerBanner='download'>
      {props.articleData.canonical && (
        <Head>
          <link rel='canonical' href={`${props.articleData.canonical}/`} />
        </Head>
      )}
      <Meta
        title={props.articleData.meta.title}
        description={props.articleData.meta.description}
        ogType='article'
        url={`/${props.slug}/`}
        image={`compare/${props.articleData.image}`}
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
