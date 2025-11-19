import React from 'react';
import { CandidateAnalysis, Recommendation, CandidateStatus } from '../types';
import StatusBadge from './StatusBadge';
import { ExternalLink } from 'lucide-react';

interface Props {
  candidates: CandidateAnalysis[];
}

const CandidateTable: React.FC<Props> = ({ candidates }) => {
  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
      <table className="min-w-full divide-y divide-gray-200 bg-white">
        <thead className="bg-gray-50">
          <tr>
            <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Score</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Candidato</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Estado</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Exp. Total / Rel.</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Estudios</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Skills Match</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Recomendación</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Resumen IA</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {candidates.map((candidate) => (
            <tr key={candidate.id} className="hover:bg-gray-50 transition-colors group">
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                  <div className={`relative w-10 h-10 flex items-center justify-center rounded-full font-bold text-sm ${
                    candidate.score >= 80 ? 'bg-green-100 text-green-700' : 
                    candidate.score >= 50 ? 'bg-yellow-100 text-yellow-700' : 
                    'bg-red-100 text-red-700'
                  }`}>
                    {candidate.score}
                  </div>
                </div>
              </td>
              <td className="px-6 py-4">
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-gray-900">{candidate.candidateName}</span>
                  <div className="flex items-center gap-1 mt-0.5">
                    <span className="text-xs text-gray-500 bg-gray-100 px-1.5 rounded">{candidate.language}</span>
                    <span className="text-xs text-gray-400 truncate max-w-[100px]">{candidate.filename}</span>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                 <StatusBadge type="status" value={candidate.status} />
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                 <div className="flex flex-col">
                    <span className="font-medium">{candidate.yearsExperienceRelevant} años rel.</span>
                    <span className="text-xs text-gray-400">de {candidate.yearsExperienceTotal} totales</span>
                 </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                {candidate.educationLevelFound}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="w-full max-w-[100px]">
                    <div className="flex justify-between text-xs mb-1">
                        <span className="text-gray-500">{candidate.skillsMatchPercentage}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5">
                        <div 
                            className="bg-blue-600 h-1.5 rounded-full" 
                            style={{ width: `${candidate.skillsMatchPercentage}%` }}
                        ></div>
                    </div>
                    <div className="mt-1 text-[10px] text-gray-400">
                        Deseable: {candidate.desirableSkillsIntensity}
                    </div>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <StatusBadge type="recommendation" value={candidate.recommendation} />
              </td>
              <td className="px-6 py-4">
                <p className="text-sm text-gray-600 line-clamp-2 min-w-[200px] max-w-[300px]" title={candidate.summary}>
                    {candidate.summary}
                </p>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CandidateTable;