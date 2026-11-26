'use client';
import useInView from './useInView';

export default function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const [ref, seen] = useInView(0.1);
  return (
    <Tag ref={ref} className={`${className} rv ${seen ? 'in' : ''}`.trim()} {...rest}>
      {children}
    </Tag>
  );
}
