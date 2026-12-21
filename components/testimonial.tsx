import React, { FunctionComponent } from 'react';

/**
 * Image must be 64x64
 *
 * @param props
 * @returns
 */
const Testimonial: FunctionComponent<{
  imgSrc: string;
  name: string;
  small?: boolean;
  children: React.ReactNode;
}> = function (props) {
  return (
    <div className='card w-100 h-100 border border-gray-300 shadow-light-lg p-5 d-flex flex-column justify-content-between text-start'>
      <p
        className={`${props.small ? 'fs-sm ' : ''}text-gray-700 mb-4`}
        dangerouslySetInnerHTML={{ __html: props.children.toString() }}
      ></p>

      <div className='d-flex align-items-center gap-3 mt-auto pt-3 border-top border-gray-200'>
        <img
          className='rounded-circle flex-shrink-0'
          src={props.imgSrc}
          alt={props.name + ' profile picture'}
          loading='lazy'
          width={40}
          height={40}
        />
        <span className='fw-semibold text-gray-900 fs-sm'>{props.name}</span>
      </div>
    </div>
  );
};

export default Testimonial;
