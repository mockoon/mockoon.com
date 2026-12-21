import { FunctionComponent } from 'react';
import { authors } from '../constants/authors';

const Author: FunctionComponent<{ author: keyof typeof authors }> = function ({
  author
}) {
  return (
    <div className='d-inline-flex align-items-center gap-2'>
      <img
        className='rounded-circle flex-shrink-0'
        src={`/images/about/${author}.jpg`}
        alt={authors[author]}
        width={32}
        height={32}
      />
      <span className='fs-sm text-gray-700'>
        By <span className='fw-semibold text-gray-900'>{authors[author]}</span>
      </span>
    </div>
  );
};

export default Author;
