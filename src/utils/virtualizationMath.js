export const calculateVirtualRange = ({
  scrollTop,
  viewportHeight,
  rowHeight,
  totalCount,
  buffer = 5
}) => {
  const startIndex = Math.max(0, Math.floor(scrollTop / rowHeight) - buffer);
  const endIndex = Math.min(
    totalCount - 1,
    Math.ceil((scrollTop + viewportHeight) / rowHeight) + buffer
  );

  const offsetY = startIndex * rowHeight;

  return {
    startIndex,
    endIndex,
    offsetY
  };
};
