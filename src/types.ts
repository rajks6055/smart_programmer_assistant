// src/types.ts

// Define the shape of messages to ensure type safety
export interface CodeRequest {
  action: "GET_SELECTED_TEXT";
}

export interface CodeResponse {
  success: boolean;
  code: string;
}

export interface AIResponse {
  explanation: string;
}