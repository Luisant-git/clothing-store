import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = process.env.GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(API_KEY);

async function testGeneration() {
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" }); // we will check text, but user said gemini-2.5-flash-image
  
  // let's try the image model
  try {
     const imgModel = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
     const res = await imgModel.generateContent("hello");
     console.log("Response for flash:", res.response.text());
  } catch(e) {
     console.error(e);
  }
}

testGeneration();
