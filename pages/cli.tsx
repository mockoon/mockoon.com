import Link from 'next/link';
import { FunctionComponent, useState } from 'react';
import CodeBlock from '../components/code-block';
import Meta from '../components/meta';
import Layout from '../layout/layout';

const benefits = [
  {
    title: 'Full Feature Parity',
    description:
      "Supports all of Mockoon's features: dynamic templating, response rules, callbacks, proxy mode, and OpenAPI compatibility.",
    icon: 'icon-tune',
    link: '/features/',
    linkText: 'View all features'
  },
  {
    title: 'Lightweight & Fast',
    description:
      'Deploy fast, headless mock servers in your CI environment with a minimal resource footprint using NPM or Docker.',
    icon: 'icon-speed',
    link: 'https://github.com/mockoon/mockoon/tree/main/packages/cli#installation',
    linkText: 'CLI documentation',
    blank: true
  },
  {
    title: 'Run Anywhere',
    description:
      'Available as an NPM package, official Docker image (Docker Hub & AWS Public ECR), and GitHub Action for any CI/CD stack.',
    icon: 'icon-cloud',
    link: '/tutorials/self-host-mock-api-server-cli/',
    linkText: 'Getting started tutorial'
  },
  {
    title: 'Automated Testing',
    description:
      'Eliminate fragile external dependencies and third-party rate limits from integration and end-to-end test suites.',
    icon: 'icon-verified'
  }
];

const heroInstallCommand = 'npm install -g @mockoon/cli';

const CLI: FunctionComponent = function () {
  const [copied, setCopied] = useState(false);

  const copyInstallCommand = () => {
    navigator.clipboard
      .writeText(heroInstallCommand)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch(() => {});
  };

  return (
    <Layout footerBanner='download'>
      <Meta
        title='Self-host your mocks with Mockoon CLI'
        description='Run your mock APIs in your CI/CD pipeline, on your servers or in your cloud environments with Mockoon CLI'
        image='cli/cli-hero.png'
      />

      <section className='pt-8 pt-lg-10 pb-8 bg-gradient-light-white border-bottom border-gray-300'>
        <div className='container'>
          <div className='row justify-content-center'>
            <div className='col-12 col-lg-8 text-center'>
              <span className='badge rounded-pill text-bg-primary-subtle px-3 py-2 mb-4'>
                Open-Source CLI · MIT License
              </span>
              <h1 className='display-4 fw-bold mb-3'>
                <span className='text-primary'>Self-host</span> your mocks with
                Mockoon CLI
              </h1>
              <p className='lead text-gray-700 mb-6'>
                Run your mock APIs in CI/CD pipelines, Docker containers, and
                cloud or on-premises servers—powered by the same engine as
                Mockoon Desktop.
              </p>

              <div
                className='d-flex align-items-center justify-content-between gap-3 rounded-3 border border-gray-300 bg-white px-4 py-2 shadow-sm mx-auto mb-4 text-start'
                style={{ maxWidth: '420px' }}
              >
                <span className='font-monospace fs-sm text-gray-800 user-select-all text-truncate'>
                  {heroInstallCommand}
                </span>
                <button
                  type='button'
                  onClick={copyInstallCommand}
                  className='btn btn-xs btn-outline-white bg-white shadow-sm flex-shrink-0'
                  aria-label='Copy Mockoon CLI install command'
                >
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>

              <div className='d-flex flex-wrap justify-content-center gap-3 mb-3'>
                <a
                  href='#quick-start'
                  className='btn btn-primary btn-sm px-4 lift shadow-sm'
                >
                  Quick start guides ↓
                </a>
                <a
                  href='https://github.com/mockoon/mockoon/tree/main/packages/cli#readme'
                  target='_blank'
                  rel='noopener'
                  className='btn btn-outline-white bg-white btn-sm px-4 shadow-sm'
                >
                  Documentation{' '}
                  <i className='icon-open ms-1' aria-hidden='true'></i>
                </a>
              </div>

              <p className='fs-xs text-gray-600 mb-0'>
                New to the CLI? Read the{' '}
                <Link
                  href='/tutorials/self-host-mock-api-server-cli/'
                  className='text-gray-700'
                >
                  5-minute getting started tutorial →
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id='quick-start'
        className='py-7 py-md-9 border-bottom border-gray-300'
      >
        <div className='container' style={{ maxWidth: '920px' }}>
          <div className='row g-5'>
            <div className='col-12 col-md-4'>
              <h2 className='h4 fw-bold mb-1'>NPM package</h2>
              <p className='fs-sm text-gray-600 mb-3'>
                Install globally with Node.js and start any local or remote
                Mockoon data file or OpenAPI specification.
              </p>
              <a
                href='https://www.npmjs.com/package/@mockoon/cli'
                target='_blank'
                rel='noopener'
                className='fs-xs text-gray-600 text-decoration-none'
              >
                View package on npm{' '}
                <i className='icon-open ms-1' aria-hidden='true'></i>
              </a>
            </div>

            <div className='col-12 col-md-8'>
              <CodeBlock
                code={`npm install -g @mockoon/cli
mockoon-cli start --data ./data-file.json --port 3000`}
                language='bash'
              />
            </div>
          </div>
        </div>
      </section>

      <section className='py-7 py-md-9 border-bottom border-gray-300'>
        <div className='container' style={{ maxWidth: '920px' }}>
          <div className='row g-5'>
            <div className='col-12 col-md-4'>
              <h2 className='h4 fw-bold mb-1'>Docker container</h2>
              <p className='fs-sm text-gray-600 mb-3'>
                Mount your environment JSON and run isolated mock APIs in
                Docker, Docker Compose, or Kubernetes.
              </p>
              <div className='d-flex flex-column gap-1 fs-xs'>
                <a
                  href='https://hub.docker.com/r/mockoon/cli'
                  target='_blank'
                  rel='noopener'
                  className='text-gray-600 text-decoration-none'
                >
                  Docker Hub (mockoon/cli){' '}
                  <i className='icon-open ms-1' aria-hidden='true'></i>
                </a>
                <a
                  href='https://gallery.ecr.aws/mockoon/cli'
                  target='_blank'
                  rel='noopener'
                  className='text-gray-600 text-decoration-none'
                >
                  AWS Public ECR mirror{' '}
                  <i className='icon-open ms-1' aria-hidden='true'></i>
                </a>
              </div>
            </div>

            <div className='col-12 col-md-8'>
              <CodeBlock
                code={`docker run -d -p 3000:3000 \\
  -v ./data.json:/home/mockoon/data/data.json:ro \\
  mockoon/cli:latest \\
  --data /home/mockoon/data/data.json \\
  --port 3000`}
                language='bash'
              />
              <p className='fs-xs text-gray-600 mt-2 mb-0'>
                Also available on AWS Public ECR at{' '}
                <span className='font-monospace text-gray-800 user-select-all'>
                  public.ecr.aws/mockoon/cli:latest
                </span>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className='py-7 py-md-9 border-bottom border-gray-300'>
        <div className='container' style={{ maxWidth: '920px' }}>
          <div className='row g-5'>
            <div className='col-12 col-md-4'>
              <h2 className='h4 fw-bold mb-1'>GitHub Action</h2>
              <p className='fs-sm text-gray-600 mb-3'>
                Launch mock API servers directly inside GitHub Actions workflows
                before running your automated tests.
              </p>
              <a
                href='https://github.com/marketplace/actions/mockoon-cli'
                target='_blank'
                rel='noopener'
                className='fs-xs text-gray-600 text-decoration-none'
              >
                View on GitHub Marketplace{' '}
                <i className='icon-open ms-1' aria-hidden='true'></i>
              </a>
            </div>

            <div className='col-12 col-md-8'>
              <CodeBlock
                code={`- name: Run Mockoon CLI
  uses: mockoon/cli-action@v3
  with:
    # Mockoon CLI version, defaults to 'latest'
    version: 'latest'
    # Local Mockoon data file or URL
    data-file: './mockoon-data.json'
    # Port, defaults to 3000
    port: 3000

- name: Run integration test
  run: curl -f http://localhost:3000/endpoint`}
                language='yaml'
              />
            </div>
          </div>
        </div>
      </section>

      <section className='py-8 py-md-10 bg-gradient-light-white border-bottom border-gray-300'>
        <div className='container'>
          <div className='row justify-content-center mb-7'>
            <div className='col-12 col-lg-8 text-center'>
              <h2 className='fw-bold mb-2'>
                Built for headless and automated environments
              </h2>
              <p className='text-gray-700 mb-0'>
                Design locally in Mockoon Desktop, then run the exact same mocks
                anywhere.
              </p>
            </div>
          </div>

          <div className='row g-4 justify-content-center'>
            {benefits.map((benefit) => (
              <div key={benefit.title} className='col-12 col-md-6 col-xl-3'>
                <div className='card h-100 border shadow-light-lg p-5 d-flex flex-column'>
                  <div className='badge badge-lg badge-rounded-circle text-bg-primary-subtle mb-4 align-self-start'>
                    <i className={benefit.icon} aria-hidden='true'></i>
                  </div>
                  <h3 className='h5 fw-bold mb-2'>{benefit.title}</h3>
                  <p className='fs-sm text-gray-700 mb-3 flex-grow-1'>
                    {benefit.description}
                  </p>
                  {benefit.link && (
                    <a
                      href={benefit.link}
                      className='fs-xs fw-semibold text-primary text-decoration-none mt-auto'
                      target={benefit.blank ? '_blank' : undefined}
                      rel={benefit.blank ? 'noopener' : undefined}
                    >
                      {benefit.linkText}{' '}
                      {benefit.blank ? (
                        <i className='icon-open ms-1' aria-hidden='true'></i>
                      ) : (
                        '→'
                      )}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className='py-7 py-md-8'>
        <div className='container' style={{ maxWidth: '920px' }}>
          <div className='card border border-gray-300 shadow-sm p-5 p-md-6'>
            <div className='row align-items-center g-4'>
              <div className='col-12 col-md-8'>
                <span className='badge rounded-pill text-bg-warning mb-2'>
                  Mockoon Pro
                </span>
                <h3 className='h4 fw-bold mb-1'>
                  Need team collaboration and one-click mock deployments?
                </h3>
                <p className='fs-sm text-gray-700 mb-0'>
                  Self-host real-time synchronization, workspaces, an embedded
                  web app, and managed mock API deployments on your own
                  infrastructure with Mockoon Pro.
                </p>
              </div>
              <div className='col-12 col-md-4 text-md-end'>
                <Link
                  href='/pro/'
                  className='btn btn-primary btn-sm px-4 lift shadow-sm'
                >
                  Discover Mockoon Pro →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default CLI;
