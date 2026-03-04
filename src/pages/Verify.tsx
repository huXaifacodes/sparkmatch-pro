import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Upload } from 'lucide-react';

const Verify = () => {
  const { profile, saveProfile } = useAuth();
  const navigate = useNavigate();
  const [idPhoto, setIdPhoto] = useState<string | null>(null);
  const [selfie, setSelfie] = useState<string | null>(null);
  const status = profile?.verificationStatus || 'none';

  const handleFile = (setter: (v: string) => void) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setter(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleSubmit = () => {
    if (!profile) return;
    saveProfile({ ...profile, verificationStatus: 'pending' });
  };

  const simulateApproval = () => {
    if (!profile) return;
    saveProfile({ ...profile, verificationStatus: 'verified', verified: true });
  };

  return (
    <div className="py-4 animate-fade-in space-y-6">
      <div className="flex items-center gap-2">
        <ShieldCheck className="text-spark-green" size={24} />
        <h1 className="text-2xl font-bold">Verify Identity</h1>
      </div>

      {/* Status badge */}
      <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${
        status === 'verified' ? 'bg-spark-green/15 text-spark-green' :
        status === 'pending' ? 'bg-spark-gold/15 text-spark-gold' :
        'bg-secondary text-muted-foreground'
      }`}>
        {status === 'verified' ? '✅ Verified' : status === 'pending' ? '⏳ Under Review' : '⚪ Not Verified'}
      </div>

      {status === 'none' && (
        <>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground mb-2 block">ID Card (Front)</label>
              <label className="flex flex-col items-center justify-center h-40 rounded-2xl border-2 border-dashed border-border cursor-pointer hover:border-primary transition-colors overflow-hidden">
                {idPhoto ? <img src={idPhoto} alt="ID" className="w-full h-full object-cover" /> : (
                  <div className="flex flex-col items-center gap-2 text-muted-foreground">
                    <Upload size={24} />
                    <span className="text-sm">Upload ID</span>
                  </div>
                )}
                <input type="file" accept="image/*" onChange={handleFile(setIdPhoto)} className="hidden" />
              </label>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground mb-2 block">Selfie</label>
              <label className="flex flex-col items-center justify-center h-40 rounded-2xl border-2 border-dashed border-border cursor-pointer hover:border-primary transition-colors overflow-hidden">
                {selfie ? <img src={selfie} alt="Selfie" className="w-full h-full object-cover" /> : (
                  <div className="flex flex-col items-center gap-2 text-muted-foreground">
                    <Upload size={24} />
                    <span className="text-sm">Upload Selfie</span>
                  </div>
                )}
                <input type="file" accept="image/*" onChange={handleFile(setSelfie)} className="hidden" />
              </label>
            </div>
          </div>
          <button onClick={handleSubmit} disabled={!idPhoto || !selfie}
            className="w-full gradient-primary text-primary-foreground py-3 rounded-2xl font-semibold hover:opacity-90 transition-opacity disabled:opacity-50">
            Submit for Verification
          </button>
        </>
      )}

      {status === 'pending' && (
        <div className="space-y-4">
          <p className="text-muted-foreground">Your verification is being reviewed. This usually takes 24-48 hours.</p>
          <button onClick={simulateApproval}
            className="w-full bg-spark-green/15 text-spark-green py-3 rounded-2xl font-semibold hover:bg-spark-green/25 transition-colors">
            🧪 Simulate Approval (Demo)
          </button>
        </div>
      )}

      {status === 'verified' && (
        <p className="text-muted-foreground">Your identity has been verified! A green badge will appear on your profile.</p>
      )}

      <p className="text-xs text-muted-foreground text-center mt-4">
        ⚠️ Your data is stored locally in your browser for demo purposes.
      </p>
    </div>
  );
};

export default Verify;
