import { ShieldCheck } from 'lucide-react';

const VerifiedBadge = ({ size = 16 }: { size?: number }) => (
  <span className="inline-flex items-center gap-0.5 text-spark-green">
    <ShieldCheck size={size} />
  </span>
);

export default VerifiedBadge;
