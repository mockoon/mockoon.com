import Head from 'next/head';
import { useRouter } from 'next/router';
import { FunctionComponent } from 'react';
import { MetaData } from '../models/common.model';

const rootUrl = 'https://mockoon.com';

const normalizePath = (rawPath: string) => {
  const clean = rawPath.split('?')[0].split('#')[0] || '/';
  if (clean === '/') {
    return '/';
  }
  const withLeading = clean.startsWith('/') ? clean : `/${clean}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
};

const resolveFullUrl = (value: string) => {
  if (/^https?:\/\//i.test(value)) {
    return value.endsWith('/') ? value : `${value}/`;
  }
  return `${rootUrl}${normalizePath(value)}`;
};

const Meta: FunctionComponent<MetaData> = function (props) {
  const router = useRouter();
  const fallbackPath =
    router.asPath && !router.asPath.includes('[')
      ? router.asPath
      : router.pathname;
  const pageUrl = resolveFullUrl(props.url || fallbackPath || '/');
  const canonicalHref = props.canonicalUrl
    ? resolveFullUrl(props.canonicalUrl)
    : pageUrl;
  const schemas = props.structuredData
    ? Array.isArray(props.structuredData)
      ? props.structuredData
      : [props.structuredData]
    : [];

  return (
    <Head>
      <title>{props.title}</title>
      {props.description && (
        <meta name='description' content={props.description} />
      )}
      {props.noindex ? (
        <meta name='robots' content='noindex, nofollow' />
      ) : (
        <link rel='canonical' href={canonicalHref} />
      )}
      <meta
        property='og:image'
        content={
          'https://mockoon.com/images/' + (props.image || 'og-image.png')
        }
      />
      <meta property='og:url' content={pageUrl} />
      <meta property='og:title' content={'Mockoon - ' + props.title} />
      {props.description && (
        <meta property='og:description' content={props.description} />
      )}
      <meta property='og:type' content={props.ogType || 'website'} />
      <meta name='twitter:card' content='summary' />
      <meta name='twitter:title' content={'Mockoon - ' + props.title} />
      {props.description && (
        <meta name='twitter:description' content={props.description} />
      )}
      <meta
        name='twitter:image'
        content={
          'https://mockoon.com/images/' + (props.image || 'twitter-image.png')
        }
      />
      {schemas.map((schema, index) => (
        <script
          key={`jsonld-${index}`}
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </Head>
  );
};

export default Meta;
