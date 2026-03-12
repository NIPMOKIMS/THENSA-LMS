'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import type { Quiz as QuizType } from '@/lib/data';

interface QuizProps {
  quiz: QuizType;
  onComplete: (passed: boolean, score: number) => void;
  isCompleted: boolean;
}

export function Quiz({ quiz, onComplete, isCompleted }: QuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);
  const [quizStarted, setQuizStarted] = useState(isCompleted);

  const totalQuestions = quiz.questions.length;
  const passingScore = 70;

  const handleAnswerSelect = (questionIndex: number, answerIndex: number) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [questionIndex]: answerIndex
    });
  };

  const handleNext = () => {
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      handleSubmitQuiz();
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmitQuiz = () => {
    setShowResults(true);
  };

  const calculateScore = () => {
    let correct = 0;
    quiz.questions.forEach((question, index) => {
      if (selectedAnswers[index] === question.correctAnswer) {
        correct++;
      }
    });
    return Math.round((correct / totalQuestions) * 100);
  };

  const score = showResults ? calculateScore() : 0;
  const passed = score >= passingScore;

  if (isCompleted) {
    return (
      <div className="bg-green-50 border-2 border-green-500 rounded-lg p-6 mt-6">
        <div className="flex items-center gap-3 mb-4">
          <CheckCircle className="text-green-600" size={32} />
          <div>
            <h3 className="text-lg font-semibold text-green-900">Quiz Completed!</h3>
            <p className="text-sm text-green-700">You've successfully passed this module's quiz.</p>
          </div>
        </div>
        <Button
          onClick={() => {
            setQuizStarted(true);
            setShowResults(false);
            setCurrentQuestion(0);
            setSelectedAnswers({});
          }}
          variant="outline"
          className="border-green-600 text-green-600 hover:bg-green-50"
        >
          Review Quiz
        </Button>
      </div>
    );
  }

  if (!quizStarted) {
    return (
      <div className="bg-[rgba(166,184,54,0.1)] border-2 border-[#a6b836] rounded-lg p-6 mt-6">
        <div className="flex items-center gap-3 mb-4">
          <AlertCircle className="text-[#a6b836]" size={32} />
          <div>
            <h3 className="text-lg font-semibold text-[#404541]">Module Quiz</h3>
            <p className="text-sm text-[#5a5d5b]">
              Complete this quiz to unlock the next module
            </p>
          </div>
        </div>
        <div className="space-y-2 mb-4">
          <p className="text-sm text-[#5a5d5b]">
            <strong>Questions:</strong> {totalQuestions}
          </p>
          <p className="text-sm text-[#5a5d5b]">
            <strong>Passing Score:</strong> {passingScore}%
          </p>
          <p className="text-sm text-[#5a5d5b]">
            <strong>You can retake the quiz if needed</strong>
          </p>
        </div>
        <Button
          onClick={() => setQuizStarted(true)}
          className="bg-[#a6b836] hover:bg-[#8fa02e] text-white"
        >
          Start Quiz
        </Button>
      </div>
    );
  }

  if (showResults) {
    return (
      <div className={`border-2 rounded-lg p-6 mt-6 ${
        passed ? 'bg-green-50 border-green-500' : 'bg-red-50 border-red-500'
      }`}>
        <div className="flex items-center gap-3 mb-4">
          {passed ? (
            <CheckCircle className="text-green-600" size={32} />
          ) : (
            <XCircle className="text-red-600" size={32} />
          )}
          <div>
            <h3 className="text-lg font-semibold text-[#404541]">
              {passed ? 'Congratulations! You Passed!' : 'Quiz Not Passed'}
            </h3>
            <p className="text-sm text-[#5a5d5b]">
              Your score: <strong>{score}%</strong> (Passing: {passingScore}%)
            </p>
          </div>
        </div>

        <div className="mb-4">
          <h4 className="font-semibold mb-3 text-[#404541]">Review Your Answers:</h4>
          <div className="space-y-3">
            {quiz.questions.map((question, qIndex) => {
              const userAnswer = selectedAnswers[qIndex];
              const isCorrect = userAnswer === question.correctAnswer;

              return (
                <div
                  key={question.id}
                  className={`p-3 rounded border ${
                    isCorrect ? 'bg-green-100 border-green-300' : 'bg-red-100 border-red-300'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {isCorrect ? (
                      <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={18} />
                    ) : (
                      <XCircle className="text-red-600 flex-shrink-0 mt-1" size={18} />
                    )}
                    <div className="flex-1">
                      <p className="font-medium text-sm mb-1 text-[#404541]">{qIndex + 1}. {question.question}</p>
                      <p className="text-xs text-[#5a5d5b]">
                        Your answer: <span className={isCorrect ? 'text-green-700' : 'text-red-700'}>
                          {question.options[userAnswer]}
                        </span>
                      </p>
                      {!isCorrect && (
                        <p className="text-xs text-green-700 mt-1">
                          Correct answer: {question.options[question.correctAnswer]}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex gap-3">
          {passed ? (
            <Button
              onClick={() => onComplete(true, score)}
              className="bg-green-600 hover:bg-green-700 text-white"
            >
              Continue to Next Module
            </Button>
          ) : (
            <Button
              onClick={() => {
                setShowResults(false);
                setCurrentQuestion(0);
                setSelectedAnswers({});
              }}
              className="bg-[#a6b836] hover:bg-[#8fa02e] text-white"
            >
              Retake Quiz
            </Button>
          )}
        </div>
      </div>
    );
  }

  const question = quiz.questions[currentQuestion];
  const selectedAnswer = selectedAnswers[currentQuestion];

  return (
    <div className="bg-white border-2 border-[#a6b836] rounded-lg p-6 mt-6">
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <Badge className="bg-[#a6b836] text-white">
            Question {currentQuestion + 1} of {totalQuestions}
          </Badge>
          <span className="text-sm text-[#9a9da0]">
            {Object.keys(selectedAnswers).length} / {totalQuestions} answered
          </span>
        </div>
        <div className="w-full bg-[#e5e8e8] rounded-full h-2">
          <div
            className="bg-[#a6b836] h-2 rounded-full transition-all"
            style={{ width: `${((currentQuestion + 1) / totalQuestions) * 100}%` }}
          />
        </div>
      </div>

      <h3 className="text-lg font-semibold text-[#404541] mb-4">
        {question.question}
      </h3>

      <div className="space-y-3 mb-6">
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleAnswerSelect(currentQuestion, index)}
            className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
              selectedAnswer === index
                ? 'border-[#a6b836] bg-[rgba(166,184,54,0.1)]'
                : 'border-[#e5e8e8] hover:border-[#a6b836] hover:bg-[#f8fbfb]'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                selectedAnswer === index
                  ? 'border-[#a6b836] bg-[#a6b836]'
                  : 'border-[#9a9da0]'
              }`}>
                {selectedAnswer === index && (
                  <div className="w-2 h-2 bg-white rounded-full" />
                )}
              </div>
              <span className="text-[#404541]">{option}</span>
            </div>
          </button>
        ))}
      </div>

      <div className="flex justify-between">
        <Button
          onClick={handlePrevious}
          disabled={currentQuestion === 0}
          variant="outline"
          className="border-[#e5e8e8] text-[#404541] hover:bg-[#f8fbfb]"
        >
          Previous
        </Button>
        <Button
          onClick={handleNext}
          disabled={selectedAnswer === undefined}
          className="bg-[#a6b836] hover:bg-[#8fa02e] text-white"
        >
          {currentQuestion === totalQuestions - 1 ? 'Submit Quiz' : 'Next'}
        </Button>
      </div>
    </div>
  );
}
