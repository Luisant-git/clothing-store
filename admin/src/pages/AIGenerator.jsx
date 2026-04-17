import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Camera, Zap, Download, CheckCircle2, Image as ImageIcon, Scan, Upload } from 'lucide-react';
import { HfInference } from "@huggingface/inference";
import Toast from '../components/Toast';
const ASSETS = {
  model: '/model_result.png'
};

const HF_TOKEN = import.meta.env.VITE_HF_TOKEN;
const hf = new HfInference(HF_TOKEN);

export default function AIGenerator({ selectedProduct, setProducts, products, setSelectedProduct, setTab }) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [prompt, setPrompt] = useState('Show a man wearing this t-shirt in a nice studio setting.');
  const [imageAnalysis, setImageAnalysis] = useState(null);
  const [toasts, setToasts] = useState([]);
  const [uploadedImage, setUploadedImage] = useState(null);
  const [mode, setMode] = useState('product');
  const fileInputRef = useRef(null);

  const showToast = (message, type = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedImage(e.target.result);
        setResult(null);
        showToast('Image uploaded successfully!', 'success');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDownload = () => {
    if (!result) return;
    const link = document.createElement('a');
    link.href = result;
    link.download = `model-photo-${Date.now()}.png`;
    link.click();
    showToast('Image downloaded!', 'success');
  };

  const analyzeProductImage = async () => {
    setIsAnalyzing(true);
    try {
      const response = await fetch(selectedProduct.image);
      const blob = await response.blob();
      
      try {
        const result = await hf.imageToText({
          model: 'nlpconnect/vit-gpt2-image-captioning',
          data: blob,
        });
        setImageAnalysis(result.generated_text);
        return result.generated_text;
      } catch {
        const result = await hf.imageToText({
          model: 'Salesforce/blip-image-captioning-large',
          data: blob,
        });
        setImageAnalysis(result.generated_text);
        return result.generated_text;
      }
    } catch(err) {
      console.error("Image analysis error:", err);
      if (err.message?.includes('rate limit') || err.message?.includes('429') || err.status === 429 || err.message?.includes('credits') || err.status === 402) {
        showToast('API rate limit reached. Please wait and try again later.', 'error');
      }
      return selectedProduct.name;
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    setResult(null);
    
    try {
      const imageSource = mode === 'upload' ? uploadedImage : selectedProduct.image;
      const response = await fetch(imageSource);
      const productBlob = await response.blob();
      
      // For upload mode, use stronger image-to-image to preserve clothing
      if (mode === 'upload') {
        try {
          const fullPrompt = `transform this into: professional model wearing this exact clothing item, ${prompt}, keep exact same clothing design, colors, and patterns, photorealistic, high quality`;
          
          const blob = await hf.imageToImage({
            model: 'timbrooks/instruct-pix2pix',
            inputs: productBlob,
            parameters: {
              prompt: fullPrompt,
              negative_prompt: "different clothing, wrong colors, cartoon, blurry",
              num_inference_steps: 50,
              image_guidance_scale: 1.5,
              guidance_scale: 7.5
            }
          });
          
          const imgUrl = URL.createObjectURL(blob);
          setResult(imgUrl);
          showToast('Model image generated successfully!', 'success');
          return;
        } catch (err) {
          console.error("Instruct-pix2pix failed:", err);
          
          // Try alternative model
          try {
            const blob = await hf.imageToImage({
              model: 'lllyasviel/sd-controlnet-canny',
              inputs: productBlob,
              parameters: {
                prompt: `professional fashion model wearing the exact clothing from reference, ${prompt}, studio photography, 8k, photorealistic`,
                negative_prompt: "different clothing, wrong design, cartoon"
              }
            });
            
            const imgUrl = URL.createObjectURL(blob);
            setResult(imgUrl);
            showToast('Model image generated successfully!', 'success');
            return;
          } catch (err2) {
            console.error("ControlNet failed:", err2);
            showToast('Image-to-image models unavailable. Try again later.', 'error');
            throw err2;
          }
        }
      }
      
      // Product mode logic
      let productDescription = imageAnalysis;
      if (!productDescription) {
        productDescription = await analyzeProductImage();
      }
      
      try {
        const fullPrompt = `Professional fashion model wearing the exact same clothing item from the reference image. ${prompt}. Keep the exact same colors, patterns, and style. High quality photography, professional lighting, 8K, photorealistic.`;
        
        const blob = await hf.imageToImage({
          model: 'timbrooks/instruct-pix2pix',
          inputs: productBlob,
          parameters: {
            prompt: fullPrompt,
            negative_prompt: "different colors, wrong clothing, blurry, low quality",
          }
        });
        
        const imgUrl = URL.createObjectURL(blob);
        setResult(imgUrl);
        showToast('Model image generated successfully!', 'success');
      } catch (imgErr) {
        console.log("Image-to-image failed, using text-to-image with detailed description");
        
        const fullPrompt = `High quality fashion photography: A professional model wearing exactly ${productDescription || 'the clothing item'}. IMPORTANT: Keep the exact same color as described. ${prompt}. Professional studio lighting, 8K, detailed, photorealistic, accurate colors.`;
        
        const blob = await hf.textToImage({
          model: 'stabilityai/stable-diffusion-xl-base-1.0',
          inputs: fullPrompt,
          parameters: {
            negative_prompt: "wrong colors, different clothing, cartoon, illustration"
          }
        });
        
        const imgUrl = URL.createObjectURL(blob);
        setResult(imgUrl);
        showToast('Model image generated successfully!', 'success');
      }
    } catch(err) {
      console.error("Generation error:", err);
      
      if (err.message?.includes('rate limit') || err.message?.includes('429') || err.status === 429 || err.message?.includes('credits') || err.status === 402) {
        showToast('API rate limit reached. Please wait a few minutes and try again.', 'error');
      } else {
        showToast('Generation failed. Using demo image.', 'error');
      }
      
      setTimeout(() => {
        setResult(ASSETS.model);
      }, 1000);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleUsePhoto = () => {
    if (mode === 'product') {
      setProducts(products.map(p => p.id === selectedProduct.id ? { ...p, image: result, status: 'Active' } : p));
      setSelectedProduct({ ...selectedProduct, image: result, status: 'Active' });
      setTab('products');
    }
  }

  return (
    <>
      <div className="toast-container">
        {toasts.map(toast => (
          <Toast
            key={toast.id}
            message={toast.message}
            type={toast.type}
            onClose={() => removeToast(toast.id)}
          />
        ))}
      </div>

      <div className="animate-in ai-container">
      <div className="ai-card">
        <div className="flex items-center gap-5 mb-12">
          <div style={{ padding: '12px', background: 'linear-gradient(135deg, #2563eb, #7c3aed)', borderRadius: '16px', color: '#fff' }}>
            <Sparkles size={24} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '-0.5px' }}>Model Photo Gen</h3>
            <p style={{ color: '#71717a', fontSize: '0.85rem', fontWeight: 500 }}>Create AI photos for your store.</p>
          </div>
        </div>

        <div className="input-group">
          <label className="input-label">Mode</label>
          <div className="flex gap-3">
            <button 
              className={`preset-chip ${mode === 'product' ? 'active' : ''}`}
              onClick={() => {
                setMode('product');
                setResult(null);
              }}
            >
              <ImageIcon size={14} /> Use Product
            </button>
            <button 
              className={`preset-chip ${mode === 'upload' ? 'active' : ''}`}
              onClick={() => {
                setMode('upload');
                setResult(null);
              }}
            >
              <Upload size={14} /> Upload Image
            </button>
          </div>
        </div>

        {mode === 'upload' && (
          <div className="input-group">
            <label className="input-label">Upload Clothing Image</label>
            <div className="flex gap-3 items-center">
              <input 
                type="file" 
                ref={fileInputRef}
                accept="image/*"
                onChange={handleImageUpload}
                style={{ display: 'none' }}
              />
              <button 
                className="btn" 
                style={{ padding: '10px 16px', fontSize: '0.85rem' }}
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload size={16} /> Choose File
              </button>
              {uploadedImage && (
                <>
                  <span style={{ color: '#2563eb', fontSize: '0.85rem', fontWeight: 600 }}>✓ Image uploaded</span>
                  <button 
                    className="btn" 
                    style={{ padding: '8px 14px', fontSize: '0.8rem' }}
                    onClick={() => {
                      setUploadedImage(null);
                      setResult(null);
                      showToast('Upload cleared', 'info');
                    }}
                  >
                    Clear
                  </button>
                </>
              )}
            </div>
            {uploadedImage && (
              <div style={{ marginTop: '1rem' }}>
                <img src={uploadedImage} style={{ width: '100%', maxHeight: 200, objectFit: 'contain', borderRadius: '12px', border: '2px solid #e4e4e7' }} alt="uploaded" />
              </div>
            )}
          </div>
        )}

        {mode === 'product' && selectedProduct && (
          <div className="input-group">
            <label className="input-label">Working On</label>
            <div className="flex items-center gap-4" style={{ background: '#f8f9fa', padding: '1.25rem', borderRadius: '20px', border: '1px solid #f1f1f4' }}>
              <div style={{ position: 'relative' }}>
                <img src={selectedProduct.image} style={{ width: 64, height: 64, borderRadius: '14px', objectFit: 'cover' }} alt="working on"/>
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontWeight: 700, fontSize: '0.95rem' }}>{selectedProduct.name}</p>
                <p style={{ color: '#2563eb', fontWeight: 800, fontSize: '0.9rem', marginTop: '4px' }}>${selectedProduct.price}.00</p>
                {imageAnalysis && (
                  <p style={{ color: '#71717a', fontSize: '0.75rem', marginTop: '4px', fontStyle: 'italic' }}>AI: {imageAnalysis}</p>
                )}
              </div>
              <button className="btn" style={{ padding: '8px' }} onClick={analyzeProductImage} disabled={isAnalyzing}>
                {isAnalyzing ? <div className="spinner" style={{ width: 14, height: 14 }}></div> : <Scan size={16} />}
              </button>
              <button className="btn" style={{ padding: '8px' }} onClick={() => setTab('products')}><ImageIcon size={16} /></button>
            </div>
          </div>
        )}

        <div className="input-group">
          <label className="input-label">What to show?</label>
          <textarea 
            className="ai-textarea"
            value={prompt} 
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g. A high-fashion model wearing this on a rooftop at sunset..."
          />
        </div>

        <div className="input-group">
          <label className="input-label">Photo Presets</label>
          <div className="flex gap-3">
            <button 
              className={`preset-chip ${prompt.includes('street') ? 'active' : ''}`}
              onClick={() => setPrompt("Show a man wearing this in a high-end street setting, cinematic lighting.")}
            >
              <Camera size={14} /> Street Photo
            </button>
            <button 
              className={`preset-chip ${prompt.includes('studio') ? 'active' : ''}`}
              onClick={() => setPrompt("Show a man wearing this in a professional studio setting, minimalist background.")}
            >
              <Zap size={14} /> Studio Photo
            </button>
          </div>
        </div>

        <button className="generate-btn" onClick={handleGenerate} disabled={isGenerating || (mode === 'upload' && !uploadedImage)}>
          {isGenerating ? (
            <>
              <div className="spinner" style={{ borderTopColor: '#fff', width: 18, height: 18 }}></div>
              Processing AI Model...
            </>
          ) : (
            <>
              <Sparkles size={18} /> Generate Model Image
            </>
          )}
        </button>
      </div>

      <div className={`preview-container ${result ? 'has-result' : ''}`}>
        {isGenerating && (
          <div className="animate-in" style={{ textAlign: 'center' }}>
            <div className="spinner" style={{ margin: '0 auto 1.5rem', width: 48, height: 48 }}></div>
            <p style={{ fontWeight: 700, fontSize: '1.1rem', letterSpacing: '-0.5px' }}>Rendering your image...</p>
            <p style={{ color: '#71717a', fontSize: '0.85rem', marginTop: '8px' }}>This usually takes a few seconds</p>
          </div>
        )}
        {!isGenerating && !result && (
          <div style={{ textAlign: 'center', opacity: 0.5 }}>
            <div style={{ width: 64, height: 64, background: '#e4e4e7', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
              <ImageIcon size={32} color="#71717a" />
            </div>
            <p style={{ fontWeight: 600, color: '#71717a' }}>Preview will appear here</p>
          </div>
        )}
        {result && !isGenerating && (
          <div style={{ width: '100%', height: '100%', position: 'relative' }} className="animate-in">
            <img src={result} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="Result" />
            <div className="result-overlay">
              <div>
                <p style={{ fontSize: '0.65rem', fontWeight: 800, color: '#2563eb', marginBottom: '2px', textTransform: 'uppercase' }}>AI Enhanced</p>
                <p style={{ fontWeight: 700, fontSize: '1rem' }}>Model Render #01</p>
              </div>
              <div className="flex gap-2">
                <button className="btn" style={{ padding: '10px' }} onClick={handleDownload}><Download size={16} /></button>
                {mode === 'product' && (
                  <button className="btn btn-black" style={{ padding: '10px 18px', fontSize: '0.85rem' }} onClick={handleUsePhoto}><CheckCircle2 size={16} /> Use Photo</button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
      </div>
    </>
  );
}
