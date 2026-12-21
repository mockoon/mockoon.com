import matter from 'gray-matter';
import Link from 'next/link';
import Article from '../../components/article';
import Breadcrumb from '../../components/breadcrumb';
import LandingCta from '../../components/landing-cta';
import Meta from '../../components/meta';
import Layout from '../../layout/layout';
import { ArticleData } from '../../models/common.model';
import { buildSlugStaticPaths } from '../../utils/static-builders';

export async function getStaticProps({ params }) {
  const fileContent = await require(
    `../../content/case-studies/${params.slug}.md`
  );
  const parsedContent = matter(fileContent.default);

  return {
    props: {
      slug: `case-studies/${params.slug}`,
      articleData: parsedContent.data,
      articleBody: parsedContent.content
    }
  };
}

export const getStaticPaths = buildSlugStaticPaths('case-studies');

export default function CaseStudy(props: {
  slug: string;
  articleData: ArticleData;
  articleBody: string;
}) {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: props.articleData.title,
    description: props.articleData.meta.description,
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
        structuredData={articleSchema}
      />

      <Breadcrumb
        currentTitle={props.articleData.title}
        parentLink='/case-studies/'
        parentTitle='Case studies'
      />

      <Article
        slug={props.slug}
        path='case-studies'
        articleBody={props.articleBody}
        articleData={props.articleData}
      />

      <div className='container pb-7'>
        <div className='row justify-content-center'>
          <div className='col-12 col-lg-9 text-center pt-4 border-top border-gray-300'>
            <Link
              className='btn btn-outline-white bg-white btn-sm px-4 shadow-sm'
              href='/case-studies/'
            >
              ← Back to case studies
            </Link>
          </div>
        </div>
      </div>

      <LandingCta />
    </Layout>
  );
}
