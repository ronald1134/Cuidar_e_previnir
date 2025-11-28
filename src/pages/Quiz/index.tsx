import { useQuiz } from "../../hooks/useQuiz";
import {
    MainContainer,
    QuizCard,
    QuizHeader,
    QuizTitle,
    ProgressContainer,
    ProgressBar,
    QuizContent,
    QuestionText,
    OptionsContainer,
    OptionButton,
    OptionLabel,
    ResultContainer,
    ResultScore,
    ResultText,
    ResultMessage,
    RestartButton
} from './style';

export const Quiz = () => {
    const { current, index, questions, checkAnswer, score, reset } = useQuiz();

    if (index >= questions.length) {
        const percentage = Math.round((score / questions.length) * 100);
        let message = "";
        let emoji = "";

        if (percentage >= 80) {
            message = "Excelente! Você está bem informado sobre prevenção ao HIV.";
            emoji = "🎉";
        } else if (percentage >= 60) {
            message = "Bom trabalho! Continue se informando sobre prevenção.";
            emoji = "👏";
        } else {
            message = "Continue estudando! A informação é fundamental para a prevenção.";
            emoji = "📚";
        }

        return (
            <MainContainer>
                <QuizCard>
                    <QuizHeader>
                        <QuizTitle>Resultado do Quiz {emoji}</QuizTitle>
                    </QuizHeader>
                    <QuizContent>
                        <ResultContainer>
                            <ResultScore>
                                {score}/{questions.length}
                            </ResultScore>
                            <ResultText>
                                Você acertou {score} de {questions.length} perguntas ({percentage}%)
                            </ResultText>
                            <ResultMessage>
                                {message}
                            </ResultMessage>
                            <RestartButton onClick={reset}>
                                🔄 Recomeçar Quiz
                            </RestartButton>
                        </ResultContainer>
                    </QuizContent>
                </QuizCard>
            </MainContainer>
        );
    }

    return (
        <MainContainer>
            <QuizCard>
                <QuizHeader>
                    <QuizTitle>
                        Pergunta {index + 1} de {questions.length}
                    </QuizTitle>
                    <ProgressContainer>
                        <ProgressBar progress={((index) / questions.length) * 100} />
                    </ProgressContainer>
                </QuizHeader>
                <QuizContent>
                    <QuestionText>
                        {current.question}
                    </QuestionText>
                    <OptionsContainer>
                        {current.options.map((opt, optIndex) => (
                            <OptionButton
                                key={opt}
                                onClick={() => checkAnswer(opt)}
                            >
                                <OptionLabel>
                                    {String.fromCharCode(65 + optIndex)}.
                                </OptionLabel>
                                {opt}
                            </OptionButton>
                        ))}
                    </OptionsContainer>
                </QuizContent>
            </QuizCard>
        </MainContainer>
    );
};