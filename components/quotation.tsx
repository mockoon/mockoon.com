import { FunctionComponent } from 'react';
import { QuotationData } from '../models/common.model';

/**
 * Image must be 128x128
 *
 * @param param0
 * @returns
 */
const Quotation: FunctionComponent<{ quotation: QuotationData }> = function ({
  quotation
}) {
  return (
    <div className='card border border-gray-300 bg-white shadow-sm p-5 p-md-6 my-6'>
      <p className='text-gray-800 fs-lg mb-4'>
        &ldquo;{quotation.citation}&rdquo;
      </p>
      <div className='d-flex align-items-center gap-3 pt-3 border-top border-gray-200'>
        {quotation.pictureUrl && (
          <img
            className='rounded-circle flex-shrink-0'
            src={`/images/${quotation.pictureUrl}`}
            alt={quotation.authorRole}
            width={48}
            height={48}
            style={{ objectFit: 'cover' }}
          />
        )}
        <div>
          {quotation.author && (
            <div className='fw-bold text-gray-900 fs-sm'>
              {quotation.author}
            </div>
          )}
          {quotation.authorRole && (
            <div className='text-gray-600 fs-xs'>{quotation.authorRole}</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Quotation;
