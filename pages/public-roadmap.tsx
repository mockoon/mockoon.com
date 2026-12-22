import Link from 'next/link';
import { FunctionComponent } from 'react';
import Accordion from '../components/accordion';
import Hero from '../components/hero';
import Meta from '../components/meta';
import Layout from '../layout/layout';
import { AccordionData } from '../models/common.model';

const faq: AccordionData = [
  {
    title: 'Roadmap FAQ',
    items: [
      {
        title: 'Where is the roadmap?',
        content:
          'Our <a href="https://github.com/orgs/mockoon/projects/9" target="_blank">public roadmap</a> for our open-source projects is hosted on GitHub. Above is a summary of the current state of the open-source roadmap with the most important features, including Mockoon Pro\'s features.'
      },
      {
        title: 'Where are the features listed? How can I contribute?',
        content:
          'All our issues for the public open-source projects are on our <a href="https://github.com/mockoon/mockoon/issues" target="_blank">GitHub repository</a>. This is where you can upvote them and contribute to the <a href="https://github.com/mockoon/mockoon/discussions" target="_blank">discussions</a>.'
      },
      {
        title: 'What are the different steps of the public roadmap?',
        content:
          '<ul><li><span class="fw-bold">Planned:</span> planned features and tasks.</li><li><span class="fw-bold">Analysis/POC:</span> contains the features that we are currently analyzing. They may be transferred to "In progress" or be rejected if we realize they are not a good fit.</li><li><span class="fw-bold">In progress:</span> features currently being worked on by the maintainers or external contributors.</li><li><span class="fw-bold">Done:</span> contains the features and bug fixes merged to the main branch. As Mockoon is mainly a desktop application, releases happen less often than for web applications. The repository\'s main branch is stable but may contain features not yet released.</li></ul>'
      },
      {
        title: 'Is everything on the public roadmap?',
        content:
          'No. Some work may not be listed on the roadmap. It is the case for chores like dependencies updates or work happening on non-open-source products and tools (backend, pro offering, etc.).'
      }
    ]
  }
];

const tasks: {
  [key in 'released' | 'inProgress' | 'planned']: {
    link?: string;
    title: string;
    pro: boolean;
    target?: string;
  }[];
} = {
  released: [
    {
      title: 'Two-factor authentication',
      link: '/releases/9.12.0/#mockoon-pro-updates',
      pro: true,
      target: null
    },
    {
      title: 'CLI pulls from Pro instance',
      link: '/releases/9.12.0/#mockoon-pro-updates',
      pro: true,
      target: null
    },
    {
      title: 'Pro API: read mocks',
      link: '/releases/9.12.0/#mockoon-pro-updates',
      pro: true,
      target: null
    },
    {
      link: '/releases/9.12.0/#export-logs-as-har',
      title: 'Export logs as HAR',
      pro: false,
      target: null
    },
    {
      link: '/pro/docs/latest/features/api-mock-deployments/#instance-url-and-visibility',
      title: 'Path-based routing support',
      pro: true,
      target: null
    },
    {
      title: 'User password management',
      pro: true,
      target: null
    },
    {
      title: 'User email invitations',
      pro: true,
      target: null
    },
    {
      link: '/docs/latest/logging-and-recording/requests-logging/',
      title: 'Surface callbacks in logs',
      pro: false,
      target: '_blank'
    },
    {
      link: '/releases/9.10.0/#restore-deleted-entities-from-notifications',
      title: 'Undo delete popup',
      pro: false,
      target: '_blank'
    },
    {
      title: 'Workspaces support',
      link: '/pro/docs/latest/features/workspaces/',
      pro: true
    },
    {
      title: 'Update user roles',
      link: '/pro/docs/latest/administration/roles-and-permissions/',
      pro: true
    },
    {
      title: 'Auto-migrate major versions',
      pro: true
    },
    {
      link: '/blog/roadmap-update-faster-releases-self-hosting-focus-2026/',
      title: 'Self-hosted collaboration and mocks',
      pro: false
    },
    {
      link: '/releases/9.9.0/#websocket-support-in-mockoon-cloud',
      title: 'Websocket support in cloud deployments',
      pro: true,
      target: null
    },
    {
      link: '/releases/9.8.0/#new-cli-mcp-server',
      title: 'CLI MCP server',
      pro: false
    },
    {
      link: '/releases/9.7.0/#goodbye-telemetry',
      title: 'Telemetry removal from desktop and web applications',
      pro: false
    }
  ],
  inProgress: [
    {
      title: 'Pro API: MCP support',
      pro: true,
      target: null
    }
  ],
  planned: [
    {
      title: 'Workspace manager role',
      pro: true,
      target: null
    },
    {
      title: 'Tag system for mocks',
      pro: true,
      target: null
    },
    {
      title: 'Git integration',
      pro: true,
      target: null
    },
    {
      title: 'Dashboard analytics',
      pro: true,
      target: null
    },
    {
      title:
        'Team-level environment variables support in Mockoon Pro instances',
      pro: true,
      target: null
    }
  ]
};

const Roadmap: FunctionComponent = function () {
  return (
    <Layout footerBanner='newsletter'>
      <Meta
        title="Mockoon's public roadmap"
        description='Mockoon is an open source project with a public roadmap. You can influence the future of Mockoon by voting for the features you want to see implemented.'
        ogType='article'
      />

      <Hero
        title='Public <span class="text-primary">roadmap</span>'
        subtitle='Mockoon is an open-source project with a public roadmap'
        mainPicture='/images/roadmap.png'
        mainPictureAlt='Screenshot of the roadmap kanban board'
        cta={[
          {
            text: 'View the open-source roadmap →',
            link: 'https://github.com/orgs/mockoon/projects/9',
            blank: true
          }
        ]}
      />

      <section className='py-8 py-md-10 border-top border-bottom border-gray-300 bg-gradient-light-white'>
        <div className='container'>
          <div className='row justify-content-center mb-7'>
            <div className='col-12 col-lg-8 text-center'>
              <h2 className='fw-bold mb-2'>Global roadmap overview</h2>
              <p className='text-gray-700 mb-0'>
                Summary of the current state of our roadmap with key open-source
                and Mockoon Pro milestones.
              </p>
            </div>
          </div>

          <div className='row g-4 align-items-stretch'>
            <div className='col-12 col-lg-4'>
              <div className='card h-100 border border-gray-300 bg-white shadow-light-lg p-5'>
                <div className='d-flex align-items-center justify-content-between gap-2 pb-3 mb-4 border-bottom border-gray-200'>
                  <h3 className='h5 fw-bold mb-0'>Recently released</h3>
                  <span className='badge rounded-pill text-bg-success-subtle'>
                    {tasks.released.length}
                  </span>
                </div>
                <ul className='list-unstyled mb-0'>
                  {tasks.released.map((task, taskIndex) => (
                    <li
                      key={`taskreleased${taskIndex}`}
                      className={`d-flex align-items-start ${
                        taskIndex < tasks.released.length - 1 ? 'mb-3' : 'mb-0'
                      }`}
                    >
                      <div className='badge badge-rounded-circle text-bg-success-subtle mt-1 me-3 flex-shrink-0'>
                        <i className='icon icon-check' aria-hidden='true'></i>
                      </div>
                      <span className='fs-sm text-gray-800'>
                        {task.pro && (
                          <span className='badge rounded-pill text-bg-warning me-2'>
                            Pro
                          </span>
                        )}
                        {task.link ? (
                          <a
                            href={task.link}
                            target={task.target ? task.target : undefined}
                            rel={
                              task.target === '_blank' ? 'noopener' : undefined
                            }
                          >
                            {task.title}
                          </a>
                        ) : (
                          task.title
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className='col-12 col-lg-4'>
              <div className='card h-100 border border-primary bg-white shadow-light-lg p-5'>
                <div className='d-flex align-items-center justify-content-between gap-2 pb-3 mb-4 border-bottom border-gray-200'>
                  <h3 className='h5 fw-bold mb-0'>In progress</h3>
                  <span className='badge rounded-pill text-bg-primary-subtle'>
                    {tasks.inProgress.length}
                  </span>
                </div>
                <ul className='list-unstyled mb-0'>
                  {tasks.inProgress.map((task, taskIndex) => (
                    <li
                      key={`taskinprogress${taskIndex}`}
                      className={`d-flex align-items-start ${
                        taskIndex < tasks.inProgress.length - 1
                          ? 'mb-3'
                          : 'mb-0'
                      }`}
                    >
                      <div className='badge badge-rounded-circle text-bg-primary-subtle mt-1 me-3 flex-shrink-0'>
                        <i className='icon icon-refresh' aria-hidden='true'></i>
                      </div>
                      <span className='fs-sm text-gray-800'>
                        {task.pro && (
                          <span className='badge rounded-pill text-bg-warning me-2'>
                            Pro
                          </span>
                        )}
                        {task.link ? (
                          <a
                            href={task.link}
                            target={task.target ? task.target : undefined}
                            rel={
                              task.target === '_blank' ? 'noopener' : undefined
                            }
                          >
                            {task.title}
                          </a>
                        ) : (
                          task.title
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className='col-12 col-lg-4'>
              <div className='card h-100 border border-gray-300 bg-white shadow-light-lg p-5'>
                <div className='d-flex align-items-center justify-content-between gap-2 pb-3 mb-4 border-bottom border-gray-200'>
                  <h3 className='h5 fw-bold mb-0'>Planned</h3>
                  <span className='badge rounded-pill text-bg-secondary-subtle'>
                    {tasks.planned.length}
                  </span>
                </div>
                <ul className='list-unstyled mb-0'>
                  {tasks.planned.map((task, taskIndex) => (
                    <li
                      key={`taskplanned${taskIndex}`}
                      className={`d-flex align-items-start ${
                        taskIndex < tasks.planned.length - 1 ? 'mb-3' : 'mb-0'
                      }`}
                    >
                      <div className='badge badge-rounded-circle text-bg-secondary-subtle mt-1 me-3 flex-shrink-0'>
                        <i
                          className='icon icon-hourglass_empty'
                          aria-hidden='true'
                        ></i>
                      </div>
                      <span className='fs-sm text-gray-800'>
                        {task.pro && (
                          <span className='badge rounded-pill text-bg-warning me-2'>
                            Pro
                          </span>
                        )}
                        {task.link ? (
                          <a
                            href={task.link}
                            target={task.target ? task.target : undefined}
                            rel={
                              task.target === '_blank' ? 'noopener' : undefined
                            }
                          >
                            {task.title}
                          </a>
                        ) : (
                          task.title
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className='py-8 py-md-10 border-bottom border-gray-300'>
        <div className='container'>
          <div className='row justify-content-center'>
            <div className='col-12 col-lg-8'>
              <Accordion data={faq} />
              <p className='fs-xs text-gray-600 mb-0'>
                <strong>Disclaimer:</strong> this roadmap is intended to give
                you an idea of what we are working on, and we may change it at
                any time. It is not a commitment and does not guarantee that the
                features will be released. It may not be incorporated into any
                agreement.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className='py-8 py-md-10'>
        <div className='container'>
          <div className='row justify-content-center'>
            <div className='col-12 col-lg-8 text-center'>
              <h2 className='h3 fw-bold mb-2'>
                Need feature prioritization or enterprise support?
              </h2>
              <p className='text-gray-700 mb-5'>
                Enterprise plans and custom services include dedicated SLAs,
                onboarding assistance, and custom feature development.
              </p>
              <Link
                href='/pro/'
                className='btn btn-primary px-5 lift shadow-sm'
              >
                Discover Mockoon Pro →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Roadmap;
