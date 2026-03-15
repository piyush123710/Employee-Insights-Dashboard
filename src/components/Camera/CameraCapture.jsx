import React, { useEffect } from 'react';
import { useCamera } from '../../hooks/useCamera';
import { Camera, RefreshCw, CheckCircle } from 'lucide-react';

const CameraCapture = ({ onCapture, capturedImage }) => {
  const { videoRef, stream, error, startCamera, takePhoto, stopCamera } = useCamera();

  useEffect(() => {
    startCamera();
    return () => stopCamera();
  }, [startCamera, stopCamera]);

  const handleCapture = () => {
    const photo = takePhoto();
    if (photo) {
      onCapture(photo);
    }
  };

  if (error) {
    return (
      <div className="aspect-video bg-slate-900 rounded-2xl flex flex-col items-center justify-center border border-dashed border-slate-700 p-6">
        <div className="w-12 h-12 bg-red-400/10 rounded-full flex items-center justify-center mb-4">
          <Camera className="text-red-400 w-6 h-6" />
        </div>
        <p className="text-red-400 font-medium text-center">{error}</p>
        <button 
          onClick={startCamera}
          className="mt-4 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-sm transition-colors"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="relative group">
      <div className="aspect-video bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl relative">
        {capturedImage ? (
          <img src={capturedImage} alt="Captured" className="w-full h-full object-cover" />
        ) : (
          <video 
            ref={videoRef} 
            autoPlay 
            playsInline 
            className="w-full h-full object-cover mirror"
          />
        )}
        
        {!capturedImage && !stream && (
          <div className="absolute inset-0 flex items-center justify-center bg-slate-900/80 backdrop-blur-sm">
            <RefreshCw className="w-8 h-8 text-primary-500 animate-spin" />
          </div>
        )}
      </div>

      <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4">
        {!capturedImage ? (
          <button
            onClick={handleCapture}
            className="bg-primary-600 hover:bg-primary-500 text-white p-4 rounded-full shadow-xl shadow-primary-900/40 transform transition-all active:scale-95 group-hover:scale-110"
          >
            <Camera className="w-6 h-6" />
          </button>
        ) : (
          <button
            onClick={() => onCapture(null)}
            className="bg-slate-800 hover:bg-slate-700 text-white p-3 rounded-full shadow-xl transform transition-all active:scale-95"
          >
            <RefreshCw className="w-5 h-5" />
          </button>
        )}
      </div>
      
      {capturedImage && (
        <div className="absolute top-4 right-4 animate-bounce">
          <CheckCircle className="w-8 h-8 text-green-500 fill-green-500/10" />
        </div>
      )}
      
      <style>{`
        .mirror {
          transform: scaleX(-1);
        }
      `}</style>
    </div>
  );
};

export default CameraCapture;
