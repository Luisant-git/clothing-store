import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = process.env.GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(API_KEY);

async function testGeneration() {
  try {
     const imgModel = genAI.getGenerativeModel({ model: "gemini-2.5-flash-image" });
     const res = await imgModel.generateContent("A simple red circle");
     console.log("Full response object:");
     console.log(JSON.stringify(res.response, null, 2));
  } catch(e) {
     console.error(e);
  }
}

testGeneration();
