const promptBox = document.getElementById('promptBox');
const demoGenerateBtn = document.getElementById('demoGenerateBtn');
const promptResult = document.getElementById('promptResult');
const imageUpload = document.getElementById('imageUpload');
const repeatPreview = document.getElementById('repeatPreview');
const tileSize = document.getElementById('tileSize');
const downloadBtn = document.getElementById('downloadBtn');
const whatsappBtn = document.getElementById('whatsappBtn');

let uploadedImageUrl = '';

const demoIdeas = [
  'Indian floral block print with blue and white cotton fabric style.',
  'Traditional paisley motif repeat in maroon and beige colors.',
  'Modern geometric textile print with black and cream minimal shapes.',
  'Kidswear pastel animal pattern for soft cotton fabric.',
  'Luxury saree border inspired ornamental floral textile pattern.'
];

demoGenerateBtn.addEventListener('click', () => {
  const prompt = promptBox.value.trim();
  const randomIdea = demoIdeas[Math.floor(Math.random() * demoIdeas.length)];

  if (!prompt) {
    promptResult.innerHTML = '<strong>Demo Idea:</strong> ' + randomIdea + '<br><br><span>This is a demo. In the paid/next version, this button will connect to real AI image generation.</span>';
    return;
  }

  promptResult.innerHTML = '<strong>Your Prompt:</strong> ' + escapeHtml(prompt) + '<br><br><strong>Demo Suggestion:</strong> Create this as a seamless repeat textile pattern with clean motifs, balanced spacing, and print-friendly colors.<br><br><span>This demo does not generate real AI images yet. Next step: connect AI API.</span>';
});

imageUpload.addEventListener('change', (event) => {
  const file = event.target.files[0];
  if (!file) return;

  uploadedImageUrl = URL.createObjectURL(file);
  updateRepeatPreview();
});

tileSize.addEventListener('input', updateRepeatPreview);

function updateRepeatPreview() {
  if (!uploadedImageUrl) return;

  repeatPreview.innerHTML = '';
  repeatPreview.style.backgroundImage = `url(${uploadedImageUrl})`;
  repeatPreview.style.backgroundRepeat = 'repeat';
  repeatPreview.style.backgroundSize = `${tileSize.value}px ${tileSize.value}px`;
  repeatPreview.style.backgroundPosition = 'center';
}

downloadBtn.addEventListener('click', () => {
  if (!uploadedImageUrl) {
    alert('Please upload a pattern image first.');
    return;
  }

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  const img = new Image();
  img.crossOrigin = 'anonymous';

  img.onload = function () {
    canvas.width = 1000;
    canvas.height = 1000;

    const size = Number(tileSize.value);
    const patternCanvas = document.createElement('canvas');
    const patternCtx = patternCanvas.getContext('2d');
    patternCanvas.width = size;
    patternCanvas.height = size;
    patternCtx.drawImage(img, 0, 0, size, size);

    const pattern = ctx.createPattern(patternCanvas, 'repeat');
    ctx.fillStyle = pattern;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const link = document.createElement('a');
    link.download = 'textileai-repeat-preview.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  img.src = uploadedImageUrl;
});

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Change this number to your WhatsApp number with country code.
// Example for India: 919876543210
const whatsappNumber = '917021095548';
const message = encodeURIComponent('Hi, I am interested in TextileAI textile design demo.');
whatsappBtn.href = `https://wa.me/${whatsappNumber}?text=${message}`;
