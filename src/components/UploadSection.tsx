import React, { useState, useRef } from 'react';
import { Upload, ArrowLeft, Video, Languages, FileText, Mic, Radio } from 'lucide-react';
import { UploadData } from '../App';

interface UploadSectionProps {
  onUpload: (data: UploadData) => void;
  onBack: () => void;
}

const UploadSection: React.FC<UploadSectionProps> = ({ onUpload, onBack }) => {
  const [file, setFile] = useState<File | null>(null);
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);
  const [format, setFormat] = useState('srt');
  const [enableTTS, setEnableTTS] = useState(false);
  const [enableRealTime, setEnableRealTime] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const supportedLanguages = [
    'English', 'Spanish', 'French', 'German', 'Italian', 'Portuguese',
    'Hindi', 'Marathi', 'Tamil', 'Bengali', 'Telugu', 'Gujarati',
    'Chinese (Simplified)', 'Chinese (Traditional)', 'Japanese', 'Korean',
    'Arabic', 'Russian', 'Dutch', 'Swedish', 'Norwegian', 'Danish'
  ];

  const supportedFormats = [
    { value: 'srt', label: 'SRT - SubRip Subtitle' },
    { value: 'vtt', label: 'VTT - WebVTT' },
    { value: 'txt', label: 'TXT - Plain Text' },
    { value: 'json', label: 'JSON - Structured Data' }
  ];

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      const selectedFile = files[0];
      if (selectedFile.type.startsWith('video/')) {
        setFile(selectedFile);
      }
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      setFile(files[0]);
    }
  };

  const handleLanguageToggle = (language: string) => {
    setSelectedLanguages(prev => 
      prev.includes(language) 
        ? prev.filter(l => l !== language)
        : [...prev, language]
    );
  };

  const handleSubmit = () => {
    if (!file || selectedLanguages.length === 0) return;
    
    onUpload({
      file,
      languages: selectedLanguages,
      format,
      enableTTS,
      enableRealTime
    });
  };

  const isValid = file && selectedLanguages.length > 0;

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
            <span>Back to Home</span>
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Upload Your Video</h1>
            <p className="text-gray-600">Generate multilingual subtitles with AI-powered accuracy</p>
          </div>

          {/* File Upload */}
          <div className="mb-8">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Video File
            </label>
            <div
              className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-all duration-200 ${
                dragActive 
                  ? 'border-blue-500 bg-blue-50' 
                  : file 
                    ? 'border-green-500 bg-green-50' 
                    : 'border-gray-300 hover:border-gray-400'
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="video/*"
                onChange={handleFileSelect}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              
              {file ? (
                <div className="flex items-center justify-center space-x-3">
                  <Video className="w-8 h-8 text-green-600" />
                  <div className="text-left">
                    <p className="font-medium text-gray-900">{file.name}</p>
                    <p className="text-sm text-gray-500">{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
                  </div>
                </div>
              ) : (
                <div>
                  <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-lg font-medium text-gray-700 mb-2">
                    Drop your video here or click to browse
                  </p>
                  <p className="text-sm text-gray-500">
                    Supports MP4, MOV, AVI, MKV files up to 500MB
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Language Selection */}
          <div className="mb-8">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              <Languages className="w-4 h-4 inline mr-2" />
              Output Languages (Select multiple)
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 max-h-60 overflow-y-auto border border-gray-200 rounded-lg p-4">
              {supportedLanguages.map(language => (
                <label key={language} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedLanguages.includes(language)}
                    onChange={() => handleLanguageToggle(language)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">{language}</span>
                </label>
              ))}
            </div>
            {selectedLanguages.length > 0 && (
              <p className="text-sm text-blue-600 mt-2">
                {selectedLanguages.length} language{selectedLanguages.length > 1 ? 's' : ''} selected
              </p>
            )}
          </div>

          {/* Format Selection */}
          <div className="mb-8">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              <FileText className="w-4 h-4 inline mr-2" />
              Subtitle Format
            </label>
            <select
              value={format}
              onChange={(e) => setFormat(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              {supportedFormats.map(fmt => (
                <option key={fmt.value} value={fmt.value}>
                  {fmt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Optional Features */}
          <div className="mb-8 space-y-4">
            <h3 className="text-lg font-medium text-gray-900">Optional Features</h3>
            
            <label className="flex items-start space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={enableTTS}
                onChange={(e) => setEnableTTS(e.target.checked)}
                className="mt-1 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <div>
                <div className="flex items-center space-x-2">
                  <Mic className="w-4 h-4 text-gray-600" />
                  <span className="font-medium text-gray-900">Enable TTS Dubbing</span>
                </div>
                <p className="text-sm text-gray-600">Generate audio versions in selected languages</p>
              </div>
            </label>

            <label className="flex items-start space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={enableRealTime}
                onChange={(e) => setEnableRealTime(e.target.checked)}
                className="mt-1 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <div>
                <div className="flex items-center space-x-2">
                  <Radio className="w-4 h-4 text-gray-600" />
                  <span className="font-medium text-gray-900">Enable Real-Time Subtitles</span>
                </div>
                <p className="text-sm text-gray-600">For streaming or live meeting support</p>
              </div>
            </label>
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <button
              onClick={handleSubmit}
              disabled={!isValid}
              className={`px-8 py-4 rounded-lg font-semibold transition-all duration-200 ${
                isValid
                  ? 'bg-gradient-to-r from-blue-600 to-teal-600 text-white hover:from-blue-700 hover:to-teal-700 transform hover:scale-105 shadow-lg'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              {!file ? 'Please select a video file' :
               selectedLanguages.length === 0 ? 'Please select output languages' :
               'Start Processing'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadSection;