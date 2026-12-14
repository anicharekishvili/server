import dotenv from "dotenv";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";

dotenv.config({ path: fileURLToPath(new URL("../.env", import.meta.url)) });

export const GEMINI_MODEL = process.env.GEMINI_MODEL;

export const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export default ai;

