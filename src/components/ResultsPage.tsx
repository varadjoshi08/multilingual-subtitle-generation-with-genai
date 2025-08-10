import React, { useState } from 'react';
import { ArrowLeft, Download, Play, Archive, Star, BarChart3 } from 'lucide-react';
import { ResultsData } from '../App';

interface ResultsPageProps {
  data: ResultsData;
  onEvaluate: () => void;
  onBack: () => void;
}

const ResultsPage: React.FC<ResultsPageProps> = ({ data, onEvaluate, onBack }) => {
  const [activeTab, setActiveTab] = useState<'subtitles' | 'dubbed' | 'embedded'>('subtitles');

  const handleDownload = (url: string, filename: string) => {
    // Simulate download
    console.log(`Downloading: ${filename} from ${url}`);
    // In a real app, this would trigger an actual download
  };

  const handleDownloadAll = () => {
    // Simulate zip download
    console.log('Downloading all files as ZIP');
  };

  const tabs = [
    { id: 'subtitles', label: 'Subtitles', count: data.subtitles.length },
    { id: 'dubbed', label: 'Dubbed Videos', count: data.dubbedVideos.length },
    { id: 'embedded', label: 'Embedded Videos', count: data.embeddedVideos.length }
  ];

  const renderMetrics = () => (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
        <BarChart3 className="w-5 h-5 mr-2 text-blue-600" />
        Quality Metrics
      </h3>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="text-center p-4 bg-blue-50 rounded-lg">
          <div className="text-2xl font-bold text-blue-600">{data.metrics.bleuScore.toFixed(1)}</div>
          <div className="text-sm text-gray-600">BLEU Score</div>
        </div>
        <div className="text-center p-4 bg-green-50 rounded-lg">
          <div className="text-2xl font-bold text-green-600">{data.metrics.wordErrorRate.toFixed(1)}%</div>
          <div className="text-sm text-gray-600">Word Error Rate</div>
        </div>
        <div className="text-center p-4 bg-purple-50 rounded-lg">
          <div className="text-2xl font-bold text-purple-600">{Math.round(data.metrics.latency)}ms</div>
          <div className="text-sm text-gray-600">Processing Latency</div>
        </div>
        <div className="text-center p-4 bg-teal-50 rounded-lg">
          <div className="text-2xl font-bold text-teal-600">{data.metrics.syncScore.toFixed(1)}%</div>
          <div className="text-sm text-gray-600">Sync Accuracy</div>
        </div>
      </div>
    </div>
  );

  const renderFileList = (files: Array<{ language: string; url: string }>, type: string) => (
    <div className="space-y-3">
      {files.map((file, index) => (
        <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              {type === 'subtitle' ? (
                <Download className="w-5 h-5 text-blue-600" />
              ) : (
                <Play className="w-5 h-5 text-blue-600" />
              )}
            </div>
            <div>
              <h4 className="font-medium text-gray-900">{file.language}</h4>
              <p className="text-sm text-gray-500">
                {type === 'subtitle' ? 'Subtitle file' : 'Video file'} • Ready for download
              </p>
            </div>
          </div>
          <button
            onClick={() => handleDownload(file.url, `${file.language.toLowerCase()}_${type}`)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
          >
            <Download className="w-4 h-4" />
            <span>Download</span>
          </button>
        </div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Upload</span>
          </button>
          
          <div className="flex space-x-4">
            <button
              onClick={handleDownloadAll}
              className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors flex items-center space-x-2"
            >
              <Archive className="w-4 h-4" />
              <span>Download All (ZIP)</span>
            </button>
            <button
              onClick={onEvaluate}
              className="bg-gradient-to-r from-blue-600 to-teal-600 text-white px-4 py-2 rounded-lg hover:from-blue-700 hover:to-teal-700 transition-colors flex items-center space-x-2"
            >
              <Star className="w-4 h-4" />
              <span>Rate Quality</span>
            </button>
          </div>
        </div>

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Processing Complete!</h1>
          <p className="text-gray-600">Your multilingual subtitles are ready for download</p>
        </div>

        {/* Quality Metrics */}
        {renderMetrics()}

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="border-b border-gray-200">
            <nav className="flex">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex-1 px-6 py-4 text-center font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab.label}
                  {tab.count > 0 && (
                    <span className="ml-2 bg-gray-200 text-gray-600 px-2 py-1 rounded-full text-xs">
                      {tab.count}
                    </span>
                  )}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'subtitles' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Subtitle Files</h3>
                {data.subtitles.length > 0 ? (
                  renderFileList(data.subtitles, 'subtitle')
                ) : (
                  <p className="text-gray-500 text-center py-8">No subtitle files generated</p>
                )}
              </div>
            )}

            {activeTab === 'dubbed' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Dubbed Videos</h3>
                {data.dubbedVideos.length > 0 ? (
                  renderFileList(data.dubbedVideos, 'dubbed')
                ) : (
                  <p className="text-gray-500 text-center py-8">TTS dubbing was not enabled for this video</p>
                )}
              </div>
            )}

            {activeTab === 'embedded' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Videos with Embedded Subtitles</h3>
                {data.embeddedVideos.length > 0 ? (
                  renderFileList(data.embeddedVideos, 'embedded')
                ) : (
                  <p className="text-gray-500 text-center py-8">Real-time subtitles were not enabled for this video</p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultsPage;