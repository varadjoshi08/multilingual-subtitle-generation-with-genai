import React from 'react';
import { 
  Play, 
  Languages, 
  Mic, 
  Download, 
  Accessibility, 
  Zap, 
  Globe,
  ArrowRight,
  CheckCircle,
  Users,
  Shield
} from 'lucide-react';
import { AppState } from '../App';

interface HomePageProps {
  onNavigate: (state: AppState) => void;
}

const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const features = [
    {
      icon: <Languages className="w-6 h-6" />,
      title: "Multilingual Subtitle Generation",
      description: "Support for 200+ languages including regional variants"
    },
    {
      icon: <Mic className="w-6 h-6" />,
      title: "Optional TTS Dubbing",
      description: "Generate natural-sounding audio in selected languages"
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Real-time Processing",
      description: "Fast processing with live subtitle generation support"
    },
    {
      icon: <Download className="w-6 h-6" />,
      title: "Multiple Export Formats",
      description: "Export in .srt, .vtt, .txt, .json and more formats"
    },
    {
      icon: <Accessibility className="w-6 h-6" />,
      title: "Accessibility Support",
      description: "Designed for Deaf and Hard-of-Hearing users"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Accurate Results",
      description: "AI-powered accuracy with quality evaluation metrics"
    }
  ];

  const popularLanguages = [
    "English", "Spanish", "French", "German", "Hindi", "Marathi", 
    "Tamil", "Bengali", "Chinese", "Japanese", "Arabic", "Portuguese"
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-blue-600 to-teal-600 p-2 rounded-lg">
                <Globe className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                SubtitleAI
              </h1>
            </div>
            <nav className="hidden md:flex space-x-6">
              <a href="#features" className="text-gray-600 hover:text-blue-600 transition-colors">Features</a>
              <a href="#languages" className="text-gray-600 hover:text-blue-600 transition-colors">Languages</a>
              <a href="#about" className="text-gray-600 hover:text-blue-600 transition-colors">About</a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-teal-600/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            AI-Powered
            <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent block">
              Multilingual Subtitles
            </span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Generate accurate multilingual subtitles from your videos using advanced AI models. 
            Support for 200+ languages with optional TTS dubbing and real-time processing.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button
              onClick={() => onNavigate('upload')}
              className="bg-gradient-to-r from-blue-600 to-teal-600 text-white px-8 py-4 rounded-lg font-semibold hover:from-blue-700 hover:to-teal-700 transition-all duration-200 transform hover:scale-105 shadow-lg flex items-center justify-center space-x-2"
            >
              <Play className="w-5 h-5" />
              <span>Upload Video</span>
            </button>
            <button
              onClick={() => onNavigate('upload')}
              className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-lg font-semibold hover:border-blue-600 hover:text-blue-600 transition-all duration-200 flex items-center justify-center space-x-2"
            >
              <span>Try Demo</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          {/* Technical Overview */}
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-16 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">How It Works</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="bg-blue-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Mic className="w-8 h-8 text-blue-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Speech Recognition</h4>
                <p className="text-gray-600 text-sm">OpenAI Whisper extracts accurate speech from your video</p>
              </div>
              <div className="text-center">
                <div className="bg-teal-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Languages className="w-8 h-8 text-teal-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Translation</h4>
                <p className="text-gray-600 text-sm">Meta NLLB translates to 200+ languages accurately</p>
              </div>
              <div className="text-center">
                <div className="bg-purple-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Download className="w-8 h-8 text-purple-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Processing</h4>
                <p className="text-gray-600 text-sm">FFmpeg processes and syncs subtitles perfectly</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Powerful Features</h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Everything you need for professional multilingual subtitle generation
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="group p-6 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-200">
                <div className="text-blue-600 mb-4 group-hover:scale-110 transition-transform duration-200">
                  {feature.icon}
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h4>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Languages Section */}
      <section id="languages" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Supported Languages</h3>
            <p className="text-gray-600">200+ languages including major regional dialects</p>
          </div>
          
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h4 className="text-xl font-semibold text-gray-900 mb-6 text-center">Popular Languages</h4>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
              {popularLanguages.map((language, index) => (
                <div key={index} className="flex items-center space-x-2 p-3 rounded-lg bg-gray-50 hover:bg-blue-50 transition-colors">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-gray-700">{language}</span>
                </div>
              ))}
            </div>
            
            <div className="text-center">
              <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-teal-600 text-white px-6 py-3 rounded-full">
                <Users className="w-5 h-5" />
                <span className="font-semibold">200+ Total Languages Supported</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Accessibility Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-blue-600 to-teal-600 rounded-2xl p-8 text-white text-center">
            <Accessibility className="w-16 h-16 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-4">Accessibility First</h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Designed with accessibility in mind, supporting visual subtitles and audio descriptions 
              for Deaf and Hard-of-Hearing users. Meeting WCAG 2.1 AA standards.
            </p>
            <button
              onClick={() => onNavigate('upload')}
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Start Creating Accessible Content
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="bg-gradient-to-r from-blue-600 to-teal-600 p-2 rounded-lg">
              <Globe className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl font-bold">SubtitleAI</h2>
          </div>
          <p className="text-gray-400 mb-8">Making video content accessible worldwide</p>
          <p className="text-sm text-gray-500">
            © 2025 SubtitleAI. Powered by advanced AI models for speech recognition and translation.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;