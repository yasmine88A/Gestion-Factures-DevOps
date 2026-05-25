import { useRef, useEffect, useState, useCallback } from 'react';
import { Box, Button, Typography } from '@mui/material';

const NAVY = '#0A0F2C';
const GOLD = '#F0B429';

function SignaturePad({ onSave, disabled = false, initialDataUrl = null }) {
  const canvasRef = useRef(null);
  const drawing = useRef(false);
  const [empty, setEmpty] = useState(!initialDataUrl);

  const getCtx = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    return canvas.getContext('2d');
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * 2;
    canvas.height = rect.height * 2;
    const ctx = canvas.getContext('2d');
    ctx.scale(2, 2);
    ctx.strokeStyle = NAVY;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    if (initialDataUrl) {
      const img = new Image();
      img.onload = () => {
        ctx.drawImage(img, 0, 0, rect.width, rect.height);
        setEmpty(false);
      };
      img.src = initialDataUrl;
    }
  }, [initialDataUrl]);

  const pos = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return { x: clientX - rect.left, y: clientY - rect.top };
  };

  const start = (e) => {
    if (disabled) return;
    e.preventDefault();
    drawing.current = true;
    const { x, y } = pos(e);
    const ctx = getCtx();
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const move = (e) => {
    if (!drawing.current || disabled) return;
    e.preventDefault();
    const { x, y } = pos(e);
    const ctx = getCtx();
    ctx.lineTo(x, y);
    ctx.stroke();
    setEmpty(false);
  };

  const end = () => {
    drawing.current = false;
  };

  const clear = () => {
    const canvas = canvasRef.current;
    const ctx = getCtx();
    const rect = canvas.getBoundingClientRect();
    ctx.clearRect(0, 0, rect.width, rect.height);
    setEmpty(true);
  };

  const validate = () => {
    if (empty || !canvasRef.current) return;
    onSave?.(canvasRef.current.toDataURL('image/png'));
  };

  return (
    <Box>
      <Typography sx={{ fontWeight: 600, color: NAVY, mb: 1, fontSize: '0.9rem' }}>
        Signature électronique
      </Typography>
      <Box
        sx={{
          border: '1px solid rgba(10,15,44,0.15)',
          borderRadius: '12px',
          overflow: 'hidden',
          backgroundColor: '#fff',
          touchAction: 'none',
        }}
      >
        <canvas
          ref={canvasRef}
          style={{ width: '100%', height: 120, display: 'block', cursor: disabled ? 'not-allowed' : 'crosshair' }}
          onMouseDown={start}
          onMouseMove={move}
          onMouseUp={end}
          onMouseLeave={end}
          onTouchStart={start}
          onTouchMove={move}
          onTouchEnd={end}
        />
      </Box>
      <Box sx={{ display: 'flex', gap: 1, mt: 1.5 }}>
        <Button size="small" onClick={clear} disabled={disabled} sx={{ color: '#8A94A6' }}>
          Effacer
        </Button>
        <Button
          size="small"
          variant="contained"
          onClick={validate}
          disabled={disabled || empty}
          sx={{ backgroundColor: NAVY, color: GOLD, '&:hover': { backgroundColor: '#141c3f' } }}
        >
          Enregistrer la signature
        </Button>
      </Box>
    </Box>
  );
}

export default SignaturePad;
