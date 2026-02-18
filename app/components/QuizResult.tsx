type QuizResultProps = {
  personality: string;
  coffee: string;
  tagline: string;
  onRestart: () => void;
};

export default function QuizResult({
  personality,
  coffee,
  tagline,
  onRestart,
}: QuizResultProps) {
  return (
    <div
      className="rounded-3xl p-8 text-center"
      style={{ backgroundColor: "#2D5016" }}
    >
      <p className="text-sm font-bold uppercase tracking-widest mb-2" style={{ color: "#C49A6C" }}>
        Your coffee personality
      </p>
      <h2 className="text-3xl font-black mb-1" style={{ color: "#FFF8EE" }}>
        {personality}
      </h2>
      <p className="text-lg italic mb-6" style={{ color: "#C49A6C" }}>
        {tagline}
      </p>
      <div
        className="rounded-2xl px-6 py-4 mb-8 inline-block"
        style={{ backgroundColor: "#FFF8EE" }}
      >
        <p className="text-sm font-bold mb-1" style={{ color: "#8B5E3C" }}>
          Your perfect drink
        </p>
        <p className="text-2xl font-black" style={{ color: "#2D5016" }}>
          ☕ {coffee}
        </p>
      </div>
      <div>
        <button
          onClick={onRestart}
          className="px-8 py-3 rounded-full font-bold text-base transition-opacity hover:opacity-80 cursor-pointer"
          style={{ backgroundColor: "#FFF8EE", color: "#2D5016" }}
        >
          Take it again
        </button>
      </div>
    </div>
  );
}
