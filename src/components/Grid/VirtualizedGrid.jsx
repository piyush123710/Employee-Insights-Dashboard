import React from 'react';
import { useVirtualization } from '../../hooks/useVirtualization';

const VirtualizedGrid = ({ data, rowHeight = 60, children }) => {
  const containerRef = React.useRef(null);
  const [viewportHeight, setViewportHeight] = React.useState(0);

  React.useEffect(() => {
    if (containerRef.current) {
      setViewportHeight(containerRef.current.clientHeight);
      
      const resizeObserver = new ResizeObserver((entries) => {
        for (let entry of entries) {
          setViewportHeight(entry.contentRect.height);
        }
      });
      
      resizeObserver.observe(containerRef.current);
      return () => resizeObserver.disconnect();
    }
  }, []);

  const {
    visibleIndices,
    handleScroll,
    offsetY,
    totalHeight
  } = useVirtualization({
    totalCount: data.length,
    rowHeight,
    viewportHeight,
    buffer: 10
  });

  return (
    <div 
      ref={containerRef}
      onScroll={handleScroll}
      className="relative overflow-auto h-full w-full glass rounded-2xl border border-slate-800 custom-scrollbar"
    >
      <div style={{ height: `${totalHeight}px`, position: 'relative' }}>
        <div 
          style={{ 
            transform: `translateY(${offsetY}px)`,
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0
          }}
        >
          {visibleIndices.map((index) => children(data[index], index))}
        </div>
      </div>
    </div>
  );
};

export default VirtualizedGrid;
