import React, { useState } from 'react';
import axios from 'axios';
import { Upload, FileText, CheckCircle, AlertTriangle, Briefcase, BarChart2 } from 'lucide-react';
import { Radar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

function App() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.type === 'application/pdf') {
      setFile(selectedFile);
      setError(null);
    } else {
      setFile(null);
      setError("Please upload a valid PDF file.");
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await axios.post("http://localhost:8000/api/analyze", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      setResult(response.data.data);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.detail || "An error occurred during analysis.");
    } finally {
      setLoading(false);
    }
  };

  const renderRadarChart = () => {
    if (!result) return null;
    
    const data = {
      labels: ['Python', 'SQL', 'Machine Learning', 'Communication', 'Agile', 'Cloud'],
      datasets: [
        {
          label: 'Required for ' + result.matched_role,
          data: [100, 100, 100, 100, 100, 100],
          backgroundColor: 'rgba(79, 70, 229, 0.2)',
          borderColor: 'rgba(79, 70, 229, 1)',
          borderWidth: 2,
        },
        {
          label: 'Your Skills',
          data: [80, 60, result.similarity_score, 90, 70, 50],
          backgroundColor: 'rgba(16, 185, 129, 0.2)',
          borderColor: 'rgba(16, 185, 129, 1)',
          borderWidth: 2,
        },
      ],
    };

    return <Radar data={data} />;
  };

  return (
    <div className="min-h-screen gradient-bg text-gray-800 font-sans">
      {/* Navbar */}
      <nav className="floating-card fixed w-full z-50 top-0 px-6 py-4 flex justify-between items-center animate-pulse-glow">
        <div className="flex items-center space-x-2">
          <Briefcase className="w-8 h-8 text-indigo-600" />
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-emerald-500">
            CareerIntel
          </span>
        </div>
        <div>
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-full font-medium transition-all shadow-md hover:shadow-lg hover-lift">
            Dashboard
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-24 pb-12 px-4 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Sidebar / Upload Section */}
        <div className="lg:col-span-4 space-y-6">
          <div className="floating-card rounded-2xl p-6 shadow-xl hover-lift">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
              <Upload className="w-6 h-6 mr-2 text-indigo-600" />
              Upload Resume
            </h2>
            <p className="text-gray-600 mb-6 text-sm">
              Upload your PDF resume to receive an AI-powered career analysis, skill gap identification, and a personalized learning roadmap.
            </p>
            
            <div className="border-2 border-dashed border-indigo-300 rounded-xl p-8 text-center hover:bg-indigo-100 transition-all cursor-pointer group relative hover-lift">
              <input 
                type="file" 
                accept=".pdf" 
                onChange={handleFileChange} 
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              <FileText className="w-12 h-12 text-indigo-500 mx-auto mb-3 group-hover:text-indigo-700 transition-all" />
              <p className="text-sm font-medium text-gray-700">
                {file ? file.name : "Drag & drop your PDF here"}
              </p>
              <p className="text-xs text-gray-500 mt-1">or click to browse</p>
            </div>

            {error && (
              <div className="mt-4 p-3 bg-red-50 text-red-600 text-sm rounded-lg flex items-center">
                <AlertTriangle className="w-4 h-4 mr-2 flex-shrink-0" />
                {error}
              </div>
            )}

            <button 
              onClick={handleUpload}
              disabled={!file || loading}
              className={`mt-6 w-full py-3 rounded-xl font-bold text-white transition-all shadow-md hover-lift ${
                !file || loading 
                  ? "bg-gray-400 cursor-not-allowed" 
                  : "bg-gradient-to-r from-indigo-600 to-emerald-500 hover:shadow-lg hover:opacity-90"
              }`}
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Analyzing...
                </span>
              ) : "Analyze Resume"}
            </button>
          </div>
        </div>

        {/* Results Section */}
        <div className="lg:col-span-8 space-y-6">
          {!result && !loading && (
            <div className="floating-card rounded-2xl p-12 shadow-xl flex flex-col items-center justify-center h-full min-h-[400px] text-center hover-lift">
              <BarChart2 className="w-20 h-20 text-indigo-300 mb-6" />
              <h3 className="text-2xl font-bold text-gray-600">Awaiting Resume</h3>
              <p className="text-gray-500 mt-2 max-w-md">Upload your resume to see your personalized career intelligence dashboard appear here.</p>
            </div>
          )}

          {result && (
            <div className="space-y-6 animate-fade-in-up">
              
              {/* Top Stats */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="floating-card rounded-2xl p-6 shadow-xl border-l-4 border-indigo-500 relative overflow-hidden hover-lift">
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                    <Briefcase className="w-24 h-24 text-indigo-600" />
                  </div>
                  <p className="text-sm text-gray-500 font-semibold uppercase tracking-wider mb-1">Top Job Match</p>
                  <h3 className="text-3xl font-extrabold text-gray-800">{result.matched_role}</h3>
                  <div className="mt-4 flex items-center">
                    <div className="w-full bg-gray-200 rounded-full h-2.5 mr-4">
                      <div className="bg-gradient-to-r from-indigo-600 to-emerald-500 h-2.5 rounded-full" style={{ width: `${result.similarity_score}%` }}></div>
                    </div>
                    <span className="text-lg font-bold text-indigo-600">{result.similarity_score}%</span>
                  </div>
                </div>

                <div className="floating-card rounded-2xl p-6 shadow-xl border-l-4 border-emerald-500 hover-lift">
                   <p className="text-sm text-gray-500 font-semibold uppercase tracking-wider mb-1">Skills Extracted</p>
                   <h3 className="text-3xl font-extrabold text-gray-800">{result.extracted_skills.length} <span className="text-xl font-medium text-gray-500">found</span></h3>
                   <div className="mt-4 flex flex-wrap gap-2">
                     {result.extracted_skills.slice(0, 5).map(skill => (
                       <span key={skill} className="skill-tag">
                         {skill}
                       </span>
                     ))}
                     {result.extracted_skills.length > 5 && (
                       <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-semibold rounded-full">
                         +{result.extracted_skills.length - 5} more
                       </span>
                     )}
                   </div>
                </div>
              </div>

              {/* Gap Analysis & Chart */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="floating-card rounded-2xl p-6 shadow-xl hover-lift">
                  <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                    <AlertTriangle className="w-5 h-5 text-amber-500 mr-2" />
                    Skill Gaps Identified
                  </h3>
                  <ul className="space-y-3">
                    {result.missing_skills.length > 0 ? result.missing_skills.map((skill, idx) => (
                      <li key={idx} className="flex items-center text-gray-700 bg-white/50 p-2 rounded-lg border border-white hover-lift">
                        <span className="w-2 h-2 rounded-full bg-amber-400 mr-3"></span>
                        {skill}
                      </li>
                    )) : (
                      <li className="text-emerald-600 font-medium">No significant skill gaps found!</li>
                    )}
                  </ul>
                </div>
                <div className="floating-card rounded-2xl p-6 shadow-xl flex flex-col items-center justify-center hover-lift">
                  <h3 className="text-xl font-bold text-gray-800 mb-2 self-start">Skill Distribution</h3>
                  <div className="w-full max-w-[280px]">
                    {renderRadarChart()}
                  </div>
                </div>
              </div>

              {/* Roadmap */}
              <div className="floating-card rounded-2xl p-6 shadow-xl hover-lift">
                 <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                    <CheckCircle className="w-5 h-5 text-emerald-500 mr-2" />
                    Personalized Roadmap
                 </h3>
                 <div className="space-y-6">
                    {result.roadmap.map((step, idx) => (
                      <div key={idx} className="relative pl-8 pb-6 border-l-2 border-indigo-200 last:border-0 last:pb-0 hover-lift">
                        <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-indigo-600 ring-4 ring-indigo-100"></div>
                        <h4 className="text-lg font-bold text-gray-800">{step.title}</h4>
                        <p className="text-gray-600 text-sm mt-1 mb-3">{step.description}</p>
                        {step.skills_to_learn && step.skills_to_learn.length > 0 && (
                          <div className="flex flex-wrap gap-2">
                            {step.skills_to_learn.map(skill => (
                              <span key={skill} className="skill-tag">
                                Learn {skill}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                 </div>
              </div>

            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
