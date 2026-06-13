export interface Question {
  id: number,
  // QuestionBody
  description: string,
  choices: {
    [key: string]: string
  },
  answer: string
}