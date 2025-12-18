export default function ServiceCard({ icon, title, desc }) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-8 flex flex-col items-center card-hover group">
      <div className="text-5xl mb-5 group-hover:scale-110 transition-transform duration-300">{icon}</div>
      <h3 className="font-bold text-xl mb-3 text-tiza-blue text-center">{title}</h3>
      <p className="text-gray-600 text-center leading-relaxed">{desc}</p>
    </div>
  );
}