// src/components/ProjectCard.jsx
export default function ProjectCard({ title, description, tags, link }) {
  return (
    <div className="bg-slate-800/50 border border-slate-700 p-6 rounded-2xl hover:border-sky-500 transition-all group">
      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-sky-400">{title}</h3>
      <p className="text-slate-400 mb-4 text-sm leading-relaxed">
        {description}
      </p>
      <div className="flex flex-wrap gap-2 mb-6">
        {tags.map(tag => (
          <span key={tag} className="px-3 py-1 bg-slate-900 text-sky-400 text-xs rounded-full border border-sky-400/20">
            {tag}
          </span>
        ))}
      </div>
      <a href={link} className="text-white font-medium text-sm flex items-center gap-2 hover:underline">
        Ver Código <span>→</span>
      </a>
    </div>
  )
}