import React from 'react';
import { ArrowLeft, Mic, Languages, FileText, X } from 'lucide-react';
import { ProcessingData } from '../App';

interface ProcessingScreenProps {
  data: ProcessingData;
  onCancel: () => void;
}

const ProcessingScreen: React.FC<ProcessingScreenProps> = ({ data, onCancel }) => {
  const steps = [
    {
      id: 0,
      icon: <Mic className="w-8 h-8" />,
      title: "Speech Recognition",
      description: "Extracting audio and converting speech to text using Whisper AI"
    },
    {
      id: 1,
      icon: <Languages className="w-8 h-8" />,
      title: "Translation",
      description: "Translating content to selected languages using NLLB models"
    },
    {
      id: 2,
      icon: <FileText className="w-8 h-8" />,
      title: "Subtitle Generation",
      description: "Generating subtitle files and syncing with video timeline"
    }
  ];

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-8">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-2xl font-bold text-gray-900">Processing Your Video</h1>
            <button
              onClick={onCancel}
              className="text-gray-400 hover:text-red-500 transition-colors"
              title="Cancel Processing"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-700">Progress</span>
              <span className="text-sm font-medium text-blue-600">{Math.round(data.progress)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className="bg-gradient-to-r from-blue-600 to-teal-600 h-3 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${data.progress}%` }}
              ></div>
            </div>
          </div>

          {/* Steps */}
          <div className="space-y-6 mb-8">
            {steps.map((step, index) => {
              const isActive = data.currentStep === step.id;
              const isCompleted = data.currentStep > step.id;
              const isUpcoming = data.currentStep < step.id;

              return (
                <div key={step.id} className="flex items-start space-x-4">
                  <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                    isCompleted 
                      ? 'bg-green-100 text-green-600' 
                      : isActive 
                        ? 'bg-blue-100 text-blue-600 animate-pulse' 
                        : 'bg-gray-100 text-gray-400'
                  }`}>
                    {step.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className={`font-semibold transition-colors ${
                      isCompleted 
                        ? 'text-green-800' 
                        : isActive 
                          ? 'text-blue-800' 
                          : 'text-gray-500'
                    }`}>
                      {step.title}
                      {isActive && (
                        <span className="ml-2 inline-block">
                          <div className="flex space-x-1">
                            <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"></div>
                            <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                            <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                          </div>
                        </span>
                      )}
                    </h3>
                    <p className={`text-sm transition-colors ${
                      isCompleted 
                        ? 'text-green-600' 
                        : isActive 
                          ? 'text-blue-600' 
                          : 'text-gray-400'
                    }`}>
                      {step.description}
                    </p>
                  </div>
                  <div className="flex-shrink-0">
                    {isCompleted && (
                      <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Time Estimate */}
          <div className="bg-gray-50 rounded-lg p-4 text-center">
            <p className="text-sm text-gray-600 mb-1">Estimated time remaining</p>
            <p className="text-2xl font-bold text-blue-600">{formatTime(data.estimatedTime)}</p>
          </div>

          {/* Cancel Button */}
          <div className="text-center mt-6">
            <button
              onClick={onCancel}
              className="text-gray-500 hover:text-red-600 transition-colors text-sm"
            >
              Cancel Processing
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProcessingScreen;