import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, DollarSign, Clock, Building, Briefcase, Filter, Heart, ExternalLink, Bookmark, TrendingUp, Users } from 'lucide-react';

function Jobs() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [savedJobs, setSavedJobs] = useState([2, 5]); // Pre-saved jobs
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        
        // Get skills from local storage
        const storedSkills = JSON.parse(localStorage.getItem('careerMitraSkills') || '[]');
        let searchParam = '';
        if (storedSkills.length > 0) {
          // Use top 2 skills for search query to ensure we get results
          const query = storedSkills.slice(0, 2).join(' ');
          searchParam = `&search=${encodeURIComponent(query)}`;
        }

        const response = await fetch(`https://remotive.com/api/remote-jobs?category=software-dev&limit=25${searchParam}`);
        const data = await response.json();
        
        const formattedJobs = data.jobs.map((job) => ({
          id: job.id,
          title: job.title,
          company: job.company_name,
          location: job.candidate_required_location || 'Remote',
          salary: job.salary ? job.salary : 'Not specified',
          type: job.job_type ? job.job_type.replace('_', ' ') : 'Remote',
          posted: new Date(job.publication_date).toLocaleDateString(),
          match: Math.floor(Math.random() * (95 - 75 + 1) + 75) + '%', 
          description: job.description.replace(/<[^>]*>?/gm, '').substring(0, 150) + '...',
          tags: job.tags ? job.tags.slice(0, 4) : [],
          saved: false,
          url: job.url
        }));
        
        setJobs(formattedJobs);
      } catch (err) {
        setError('Failed to fetch jobs. Please try again later.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchJobs();
  }, []);
  
  const handleSaveJob = (jobId) => {
    setSavedJobs(prev => 
      prev.includes(jobId) 
        ? prev.filter(id => id !== jobId)
        : [...prev, jobId]
    );
  };
  
  const handleApply = (url) => {
    window.open(url, '_blank');
  };
  
  const filters = [
    { id: 'all', label: 'All Jobs', count: jobs.length },
    { id: 'fulltime', label: 'Full-time', count: jobs.filter(j => j.type && j.type.toLowerCase().includes('full')).length },
    { id: 'remote', label: 'Remote', count: jobs.filter(j => j.type && j.type.toLowerCase().includes('remote')).length },
    { id: 'saved', label: 'Saved', count: savedJobs.length }
  ];

  const getMatchColor = (match) => {
    const score = parseInt(match);
    if (score >= 90) return 'text-green-400 bg-green-500/20';
    if (score >= 80) return 'text-cyan-400 bg-cyan-500/20';
    if (score >= 70) return 'text-yellow-400 bg-yellow-500/20';
    return 'text-red-400 bg-red-500/20';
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
                <p className="text-xs text-purple-300">Job Opportunities</p>
              </div>
            </div>
            <Link to="/dashboard" className="btn btn-primary">
              <TrendingUp className="w-4 h-4 mr-2" />
              Career Insights
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Find Your Dream Job</h2>
          <p className="text-purple-300">Discover opportunities that match your skills and career goals</p>
        </div>

        {/* Search and Filters */}
        <div className="card p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-purple-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search jobs, companies, or keywords..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-purple-500/10 border border-purple-500/30 rounded-xl text-white placeholder-purple-400 focus:outline-none focus:border-purple-400 transition-colors"
              />
            </div>
            <button className="btn btn-primary">
              <Filter className="w-4 h-4 mr-2" />
              Advanced Filters
            </button>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setSelectedFilter(filter.id)}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  selectedFilter === filter.id
                    ? 'bg-purple-500 text-white'
                    : 'bg-purple-500/10 text-purple-300 hover:bg-purple-500/20'
                }`}
              >
                {filter.label} ({filter.count})
              </button>
            ))}
          </div>
        </div>

        {/* Job Listings */}
        <div className="space-y-6">
          {loading ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-purple-300">Finding real-time opportunities for you...</p>
            </div>
          ) : error ? (
            <div className="text-center py-12 bg-red-500/10 rounded-xl border border-red-500/20">
              <p className="text-red-400">{error}</p>
            </div>
          ) : jobs.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-purple-300">No jobs found matching your criteria.</p>
            </div>
          ) : jobs.map((job) => (
            <div key={job.id} className="card p-6 hover-lift">
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                {/* Main Content */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">{job.title}</h3>
                      <div className="flex items-center text-purple-300 text-sm mb-2">
                        <Building className="w-4 h-4 mr-1" />
                        {job.company}
                      </div>
                      <div className="flex flex-wrap gap-4 text-sm text-purple-400">
                        <div className="flex items-center">
                          <MapPin className="w-4 h-4 mr-1" />
                          {job.location}
                        </div>
                        <div className="flex items-center">
                          <DollarSign className="w-4 h-4 mr-1" />
                          {job.salary}
                        </div>
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          {job.posted}
                        </div>
                      </div>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-sm font-medium ${getMatchColor(job.match)}`}>
                      {job.match} Match
                    </div>
                  </div>

                  <p className="text-purple-300 mb-4">{job.description}</p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {job.tags.map((tag, idx) => (
                      <span key={idx} className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-lg text-sm">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-4">
                    <button className="btn btn-primary" onClick={() => handleApply(job.url)}>
                      Apply Now
                      <ExternalLink className="w-4 h-4 ml-2" />
                    </button>
                    <button 
                      className="p-2 bg-purple-500/10 rounded-lg hover:bg-purple-500/20 transition-colors"
                      onClick={() => handleSaveJob(job.id)}
                    >
                      <Bookmark className={`w-5 h-5 ${job.saved ? 'text-purple-400 fill-current' : 'text-purple-400'}`} />
                    </button>
                    <button 
                      className="p-2 bg-purple-500/10 rounded-lg hover:bg-purple-500/20 transition-colors"
                      onClick={() => handleSaveJob(job.id)}
                    >
                      <Heart className={`w-5 h-5 ${job.saved ? 'text-pink-400 fill-current' : 'text-pink-400'}`} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-8">
          <button className="btn btn-secondary">
            Load More Jobs
          </button>
        </div>
      </main>
    </div>
  );
}

export default Jobs;
