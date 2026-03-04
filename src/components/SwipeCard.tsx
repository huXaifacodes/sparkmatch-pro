import { motion, useMotionValue, useTransform } from 'framer-motion';
import { MapPin } from 'lucide-react';
import type { UserProfile } from '@/types';
import VerifiedBadge from './VerifiedBadge';
import PremiumBadge from './PremiumBadge';

interface Props {
  profile: UserProfile;
  onSwipe: (dir: 'left' | 'right') => void;
  active: boolean;
}

const SwipeCard = ({ profile, onSwipe, active }: Props) => {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-15, 15]);
  const likeOpacity = useTransform(x, [0, 100], [0, 1]);
  const nopeOpacity = useTransform(x, [-100, 0], [1, 0]);

  const handleDragEnd = (_: any, info: { offset: { x: number } }) => {
    if (info.offset.x > 100) onSwipe('right');
    else if (info.offset.x < -100) onSwipe('left');
  };

  if (!active) return null;

  return (
    <motion.div
      className="absolute inset-0"
      style={{ x, rotate }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.8}
      onDragEnd={handleDragEnd}
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      whileTap={{ cursor: 'grabbing' }}
    >
      <div className="relative w-full h-full rounded-3xl overflow-hidden card-shadow">
        <img
          src={profile.photos[0]}
          alt={profile.name}
          className="w-full h-full object-cover"
        />
        {/* Like / Nope stamps */}
        <motion.div
          style={{ opacity: likeOpacity }}
          className="absolute top-8 left-6 border-4 border-spark-green text-spark-green px-4 py-1 rounded-lg text-2xl font-bold -rotate-12"
        >
          LIKE
        </motion.div>
        <motion.div
          style={{ opacity: nopeOpacity }}
          className="absolute top-8 right-6 border-4 border-destructive text-destructive px-4 py-1 rounded-lg text-2xl font-bold rotate-12"
        >
          NOPE
        </motion.div>

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-transparent to-transparent" />

        {/* Info */}
        <div className="absolute bottom-0 left-0 right-0 p-6 text-primary-foreground">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-2xl font-bold">{profile.name}, {profile.age}</h3>
            {profile.verified && <VerifiedBadge size={20} />}
            {profile.premium && <PremiumBadge size={20} />}
          </div>
          <div className="flex items-center gap-1 text-primary-foreground/80 text-sm mb-2">
            <MapPin size={14} />
            <span>{profile.location}</span>
          </div>
          <p className="text-sm text-primary-foreground/90 line-clamp-2">{profile.bio}</p>
          <div className="flex flex-wrap gap-1.5 mt-3">
            {profile.interests.slice(0, 4).map(i => (
              <span key={i} className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-foreground/20 backdrop-blur-sm">
                {i}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default SwipeCard;
