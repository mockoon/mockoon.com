import { format } from 'date-fns';
import Link from 'next/link';
import { Fragment, FunctionComponent, useState } from 'react';
import { authors } from '../constants/authors';
import { ArticleData } from '../models/common.model';
import Author from './author';
import Markdown from './markdown';
import {
  MockSamplesCLIButton,
  MockSamplesDownloadButton,
  MockSamplesOpenButton
} from './mock-samples/buttons';
import Tags from './tags';

const formatDate = (dateString?: string) => {
  if (!dateString) return null;
  const parsed = new Date(dateString);
  return Number.isNaN(parsed.getTime())
    ? dateString
    : format(parsed, 'MMMM d, yyyy');
};

const Article: FunctionComponent<{
  slug: string;
  path: string;
  articleData: ArticleData;
  articleBody: string;
  tags?: string[];
  author?: keyof typeof authors;
  displayDate?: boolean;
}> = function ({
  articleData,
  path,
  author,
  tags,
  articleBody,
  displayDate = true
}) {
  const [showHelp, setShowHelp] = useState<boolean>(false);

  return (
    <Fragment>
      {articleData.header && (
        <section className='article-header text-gray-300 py-6 py-md-7'>
          <div className='container'>
            <div className='row align-items-center g-4'>
              <div className='text-center text-lg-start col-12 col-lg-3'>
                <img
                  src={`/images/external/${articleData.header.image}`}
                  alt={`${articleData.header.imageAlt}`}
                  style={{ maxHeight: '48px', width: 'auto' }}
                />
              </div>
              <div className='col-12 col-lg-9'>
                <div className='mb-4 text-center text-lg-start'>
                  <span className='d-block text-uppercase fs-xs fw-bold text-white mb-1'>
                    About
                  </span>
                  <span className='fs-sm'>{articleData.header.overview}</span>
                </div>
                <div className='row g-3 text-center text-lg-start'>
                  <div className='col-4'>
                    <span className='d-block text-uppercase fs-xs fw-bold text-white mb-1'>
                      Industry
                    </span>
                    <span className='fs-sm'>{articleData.header.industry}</span>
                  </div>
                  <div className='col-4'>
                    <span className='d-block text-uppercase fs-xs fw-bold text-white mb-1'>
                      Employees
                    </span>
                    <span className='fs-sm'>
                      {articleData.header.employees}
                    </span>
                  </div>
                  <div className='col-4'>
                    <span className='d-block text-uppercase fs-xs fw-bold text-white mb-1'>
                      Website
                    </span>
                    <a
                      href={articleData.header.link}
                      rel='noopener'
                      target='_blank'
                      className='fs-sm'
                    >
                      {articleData.header.linkAnchor}{' '}
                      <i className='icon-open ms-1' aria-hidden='true'></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
      <div className='container'>
        <section className='pt-6 pt-lg-8'>
          <div className='row justify-content-center'>
            <div className='col-12 col-lg-9 border-bottom border-gray-300 pb-5'>
              {tags?.length > 0 && (
                <div className='d-flex flex-wrap justify-content-center gap-1 mb-3'>
                  <Tags tags={tags} />
                </div>
              )}

              <h1 className='display-4 fw-bold text-center mb-3'>
                {articleData.title}
              </h1>

              {articleData.excerpt && (
                <p className='lead mb-4 text-center text-gray-700'>
                  {articleData.excerpt}
                </p>
              )}

              {(author || (articleData.date && displayDate)) && (
                <div className='d-flex flex-wrap align-items-center justify-content-center gap-3 fs-sm text-gray-600'>
                  {author && <Author author={author} />}
                  {author && articleData.date && displayDate && (
                    <span aria-hidden='true'>·</span>
                  )}
                  {articleData.date && displayDate && (
                    <time dateTime={articleData.date}>
                      Published on {formatDate(articleData.date)}
                    </time>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>

        {articleData.image && !articleData.header && (
          <div className='row justify-content-center pt-6'>
            <div className='col-12 col-lg-10 text-center'>
              <img
                src={`/images/${path}/${articleData.image}`}
                alt={articleData.imageAlt}
                loading='lazy'
                className='img-fluid rounded-4 border border-gray-300 shadow-sm'
                width={articleData.imageWidth}
                height={articleData.imageHeight}
              />
            </div>
          </div>
        )}

        <section className='pt-6 pt-lg-7 pb-8'>
          {articleData.mockApiFile && (
            <div className='row justify-content-center'>
              <div className='col-12 col-lg-9'>
                <div
                  className='quote bg-secondary-subtle border-start border-secondary border-4 p-4 my-4'
                  role='alert'
                >
                  <div className='badge badge-rounded-circle text-bg-primary-subtle me-2'>
                    <i className='icon-file_download'></i>
                  </div>
                  This article includes a{' '}
                  <strong>downloadable mock API environment file</strong> to
                  follow along with the tutorial. You can find the download
                  section at the{' '}
                  <Link href='#download-api-mock'>end of the article</Link>.
                </div>
              </div>
            </div>
          )}
          <div className='row justify-content-center'>
            <div className='col-12 col-lg-9'>
              <Markdown body={articleBody} />
            </div>
          </div>
          {articleData.mockApiFile && (
            <div className='row justify-content-center' id='download-api-mock'>
              <div className='col-12 col-lg-9'>
                <div className='card border border-gray-300 bg-light shadow-sm p-5 p-md-6 mt-7'>
                  <h2
                    id='download-the-example-environment'
                    className='h4 fw-bold position-relative mb-2'
                  >
                    <i className='icon-file_download me-2'></i>Download the
                    example environment
                  </h2>
                  <p className='fs-sm text-gray-700 mb-4'>
                    You can download the example environment file created for
                    this tutorial or directly open it in Mockoon desktop or CLI:
                  </p>
                  <div className='d-flex flex-wrap gap-2'>
                    <MockSamplesOpenButton
                      href={`mockoon://load-environment?url=${articleData.mockApiFile}`}
                    />
                    <MockSamplesCLIButton
                      href={`clipboardcopy://mockoon-cli start --data ${articleData.mockApiFile}`}
                    />
                    <MockSamplesDownloadButton href={articleData.mockApiFile} />
                  </div>
                  <div className='mt-4'>
                    <button
                      className='btn btn-link btn-xs p-0 text-decoration-none'
                      onClick={() => {
                        setShowHelp(!showHelp);
                      }}
                    >
                      📘 How to use our mock API samples?
                    </button>
                    {showHelp && (
                      <div className='mt-4'>
                        <div className='pb-4'>
                          You have three choices to use our example environment:
                        </div>
                        <p>
                          <strong>Download the JSON</strong>: Download the JSON
                          file manually and open it with the desktop application
                          or{' '}
                          <a href='/tutorials/self-host-mock-api-server-cli/'>
                            run it
                          </a>{' '}
                          with the CLI.
                        </p>

                        <p>
                          <strong>Open in the desktop application</strong>: Open
                          it automatically in Mockoon desktop if you already{' '}
                          <a href='/download/'>installed the application</a>.
                          You will be prompted by the application to save the
                          mock API.
                        </p>

                        <p>
                          <strong>Copy the command</strong>: Copy the command to
                          run it using the CLI. Make sure that you{' '}
                          <a href='/cli/'>installed the CLI</a> on your machine
                          before running this command.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    </Fragment>
  );
};

export default Article;
