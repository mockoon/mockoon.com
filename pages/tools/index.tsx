import Link from 'next/link';
import { FunctionComponent, useState } from 'react';
import Hero from '../../components/hero';
import LandingCta from '../../components/landing-cta';
import Meta from '../../components/meta';
import Layout from '../../layout/layout';

const tools = [
  {
    title: 'JSON validator',
    description: 'Validate your JSON online and get detailed error messages',
    links: [{ src: '/tools/json-validator/', text: 'Validate' }],
    imageSrc: '/images/illustrations/json-valid.svg'
  },
  {
    title: 'XML validator',
    description: 'Validate your XML online and get detailed error messages',
    links: [{ src: '/tools/xml-validator/', text: 'Validate' }],
    imageSrc: '/images/illustrations/xml-valid.svg'
  },
  {
    title: 'YAML validator',
    description:
      'Validate your YAML configuration online and get detailed error messages',
    links: [{ src: '/tools/yaml-validator/', text: 'Validate' }],
    imageSrc: '/images/illustrations/yaml-valid.svg'
  },
  {
    title: 'XML to JSON converter',
    description:
      'Convert your data from XML to JSON and back and verify their validity',
    links: [{ src: '/tools/xml-to-json/', text: 'Convert' }],
    imageSrc: '/images/illustrations/xml-to-json.svg'
  },
  {
    title: 'Base64 encoder/decoder',
    description: 'Encode or decode your data to/from the Base64 format',
    links: [{ src: '/tools/base64-encode-decode/', text: 'Encode/decode' }],
    imageSrc: '/images/illustrations/base64-encode-decode.svg'
  },
  {
    title: 'JSON to YAML converter',
    description:
      'Convert your data from JSON to YAML and back and verify their validity',
    links: [{ src: '/tools/json-to-yaml/', text: 'Convert' }],
    imageSrc: '/images/illustrations/json-to-yaml.svg'
  },
  {
    title: 'JSONPath and object-path online evaluator',
    description:
      'Extract values from JSON data using JSONPath or object-path syntaxes',
    links: [
      { src: '/tools/json-object-path-evaluator/', text: 'Extract data' }
    ],
    imageSrc: '/images/illustrations/json-path-evaluator.svg'
  },
  {
    title: 'JMESPath online evaluator',
    description: 'Extract and transform JSON data using JMESPath expressions',
    links: [{ src: '/tools/jmes-path-evaluator/', text: 'Extract data' }],
    imageSrc: '/images/illustrations/jmes-path-evaluator.svg'
  },
  {
    title: 'String length and word counter',
    description:
      'Count the number of characters, words, and lines in your text',
    links: [{ src: '/tools/string-length-word-counter/', text: 'Count' }],
    imageSrc: '/images/illustrations/string-length-word-counter.svg'
  },
  {
    title: 'Date and unix timestamp converter and formatter',
    description:
      'Convert and format dates and unix timestamps online using date-fns library',
    links: [
      {
        src: '/tools/date-unix-timestamp-converter-formatter/',
        text: 'Convert and format'
      }
    ],
    imageSrc:
      '/images/illustrations/date-unix-timestamp-converter-formatter.svg'
  },
  {
    title: 'Online HTTP headers analyzer',
    description:
      'Analyze and extract information from HTTP headers of a request or response',
    links: [
      {
        src: '/tools/http-headers-analyzer/',
        text: 'Analyze'
      }
    ],
    imageSrc: '/images/illustrations/http-headers-analyzer.svg'
  },
  {
    title: 'Online JSON beautifier and formatter',
    description: 'Format and beautify your JSON data online',
    links: [
      {
        src: '/tools/json-formatter-beautifier/',
        text: 'Format JSON'
      }
    ],
    imageSrc: '/images/illustrations/json-formatter-beautifier.svg'
  },
  {
    title: 'Online CSV parser and JSON converter',
    description: 'View and parse CSV data online and convert it to JSON',
    links: [
      {
        src: '/tools/csv-parser-json-converter/',
        text: 'Convert CSV'
      }
    ],
    imageSrc: '/images/illustrations/csv-parser-json-converter.svg'
  },
  {
    title: 'Online JWT decoder',
    description:
      'Decode your JWT tokens online and extract the header and payload data',
    links: [
      {
        src: '/tools/jwt-decode/',
        text: 'Decode'
      }
    ],
    imageSrc: '/images/illustrations/jwt-decode.svg'
  },
  {
    title: 'Markdown to HTML converter',
    description:
      'Parse your Markdown content and convert it to HTML using marked library',
    links: [
      {
        src: '/tools/markdown-to-html/',
        text: 'Convert'
      }
    ],
    imageSrc: '/images/illustrations/markdown-to-html.svg'
  },
  {
    title: 'Passwords and random strings generator',
    description:
      'Generate cryptographically secure random passwords and strings',
    links: [
      {
        src: '/tools/password-generator/',
        text: 'Generate'
      }
    ],
    imageSrc: '/images/illustrations/password-string-generator.svg'
  },
  {
    title: 'Online SLA downtime and uptime calculator',
    description:
      'Calculate the downtime and uptime of your services with this online SLA calculator',
    links: [
      {
        src: '/tools/sla-downtime-calculator/',
        text: 'Calculate'
      }
    ],
    imageSrc: '/images/illustrations/sla-downtime-calculator.svg'
  },
  {
    title: 'Domain DNS lookup',
    description: 'Lookup DNS records of a domain name online',
    links: [
      {
        src: '/tools/domain-dns-lookup/',
        text: 'DNS Lookup'
      }
    ],
    imageSrc: '/images/illustrations/domain-dns-lookup.svg'
  },
  {
    title: 'MX lookup',
    description: 'Lookup MX records of a domain name online',
    links: [
      {
        src: '/tools/mx-lookup/',
        text: 'MX Lookup'
      }
    ],
    imageSrc: '/images/illustrations/mx-lookup.svg'
  },
  {
    title: 'UUID generator',
    description: 'Generate unique UUIDs online',
    links: [
      {
        src: '/tools/uuid-generator/',
        text: 'Generate'
      }
    ],
    imageSrc: '/images/illustrations/uuid-generator.svg'
  },
  {
    title: 'JSON schema validator',
    description: 'Validate your JSON data against a JSON schema online',
    links: [
      {
        src: '/tools/json-schema-validator/',
        text: 'Validate'
      }
    ],
    imageSrc: '/images/illustrations/json-schema-validator.svg'
  },
  {
    title: 'JSON minifier',
    description: 'Minify your JSON data online',
    links: [
      {
        src: '/tools/json-minifier/',
        text: 'Minify'
      }
    ],
    imageSrc: '/images/illustrations/json-minifier.svg'
  },
  {
    title: 'Crypto hasher',
    description:
      'Generate cryptographic hashes using SHA-1, SHA-256, SHA-384, or SHA-512 algorithms',
    links: [
      {
        src: '/tools/crypto-hasher/',
        text: 'Generate hash'
      }
    ],
    imageSrc: '/images/illustrations/crypto-hasher.svg'
  },
  {
    title: 'Slug generator',
    description: 'Generate slugs from your text online',
    links: [
      {
        src: '/tools/slug-generator/',
        text: 'Generate'
      }
    ],
    imageSrc: '/images/illustrations/slug-generator.svg'
  },
  {
    title: 'QR Code generator',
    description: 'Generate QR codes online',
    links: [
      {
        src: '/tools/qr-code-generator/',
        text: 'Generate'
      }
    ],
    imageSrc: '/images/illustrations/qr-code-generator.svg'
  }
];

const Tools: FunctionComponent = function () {
  const [searchQuery, setSearchQuery] = useState('');
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredTools = normalizedQuery
    ? tools.filter(
        (tool) =>
          tool.title.toLowerCase().includes(normalizedQuery) ||
          tool.description.toLowerCase().includes(normalizedQuery)
      )
    : tools;

  return (
    <Layout footerBanner='download'>
      <Meta
        title={'Mockoon useful online tools'}
        description='Discover our set of useful online tools to help you with your API development and testing: XML to JSON converter, JSON validator, XML validator'
      />

      <Hero
        title='🛠️ Mockoon <span class="text-primary">useful tools</span>'
        subtitle='Free, browser-based developer utilities to help you inspect, convert, and validate API payloads locally.'
      />

      <section className='py-7 py-md-9 border-top border-bottom border-gray-300 bg-gradient-light-white'>
        <div className='container'>
          <div className='row justify-content-center mb-6'>
            <div className='col-12 col-md-8 col-lg-6'>
              <div className='input-group shadow-sm'>
                <span className='input-group-text bg-white border-gray-300 text-gray-600'>
                  <i className='icon-search' aria-hidden='true'></i>
                </span>
                <input
                  type='search'
                  className='form-control form-control-sm bg-white border-gray-300'
                  placeholder={`Filter ${tools.length} tools (e.g. JSON, JWT, Base64, DNS)...`}
                  aria-label='Filter developer tools'
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                />
              </div>
            </div>
          </div>

          {filteredTools.length > 0 ? (
            <div className='row g-4'>
              {filteredTools.map((tool) => {
                const href = tool.links[0].src;
                const actionLabel = tool.links[0].text;

                return (
                  <div key={href} className='col-12 col-md-6 col-lg-4'>
                    <div className='card h-100 border border-gray-300 bg-white shadow-light-lg p-5 d-flex flex-column'>
                      <div className='mb-4'>
                        <Link href={href} className='d-inline-block'>
                          <img
                            src={tool.imageSrc}
                            alt={`${tool.title} illustration`}
                            loading='lazy'
                            style={{ height: '56px', width: 'auto' }}
                          />
                        </Link>
                      </div>
                      <h2 className='h5 fw-bold mb-2'>
                        <Link
                          href={href}
                          className='text-gray-900 text-decoration-none'
                        >
                          {tool.title}
                        </Link>
                      </h2>
                      <p className='fs-sm text-gray-700 mb-4 flex-grow-1'>
                        {tool.description}
                      </p>
                      <Link
                        href={href}
                        className='fs-xs fw-semibold text-primary text-decoration-none mt-auto'
                      >
                        {actionLabel} →
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className='text-center py-6'>
              <p className='text-gray-700 mb-3'>
                No tools matched &ldquo;{searchQuery}&rdquo;.
              </p>
              <button
                type='button'
                onClick={() => setSearchQuery('')}
                className='btn btn-outline-white bg-white btn-xs px-3 shadow-sm'
              >
                Clear search
              </button>
            </div>
          )}
        </div>
      </section>

      <LandingCta />
    </Layout>
  );
};

export default Tools;
