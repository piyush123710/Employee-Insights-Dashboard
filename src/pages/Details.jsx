import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/UI/Navbar';
import CameraCapture from '../components/Camera/CameraCapture';
import SignatureCanvas from '../components/Camera/SignatureCanvas';
import { mergeImageAndSignature } from '../utils/imageUtils';
import { fetchEmployeeData } from '../services/api';
import { User, MapPin, Briefcase, DollarSign, Camera, PenTool, ShieldCheck, ArrowLeft, Loader2 } from 'lucide-react';

const Details = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [photo, setPhoto] = useState(null);
  const [signature, setSignature] = useState(null);
  const [isVerifying, setIsVerifying] = useState(false);

  useEffect(() => {
    const loadEmployee = async () => {
      try {
        const data = await fetchEmployeeData();
        const employees = Array.isArray(data) ? data : (data.data || []);
        const found = employees.find(emp => emp.id.toString() === id);
        setEmployee(found);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadEmployee();
  }, [id]);

  const handleVerify = async () => {
    if (!photo || !signature) return;
    
    setIsVerifying(true);
    try {
      const mergedBlob = await mergeImageAndSignature(photo, signature);
      // Store in session/localStorage for Analytics page to access
      const auditRecords = JSON.parse(localStorage.getItem('audit_records') || '{}');
      auditRecords[id] = {
        employeeId: id,
        name: employee.name,
        mergedImage: mergedBlob,
        timestamp: new Date().toISOString()
      };
      localStorage.setItem('audit_records', JSON.stringify(auditRecords));
      
      // Artificial delay for premium feel
      setTimeout(() => {
        navigate('/analytics');
      }, 1500);
    } catch (err) {
      console.error(err);
      setIsVerifying(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <Loader2 className="w-8 h-8 text-primary-500 animate-spin" />
        </div>
      </div>
    );
  }

  if (!employee) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center p-8">
          <h2 className="text-2xl font-bold text-white mb-4">Employee not found</h2>
          <button onClick={() => navigate('/list')} className="text-primary-400 flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" /> Back to Directory
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
        <button 
          onClick={() => navigate('/list')}
          className="flex items-center gap-2 text-slate-400 hover:text-white mb-8 group transition-colors px-4 py-2 rounded-xl hover:bg-slate-900"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Directory
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Info */}
          <div className="lg:col-span-4 space-y-6">
            <div className="glass rounded-2xl p-6 overflow-hidden relative shadow-2xl">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-600/10 blur-3xl -mr-16 -mt-16"></div>
              
              <div className="w-20 h-20 bg-primary-600/20 border border-primary-500/20 rounded-3xl flex items-center justify-center mb-6 shadow-inner">
                <User className="w-10 h-10 text-primary-400" />
              </div>
              
              <h2 className="text-3xl font-extrabold text-white mb-1 tracking-tight">{employee.name}</h2>
              <p className="text-primary-400 font-semibold mb-6 tracking-wide">{employee.designation}</p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-slate-400 bg-slate-900/40 p-3 rounded-xl border border-white/5">
                  <Briefcase className="w-4 h-4 shrink-0" />
                  <span className="text-sm">Employee ID: <span className="text-slate-200 font-mono font-bold">#{employee.id}</span></span>
                </div>
                <div className="flex items-center gap-3 text-slate-400 bg-slate-900/40 p-3 rounded-xl border border-white/5">
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span className="text-sm font-medium">{employee.city}</span>
                </div>
                <div className="flex items-center gap-3 text-slate-400 bg-slate-900/40 p-3 rounded-xl border border-white/5">
                  <DollarSign className="w-4 h-4 shrink-0" />
                  <span className="text-sm">Current Salary: <span className="text-primary-400 font-bold font-mono tracking-tighter text-lg">${employee.salary?.toLocaleString()}</span></span>
                </div>
              </div>
            </div>

            <div className="glass rounded-2xl p-6 shadow-xl">
              <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-4">Verification Status</h3>
              <div className="space-y-4">
                <StatusItem 
                  icon={<Camera className="w-4 h-4" />} 
                  label="Biometric Face Capture" 
                  completed={!!photo} 
                />
                <StatusItem 
                  icon={<PenTool className="w-4 h-4" />} 
                  label="Digital Signature" 
                  completed={!!signature} 
                />
              </div>
              
              <button
                onClick={handleVerify}
                disabled={!photo || !signature || isVerifying}
                className={`w-full mt-8 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
                  photo && signature && !isVerifying
                    ? 'bg-green-600 hover:bg-green-500 text-white shadow-xl shadow-green-900/40'
                    : 'bg-slate-800 text-slate-600 cursor-not-allowed'
                }`}
              >
                {isVerifying ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    <ShieldCheck className="w-5 h-5" />
                    Submit Verification
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Interaction */}
          <div className="lg:col-span-8 space-y-8">
            <section>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center text-primary-400 border border-slate-800">1</div>
                <h3 className="text-lg font-bold text-white">Live Face Capture</h3>
              </div>
              <CameraCapture onCapture={setPhoto} capturedImage={photo} />
            </section>

            <section className={photo ? 'opacity-100' : 'opacity-40 pointer-events-none transition-opacity'}>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center text-primary-400 border border-slate-800">2</div>
                <h3 className="text-lg font-bold text-white">Digital Signature Overlay</h3>
              </div>
              <SignatureCanvas onSave={setSignature} />
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};

const StatusItem = ({ icon, label, completed }) => (
  <div className="flex items-center justify-between">
    <div className="flex items-center gap-3 text-slate-400">
      <div className={`p-2 rounded-lg ${completed ? 'bg-green-500/10 text-green-500' : 'bg-slate-800 text-slate-500'}`}>
        {icon}
      </div>
      <span className={`text-sm font-medium ${completed ? 'text-slate-200' : 'text-slate-500'}`}>{label}</span>
    </div>
    {completed && <div className="w-2 h-2 rounded-full bg-green-500"></div>}
  </div>
);

export default Details;
