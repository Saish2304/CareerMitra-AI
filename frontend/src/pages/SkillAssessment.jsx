import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, Briefcase, ChevronRight, CheckCircle } from 'lucide-react';

function SkillAssessment() {
  const [started, setStarted] = useState(false);
  
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Dark Animated Background */}
      <div className="fixed inset-0 bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900"></div>
      <div className="fixed inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '4s'}}></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-10 glass-dark border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center animate-glow">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              <div>
                <Link to="/" className="text-2xl font-bold text-white hover:text-purple-300 transition-colors">CareerMitra AI</Link>
                <p className="text-xs text-purple-300">Skill Assessment</p>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <main className="relative z-10 max-w-4xl mx-auto px-6 py-12">
        <div className="card p-12 text-center animate-fadeInUp">
          <div className="w-24 h-24 bg-gradient-to-br from-cyan-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-float">
            <Award className="w-12 h-12 text-white" />
          </div>
          
          {!started ? (
            <>
              <h2 className="text-3xl font-bold text-white mb-4">Validate Your Expertise</h2>
              <p className="text-lg text-purple-300 mb-8 max-w-lg mx-auto">
                Take AI-generated quizzes based on the skills in your resume to prove your proficiency to potential employers and boost your match scores.
              </p>
              <button onClick={() => setStarted(true)} className="btn btn-primary px-8 py-3 text-lg">
                Start Assessment <ChevronRight className="w-5 h-5 ml-2" />
              </button>
            </>
          ) : (
             <div className="space-y-6">
               <h3 className="text-2xl font-bold text-white mb-2">Analyzing Profile...</h3>
               <p className="text-purple-300 mb-6">We are currently generating a personalized assessment based on your top skills.</p>
               <div className="max-w-md mx-auto">
                  <div className="progress-bar">
                    <div className="progress-fill animate-pulse" style={{width: '60%'}}></div>
                  </div>
               </div>
               <div className="mt-8 p-4 bg-purple-500/10 rounded-xl border border-purple-500/20 max-w-md mx-auto text-left flex items-start">
                 <CheckCircle className="w-6 h-6 text-green-400 mr-3 flex-shrink-0" />
                 <div>
                   <h4 className="text-white font-medium mb-1">Assessment Engine Coming Soon</h4>
                   <p className="text-sm text-purple-300">The interactive quiz module is currently under development. Stay tuned for the next update!</p>
                 </div>
               </div>
             </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default SkillAssessment;
