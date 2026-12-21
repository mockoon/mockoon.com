import Link from 'next/link';
import { FunctionComponent } from 'react';

const Breadcrumb: FunctionComponent<{
  parentTitle: string;
  parentLink: string;
  currentTitle: string;
}> = function ({ parentTitle, parentLink, currentTitle }) {
  return (
    <nav
      aria-label='breadcrumb'
      className='bg-gradient-light-white border-top border-bottom border-gray-300 py-2'
    >
      <div className='container'>
        <ol className='breadcrumb breadcrumb-scroll fs-xs mb-0'>
          <li className='breadcrumb-item'>
            <Link href={parentLink} className='text-gray-700'>
              {parentTitle}
            </Link>
          </li>
          <li
            className='breadcrumb-item active text-gray-600'
            aria-current='page'
          >
            {currentTitle}
          </li>
        </ol>
      </div>
    </nav>
  );
};

export default Breadcrumb;
