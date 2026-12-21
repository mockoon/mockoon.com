import { format } from 'date-fns';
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

type SuggestedArticle = {
  slug: string;
  title: string;
  description?: string;
  date?: string;
  imageSrc?: string;
  imageAlt?: string;
};

export async function getStaticProps({ params }) {
  const blogList = buildIndexStaticProps(
    require.context('../../content/blog/', false, /\.\/.+\.md$/)
  );
  const suggestedArticles: SuggestedArticle[] = blogList.props.articles
    .sort(
      (firstArticle, secondArticle) =>
        new Date(secondArticle.data.date).getTime() -
        new Date(firstArticle.data.date).getTime()
    )
    .filter((article) => article.slug !== params.slug)
    .slice(0, 3)
    .map((article) => ({
      slug: article.slug,
      title: article.data.title,
      description: article.data.excerpt,
      date: article.data.date ?? null,
      imageSrc: article.data.image
        ? `/images/blog/${article.data.image}`
        : null,
      imageAlt: article.data.imageAlt || article.data.title
    }));

  const fileContent = await require(`../../content/blog/${params.slug}.md`);
  const parsedContent = matter(fileContent.default);

  // replace #xxx links
  parsedContent.content = parsedContent.content.replace(
    /Issue #([0-9]+)/gi,
    '[Issue #$1](https://github.com/mockoon/mockoon/issues/$1)'
  );

  // replace mockoon/cli#xxx or cli/#xxx links
  parsedContent.content = parsedContent.content.replace(
    /Issue ((mockoon\/)?(commons|cli)#([0-9]+))/gi,
    '[Issue #$4](https://github.com/mockoon/$3/issues/$4)'
  );

  return {
    props: {
      slug: `blog/${params.slug}`,
      articleData: parsedContent.data,
      articleBody: parsedContent.content,
      suggestedArticles
    }
  };
}

export const getStaticPaths = buildSlugStaticPaths('blog');

const formatDate = (dateString?: string) => {
  if (!dateString) return null;
  const parsed = new Date(dateString);
  return Number.isNaN(parsed.getTime())
    ? dateString
    : format(parsed, 'MMMM d, yyyy');
};

export default function BlogArticle(props: {
  slug: string;
  articleData: ArticleData;
  articleBody: string;
  suggestedArticles: SuggestedArticle[];
}) {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: props.articleData.title,
    description: props.articleData.meta.description,
    image: props.articleData.image
      ? `https://mockoon.com/images/blog/${props.articleData.image}`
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
    <Layout footerBanner='newsletter'>
      <Meta
        title={props.articleData.meta.title}
        description={props.articleData.meta.description}
        ogType='article'
        url={`/${props.slug}/`}
        canonicalUrl={props.articleData.canonical}
        image={`blog/${props.articleData.image}`}
        structuredData={articleSchema}
      />
      <Breadcrumb
        currentTitle={props.articleData.title}
        parentLink='/blog/'
        parentTitle='Blog'
      />
      <Article
        slug={props.slug}
        path='blog'
        articleBody={props.articleBody}
        articleData={props.articleData}
        tags={props.articleData.tags}
        author={props.articleData.author}
      />
      <section className='py-8 border-top border-bottom border-gray-300 bg-gradient-light-white'>
        <div className='container'>
          <h2 className='h3 fw-bold text-center mb-6'>
            You might also be interested in
          </h2>
          <div className='row g-4'>
            {props.suggestedArticles.map((article) => (
              <div key={article.slug} className='col-12 col-md-6 col-lg-4'>
                <article className='card h-100 border border-gray-300 bg-white shadow-light-lg overflow-hidden d-flex flex-column'>
                  {article.imageSrc && (
                    <Link
                      href={`/blog/${article.slug}/`}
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
                    {article.date && (
                      <time
                        dateTime={article.date}
                        className='fs-xs text-gray-600 mb-2'
                      >
                        {formatDate(article.date)}
                      </time>
                    )}
                    <h3 className='h5 fw-bold mb-2'>
                      <Link
                        href={`/blog/${article.slug}/`}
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
}
