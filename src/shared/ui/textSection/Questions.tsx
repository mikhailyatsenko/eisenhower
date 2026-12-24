interface QuestionsProps {
  questions: { question: string; answer: string }[];
}

/** Questions and answers under the title of a section */
export const Questions = ({ questions }: QuestionsProps) =>
  questions.map(({ question, answer }) => (
    <div key={question}>
      <h3 className="font-semibold text-gray-900 dark:text-gray-100">
        {question}
      </h3>
      <p>{answer}</p>
    </div>
  ));
