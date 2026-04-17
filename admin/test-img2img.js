import { HfInference } from "@huggingface/inference";

const hf = new HfInference(process.env.HF_TOKEN);

async function run() {
  try {
    const res = await fetch('https://raw.githubusercontent.com/gradio-app/gradio/main/test/test_files/bus.png');
    const blob = await res.blob();
    
    console.log("Trying sdxl base with hf-inference provider");
    const outBlob = await hf.imageToImage({
      model: 'stabilityai/stable-diffusion-xl-base-1.0',
      provider: 'hf-inference',
      inputs: blob,
      parameters: { prompt: 'make it look like a painting' }
    });
    console.log("Success! size:", outBlob.size);
  } catch (err) {
    console.error("Error hf-inference:", err.message);
  }
}
run();
