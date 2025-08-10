import React, { useState } from 'react';
import HomePage from './components/HomePage';
import UploadSection from './components/UploadSection';
import ProcessingScreen from './components/ProcessingScreen';
import ResultsPage from './components/ResultsPage';
import EvaluationSection from './components/EvaluationSection';

export type AppState = 'home' | 'upload' | 'processing' | 'results' | 'evaluation';

export interface UploadData {
  file: File | null;
  languages: string[];
  format: string;
  enableTTS: boolean;
  enableRealTime: boolean;
}

export interface ProcessingData {
  progress: number;
  currentStep: number;
  estimatedTime: number;
}

export interface ResultsData {
  subtitles: Array<{ language: string; url: string }>;
  dubbedVideos: Array<{ language: string; url: string }>;
  embeddedVideos: Array<{ language: string; url: string }>;
  metrics: {
    bleuScore: number;
    wordErrorRate: number;
    latency: number;
    syncScore: number;
  };
}

function App() {
  const [currentState, setCurrentState] = useState<AppState>('home');
  const [uploadData, setUploadData] = useState<UploadData>({
    file: null,
    languages: [],
    format: 'srt',
    enableTTS: false,
    enableRealTime: false,
  });
  const [processingData, setProcessingData] = useState<ProcessingData>({
    progress: 0,
    currentStep: 0,
    estimatedTime: 0,
  });
  const [resultsData, setResultsData] = useState<ResultsData | null>(null);

  const handleUpload = (data: UploadData) => {
    setUploadData(data);
    setCurrentState('processing');
    
    // Simulate processing
    let progress = 0;
    let step = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 10;
      if (progress >= 33 && step === 0) {
        step = 1;
      } else if (progress >= 66 && step === 1) {
        step = 2;
      }
      
      if (progress >= 100) {
        clearInterval(interval);
        // Simulate results
        setResultsData({
          subtitles: data.languages.map(lang => ({
            language: lang,
            url: `#subtitle-${lang.toLowerCase()}`
          })),
          dubbedVideos: data.enableTTS ? data.languages.map(lang => ({
            language: lang,
            url: `#dubbed-${lang.toLowerCase()}`
          })) : [],
          embeddedVideos: data.enableRealTime ? data.languages.map(lang => ({
            language: lang,
            url: `#embedded-${lang.toLowerCase()}`
          })) : [],
          metrics: {
            bleuScore: 85.2 + Math.random() * 10,
            wordErrorRate: 3.5 + Math.random() * 2,
            latency: 125 + Math.random() * 50,
            syncScore: 92.1 + Math.random() * 5
          }
        });
        setCurrentState('results');
        return;
      }
      
      setProcessingData({
        progress: Math.min(progress, 100),
        currentStep: step,
        estimatedTime: Math.max(0, 180 - (progress * 1.8))
      });
    }, 500);
  };

  const handleBackToHome = () => {
    setCurrentState('home');
    setUploadData({
      file: null,
      languages: [],
      format: 'srt',
      enableTTS: false,
      enableRealTime: false,
    });
    setResultsData(null);
  };

  const renderCurrentSection = () => {
    switch (currentState) {
      case 'home':
        return <HomePage onNavigate={setCurrentState} />;
      case 'upload':
        return <UploadSection onUpload={handleUpload} onBack={handleBackToHome} />;
      case 'processing':
        return <ProcessingScreen data={processingData} onCancel={handleBackToHome} />;
      case 'results':
        return <ResultsPage data={resultsData!} onEvaluate={() => setCurrentState('evaluation')} onBack={handleBackToHome} />;
      case 'evaluation':
        return <EvaluationSection data={resultsData!} onBack={() => setCurrentState('results')} onHome={handleBackToHome} />;
      default:
        return <HomePage onNavigate={setCurrentState} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {renderCurrentSection()}
    </div>
  );
}

export default App;