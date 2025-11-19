import React, { useState } from 'react';
import VacancyForm from './components/VacancyForm';
import FileUploader from './components/FileUploader';
import Dashboard from './components/Dashboard';
import { Vacancy, CandidateAnalysis } from './types';
import { analyzeCandidate, generateGlobalInsights } from './services/geminiService';
import { DEFAULT_VACANCY } from './constants';
import { BrainCircuit, Play, Loader2 } from 'lucide-react';

function App() {
  const [step, setStep] = useState<'SETUP' | 'RESULTS'>('SETUP');
  const [vacancy, setVacancy] = useState<Vacancy>(DEFAULT_VACANCY);
  const [files, setFiles] = useState<File[]>([]);
  const [candidates, setCandidates] = useState<CandidateAnalysis[]>([]);
  const [insights, setInsights] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleProcess = async () => {
    if (files.length === 0) {
      alert("Por favor sube al menos un CV.");
      return;
    }
    if (!vacancy.title || !vacancy.requiredSkills) {
      alert("Por favor completa el título y skills obligatorias.");
      return;
    }

    setLoading(true);
    setProgress(0);
    const results: CandidateAnalysis[] = [];
    
    // Process files in parallel chunks or one by one (GenAI has rate limits, we'll do simple Promise.all for demo but strictly it should be queued)
    // We will process 3 at a time to be safe with standard quotas
    const chunkSize = 3;
    for (let i = 0; i < files.length; i += chunkSize) {
        const chunk = files.slice(i, i + chunkSize);
        const chunkPromises = chunk.map(file => analyzeCandidate(file, vacancy));
        const chunkResults = await Promise.all(chunkPromises);
        results.push(...chunkResults);
        setProgress(Math.round(((i + chunk.length) / files.length) * 100));
    }

    setCandidates(results);
    
    // Generate global insights based on all results
    const generatedInsights = await generateGlobalInsights(results, vacancy);
    setInsights(generatedInsights);

    setLoading(false);
    setStep('RESULTS');
  };

  const resetApp = () => {
    setStep('SETUP');
    setFiles([]);
    setCandidates([]);
    setInsights([]);
    setProgress(0);
  };

  return (
    <div className="min-h-screen pb-12">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <BrainCircuit className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold text-gray-900 tracking-tight">CV Screen AI</h1>
          </div>
          <div className="text-sm text-gray-500 hidden sm:block">
            Asistente Inteligente de Reclutamiento
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {loading ? (
             <div className="flex flex-col items-center justify-center h-[60vh]">
                <Loader2 className="w-16 h-16 text-blue-600 animate-spin mb-6" />
                <h2 className="text-2xl font-semibold text-gray-800 mb-2">Analizando Candidatos...</h2>
                <p className="text-gray-500 mb-8">Leyendo PDFs, extrayendo datos y comparando con la vacante.</p>
                
                <div className="w-full max-w-md bg-gray-200 rounded-full h-2.5">
                    <div 
                        className="bg-blue-600 h-2.5 rounded-full transition-all duration-300" 
                        style={{ width: `${progress}%` }}
                    ></div>
                </div>
                <p className="text-sm text-gray-500 mt-2">{progress}% Completado</p>
            </div>
        ) : step === 'SETUP' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left: Form */}
            <div className="lg:col-span-7 space-y-6">
              <div className="bg-blue-50 border border-blue-100 p-4 rounded-lg">
                <h3 className="text-blue-800 font-semibold mb-1">Instrucciones</h3>
                <p className="text-sm text-blue-600">
                  Define los requisitos de la vacante a continuación y sube los CVs en PDF. La IA analizará cada perfil automáticamente.
                </p>
              </div>
              <VacancyForm vacancy={vacancy} setVacancy={setVacancy} />
            </div>

            {/* Right: Uploader & Action */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="flex-1">
                <FileUploader files={files} setFiles={setFiles} />
              </div>
              
              <button
                onClick={handleProcess}
                disabled={files.length === 0}
                className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg flex items-center justify-center gap-2 transition-all transform hover:-translate-y-1 ${
                  files.length > 0 
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:shadow-blue-200' 
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                {files.length > 0 ? <Play className="w-5 h-5 fill-current" /> : null}
                {files.length > 0 ? `Procesar ${files.length} CVs` : 'Sube CVs para comenzar'}
              </button>
            </div>
          </div>
        ) : (
          /* Results View */
          <Dashboard 
            candidates={candidates} 
            globalInsights={insights}
            onReset={resetApp}
          />
        )}
      </main>
    </div>
  );
}

export default App;