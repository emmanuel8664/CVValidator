import React from 'react';
import { CandidateStatus, Recommendation } from '../types';
import { CheckCircle, AlertCircle, XCircle } from 'lucide-react';

interface Props {
  type: 'status' | 'recommendation';
  value: string;
}

const StatusBadge: React.FC<Props> = ({ type, value }) => {
  let colorClass = '';
  let icon = null;

  if (type === 'status') {
    switch (value) {
      case CandidateStatus.MATCH:
        colorClass = 'bg-green-100 text-green-800 border-green-200';
        icon = <CheckCircle className="w-3 h-3" />;
        break;
      case CandidateStatus.PARTIAL:
        colorClass = 'bg-yellow-100 text-yellow-800 border-yellow-200';
        icon = <AlertCircle className="w-3 h-3" />;
        break;
      case CandidateStatus.NO_MATCH:
        colorClass = 'bg-red-100 text-red-800 border-red-200';
        icon = <XCircle className="w-3 h-3" />;
        break;
      default:
        colorClass = 'bg-gray-100 text-gray-800';
    }
  } else {
    switch (value) {
      case Recommendation.INTERVIEW:
        colorClass = 'bg-green-500 text-white shadow-sm';
        break;
      case Recommendation.DOUBTFUL:
        colorClass = 'bg-yellow-500 text-white shadow-sm';
        break;
      case Recommendation.REJECT:
        colorClass = 'bg-gray-500 text-white shadow-sm';
        break;
    }
  }

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${type === 'recommendation' ? 'border-transparent' : ''} ${colorClass}`}>
      {icon}
      {value}
    </span>
  );
};

export default StatusBadge;