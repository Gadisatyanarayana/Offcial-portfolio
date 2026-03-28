type ProjectCardProps = {
  title: string
  desc: string
}

export default function ProjectCard({ title, desc }: ProjectCardProps) {
  return (
    <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 hover:shadow-[0_0_40px_rgba(16,185,129,0.35)] transition">
      <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
      <p className="text-gray-400 text-sm">{desc}</p>
    </div>
  )
}
