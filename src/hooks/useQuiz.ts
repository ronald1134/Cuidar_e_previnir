import { useState } from "react";
import { type QuizQuestion } from "../types/quiz";

export const useQuiz = () => {
    const [index, setIndex] = useState(0);
    const [score, setScore] = useState(0);

    const questions: QuizQuestion[] = [
        {
            question: "O HIV pode ser transmitido pelo beijo?",
            options: ["Sim", "Não"],
            answer: "Não",
        },
        {
            question: "O uso da camisinha ajuda a prevenir o HIV?",
            options: ["Sim", "Não"],
            answer: "Sim",
        },
        {
            question: "Existe tratamento para viver bem com HIV?",
            options: ["Sim", "Não"],
            answer: "Sim",
        },
        {
            question: "O HIV pode ser transmitido através do compartilhamento de seringas?",
            options: ["Sim", "Não"],
            answer: "Sim",
        },
        {
            question: "Uma pessoa com HIV em tratamento adequado pode ter uma vida normal?",
            options: ["Sim", "Não"],
            answer: "Sim",
        },
    ];

    const current = questions[index];

    const checkAnswer = (option: string) => {
        if (option === current.answer) setScore((prev) => prev + 1);
        setIndex((prev) => prev + 1);
    };

    const reset = () => {
        setIndex(0);
        setScore(0);
    };

    return { questions, current, index, score, checkAnswer, reset };
};