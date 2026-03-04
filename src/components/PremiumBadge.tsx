import { Crown } from 'lucide-react';

const PremiumBadge = ({ size = 16 }: { size?: number }) => (
  <span className="inline-flex items-center gap-0.5 text-spark-gold">
    <Crown size={size} />
  </span>
);

export default PremiumBadge;
