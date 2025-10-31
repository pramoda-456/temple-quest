"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useRouter } from "next/navigation"
import Link from "next/link"
import type { Question } from "@/types"
import questionsData from "@/data/questions.json"

export default function QuizPage() {
  const router = useRouter()
  const [questions, setQuestions] = useState<Question[]>([])
  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState<Record<string, boolean>>({})
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    try {
      setQuestions(questionsData.questions)
    } catch (error) {
      console.error("Failed to load questions:", error)
    } finally {
      setIsLoading(false)
    }
  }, [])

  const handleAnswer = (feature: string, value: boolean) => {
    setAnswers({ ...answers, [feature]: value })
  }

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      submitQuiz()
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const submitQuiz = () => {
    localStorage.setItem("templePreferences", JSON.stringify(answers))
    router.push("/temples")
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-secondary flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">🏛️</div>
          <p className="text-lg text-foreground/70">Loading your quest...</p>
        </div>
      </div>
    )
  }

  if (questions.length === 0) {
    return (
      <div className="min-h-screen bg-secondary flex items-center justify-center">
        <Card className="p-8">
          <p>No questions available</p>
        </Card>
      </div>
    )
  }

  const question = questions[currentStep]
  const isAnswered = question.feature in answers

  return (
    <main className="min-h-screen bg-gradient-to-b from-secondary to-background">
      {/* Header */}
      <header className="bg-primary text-primary-foreground py-6 px-4">
        <div className="max-w-2xl mx-auto">
          <Link href="/" className="inline-block mb-4 opacity-75 hover:opacity-100">
            ← Back
          </Link>
          <h1 className="text-3xl font-bold">Temple Preference Quiz</h1>
          <p className="text-sm opacity-90 mt-1">
            Question {currentStep + 1} of {questions.length}
          </p>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="max-w-2xl mx-auto px-4 py-4">
        <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
          <div
            className="bg-accent h-full transition-all duration-300"
            style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Quiz Content */}
      <section className="max-w-2xl mx-auto px-4 py-12">
        <Card className="p-8">
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold mb-6 text-balance">{question.question}</h2>

              <div className="space-y-3">
                {question.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswer(question.feature, option.value)}
                    className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                      answers[question.feature] === option.value
                        ? "border-accent bg-accent/10"
                        : "border-border hover:border-accent/50"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          answers[question.feature] === option.value
                            ? "border-accent bg-accent"
                            : "border-muted-foreground"
                        }`}
                      >
                        {answers[question.feature] === option.value && (
                          <div className="w-2 h-2 bg-white rounded-full" />
                        )}
                      </div>
                      <span className="font-medium">{option.text}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex gap-4 pt-6 border-t">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={currentStep === 0}
                className="flex-1 bg-transparent"
              >
                Previous
              </Button>
              <Button onClick={handleNext} disabled={!isAnswered} className="flex-1">
                {currentStep === questions.length - 1 ? "See Temples" : "Next"}
              </Button>
            </div>
          </div>
        </Card>
      </section>

      {/* Footer */}
      <footer className="max-w-2xl mx-auto px-4 py-8 text-center text-foreground/70 text-sm">
        <p>Your preferences help us find the perfect temples for you</p>
      </footer>
    </main>
  )
}
