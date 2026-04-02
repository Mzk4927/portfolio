import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Github, Star, GitFork, ExternalLink, Loader2 } from 'lucide-react';

interface Repo {
  id: number;
  name: string;
  description: string;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string;
}

export default function GitHubProjects() {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        const response = await fetch('https://api.github.com/users/mzk4927/repos?sort=updated&per_page=10');
        if (!response.ok) throw new Error('Failed to fetch');
        const data: any[] = await response.json();

        const publicRepos = data.filter(repo => !repo.private && !repo.fork);
        setRepos(publicRepos.slice(0, 6));
      } catch (err) {
        console.error(err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchRepos();
  }, []);

  return (
    <section id="github" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Live <span className="text-neon-purple">GitHub</span> Feed</h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Real-time synchronization with my latest open-source contributions and research repositories.
          </p>
        </motion.div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="text-neon-blue animate-spin mb-4" size={40} />
            <p className="text-white/40 animate-pulse">Fetching repositories...</p>
          </div>
        ) : error ? (
          <div className="text-center py-20 glass rounded-3xl">
            <p className="text-red-400 mb-4">Unable to load repositories at this time.</p>
            <a 
              href="https://github.com/mzk4927" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-neon-blue hover:underline"
            >
              Visit my GitHub profile directly
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {repos.map((repo, index) => (
              <motion.a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5, borderColor: 'rgba(0, 242, 255, 0.3)' }}
                className="glass p-6 rounded-2xl border border-white/5 flex flex-col h-full group transition-all"
              >
                <div className="flex items-center justify-between mb-4">
                  <Github className="text-neon-blue" size={20} />
                  <ExternalLink className="text-white/20 group-hover:text-neon-blue transition-colors" size={16} />
                </div>
                
                <h3 className="text-lg font-bold mb-2 group-hover:text-neon-blue transition-colors truncate">
                  {repo.name}
                </h3>
                
                <p className="text-white/50 text-sm mb-6 line-clamp-2 flex-grow">
                  {repo.description || "No description provided for this repository."}
                </p>
                
                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1 text-xs text-white/40">
                      <Star size={14} className="text-yellow-500/50" />
                      {repo.stargazers_count}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-white/40">
                      <GitFork size={14} className="text-neon-purple/50" />
                      {repo.forks_count}
                    </div>
                  </div>
                  {repo.language && (
                    <span className="text-[10px] px-2 py-1 rounded-md bg-white/5 text-white/60 font-medium">
                      {repo.language}
                    </span>
                  )}
                </div>
              </motion.a>
            ))}
          </div>
        )}

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <a 
            href="https://github.com/mzk4927" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all font-bold"
          >
            View All on GitHub
            <ExternalLink size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
