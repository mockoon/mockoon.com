import Link from 'next/link';
import { FunctionComponent } from 'react';

const LandingCta: FunctionComponent = function () {
  return (
    <section className='py-8 py-md-10'>
      <div className='container' style={{ maxWidth: '920px' }}>
        <div className='card border border-gray-300 shadow-sm p-6 p-md-8 text-center bg-gradient-light-white'>
          <h2 className='fw-bold mb-2'>
            Ready to accelerate your API development?
          </h2>
          <p className='text-gray-700 mb-5'>
            Join thousands of developers and teams who build and test faster
            with Mockoon.
          </p>
          <div className='d-flex flex-wrap justify-content-center gap-3'>
            <Link
              href='/download/'
              className='btn btn-primary px-5 lift shadow-sm'
            >
              Download desktop app{' '}
              <i className='icon-file_download ms-2' aria-hidden='true'></i>
            </Link>
            <Link
              href='/pro/'
              className='btn btn-outline-white bg-white px-5 lift shadow-sm'
            >
              Discover Mockoon Pro{' '}
              <i className='icon-arrow_forward ms-2' aria-hidden='true'></i>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LandingCta;
