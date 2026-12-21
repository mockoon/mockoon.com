import { FunctionComponent } from 'react';

const Tags: FunctionComponent<{ tags: string[] }> = function ({ tags }) {
  return tags.map((tag) => (
    <span
      key={tag}
      className='badge rounded-pill text-bg-primary-subtle me-1 mb-1'
    >
      {tag}
    </span>
  ));
};

export default Tags;
