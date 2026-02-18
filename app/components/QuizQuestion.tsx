type Option = {
  emoji: string;
  text: string;
  personality: string;
};

type QuizQuestionProps = {
  question: string;
  options: Option[];
  onSelect: (personality: string) => void;
  selectedAnswer: string | null;
};

export default function QuizQuestion({
  question,
  options,
  onSelect,
  selectedAnswer,
}: QuizQuestionProps) {
  return (
    <div>
      <h2 className="text-xl font-bold text-center mb-6" style={{ color: "#2D5016" }}>
        {question}
      </h2>
      <div className="flex flex-col gap-3">
        {options.map((option) => {
          const isSelected = selectedAnswer === option.personality;
          return (
            <button
              key={option.personality}
              onClick={() => onSelect(option.personality)}
              className="flex items-center gap-3 w-full text-left px-5 py-4 rounded-2xl border-2 transition-all duration-150 font-semibold text-base cursor-pointer"
              style={{
                backgroundColor: isSelected ? "#2D5016" : "#FFF8EE",
                color: isSelected ? "#FFF8EE" : "#3a2a1a",
                borderColor: isSelected ? "#2D5016" : "#C49A6C",
              }}
            >
              <span className="text-2xl">{option.emoji}</span>
              <span>{option.text}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
