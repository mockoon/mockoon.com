import matter from 'gray-matter';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { ChangeEvent, useEffect, useState } from 'react';
import { rsort as semverSort } from 'semver';
import Markdown from '../../../components/markdown';
import Meta from '../../../components/meta';
import Layout from '../../../layout/layout';
import {
  DocsNavCategory,
  DocsNavData,
  DocsNavItem,
  DocsTopicData
} from '../../../models/docs.model';
import { getDesktopLatestVersion, sortByOrder } from '../../../utils/utils';

/**
 * Browse the ./content/pro-docs/... folder and list all the topics.
 * Content files name must follow this pattern:
 * {version}/{category}/{topic}.md
 *
 * Category depth cannot be higher than 1.
 *
 */
export async function getStaticPaths() {
  const paths = ((files) => {
    const keys = files.keys();

    return keys.map((key) => {
      const pathParts = key.split('/');
      return {
        params: {
          slug: [
            // create slug from the path parts (version / path / file name (-ext))
            ...pathParts.slice(1).map((part, partIndex, parts) => {
              if (partIndex === parts.length - 1) {
                return part.split('.')[0];
              }
              return part;
            })
          ]
        }
      };
    });
  })(require.context('../../../content/pro-docs/', true, /\.\/.+\.md$/));

  return {
    paths,
    fallback: false
  };
}

export async function getStaticProps({ params }) {
  const slugVersion = params.slug[0];

  // get all documentation file list
  const docsData = ((files) => {
    const filePaths = files.keys();
    const fileContents: any[] = filePaths.map(files);
    const versions = new Set<string>();
    const topicList: {
      slug: string;
      data: DocsTopicData;
      categoryName: string;
    }[] = [];

    const latestTopics = new Set<string>();

    filePaths.forEach((filePath, index) => {
      const pathParts = filePath.split('/');
      const version = pathParts[1];

      versions.add(version);

      const normalizedTopicPath = pathParts
        .slice(2)
        .map((part, partIndex, parts) =>
          partIndex === parts.length - 1 ? part.split('.')[0] : part
        )
        .join('/');

      if (version === 'latest') {
        latestTopics.add(normalizedTopicPath);
      }

      // only push topic from the current slug version in the list
      if (version === slugVersion) {
        // we remove both /pro-docs and version from the current slug
        const topicPath = normalizedTopicPath.split('/');

        const fileContent = fileContents[index];
        const parsedContent = matter(fileContent.default);
        topicList.push({
          slug: `${slugVersion}/${topicPath.join('/')}`,
          data: parsedContent.data as DocsTopicData,
          categoryName: topicPath.length === 2 ? topicPath[0] : null
        });
      }
    });

    return {
      versions: Array.from(versions),
      latestTopics: Array.from(latestTopics),
      list: topicList
    };
  })(require.context('../../../content/pro-docs', true, /\.\/.+\.md$/));

  const fileContent = await require(
    `../../../content/pro-docs/${params.slug.join('/')}.md`
  );
  const parsedContent = matter(fileContent.default);

  const navItems = docsData.list
    .reduce((navItems: DocsNavData, topic) => {
      const newItem: DocsNavItem = {
        type: 'topic',
        title: topic.data.title,
        order: topic.data.order || 1000,
        slug: `/pro/docs/${topic.slug}`
      };

      if (topic.categoryName) {
        const existingCategoryIndex = navItems.findIndex(
          (navItem) =>
            navItem.type === 'category' &&
            navItem.categoryName === topic.categoryName
        );

        if (existingCategoryIndex !== -1) {
          (navItems[existingCategoryIndex] as DocsNavCategory).items.push(
            newItem
          );
          (navItems[existingCategoryIndex] as DocsNavCategory).items.sort(
            sortByOrder
          );
        } else {
          navItems.push({
            type: 'category',
            title: topic.categoryName.replace(/\-/g, ' '),
            categoryName: topic.categoryName,
            order: topic.data.order,
            items: [newItem]
          });
        }
      } else {
        navItems.push(newItem);
      }

      return navItems;
    }, [])
    .sort(sortByOrder);

  const currentTopicPath = params.slug.slice(1).join('/');
  const canonicalSlug = docsData.latestTopics.includes(currentTopicPath)
    ? `/pro/docs/latest/${currentTopicPath}/`
    : `/pro/docs/${params.slug.join('/')}/`;

  return {
    props: {
      latestVersion: await getDesktopLatestVersion(),
      slug: `pro/docs/${params.slug.join('/')}`,
      isLatest: slugVersion === 'latest',
      canonicalSlug,
      navItems,
      versions: docsData.versions,
      topicData: parsedContent.data,
      topicBody: parsedContent.content
    }
  };
}

export default function ProDocs(props: {
  latestVersion: string;
  slug: string;
  isLatest: boolean;
  canonicalSlug: string;
  navItems: DocsNavData;
  topicData: DocsTopicData;
  topicBody: string;
  versions: string[];
}) {
  const router = useRouter();
  const currentVersion = props.slug.split('/')[2];
  const [selectedVersion, setSelectedVersion] = useState(currentVersion);

  useEffect(() => {
    setSelectedVersion(currentVersion);
  }, [currentVersion]);

  const sortedVersions = semverSort(
    props.versions.filter((version) => version !== 'latest')
  );
  sortedVersions.unshift('latest');
  const versionsMenu = sortedVersions.map((version: string) => {
    let label = version;
    if (version === 'latest') {
      label = `v${props.latestVersion} (${version})`;
    }

    return { value: version, label };
  });

  const switchVersion = (event: ChangeEvent<HTMLSelectElement>) => {
    setSelectedVersion(event.target.value);
    router.push(`/pro/docs/${event.target.value}/discover-mockoon-pro/`);
  };

  return (
    <Layout footerBanner='contact'>
      <Meta
        title={props.topicData.meta.title}
        description={props.topicData.meta.description}
        ogType='article'
        url={`/${props.slug}/`}
        canonicalUrl={props.canonicalSlug}
        noindex={!props.isLatest}
      />
      <div className='container-fluid'>
        <div className='row justify-content-center gx-0 mx-lg-0 mb-5'>
          <div className='col-12 col-lg-2 me-lg-5'>
            <aside className='flex-grow-1 py-8 py-lg-10'>
              <div className='content mb-5'>
                <h3>Mockoon Pro's documentation</h3>
                <div className='select'>
                  <select
                    className='form-select form-select-xs'
                    aria-label='Versions menu'
                    value={selectedVersion}
                    onChange={switchVersion}
                  >
                    {versionsMenu.map((version, versionIndex) => (
                      <option
                        aria-label={`Version ${version.label}`}
                        key={`version${versionIndex}`}
                        value={version.value}
                      >
                        {version.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <hr />
              <ul className='card-list list'>
                {props.navItems.map((menuItem, menuItemIndex) => {
                  const itemsToBuild =
                    menuItem.type === 'category' ? menuItem.items : [menuItem];

                  const itemsHtml = itemsToBuild.map((item, itemIndex) => (
                    <li
                      key={`link${itemIndex}`}
                      className={`list-item py-1 ${
                        menuItem.type === 'category' ? 'ps-2' : ''
                      } ${router.asPath.includes(item.slug) ? 'active' : ''}`}
                    >
                      <Link href={`${item.slug}/`} className='list-link'>
                        <>{item.title}</>
                      </Link>
                    </li>
                  ));

                  return [
                    menuItem.type === 'category' && (
                      <h6
                        className='fw-bold text-uppercase mt-5 mb-2'
                        key={`category${menuItemIndex}`}
                      >
                        {menuItem.title}
                      </h6>
                    ),
                    itemsHtml
                  ];
                })}
              </ul>
            </aside>
          </div>
          <div className='col-12 col-lg-7 ps-lg-5 pb-8'>
            <section className='mt-lg-10 position-relative'>
              {props.topicData.badges?.length > 0 && (
                <div className='position-absolute top-0 end-0'>
                  {props.topicData.badges.includes('cloud') && (
                    <span className='badge text-bg-warning ms-2'>
                      <span className='d-none d-md-inline'>
                        <i className='icon-cloud'></i> Cloud
                      </span>
                    </span>
                  )}
                  {props.topicData.badges.includes('early-access') && (
                    <span className='badge text-bg-info ms-2'>
                      <i className='icon-science'></i>{' '}
                      <span className='d-none d-md-inline'>Early access</span>
                    </span>
                  )}
                </div>
              )}
              <Markdown
                body={props.topicBody}
                version={currentVersion}
                proVersion={currentVersion}
                slug={props.slug}
              />
            </section>
          </div>
        </div>
      </div>
    </Layout>
  );
}
