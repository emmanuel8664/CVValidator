import React, { useState, useMemo } from 'react';
import { CandidateAnalysis, CandidateStatus, Recommendation, GlobalAnalysis } from '../types';
import CandidateTable from './CandidateTable';
import { Download, Filter, PieChart, RefreshCw, Check, X, AlertTriangle, Lightbulb } from 'lucide-react';
import { PieChart as RePieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface Props {
  candidates: CandidateAnalysis[];
  globalInsights: string[];
  onReset: () => void;
}

const Dashboard: React.FC<Props> = ({ candidates, globalInsights, onReset }) => {
  const [filterStatus, setFilterStatus] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<'score' | 'exp'>('score');

  const filteredCandidates = useMemo(() => {
    let filtered = [...candidates];
    if (filterStatus !== 'ALL') {
      filtered = filtered.filter(c => c.recommendation === filterStatus);
    }
    return filtered.sort((a, b) => {
      if (sortBy === 'score') return b.score - a.score;
      return b.yearsExperienceRelevant - a.yearsExperienceRelevant;
    });
  }, [candidates, filterStatus, sortBy]);

  const stats = useMemo(() => {
    return {
      total: candidates.length,
      interview: candidates.filter(c => c.recommendation === Recommendation.INTERVIEW).length,
      doubtful: candidates.filter(c => c.recommendation === Recommendation.DOUBTFUL).length,
      reject: candidates.filter(c => c.recommendation === Recommendation.REJECT).length,
    };
  }, [candidates]);

  const chartData = [
    { name: 'Entrevistar', value: stats.interview, color: '#22c55e' },
    { name: 'Dudoso', value: stats.doubtful, color: '#eab308' },
    { name: 'Descartar', value: stats.reject, color: '#ef4444' },
  ].filter(d => d.value > 0);

  const handleExport = () => {
    const headers = [
      "ID", "Nombre", "Idioma", "Exp. Total", "Exp. Relevante", "Nivel Estudios", 
      "Skills Match %", "Score", "Estado", "Recomendacion", "Resumen"
    ];
    
    const csvContent = [
      headers.join(","),
      ...candidates.map(c => [
        c.id, `"${c.candidateName}"`, c.language, c.yearsExperienceTotal, c.yearsExperienceRelevant,
        `"${c.educationLevelFound}"`, c.skillsMatchPercentage, c.score, c.status, c.recommendation, `"${c.summary}"`
      ].join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "screening_resultados.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8">
      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between">
            <div>
                <p className="text-sm text-gray-500 font-medium">Total Procesados</p>
                <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
            </div>
            <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
                <PieChart className="w-6 h-6" />
            </div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between border-l-4 border-l-green-500">
             <div>
                <p className="text-sm text-gray-500 font-medium">A Entrevistar</p>
                <p className="text-2xl font-bold text-green-600">{stats.interview}</p>
            </div>
            <div className="p-3 bg-green-50 text-green-600 rounded-lg">
                <Check className="w-6 h-6" />
            </div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between border-l-4 border-l-yellow-400">
             <div>
                <p className="text-sm text-gray-500 font-medium">Dudosos</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.doubtful}</p>
            </div>
            <div className="p-3 bg-yellow-50 text-yellow-600 rounded-lg">
                <AlertTriangle className="w-6 h-6" />
            </div>
        </div>
         <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between border-l-4 border-l-red-500">
             <div>
                <p className="text-sm text-gray-500 font-medium">Descartados</p>
                <p className="text-2xl font-bold text-red-600">{stats.reject}</p>
            </div>
             <div className="p-3 bg-red-50 text-red-600 rounded-lg">
                <X className="w-6 h-6" />
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Table Section */}
        <div className="lg:col-span-2 space-y-4">
             <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                <div className="flex items-center gap-2">
                    <Filter className="w-5 h-5 text-gray-400" />
                    <select 
                        className="border-none text-sm font-medium text-gray-700 focus:ring-0 bg-transparent"
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                    >
                        <option value="ALL">Todos los candidatos</option>
                        <option value={Recommendation.INTERVIEW}>Solo Entrevistar</option>
                        <option value={Recommendation.DOUBTFUL}>Solo Dudosos</option>
                        <option value={Recommendation.REJECT}>Solo Rechazados</option>
                    </select>
                    <span className="text-gray-300">|</span>
                     <select 
                        className="border-none text-sm font-medium text-gray-700 focus:ring-0 bg-transparent"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as 'score' | 'exp')}
                    >
                        <option value="score">Ordenar por Score</option>
                        <option value="exp">Ordenar por Experiencia</option>
                    </select>
                </div>
                <div className="flex items-center gap-3">
                    <button 
                        onClick={handleExport}
                        className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                    >
                        <Download className="w-4 h-4" />
                        Exportar CSV
                    </button>
                     <button 
                        onClick={onReset}
                        className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-gray-800 rounded-lg hover:bg-gray-900 transition"
                    >
                        <RefreshCw className="w-4 h-4" />
                        Nueva Búsqueda
                    </button>
                </div>
            </div>
            
            <CandidateTable candidates={filteredCandidates} />
        </div>

        {/* Right Column: Charts & AI Insights */}
        <div className="space-y-6">
             {/* Distribution Chart */}
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Distribución</h3>
                <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <RePieChart>
                            <Pie
                                data={chartData}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={80}
                                paddingAngle={5}
                                dataKey="value"
                            >
                                {chartData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip />
                            <Legend verticalAlign="bottom" height={36}/>
                        </RePieChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* AI Recommendations Card */}
            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-6 rounded-xl border border-indigo-100 shadow-sm">
                <h3 className="text-lg font-semibold text-indigo-900 mb-4 flex items-center gap-2">
                    <Lightbulb className="w-5 h-5 text-indigo-600" />
                    Recomendaciones de IA
                </h3>
                <div className="space-y-3">
                    {globalInsights.length > 0 ? (
                        globalInsights.map((insight, idx) => (
                            <div key={idx} className="flex gap-3 items-start bg-white/60 p-3 rounded-lg">
                                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-200 text-indigo-700 flex items-center justify-center text-xs font-bold">
                                    {idx + 1}
                                </span>
                                <p className="text-sm text-indigo-900 leading-relaxed">{insight}</p>
                            </div>
                        ))
                    ) : (
                        <p className="text-sm text-indigo-400 italic">Generando insights estratégicos...</p>
                    )}
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;