import React, { useState } from 'react';
import { ArrowLeft, Star, Send, Home, TrendingUp } from 'lucide-react';
import { ResultsData } from '../App';

interface EvaluationSectionProps {
  data: ResultsData;
  onBack: () => void;
  onHome: () => void;
}

const EvaluationSection: React.FC<EvaluationSectionProps> = ({ data, onBack, onHome }) => {
  const [ratings, setRatings] = useState({
    fluency: 0,
    accuracy: 0,
    timing: 0
  });
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleRatingChange = (category: keyof typeof ratings, rating: number) => {
    setRatings(prev => ({ ...prev, [category]: rating }));
  };

  const handleSubmit = () => {
    // Simulate submission
    console.log('Feedback submitted:', { ratings, comment });
    setSubmitted(true);
  };

  const StarRating = ({ 
    rating, 
    onRatingChange, 
    label 
  }: { 
    rating: number; 
    onRatingChange: (rating: number) => void; 
    label: string; 
  }) => (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">{label}</label>
      <div className="flex space-x-1">
        {[1, 2, 3, 4, 5].map(star => (
          <button
            key={star}
            onClick={() => onRatingChange(star)}
            className={`w-8 h-8 transition-colors ${
              star <= rating ? 'text-yellow-400' : 'text-gray-300'
            } hover:text-yellow-400`}
          >
            <Star className="w-full h-full fill-current" />
          </button>
        ))}
      </div>
    </div>
  );

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center py-8">
        <div className="max-w-md mx-auto px-4 text-center">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Thank You!</h2>
            <p className="text-gray-600 mb-6">Your feedback helps us improve our AI models and provide better results.</p>
            <div className="space-y-3">
              <button
                onClick={onBack}
                className="w-full bg-gradient-to-r from-blue-600 to-teal-600 text-white px-6 py-3 rounded-lg hover:from-blue-700 hover:to-teal-700 transition-colors"
              >
                Back to Results
              </button>
              <button
                onClick={onHome}
                className="w-full border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:border-blue-600 hover:text-blue-600 transition-colors flex items-center justify-center space-x-2"
              >
                <Home className="w-4 h-4" />
                <span>Process Another Video</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center mb-8">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Results</span>
          </button>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Automated Metrics */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <TrendingUp className="w-6 h-6 mr-2 text-blue-600" />
              Automated Metrics
            </h2>
            
            <div className="space-y-6">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium text-gray-700">BLEU Score</span>
                  <span className="text-xl font-bold text-blue-600">{data.metrics.bleuScore.toFixed(1)}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full" 
                    style={{ width: `${data.metrics.bleuScore}%` }}
                  ></div>
                </div>
                <p className="text-sm text-gray-500 mt-1">Translation quality measurement</p>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium text-gray-700">Word Error Rate</span>
                  <span className="text-xl font-bold text-green-600">{data.metrics.wordErrorRate.toFixed(1)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-green-600 h-2 rounded-full" 
                    style={{ width: `${100 - data.metrics.wordErrorRate}%` }}
                  ></div>
                </div>
                <p className="text-sm text-gray-500 mt-1">Speech recognition accuracy</p>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium text-gray-700">Processing Latency</span>
                  <span className="text-xl font-bold text-purple-600">{Math.round(data.metrics.latency)}ms</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-purple-600 h-2 rounded-full" 
                    style={{ width: `${Math.min(100, (300 - data.metrics.latency) / 3)}%` }}
                  ></div>
                </div>
                <p className="text-sm text-gray-500 mt-1">Time per second of video</p>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium text-gray-700">Subtitle Sync Score</span>
                  <span className="text-xl font-bold text-teal-600">{data.metrics.syncScore.toFixed(1)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-teal-600 h-2 rounded-full" 
                    style={{ width: `${data.metrics.syncScore}%` }}
                  ></div>
                </div>
                <p className="text-sm text-gray-500 mt-1">Timestamp alignment accuracy</p>
              </div>
            </div>
          </div>

          {/* User Feedback */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <Star className="w-6 h-6 mr-2 text-yellow-500" />
              Your Feedback
            </h2>

            <div className="space-y-6">
              <StarRating
                rating={ratings.fluency}
                onRatingChange={(rating) => handleRatingChange('fluency', rating)}
                label="Fluency - How natural do the translations sound?"
              />

              <StarRating
                rating={ratings.accuracy}
                onRatingChange={(rating) => handleRatingChange('accuracy', rating)}
                label="Accuracy - How well do subtitles match the spoken content?"
              />

              <StarRating
                rating={ratings.timing}
                onRatingChange={(rating) => handleRatingChange('timing', rating)}
                label="Timing - How well are subtitles synchronized with speech?"
              />

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Additional Comments (Optional)
                </label>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  rows={4}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Share any specific feedback about the subtitle quality, translation accuracy, or suggestions for improvement..."
                />
              </div>

              <button
                onClick={handleSubmit}
                disabled={Object.values(ratings).some(r => r === 0)}
                className={`w-full py-3 px-4 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center space-x-2 ${
                  Object.values(ratings).some(r => r === 0)
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-gradient-to-r from-blue-600 to-teal-600 text-white hover:from-blue-700 hover:to-teal-700 transform hover:scale-105'
                }`}
              >
                <Send className="w-4 h-4" />
                <span>Submit Feedback</span>
              </button>

              {Object.values(ratings).some(r => r === 0) && (
                <p className="text-sm text-gray-500 text-center">
                  Please rate all categories before submitting
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EvaluationSection;