import { HfInference } from "@huggingface/inference";

const hf = new HfInference(process.env.HF_TOKEN);

async function run() {
  try {
    const res = await hf.textToImage({
      inputs: 'Award winning high res photo of a cat',
      model: 'stabilityai/stable-diffusion-xl-base-1.0',
    });
    console.log("Success! Blob size:", res.size);
  } catch (e) {
    console.error("Error:", e);
  }
}
run();
