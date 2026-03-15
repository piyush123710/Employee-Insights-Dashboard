export const mergeImageAndSignature = (imageSrc, signatureSrc) => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const sig = new Image();

    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');

      // Draw original photo
      ctx.drawImage(img, 0, 0);

      // Load signature
      sig.onload = () => {
        // Overlay signature - typically at the bottom right
        const sigWidth = img.width * 0.3; // 30% of width
        const sigHeight = (sig.height / sig.width) * sigWidth;
        const x = img.width - sigWidth - 20;
        const y = img.height - sigHeight - 20;

        ctx.drawImage(sig, x, y, sigWidth, sigHeight);
        resolve(canvas.toDataURL('image/png'));
      };
      
      sig.onerror = (err) => reject(new Error('Failed to load signature for merging'));
      sig.src = signatureSrc;
    };

    img.onerror = (err) => reject(new Error('Failed to load photo for merging'));
    img.src = imageSrc;
  });
};
