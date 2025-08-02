"use server";

import { sentimentSummarizer, SentimentSummarizerInput } from "@/ai/flows/sentiment-summarizer";

export async function getSentimentSummary(input: SentimentSummarizerInput) {
  try {
    const result = await sentimentSummarizer(input);
    return result;
  } catch (error) {
    console.error("Error in sentiment summarizer action:", error);
    throw new Error("Failed to get sentiment summary.");
  }
}
