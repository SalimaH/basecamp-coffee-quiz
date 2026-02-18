"use client";

import { useState } from "react";
import QuizQuestion from "./components/QuizQuestion";
import QuizResult from "./components/QuizResult";

type Personality =
  | "Bold Adventurer"
  | "Cozy Classic"
  | "Sweet Enthusiast"
  | "Zen Minimalist"
  | "Practical Pragmatist";

const PERSONALITIES: Record<Personality, { coffee: string; tagline: string }> = {
  "Bold Adventurer": {
    coffee: "Double Espresso",
    tagline: "You live for intensity",
  },
  "Cozy Classic": {
    coffee: "Medium Roast Drip",
    tagline: "Comfort in every cup",
  },
  "Sweet Enthusiast": {
    coffee: "Caramel Latte",
    tagline: "Life's too short for bitter",
  },
  "Zen Minimalist": {
    coffee: "Black Coffee, Single Origin",
    tagline: "Simple. Clean. Perfect.",
  },
  "Practical Pragmatist": {
    coffee: "Large Drip, Whatever's Fresh",
    tagline: "Just make it work",
  },
};

const QUESTIONS = [
  {
    question: "It's Friday night. Where are you?",
    options: [
      { emoji: "🛋️", text: "On my couch with snacks and a good show", personality: "Cozy Classic" },
      { emoji: "🔧", text: "Getting things done. Friday's just another day.", personality: "Practical Pragmatist" },
      { emoji: "🎸", text: "At a concert I found out about this morning", personality: "Bold Adventurer" },
      { emoji: "📚", text: "At home with a book and zero regrets", personality: "Zen Minimalist" },
      { emoji: "🍰", text: "At a dessert spot with my best friends", personality: "Sweet Enthusiast" },
    ],
  },
  {
    question: "What's your ideal day in nature?",
    options: [
      { emoji: "🧗", text: "Scrambling up a trail I've never done before", personality: "Bold Adventurer" },
      { emoji: "🌸", text: "A gentle walk through a botanical garden", personality: "Sweet Enthusiast" },
      { emoji: "🪵", text: "Sitting by a fire with nowhere to be", personality: "Cozy Classic" },
      { emoji: "🌊", text: "Somewhere quiet — just me and the view", personality: "Zen Minimalist" },
      { emoji: "🗺️", text: "A well-planned route with good parking and a clear end time", personality: "Practical Pragmatist" },
    ],
  },
  {
    question: "You're choosing a vacation. What sounds best?",
    options: [
      { emoji: "🌅", text: "A quiet retreat with minimal plans", personality: "Zen Minimalist" },
      { emoji: "🍦", text: "A food tour through a city famous for desserts", personality: "Sweet Enthusiast" },
      { emoji: "✅", text: "Somewhere I've researched thoroughly with a solid itinerary", personality: "Practical Pragmatist" },
      { emoji: "🏡", text: "A cozy cabin with no agenda", personality: "Cozy Classic" },
      { emoji: "🏔️", text: "Hiking a trail I've never seen before", personality: "Bold Adventurer" },
    ],
  },
  {
    question: "Pick a color that speaks to you:",
    options: [
      { emoji: "🌿", text: "Forest green — calm and grounded", personality: "Zen Minimalist" },
      { emoji: "🔴", text: "Deep red — bold and unapologetic", personality: "Bold Adventurer" },
      { emoji: "🩶", text: "Slate grey — clean and no-nonsense", personality: "Practical Pragmatist" },
      { emoji: "🌸", text: "Dusty rose — sweet but sophisticated", personality: "Sweet Enthusiast" },
      { emoji: "🤍", text: "Soft cream — warm and familiar", personality: "Cozy Classic" },
    ],
  },
  {
    question: "What's your approach to a new Netflix show?",
    options: [
      { emoji: "📋", text: "Pick the highest-rated one and work through my list", personality: "Practical Pragmatist" },
      { emoji: "🔁", text: "Rewatch a comfort show I've already seen", personality: "Cozy Classic" },
      { emoji: "🎬", text: "One episode at a time, no bingeing", personality: "Zen Minimalist" },
      { emoji: "🔀", text: "Jump in blind, no spoilers, I like surprises", personality: "Bold Adventurer" },
      { emoji: "📖", text: "Read reviews first so I know I'll enjoy it", personality: "Sweet Enthusiast" },
    ],
  },
  {
    question: "Someone cancels plans last minute. Your reaction?",
    options: [
      { emoji: "🧘", text: "No reaction. Everything is impermanent.", personality: "Zen Minimalist" },
      { emoji: "📅", text: "Slightly annoyed — I had scheduled that time", personality: "Practical Pragmatist" },
      { emoji: "😌", text: "Honestly relieved — hello, couch", personality: "Cozy Classic" },
      { emoji: "😢", text: "Bummed, I was really looking forward to it", personality: "Sweet Enthusiast" },
      { emoji: "😏", text: "Already making new, better plans", personality: "Bold Adventurer" },
    ],
  },
];

function tallyResult(answers: string[]): Personality {
  const counts: Record<string, number> = {};
  for (const answer of answers) {
    counts[answer] = (counts[answer] ?? 0) + 1;
  }
  return Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0] as Personality;
}

export default function Home() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [result, setResult] = useState<Personality | null>(null);

  const total = QUESTIONS.length;
  const isLast = currentQuestion === total - 1;

  function handleSelect(personality: string) {
    setSelectedAnswer(personality);
  }

  function handleNext() {
    if (!selectedAnswer) return;
    const newAnswers = [...answers, selectedAnswer];

    if (isLast) {
      setAnswers(newAnswers);
      setResult(tallyResult(newAnswers));
    } else {
      setAnswers(newAnswers);
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
    }
  }

  function handleRestart() {
    setCurrentQuestion(0);
    setAnswers([]);
    setSelectedAnswer(null);
    setResult(null);
  }

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-4 py-12"
      style={{ backgroundColor: "#F5EDE0", fontFamily: "var(--font-nunito), Arial, sans-serif" }}
    >
      <div className="w-full max-w-lg">
        {/* Header */}
        <div className="text-center mb-8">
          <p className="text-sm font-bold uppercase tracking-widest mb-1" style={{ color: "#8B5E3C" }}>
            Basecamp Coffee
          </p>
          <h1 className="text-3xl font-black" style={{ color: "#2D5016" }}>
            What&apos;s Your Coffee Personality?
          </h1>
        </div>

        {/* Card */}
        <div
          className="rounded-3xl p-8 shadow-md"
          style={{ backgroundColor: "#FFF8EE", border: "2px solid #C49A6C" }}
        >
          {result ? (
            <QuizResult
              personality={result}
              coffee={PERSONALITIES[result].coffee}
              tagline={PERSONALITIES[result].tagline}
              onRestart={handleRestart}
            />
          ) : (
            <>
              {/* Progress dots */}
              <div className="flex justify-center gap-2 mb-6">
                {QUESTIONS.map((_, i) => (
                  <div
                    key={i}
                    className="h-2 rounded-full transition-all duration-300"
                    style={{
                      width: i === currentQuestion ? "24px" : "8px",
                      backgroundColor: i <= currentQuestion ? "#2D5016" : "#C49A6C",
                      opacity: i < currentQuestion ? 0.5 : 1,
                    }}
                  />
                ))}
              </div>

              {/* Question counter */}
              <p className="text-center text-sm font-bold mb-4" style={{ color: "#8B5E3C" }}>
                Question {currentQuestion + 1} of {total}
              </p>

              <QuizQuestion
                question={QUESTIONS[currentQuestion].question}
                options={QUESTIONS[currentQuestion].options}
                onSelect={handleSelect}
                selectedAnswer={selectedAnswer}
              />

              <div className="mt-6 flex justify-center">
                <button
                  onClick={handleNext}
                  disabled={!selectedAnswer}
                  className="px-8 py-3 rounded-full font-bold text-base transition-opacity cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                  style={{ backgroundColor: "#2D5016", color: "#FFF8EE" }}
                >
                  {isLast ? "See my result →" : "Next →"}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
