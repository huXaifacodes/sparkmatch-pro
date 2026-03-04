import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { Camera, ShieldCheck, Crown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import VerifiedBadge from '@/components/VerifiedBadge';
import type { UserProfile } from '@/types';

const INTEREST_OPTIONS = ['Travel', 'Music', 'Coffee', 'Fitness', 'Art', 'Photography', 'Cooking', 'Hiking', 'Reading', 'Gaming', 'Yoga', 'Dancing', 'Movies', 'Nature', 'Wine', 'Surfing'];

const Profile = () => {
  const { user, profile, saveProfile } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState(profile?.name || user?.name || '');
  const [age, setAge] = useState(profile?.age?.toString() || '25');
  const [bio, setBio] = useState(profile?.bio || '');
  const [location, setLocation] = useState(profile?.location || '');
  const [interests, setInterests] = useState<string[]>(profile?.interests || []);
  const [photos, setPhotos] = useState<string[]>(profile?.photos || []);
  const [premium, setPremium] = useState(profile?.premium || false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (profile) {
      setName(profile.name);
      setAge(profile.age.toString());
      setBio(profile.bio);
      setLocation(profile.location);
      setInterests(profile.interests);
      setPhotos(profile.photos);
      setPremium(profile.premium);
    }
  }, [profile]);

  const handlePhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    Array.from(files).forEach(f => {
      const reader = new FileReader();
      reader.onload = () => setPhotos(prev => [...prev, reader.result as string]);
      reader.readAsDataURL(f);
    });
  };

  const toggleInterest = (i: string) => {
    setInterests(prev => prev.includes(i) ? prev.filter(x => x !== i) : [...prev, i]);
  };

  const handleSave = () => {
    const p: UserProfile = {
      id: 'me',
      name,
      age: parseInt(age) || 25,
      bio,
      location,
      interests,
      photos,
      verified: profile?.verified || false,
      verificationStatus: profile?.verificationStatus || 'none',
      premium,
    };
    saveProfile(p);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="py-4 animate-fade-in space-y-6">
      <h1 className="text-2xl font-bold">Your Profile</h1>

      {/* Photos */}
      <div>
        <label className="text-sm font-medium text-muted-foreground mb-2 block">Photos</label>
        <div className="flex gap-3 flex-wrap">
          {photos.map((p, i) => (
            <div key={i} className="relative w-20 h-20 rounded-2xl overflow-hidden">
              <img src={p} alt="" className="w-full h-full object-cover" />
              <button
                onClick={() => setPhotos(prev => prev.filter((_, idx) => idx !== i))}
                className="absolute top-0.5 right-0.5 w-5 h-5 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center text-xs"
              >×</button>
            </div>
          ))}
          <label className="w-20 h-20 rounded-2xl border-2 border-dashed border-border flex items-center justify-center cursor-pointer hover:border-primary transition-colors">
            <Camera size={20} className="text-muted-foreground" />
            <input type="file" accept="image/*" multiple onChange={handlePhoto} className="hidden" />
          </label>
        </div>
      </div>

      {/* Fields */}
      <div className="space-y-3">
        <input value={name} onChange={e => setName(e.target.value)} placeholder="Name"
          className="w-full px-4 py-3 rounded-2xl bg-secondary text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/50" />
        <input value={age} onChange={e => setAge(e.target.value)} placeholder="Age" type="number"
          className="w-full px-4 py-3 rounded-2xl bg-secondary text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/50" />
        <textarea value={bio} onChange={e => setBio(e.target.value)} placeholder="Bio" rows={3}
          className="w-full px-4 py-3 rounded-2xl bg-secondary text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/50 resize-none" />
        <input value={location} onChange={e => setLocation(e.target.value)} placeholder="Location"
          className="w-full px-4 py-3 rounded-2xl bg-secondary text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/50" />
      </div>

      {/* Interests */}
      <div>
        <label className="text-sm font-medium text-muted-foreground mb-2 block">Interests</label>
        <div className="flex flex-wrap gap-2">
          {INTEREST_OPTIONS.map(i => (
            <button key={i} onClick={() => toggleInterest(i)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                interests.includes(i)
                  ? 'gradient-primary text-primary-foreground'
                  : 'bg-secondary text-secondary-foreground hover:bg-muted'
              }`}>
              {i}
            </button>
          ))}
        </div>
      </div>

      {/* Verification */}
      <div className="bg-card rounded-2xl p-4 card-shadow space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck size={20} className="text-spark-green" />
            <span className="font-medium">Verification</span>
          </div>
          {profile?.verified && <VerifiedBadge size={20} />}
        </div>
        <button onClick={() => navigate('/verify')}
          className="w-full py-2.5 rounded-xl bg-secondary text-secondary-foreground font-medium hover:bg-muted transition-colors">
          {profile?.verificationStatus === 'verified' ? '✅ Verified' :
            profile?.verificationStatus === 'pending' ? '⏳ Under Review' :
              'Verify Identity'}
        </button>
      </div>

      {/* Premium */}
      <div className="bg-card rounded-2xl p-4 card-shadow">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Crown size={20} className="text-spark-gold" />
            <span className="font-medium">SparkMatch Premium</span>
          </div>
          <button onClick={() => { setPremium(!premium); }}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
              premium ? 'gradient-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'
            }`}>
            {premium ? 'Active' : 'Upgrade'}
          </button>
        </div>
      </div>

      {/* Save */}
      <button onClick={handleSave}
        className="w-full gradient-primary text-primary-foreground py-3 rounded-2xl font-semibold hover:opacity-90 transition-opacity">
        {saved ? '✓ Saved!' : 'Save Profile'}
      </button>
    </div>
  );
};

export default Profile;
