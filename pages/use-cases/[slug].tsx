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
  const fileContent = await require(
    `../../content/use-cases/${params.slug}.md`
  );
  const parsedContent = matter(fileContent.default);

  return {
    props: {
      slug: `use-cases/${params.slug}`,
      articleData: parsedContent.data,
      articleBody: parsedContent.content
    }
  };
}

export const getStaticPaths = buildSlugStaticPaths('use-cases');

export default function (props: {
  slug: string;
  articleData: ArticleData;
  articleBody: string;
}) {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: props.articleData.title,
    description: props.articleData.meta.description,
    image: props.articleData.image
      ? `https://mockoon.com/images/use-cases/${props.articleData.image}`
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
        image={`use-cases/${props.articleData.image}`}
        structuredData={articleSchema}
      />

      <Breadcrumb
        currentTitle={props.articleData.title}
        parentLink='/use-cases/'
        parentTitle='Use cases'
      />

      <Article
        slug={props.slug}
        path='use-cases'
        articleBody={props.articleBody}
        articleData={props.articleData}
      />
      <div className='container'>
        <section className='row pt-3 pb-8'>
          <div
            className={`col d-flex ${
              props.articleData.nextLink && props.articleData.previousLink
                ? 'justify-content-between'
                : 'justify-content-center'
            }`}
          >
            {!props.articleData.nextLink && !props.articleData.previousLink && (
              <Link
                href='/use-cases/'
                className='btn btn-sm btn-secondary-subtle'
              >
                ⬅ Back to the list of use cases
              </Link>
            )}
            {(props.articleData.previousLink || props.articleData.nextLink) && (
              <Fragment>
                {props.articleData.previousLink && (
                  <Link
                    href={`/use-cases/${
                      props.articleData.previousLink
                        ? props.articleData.previousLink + '/'
                        : ''
                    }`}
                    className='btn btn-sm btn-secondary-subtle'
                  >
                    ⬅{props.articleData.previousText}
                  </Link>
                )}
                {props.articleData.nextLink && (
                  <Link
                    href={`/use-cases/${
                      props.articleData.nextLink
                        ? props.articleData.nextLink + '/'
                        : ''
                    }`}
                    className='btn btn-sm btn-secondary-subtle'
                  >
                    {props.articleData.nextText}➡
                  </Link>
                )}
              </Fragment>
            )}
          </div>
        </section>
      </div>
    </Layout>
  );
}
