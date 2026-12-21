import Link from 'next/link';
import { FunctionComponent } from 'react';

const ToolsCta: FunctionComponent = function () {
  return (
    <div className='card border border-gray-300 bg-gradient-light-white shadow-sm p-5 p-md-6'>
      <div className='row align-items-center g-4'>
        <div className='col-12 col-lg-8'>
          <h4 className='fw-bold text-gray-900 mb-2'>
            💡 Free online utility by Mockoon
          </h4>
          <p className='fs-sm text-gray-700 mb-0'>
            Need to mock REST or WebSocket APIs locally or in CI? Create
            realistic endpoints, dynamic Faker.js payloads, and conditional
            rules in seconds with Mockoon's free open-source tools.
          </p>
        </div>
        <div className='col-12 col-lg-4 d-flex flex-wrap gap-2 justify-content-lg-end'>
          <Link
            href='/download/'
            className='btn btn-primary btn-xs px-3 lift shadow-sm'
          >
            <i className='icon-file_download me-1' aria-hidden='true'></i>{' '}
            Download app
          </Link>
          <Link
            href='/tools/'
            className='btn btn-outline-white bg-white btn-xs px-3 shadow-sm'
          >
            ← All tools
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ToolsCta;
