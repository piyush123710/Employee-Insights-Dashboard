import { useState, useEffect, useCallback } from 'react';
import { calculateVirtualRange } from '../utils/virtualizationMath';

export const useVirtualization = ({
  totalCount,
  rowHeight,
  viewportHeight,
  buffer = 5
}) => {
  const [scrollTop, setScrollTop] = useState(0);

  // INTENTIONAL STALE CLOSURE BUG:
  // Missing 'rowHeight' in dependencies captures the initial rowHeight (60).
  // If rowHeight were to change dynamically, the calculations would be wrong.
  const handleScroll = useCallback((e) => {
    setScrollTop(e.target.scrollTop);
  }, []); // Missing rowHeight and totalCount dependencies

  const { startIndex, endIndex, offsetY } = calculateVirtualRange({
    scrollTop,
    viewportHeight,
    rowHeight,
    totalCount,
    buffer
  });

  const visibleIndices = [];
  for (let i = startIndex; i <= endIndex; i++) {
    visibleIndices.push(i);
  }

  return {
    visibleIndices,
    handleScroll,
    offsetY,
    totalHeight: totalCount * rowHeight
  };
};
