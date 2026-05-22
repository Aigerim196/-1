import { useInView } from '../hooks/useInView';

export default function AnimatedSection({ children, className = '', delay = 0 }) {
  const [ref, inView] = useInView({ threshold: 0.12 });
  const delayClass = delay > 0 ? `fade-in-delay-${Math.min(delay, 3)}` : '';

  return (
    <div
      ref={ref}
      className={`fade-in ${inView ? 'visible' : ''} ${delayClass} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
