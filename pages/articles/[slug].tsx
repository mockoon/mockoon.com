import matter from 'gray-matter';
import Link from 'next/link';
import { Fragment } from 'react';
import Article from '../../components/article';
import Breadcrumb from '../../components/breadcrumb';
import Meta from '../../components/meta';
import Layout from '../../layout/layout';
import { ArticleData } from '../../models/common.model';
import { buildSlugStaticPaths } from '../../utils/static-builders';

export async function getStaticProps({ params }) {
  const fileContent = await require(`../../content/articles/${params.slug}.md`);
  const parsedContent = matter(fileContent.default);

  return {
    props: {
      slug: `articles/${params.slug}`,
      articleData: parsedContent.data,
      articleBody: parsedContent.content
    }
  };
}

export const getStaticPaths = buildSlugStaticPaths('articles');

export default function ArticlePage(props: {
  slug: string;
  articleData: ArticleData;
  articleBody: string;
}) {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: props.articleData.title,
    description: props.articleData.meta.description,
    image: props.articleData.image
      ? `https://mockoon.com/images/articles/${props.articleData.image}`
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
        image={`articles/${props.articleData.image}`}
        structuredData={articleSchema}
      />

      <Breadcrumb
        currentTitle={props.articleData.title}
        parentLink='/articles/'
        parentTitle='Articles'
      />

      <Article
        slug={props.slug}
        path='articles'
        articleBody={props.articleBody}
        articleData={props.articleData}
      />
      <div className='container pb-8'>
        <div className='row justify-content-center'>
          <div
            className={`col-12 col-lg-9 d-flex flex-wrap gap-3 pt-4 border-top border-gray-300 ${
              props.articleData.nextLink || props.articleData.previousLink
                ? 'justify-content-between'
                : 'justify-content-center'
            }`}
          >
            {!props.articleData.nextLink && !props.articleData.previousLink && (
              <Link
                href='/articles/'
                className='btn btn-outline-white bg-white btn-sm px-4 shadow-sm'
              >
                ← Back to the list of articles
              </Link>
            )}
            {(props.articleData.previousLink || props.articleData.nextLink) && (
              <Fragment>
                <div>
                  {props.articleData.previousLink && (
                    <Link
                      href={`/articles/${props.articleData.previousLink}/`}
                      className='btn btn-outline-white bg-white btn-sm px-4 shadow-sm'
                    >
                      ← {props.articleData.previousText}
                    </Link>
                  )}
                </div>
                <div>
                  {props.articleData.nextLink && (
                    <Link
                      href={`/articles/${props.articleData.nextLink}/`}
                      className='btn btn-outline-white bg-white btn-sm px-4 shadow-sm'
                    >
                      {props.articleData.nextText} →
                    </Link>
                  )}
                </div>
              </Fragment>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
