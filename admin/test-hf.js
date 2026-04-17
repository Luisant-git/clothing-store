const HF_TOKEN = process.env.HF_TOKEN;

async function test() {
  const res = await fetch("https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-xl-base-1.0", {
    method: "POST",
    headers: {
        "Authorization": `Bearer ${HF_TOKEN}`,
        "Content-Type": "application/json"
    },
    body: JSON.stringify({ inputs: "A cat" })
  });
  
  if (!res.ok) {
     const text = await res.text();
     console.log("Error status:", res.status, text.substring(0, 200));
  } else {
     console.log("Success! Content type:", res.headers.get("content-type"));
  }
}
test();
