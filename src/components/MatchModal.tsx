import { motion, AnimatePresence } from 'framer-motion';
import type { UserProfile } from '@/types';

interface Props {
  profile: UserProfile | null;
  onClose: () => void;
}

const MatchModal = ({ profile, onClose }: Props) => (
  <AnimatePresence>
    {profile && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-foreground/50 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.7, opacity: 0 }}
          transition={{ type: 'spring', damping: 20 }}
          className="bg-card rounded-3xl p-8 text-center card-shadow max-w-sm mx-4"
          onClick={e => e.stopPropagation()}
        >
          <div className="text-5xl mb-4">🎉</div>
          <h2 className="text-2xl font-bold gradient-text mb-2">It's a Match!</h2>
          <p className="text-muted-foreground mb-4">
            You and <span className="font-semibold text-foreground">{profile.name}</span> liked each other!
          </p>
          <img
            src={profile.photos[0]}
            alt={profile.name}
            className="w-24 h-24 rounded-full object-cover mx-auto mb-6 ring-4 ring-primary/30"
          />
          <button
            onClick={onClose}
            className="gradient-primary text-primary-foreground px-8 py-3 rounded-full font-semibold hover:opacity-90 transition-opacity"
          >
            Keep Swiping
          </button>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);

export default MatchModal;
