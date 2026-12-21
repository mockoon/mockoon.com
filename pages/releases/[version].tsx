import { sync } from 'glob';
import matter from 'gray-matter';
import Link from 'next/link';
import Hero from '../../components/hero';
import Markdown from '../../components/markdown';
import Meta from '../../components/meta';
import Layout from '../../layout/layout';
import { ArticleData } from '../../models/common.model';
import { sortPathBySemver } from '../../utils/utils';

export function getStaticPaths() {
  const releasesPaths = sync(`./content/releases/*.md`);
  const paths = releasesPaths.map((path) => {
    const pathParts = path.replaceAll('\\', '/').split('/');

    return {
      params: {
        version: pathParts[pathParts.length - 1].slice(0, -3)
      }
    };
  });

  return {
    paths,
    fallback: false
  };
}

export async function getStaticProps({
  params
}: {
  params: {
    version: string;
  };
}) {
  const files = require.context('../../content/releases/', true, /\.\/.+\.md$/);
  const releasePaths = files.keys().sort(sortPathBySemver);

  const fileContent = await require(
    `../../content/releases/${params.version}.md`
  );
  const release = matter(fileContent.default);

  let releases = releasePaths.map((releasePath, releasePathIndex) => {
    const pathparts = releasePath.split('/');

    return pathparts[pathparts.length - 1].slice(0, -3);
  });

  return {
    props: {
      releases,
      version: params.version,
      release: release.content,
      releaseData: release.data
    }
  };
}

export default function Release(props: {
  releases: string[];
  version: string;
  release: string;
  releaseData: ArticleData;
}) {
  const releaseSchema = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: props.releaseData.meta.title,
    description: props.releaseData.meta.description,
    ...(props.releaseData.date
      ? { datePublished: props.releaseData.date }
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
    mainEntityOfPage: `https://mockoon.com/releases/${props.version}/`
  };

  return (
    <Layout footerBanner='newsletter'>
      <Meta
        title={props.releaseData.meta.title}
        description={props.releaseData.meta.description}
        ogType='article'
        url={`/releases/${props.version}/`}
        structuredData={releaseSchema}
      />

      <Hero
        title={props.releaseData.meta.title}
        subtitle={`Released on <time datetime="${props.releaseData.date}">${props.releaseData.date}</time>`}
      />

      <section className='py-7 py-lg-9 border-top border-gray-300'>
        <div className='container'>
          <div className='row justify-content-center gx-lg-9 gy-6'>
            <div className='col-12 col-lg-3'>
              <aside className='sticky-top pt-lg-2'>
                <div className='card border border-gray-300 bg-white shadow-sm p-4'>
                  <h6 className='fw-bold text-uppercase fs-xs text-gray-600 mb-3'>
                    Versions
                  </h6>
                  <ul
                    className='card-list list mb-0 pe-2'
                    style={{ maxHeight: '60vh', overflowY: 'auto' }}
                  >
                    {props.releases.map((release, releaseIndex) => {
                      const isActive = release === props.version;

                      return (
                        <li
                          key={`app${releaseIndex}`}
                          className={`list-item py-1 d-flex align-items-center justify-content-between ${
                            isActive ? 'active fw-bold' : ''
                          }`}
                        >
                          <Link
                            href={`/releases/${release}/`}
                            className='list-link'
                          >
                            v{release}
                          </Link>
                          {releaseIndex === 0 && (
                            <span className='badge rounded-pill text-bg-primary-subtle'>
                              Latest
                            </span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                  <div className='pt-3 mt-3 border-top border-gray-200 fs-xs'>
                    <Link
                      href='/old-releases/desktop/'
                      className='text-gray-600 text-decoration-none'
                    >
                      <i className='icon-history me-1' aria-hidden='true'></i>
                      Legacy releases (&lt; v3.0.0)
                    </Link>
                  </div>
                </div>
              </aside>
            </div>
            <div className='col-12 col-lg-8'>
              <Markdown body={props.release} />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
