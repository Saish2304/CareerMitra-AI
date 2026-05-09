import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { TrendingUp, Users, FileText, Award, Target, BarChart3, Calendar, Clock, Star, ArrowUp, ArrowDown, Briefcase, BookOpen, Zap } from 'lucide-react';

function Dashboard() {
  const navigate = useNavigate();
  const stats = [
    { label: 'Total Analyses', value: '12', change: '+3', icon: FileText, color: 'purple' },
    { label: 'Job Matches', value: '8', change: '+2', icon: Target, color: 'pink' },
    { label: 'Skills Learned', value: '15', change: '+5', icon: Award, color: 'cyan' },
    { label: 'Career Score', value: '85%', change: '+12%', icon: TrendingUp, color: 'green' }
  ];

  const handleQuickAction = (action) => {
    if (action === 'New Analysis') navigate('/');
    else if (action === 'Browse Jobs') navigate('/jobs');
    else if (action === 'Skill Assessment') navigate('/assessment');
    else alert('This feature is coming soon!');
  };

  const handleContinueLearning = () => {
    alert('Continue Learning clicked - This would open learning modules');
  };

  const recentActivity = [
    { title: 'Software Engineer Match', score: '92%', time: '2 hours ago', type: 'match' },
    { title: 'Python Skill Added', score: 'Advanced', time: '1 day ago', type: 'skill' },
    { title: 'Resume Analysis', score: 'Complete', time: '3 days ago', type: 'analysis' },
    { title: 'Data Scientist Path', score: '78%', time: '1 week ago', type: 'path' }
  ];

  const learningPath = [
    { title: 'Advanced Python', progress: 75, next: 'Decorators & Generators' },
    { title: 'Machine Learning', progress: 60, next: 'Neural Networks' },
    { title: 'Cloud Computing', progress: 45, next: 'AWS Services' },
    { title: 'Data Visualization', progress: 30, next: 'D3.js Basics' }
  ];

  const getColorClass = (color) => {
    const colors = {
      purple: 'from-purple-500 to-pink-600',
      pink: 'from-pink-500 to-cyan-600',
      cyan: 'from-cyan-500 to-green-600',
      green: 'from-green-500 to-emerald-600'
    };
    return colors[color] || colors.purple;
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
                <p className="text-xs text-purple-300">Dashboard</p>
              </div>
            </div>

          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Welcome back, User!</h2>
          <p className="text-purple-300">Your career development journey continues. Here's your progress overview.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="card p-6 hover-lift">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 bg-gradient-to-br ${getColorClass(stat.color)} rounded-xl flex items-center justify-center`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div className={`flex items-center text-sm ${stat.change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                  {stat.change.startsWith('+') ? <ArrowUp className="w-4 h-4 mr-1" /> : <ArrowDown className="w-4 h-4 mr-1" />}
                  {stat.change}
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-1">{stat.value}</h3>
              <p className="text-purple-300 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Recent Activity */}
          <div className="lg:col-span-2">
            <div className="card p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-white flex items-center">
                  <Clock className="w-5 h-5 mr-2 text-purple-400" />
                  Recent Activity
                </h3>
                <button className="text-purple-400 hover:text-purple-300 text-sm">View All</button>
              </div>
              <div className="space-y-4">
                {recentActivity.map((activity, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 bg-purple-500/10 rounded-lg hover:bg-purple-500/20 transition-colors">
                    <div className="flex items-center">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center mr-4 ${
                        activity.type === 'match' ? 'bg-purple-500/20' :
                        activity.type === 'skill' ? 'bg-pink-500/20' :
                        activity.type === 'analysis' ? 'bg-cyan-500/20' : 'bg-green-500/20'
                      }`}>
                        {activity.type === 'match' ? <Target className="w-5 h-5 text-purple-400" /> :
                         activity.type === 'skill' ? <Award className="w-5 h-5 text-pink-400" /> :
                         activity.type === 'analysis' ? <FileText className="w-5 h-5 text-cyan-400" /> :
                         <TrendingUp className="w-5 h-5 text-green-400" />}
                      </div>
                      <div>
                        <h4 className="text-white font-medium">{activity.title}</h4>
                        <p className="text-purple-400 text-sm">{activity.time}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-white font-semibold">{activity.score}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Learning Path */}
          <div className="lg:col-span-1">
            <div className="card p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-white flex items-center">
                  <BookOpen className="w-5 h-5 mr-2 text-purple-400" />
                  Learning Path
                </h3>
                <button className="text-purple-400 hover:text-purple-300 text-sm">Edit</button>
              </div>
              <div className="space-y-4">
                {learningPath.map((path, idx) => (
                  <div key={idx} className="p-4 bg-purple-500/10 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-white font-medium">{path.title}</h4>
                      <span className="text-purple-300 text-sm">{path.progress}%</span>
                    </div>
                    <div className="w-full bg-purple-500/20 rounded-full h-2 mb-2">
                      <div 
                        className="bg-gradient-to-r from-purple-500 to-pink-600 h-2 rounded-full transition-all"
                        style={{ width: `${path.progress}%` }}
                      ></div>
                    </div>
                    <p className="text-purple-400 text-xs">Next: {path.next}</p>
                  </div>
                ))}
              </div>
              <button className="btn btn-primary w-full mt-4" onClick={handleContinueLearning}>
                <Zap className="w-4 h-4 mr-2" />
                Continue Learning
              </button>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8">
          <div className="card p-6">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center">
              <BarChart3 className="w-5 h-5 mr-2 text-purple-400" />
              Quick Actions
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button className="p-4 bg-purple-500/10 rounded-lg hover:bg-purple-500/20 transition-colors text-left" onClick={() => handleQuickAction('New Analysis')}>
                <FileText className="w-6 h-6 text-purple-400 mb-2" />
                <h4 className="text-white font-medium">New Analysis</h4>
                <p className="text-purple-400 text-sm">Upload another resume</p>
              </button>
              <button className="p-4 bg-pink-500/10 rounded-lg hover:bg-pink-500/20 transition-colors text-left" onClick={() => handleQuickAction('Browse Jobs')}>
                <Target className="w-6 h-6 text-pink-400 mb-2" />
                <h4 className="text-white font-medium">Browse Jobs</h4>
                <p className="text-pink-400 text-sm">Find matching positions</p>
              </button>
              <button className="p-4 bg-cyan-500/10 rounded-lg hover:bg-cyan-500/20 transition-colors text-left" onClick={() => handleQuickAction('Skill Assessment')}>
                <Award className="w-6 h-6 text-cyan-400 mb-2" />
                <h4 className="text-white font-medium">Skill Assessment</h4>
                <p className="text-cyan-400 text-sm">Test your abilities</p>
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
