
export enum AssistantTask {
  Summarize = 'Summarize',
  ELI5 = "Explain Like I'm 5",
  KeyConcepts = 'Key Concepts',
  AskQuestion = 'Ask a Question',
}

export interface InputImage {
  base64: string;
  mimeType: string;
}
