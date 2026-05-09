import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import axios from 'axios';
import { Upload, FileText, CheckCircle, AlertTriangle, Briefcase, BarChart2, Sparkles, Zap, Shield, Star, ArrowRight, TrendingUp, Award, Target, Home, Users, Settings, LogOut } from 'lucide-react';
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

import Dashboard from './pages/Dashboard';
import Jobs from './pages/Jobs';
import SkillAssessment from './pages/SkillAssessment';

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

function Navigation() {
  const location = useLocation();
  
  const navItems = [
    { path: '/', label: 'Analysis', icon: BarChart2 },
    { path: '/dashboard', label: 'Dashboard', icon: Home },
    { path: '/jobs', label: 'Jobs', icon: Users },
  ];

  return (
    <nav className="relative z-10 glass-dark border-b border-purple-500/20">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center animate-glow">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              <div>
                <Link to="/" className="text-2xl font-bold text-white hover:text-purple-300 transition-colors">CareerMitra AI</Link>
                <p className="text-xs text-purple-300">AI-Powered Career Analysis</p>
              </div>
            </div>
            
            <div className="hidden md:flex items-center space-x-6">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center px-3 py-2 rounded-lg transition-colors ${
                    location.pathname === item.path
                      ? 'bg-purple-500 text-white'
                      : 'text-purple-300 hover:text-white hover:bg-purple-500/20'
                  }`}
                >
                  <item.icon className="w-4 h-4 mr-2" />
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <button className="p-2 text-purple-300 hover:text-white hover:bg-purple-500/20 rounded-lg transition-colors">
              <Settings className="w-5 h-5" />
            </button>
            <button className="p-2 text-purple-300 hover:text-white hover:bg-purple-500/20 rounded-lg transition-colors">
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

function AnalysisPage() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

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

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && droppedFile.type === 'application/pdf') {
      setFile(droppedFile);
      setError(null);
    } else {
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
      const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";
      const response = await axios.post(`${API_URL}/api/analyze`, formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      setResult(response.data.data);
      if (response.data.data.extracted_skills) {
        localStorage.setItem('careerMitraSkills', JSON.stringify(response.data.data.extracted_skills));
      }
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
          backgroundColor: 'rgba(139, 92, 246, 0.2)',
          borderColor: 'rgba(139, 92, 246, 1)',
          borderWidth: 2,
        },
        {
          label: 'Your Skills',
          data: [80, 60, result.similarity_score, 90, 70, 50],
          backgroundColor: 'rgba(236, 72, 153, 0.2)',
          borderColor: 'rgba(236, 72, 153, 1)',
          borderWidth: 2,
        },
      ],
    };

    return <Radar data={data} />;
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Dark Animated Background */}
      <div className="fixed inset-0 bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900"></div>
      <div className="fixed inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '4s'}}></div>
      </div>
      
      {/* Floating Elements */}
      <div className="fixed top-20 left-10 w-20 h-20 bg-purple-500/20 rounded-full blur-xl animate-float"></div>
      <div className="fixed top-40 right-20 w-32 h-32 bg-cyan-500/20 rounded-full blur-2xl animate-float" style={{animationDelay: '1s'}}></div>
      <div className="fixed bottom-20 left-1/3 w-24 h-24 bg-pink-500/20 rounded-full blur-xl animate-float" style={{animationDelay: '2s'}}></div>

      <Navigation />

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Upload Section */}
          <div className="lg:col-span-1">
            <div className="card p-8 animate-fadeInUp">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center mr-4">
                  <Upload className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">Upload Resume</h2>
                  <p className="text-sm text-purple-300">AI-powered analysis</p>
                </div>
              </div>

              <div 
                className={`upload-area ${isDragging ? 'border-purple-500 bg-purple-500/10' : ''} cursor-pointer`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
              >
                <input 
                  type="file" 
                  accept=".pdf" 
                  onChange={handleFileChange} 
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <div className="relative z-10">
                  <FileText className={`w-16 h-16 mx-auto mb-4 ${isDragging ? 'text-purple-400' : 'text-purple-500'} transition-colors`} />
                  <p className="text-lg font-semibold text-white mb-2">
                    {file ? file.name : "Drop your resume here"}
                  </p>
                  <p className="text-sm text-purple-300">or click to browse</p>
                  <p className="text-xs text-purple-400 mt-2">PDF files only • Max 10MB</p>
                </div>
              </div>

              {error && (
                <div className="mt-4 p-3 bg-red-500/20 border border-red-500/50 text-red-300 text-sm rounded-lg flex items-center">
                  <AlertTriangle className="w-4 h-4 mr-2 flex-shrink-0" />
                  {error}
                </div>
              )}

              <button 
                onClick={handleUpload}
                disabled={!file || loading}
                className={`btn btn-primary w-full mt-6 ${loading ? 'loading' : ''}`}
              >
                {loading ? (
                  <>
                    <Zap className="w-4 h-4 mr-2" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <TrendingUp className="w-4 h-4 mr-2" />
                    Analyze Resume
                  </>
                )}
              </button>

              {/* Features */}
              <div className="mt-8 space-y-4">
                <div className="flex items-center text-sm text-purple-300">
                  <Shield className="w-4 h-4 mr-2 text-green-400" />
                  <span>Secure & Private</span>
                </div>
                <div className="flex items-center text-sm text-purple-300">
                  <Zap className="w-4 h-4 mr-2 text-yellow-400" />
                  <span>Instant Analysis</span>
                </div>
                <div className="flex items-center text-sm text-purple-300">
                  <Award className="w-4 h-4 mr-2 text-purple-400" />
                  <span>Expert Insights</span>
                </div>
              </div>
            </div>
          </div>

          {/* Results Section */}
          <div className="lg:col-span-2">
            {!result && !loading && (
              <div className="card p-12 text-center animate-fadeInUp">
                <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-float">
                  <BarChart2 className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-white mb-4">Ready to Transform Your Career?</h3>
                <p className="text-lg text-purple-300 mb-6 max-w-md mx-auto">
                  Upload your resume to receive personalized career insights, skill gap analysis, and a roadmap to success.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <div className="flex items-center text-sm text-purple-400">
                    <Star className="w-4 h-4 mr-1 text-yellow-400" />
                    <span>AI-Powered</span>
                  </div>
                  <div className="flex items-center text-sm text-purple-400">
                    <Target className="w-4 h-4 mr-1 text-red-400" />
                    <span>Goal-Oriented</span>
                  </div>
                  <div className="flex items-center text-sm text-purple-400">
                    <TrendingUp className="w-4 h-4 mr-1 text-green-400" />
                    <span>Growth-Focused</span>
                  </div>
                </div>
              </div>
            )}

            {loading && (
              <div className="card p-12 text-center animate-fadeInUp">
                <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
                  <Zap className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Analyzing Your Resume</h3>
                <p className="text-purple-300 mb-6">Our AI is examining your skills and experience...</p>
                <div className="max-w-md mx-auto">
                  <div className="progress-bar">
                    <div className="progress-fill" style={{width: '75%'}}></div>
                  </div>
                </div>
              </div>
            )}

            {result && (
              <div className="space-y-6 animate-fadeInUp">
                
                {/* Top Stats */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="card p-6 border-l-4 border-purple-500 hover-lift">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="text-sm text-purple-400 font-semibold uppercase tracking-wider">Top Job Match</p>
                        <h3 className="text-2xl font-bold text-white">{result.matched_role}</h3>
                      </div>
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
                        <Target className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${result.similarity_score}%` }}></div>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-sm text-purple-400">Match Score</span>
                      <span className="text-lg font-bold text-purple-300">{result.similarity_score}%</span>
                    </div>
                  </div>

                  <div className="card p-6 border-l-4 border-pink-500 hover-lift">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="text-sm text-purple-400 font-semibold uppercase tracking-wider">Skills Extracted</p>
                        <h3 className="text-2xl font-bold text-white">{result.extracted_skills.length}</h3>
                      </div>
                      <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-cyan-600 rounded-xl flex items-center justify-center">
                        <Award className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {result.extracted_skills.slice(0, 4).map(skill => (
                        <span key={skill} className="skill-tag">
                          {skill}
                        </span>
                      ))}
                      {result.extracted_skills.length > 4 && (
                        <span className="text-sm text-purple-400">+{result.extracted_skills.length - 4} more</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Gap Analysis & Chart */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="card p-6 hover-lift">
                    <div className="flex items-center mb-4">
                      <AlertTriangle className="w-5 h-5 text-yellow-400 mr-2" />
                      <h3 className="text-xl font-bold text-white">Skill Gaps</h3>
                    </div>
                    <div className="space-y-3">
                      {result.missing_skills.length > 0 ? result.missing_skills.map((skill, idx) => (
                        <div key={idx} className="flex items-center justify-between p-3 bg-purple-500/10 rounded-lg hover:bg-purple-500/20 transition-colors">
                          <span className="text-purple-200 font-medium">{skill}</span>
                          <ArrowRight className="w-4 h-4 text-purple-400" />
                        </div>
                      )) : (
                        <div className="text-center py-6">
                          <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-3" />
                          <p className="text-green-400 font-semibold">No skill gaps identified!</p>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="card p-6 hover-lift">
                    <h3 className="text-xl font-bold text-white mb-4">Skill Distribution</h3>
                    <div className="w-full max-w-[280px] mx-auto">
                      {renderRadarChart()}
                    </div>
                  </div>
                </div>

                {/* Roadmap */}
                <div className="card p-6 hover-lift">
                  <div className="flex items-center mb-6">
                    <CheckCircle className="w-5 h-5 text-green-400 mr-2" />
                    <h3 className="text-xl font-bold text-white">Your Learning Roadmap</h3>
                  </div>
                  <div className="space-y-6">
                    {result.roadmap.map((step, idx) => (
                      <div key={idx} className="relative pl-8 pb-6 border-l-2 border-purple-500/30 last:border-0 last:pb-0 hover-lift">
                        <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-gradient-to-br from-purple-500 to-pink-600 ring-4 ring-purple-500/20"></div>
                        <div className="bg-purple-500/10 p-4 rounded-lg">
                          <h4 className="text-lg font-bold text-white mb-2">{step.title}</h4>
                          <p className="text-purple-300 text-sm mb-3">{step.description}</p>
                          {step.skills_to_learn && step.skills_to_learn.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                              {step.skills_to_learn.map(skill => (
                                <span key={skill} className="skill-tag text-xs">
                                  {skill}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AnalysisPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/assessment" element={<SkillAssessment />} />
      </Routes>
    </Router>
  );
}

export default App;
