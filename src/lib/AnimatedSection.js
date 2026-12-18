'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const AnimatedSection = ({
  children,
  className = '',
  initial = { y: 100, scale: 0.9 },
  animate = { y: 0, scale: 1 },
  transition = { duration: 0.5 },
  ...props
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={initial}
      animate={isInView ? animate : initial}
      transition={transition}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default AnimatedSection;
