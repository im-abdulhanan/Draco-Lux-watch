import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrollCanvasProps {
  containerRef: React.RefObject<HTMLDivElement | null>;
  folderPath: string;
  startFrame: number;
  endFrame: number;
  fileNamePrefix?: string;
  padding?: number;
  fit?: 'cover' | 'contain';
  easeFactor?: number; // lower = more inertia/smoothness (e.g. 0.08)
  startBuffer?: number;
  endBuffer?: number;
  scale?: number; // scale factor (e.g. 0.85 for 85%)
  frameStep?: number; // preload interval for baseline (higher = faster initial load, e.g. 16)
  pinRef?: React.RefObject<HTMLDivElement | null>;
  onProgress?: (loadedCount: number, totalCount: number) => void;
  onBaselineLoaded?: () => void;
}

export const ScrollCanvas: React.FC<ScrollCanvasProps> = ({
  containerRef,
  folderPath,
  startFrame,
  endFrame,
  fileNamePrefix = 'frame_',
  padding = 6,
  fit = 'cover',
  easeFactor = 0.08,
  startBuffer = 0.02,
  endBuffer = 0.90,
  scale = 1.0,
  frameStep = 8,
  pinRef,
  onProgress,
  onBaselineLoaded,
}) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const loadedImages = useRef<Map<number, HTMLImageElement>>(new Map());
  const currentFrameRef = useRef<number>(startFrame);
  const targetFrameRef = useRef<number>(startFrame);
  const animationFrameId = useRef<number | null>(null);
  const isDestroyed = useRef<boolean>(false);
  const dragonImgRef = useRef<HTMLImageElement | null>(null);

  // Preload the cover dragon logo to mask watermarks
  useEffect(() => {
    const img = new Image();
    img.src = '/dragon.png';
    img.onload = () => {
      if (!isDestroyed.current) {
        dragonImgRef.current = img;
        drawFrame(Math.round(currentFrameRef.current));
      }
    };
  }, []);

  const [loadingState, setLoadingState] = useState<{
    loaded: number;
    total: number;
    baselineDone: boolean;
  }>({
    loaded: 0,
    total: endFrame - startFrame + 1,
    baselineDone: false,
  });

  // Helper to format frame numbers (e.g. 1 -> "000001")
  const formatFrameNum = (num: number, pad: number) => {
    return String(num).padStart(pad, '0');
  };

  // Helper to draw a specific frame
  const drawFrame = (frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const totalFrames = endFrame - startFrame + 1;
    if (totalFrames <= 0) return;

    // Search for the nearest loaded frame in our map to avoid flashing blank
    let img: HTMLImageElement | undefined;
    const maxSearchOffset = Math.max(frameIndex - startFrame, endFrame - frameIndex);

    for (let offset = 0; offset <= maxSearchOffset; offset++) {
      const prev = frameIndex - offset;
      const next = frameIndex + offset;

      if (prev >= startFrame && loadedImages.current.has(prev)) {
        img = loadedImages.current.get(prev);
        break;
      }
      if (next <= endFrame && loadedImages.current.has(next)) {
        img = loadedImages.current.get(next);
        break;
      }
    }

    if (!img || !img.complete || img.naturalWidth === 0) return;

    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;
    const imgWidth = img.naturalWidth;
    const imgHeight = img.naturalHeight;

    ctx.clearRect(0, 0, canvasWidth, canvasHeight);

    let finalWidth = canvasWidth;
    let finalHeight = canvasHeight;
    let finalOffsetX = 0;
    let finalOffsetY = 0;

    if (fit === 'cover') {
      const imgRatio = imgWidth / imgHeight;
      const canvasRatio = canvasWidth / canvasHeight;
      let drawWidth = canvasWidth;
      let drawHeight = canvasHeight;
      let offsetX = 0;
      let offsetY = 0;

      if (canvasRatio > imgRatio) {
        drawHeight = canvasWidth / imgRatio;
        offsetY = (canvasHeight - drawHeight) / 2;
      } else {
        drawWidth = canvasHeight * imgRatio;
        offsetX = (canvasWidth - drawWidth) / 2;
      }

      // Apply centered scaling factor
      finalWidth = drawWidth * scale;
      finalHeight = drawHeight * scale;
      finalOffsetX = offsetX + (drawWidth - finalWidth) / 2;
      finalOffsetY = offsetY + (drawHeight - finalHeight) / 2;

      ctx.drawImage(img, finalOffsetX, finalOffsetY, finalWidth, finalHeight);
    } else {
      const imgRatio = imgWidth / imgHeight;
      const canvasRatio = canvasWidth / canvasHeight;
      let drawWidth = canvasWidth;
      let drawHeight = canvasHeight;
      let offsetX = 0;
      let offsetY = 0;

      if (canvasRatio > imgRatio) {
        drawWidth = canvasHeight * imgRatio;
        offsetX = (canvasWidth - drawWidth) / 2;
      } else {
        drawHeight = canvasWidth / imgRatio;
        offsetY = (canvasHeight - drawHeight) / 2;
      }

      // Apply centered scaling factor
      finalWidth = drawWidth * scale;
      finalHeight = drawHeight * scale;
      finalOffsetX = offsetX + (drawWidth - finalWidth) / 2;
      finalOffsetY = offsetY + (drawHeight - finalHeight) / 2;

      ctx.drawImage(img, finalOffsetX, finalOffsetY, finalWidth, finalHeight);
    }

    // Draw dragon logo over the Gemini watermark if loaded
    if (dragonImgRef.current && dragonImgRef.current.complete) {
      // Coordinates of the Gemini watermark in the original 16:9 frames:
      // X = 90.3% of width, Y = 83.5% of height
      const targetW = finalHeight * 0.085; // slightly larger than watermark to mask it perfectly
      const targetH = targetW; // Square aspect ratio for logo
      const targetX = finalOffsetX + (finalWidth * 0.903) - (targetW / 2);
      const targetY = finalOffsetY + (finalHeight * 0.835) - (targetH / 2);

      ctx.drawImage(dragonImgRef.current, targetX, targetY, targetW, targetH);
    }
  };

  // Adjust canvas size to match DPR (device pixel ratio) for high-DPI/Retina screens
  const resizeCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = window.devicePixelRatio || 1;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;

    if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      drawFrame(currentFrameRef.current);
    }
  };

  // Set up resize listener
  useEffect(() => {
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Check if ResizeObserver is available
    let resizeObserver: ResizeObserver | null = null;
    if (canvasRef.current) {
      resizeObserver = new ResizeObserver(() => {
        resizeCanvas();
      });
      resizeObserver.observe(canvasRef.current);
    }

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (resizeObserver && canvasRef.current) {
        resizeObserver.unobserve(canvasRef.current);
      }
    };
  }, []);

  // Progressive image preloading logic
  useEffect(() => {
    isDestroyed.current = false;
    const totalFrames = endFrame - startFrame + 1;
    const loadedMap = loadedImages.current;
    
    // We preload in 2 passes:
    // Pass 1: Every Nth frame (controlled by frameStep, default 16 for instant preloading)
    // Pass 2: Remaining frames loaded progressively in background
    const baselineFrames: number[] = [];
    const detailFrames: number[] = [];

    for (let f = startFrame; f <= endFrame; f++) {
      if ((f - startFrame) % frameStep === 0 || f === startFrame || f === endFrame) {
        baselineFrames.push(f);
      } else {
        detailFrames.push(f);
      }
    }

    let loadedCount = 0;

    const loadSingleImage = (frameNum: number, _isBaseline: boolean, onDone: () => void) => {
      if (isDestroyed.current) return;
      if (loadedMap.has(frameNum)) {
        onDone();
        return;
      }

      const img = new Image();
      const relativePath = `/${folderPath}/${fileNamePrefix}${formatFrameNum(frameNum, padding)}.png`;
      img.src = relativePath;
      
      img.onload = () => {
        if (isDestroyed.current) return;
        loadedMap.set(frameNum, img);
        onDone();
      };
      
      img.onerror = () => {
        console.warn(`Failed to load frame ${frameNum} at path ${relativePath}`);
        onDone(); // call onDone anyway to avoid blocking the queue
      };
    };

    // Load baseline frames first
    let baselineLoaded = 0;
    const totalBaseline = baselineFrames.length;
    let baselineDone = false; // Local tracking variable to prevent stale closure calls

    const triggerNextLoad = () => {
      if (isDestroyed.current) return;
      
      // Update overall progress
      loadedCount++;
      setLoadingState((prev) => ({
        ...prev,
        loaded: loadedCount,
      }));

      // Report baseline preloading progress (0-100%) to dismiss preloader immediately
      if (onProgress) {
        if (!baselineDone) {
          onProgress(Math.min(loadedCount, totalBaseline), totalBaseline);
        } else {
          onProgress(loadedCount, totalFrames);
        }
      }

      // Check if baseline is completely loaded
      if (!baselineDone && loadedCount >= totalBaseline) {
        baselineDone = true;
        setLoadingState((prev) => ({ ...prev, baselineDone: true }));
        if (onBaselineLoaded) {
          onBaselineLoaded();
        }
        
        // Render first frame immediately once baseline starts loading
        drawFrame(currentFrameRef.current);
      }
    };

    // Load baselines in parallel with concurrent workers (up to 8 requests at once)
    const activeRequestsLimit = 8;
    let baselineIndex = 0;
    let activeConnections = 0;

    const loadNextBaseline = () => {
      if (isDestroyed.current) return;

      // Keep launching images as long as we have capacity and items left
      while (activeConnections < activeRequestsLimit && baselineIndex < totalBaseline) {
        const frameNum = baselineFrames[baselineIndex];
        baselineIndex++;
        activeConnections++;

        loadSingleImage(frameNum, true, () => {
          activeConnections--;
          baselineLoaded++;
          triggerNextLoad();
          
          if (baselineLoaded === totalBaseline) {
            // Once baseline finishes, load details sequentially in background
            loadDetails();
          } else {
            // Replenish the connection limit by triggering next item
            loadNextBaseline();
          }
        });
      }
    };


    const loadDetails = () => {
      let detailIndex = 0;
      const totalDetail = detailFrames.length;
      
      const loadNextDetail = () => {
        if (isDestroyed.current || detailIndex >= totalDetail) return;
        
        // Load in batches of 4 for background detail
        const currentBatch = [];
        for (let i = 0; i < 6 && detailIndex < totalDetail; i++) {
          currentBatch.push(detailFrames[detailIndex]);
          detailIndex++;
        }

        let batchCompleted = 0;
        currentBatch.forEach((f) => {
          loadSingleImage(f, false, () => {
            triggerNextLoad();
            batchCompleted++;
            if (batchCompleted === currentBatch.length) {
              // Trigger next frame updates (which draws intermediate frames)
              drawFrame(currentFrameRef.current);
              // Set small timeout to avoid hogging main thread
              setTimeout(loadNextDetail, 10);
            }
          });
        });
      };

      loadNextDetail();
    };

    if (totalBaseline > 0) {
      loadNextBaseline();
    }

    return () => {
      isDestroyed.current = true;
    };
  }, [folderPath, startFrame, endFrame, frameStep]);

  // Handle Scroll Progress via GSAP ScrollTrigger & Linear Interpolation Loop (Inertia)
  useEffect(() => {
    const trigger = containerRef.current;
    const pinElement = pinRef ? pinRef.current : rootRef.current;
    if (!trigger || !pinElement) return;

    // Configure GSAP ScrollTrigger for true pinned scrolling
    const triggerInstance = ScrollTrigger.create({
      trigger: trigger,
      pin: pinElement,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        const progress = self.progress;
        
        // Map progress using startBuffer and endBuffer properties
        let mappedProgress = (progress - startBuffer) / (endBuffer - startBuffer);
        mappedProgress = Math.max(0, Math.min(1, mappedProgress));

        const totalFrames = endFrame - startFrame;
        targetFrameRef.current = startFrame + mappedProgress * totalFrames;
      }
    });

    // Render loop with requestAnimationFrame for smooth inertia (lerp)
    const tick = () => {
      const current = currentFrameRef.current;
      const target = targetFrameRef.current;
      const diff = target - current;

      if (Math.abs(diff) > 0.05) {
        // Linear Interpolation: current = current + diff * easeFactor
        currentFrameRef.current = current + diff * easeFactor;
        
        // Redraw frame if the integer part changed
        const newIntFrame = Math.round(currentFrameRef.current);
        drawFrame(newIntFrame);
      } else if (current !== target) {
        currentFrameRef.current = target;
        drawFrame(Math.round(target));
      }

      animationFrameId.current = requestAnimationFrame(tick);
    };

    animationFrameId.current = requestAnimationFrame(tick);

    return () => {
      triggerInstance.kill();
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [containerRef, startFrame, endFrame, easeFactor, startBuffer, endBuffer, pinRef]);

  return (
    <div ref={rootRef} className={pinRef ? "relative w-full h-full overflow-hidden select-none" : "sticky top-0 left-0 w-full h-screen overflow-hidden select-none"}>
      <canvas
        ref={canvasRef}
        className="w-full h-full object-cover block pointer-events-none"
      />
      {/* Subtle loader display on the bottom of the section during background load */}
      {!loadingState.baselineDone && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-neutral-950/90 z-20">
          <div className="relative w-24 h-24 flex items-center justify-center">
            <div className="absolute inset-0 border-2 border-neutral-800 rounded-full"></div>
            <div className="absolute inset-0 border-2 border-t-gold-500 rounded-full animate-spin"></div>
            <span className="text-gold-500 font-serif text-sm">
              {Math.round((loadingState.loaded / loadingState.total) * 100)}%
            </span>
          </div>
          <span className="mt-4 font-serif text-neutral-400 text-xs tracking-widest uppercase">
            Synchronizing Mechanism...
          </span>
        </div>
      )}
    </div>
  );
};
