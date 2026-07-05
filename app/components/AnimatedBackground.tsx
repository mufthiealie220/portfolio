'use client';

import React, { useEffect, useRef, useMemo } from 'react';

interface AnimatedBackgroundProps {
  className?: string;
  children?: React.ReactNode;
  opacity?: number;
  particleCount?: number;
  imageUrls?: string[];
  imageRatio?: number; // Rasio gambar vs shapes (0-1), default 0.3
  imageSizeMin?: number; // Ukuran minimal image
  imageSizeMax?: number; // Ukuran maksimal image
}

const AnimatedBackground: React.FC<AnimatedBackgroundProps> = ({
  className = '',
  children,
  opacity = 0.3,
  particleCount = 60,
  imageUrls = [],
  imageRatio = 0.3,
  imageSizeMin = 20, // Default lebih besar dari shapes
  imageSizeMax = 50, // Default lebih besar dari shapes
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Stabilkan nilai-nilai yang berubah dengan useMemo
  const stableProps = useMemo(() => ({
    opacity,
    particleCount,
    imageRatio,
    imageSizeMin,
    imageSizeMax,
    imageUrls: imageUrls.length > 0 ? imageUrls : [
      '/doodle-ghost.svg',
      '/star-pixel.svg',
      '/onigiri.svg',
      '/pacman.svg',
      '/dino.svg',
      '/amongus.svg',
      '/rocket.svg',
      '/ufo.svg',

    ]
  }), [opacity, particleCount, imageRatio, imageSizeMin, imageSizeMax, imageUrls]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (parent) {
        canvas.width = parent.clientWidth;
        canvas.height = parent.clientHeight;
      }
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Load images dari local
    const loadImage = (src: string): Promise<HTMLImageElement> => {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
        img.src = src;
      });
    };

    // State untuk menyimpan gambar yang sudah di-load
    let loadedImages: HTMLImageElement[] = [];
    let imagesLoaded = false;

    // Doodle particles (shapes + images campur)
    const particles: Array<{
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      rotation: number;
      rotationSpeed: number;
      type: 'circle' | 'square' | 'triangle' | 'cross' | 'star' | 'image';
      image?: HTMLImageElement;
      opacity: number;
    }> = [];

    const shapes = ['circle', 'square', 'triangle', 'cross', 'star'] as const;
    const numParticles = stableProps.particleCount;

    // Hitung berapa banyak yang akan jadi gambar
    const imageCount = Math.floor(numParticles * stableProps.imageRatio);
    const shapeCount = numParticles - imageCount;

    // Inisialisasi shape particles (ukuran 5-20px)
    for (let i = 0; i < shapeCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 15 + 5, // 5-20px
        speedX: (Math.random() - 0.5) * 0.8,
        speedY: (Math.random() - 0.5) * 0.8,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
        type: shapes[Math.floor(Math.random() * shapes.length)],
        opacity: 1,
      });
    }

    // Inisialisasi image doodles (ukuran bisa diatur sendiri)
    const initImageDoodles = (images: HTMLImageElement[]) => {
      for (let i = 0; i < imageCount; i++) {
        const randomImage = images[Math.floor(Math.random() * images.length)];
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          // UKURAN IMAGE BERBEDA dengan shapes!
          size: Math.random() * (stableProps.imageSizeMax - stableProps.imageSizeMin) + stableProps.imageSizeMin,
          speedX: (Math.random() - 0.5) * 0.8,
          speedY: (Math.random() - 0.5) * 0.8,
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.02,
          type: 'image',
          image: randomImage,
          opacity: Math.random() * 0.5 + 0.5,
        });
      }
    };

    // Drawing functions untuk shapes
    const drawShape = (
      ctx: CanvasRenderingContext2D,
      type: typeof shapes[number],
      x: number,
      y: number,
      size: number,
      rotation: number,
      opacity: number = 1
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.globalAlpha = opacity;
      ctx.strokeStyle = `rgba(0,0,0,${0.15 * (stableProps.opacity / 0.3)})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();

      switch (type) {
        case 'circle':
          ctx.arc(0, 0, size / 2, 0, Math.PI * 2);
          break;
        case 'square':
          ctx.rect(-size / 2, -size / 2, size, size);
          break;
        case 'triangle':
          ctx.moveTo(0, -size / 2);
          ctx.lineTo(-size / 2, size / 2);
          ctx.lineTo(size / 2, size / 2);
          ctx.closePath();
          break;
        case 'cross':
          ctx.moveTo(-size / 2, 0);
          ctx.lineTo(size / 2, 0);
          ctx.moveTo(0, -size / 2);
          ctx.lineTo(0, size / 2);
          break;
        case 'star':
          for (let i = 0; i < 10; i++) {
            const radius = i % 2 === 0 ? size / 2 : size / 4;
            const angle = (i * Math.PI) / 5 - Math.PI / 2;
            if (i === 0) ctx.moveTo(radius * Math.cos(angle), radius * Math.sin(angle));
            else ctx.lineTo(radius * Math.cos(angle), radius * Math.sin(angle));
          }
          ctx.closePath();
          break;
      }
      ctx.stroke();
      ctx.restore();
    };

    // Drawing function untuk image doodle
    const drawImageDoodle = (
      ctx: CanvasRenderingContext2D,
      image: HTMLImageElement,
      x: number,
      y: number,
      size: number,
      rotation: number,
      opacity: number
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.globalAlpha = opacity;

      const aspectRatio = image.width / image.height;
      let drawWidth = size;
      let drawHeight = size / aspectRatio;

      if (drawHeight > size) {
        drawHeight = size;
        drawWidth = size * aspectRatio;
      }

      ctx.drawImage(
        image,
        -drawWidth / 2,
        -drawHeight / 2,
        drawWidth,
        drawHeight
      );
      ctx.restore();
    };

    // Load images dan inisialisasi image doodles
    const loadImagesAndInit = async () => {
      try {
        loadedImages = await Promise.all(
          stableProps.imageUrls.map((url) => loadImage(url))
        );
        imagesLoaded = true;
        console.log(`✅ Loaded ${loadedImages.length} images for doodle`);
        initImageDoodles(loadedImages);
        console.log(`📊 Total particles: ${particles.length} (${shapeCount} shapes + ${imageCount} images)`);
        console.log(`📐 Image size: ${stableProps.imageSizeMin}-${stableProps.imageSizeMax}px`);
      } catch (error) {
        console.error('Error loading images:', error);
      }
    };

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw doodle lines background
      ctx.strokeStyle = `rgba(0,0,0,${0.05 * (stableProps.opacity / 0.3)})`;
      ctx.lineWidth = 1;
      for (let i = 0; i < 20; i++) {
        const x1 = Math.random() * canvas.width;
        const y1 = Math.random() * canvas.height;
        const x2 = Math.random() * canvas.width;
        const y2 = Math.random() * canvas.height;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }

      // Update dan draw semua particles (shapes + images)
      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;
        p.rotation += p.rotationSpeed;

        if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
        if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;

        // Draw sesuai type
        if (p.type === 'image' && p.image) {
          drawImageDoodle(
            ctx,
            p.image,
            p.x,
            p.y,
            p.size,
            p.rotation,
            p.opacity
          );
        } else {
          drawShape(
            ctx,
            p.type as typeof shapes[number],
            p.x,
            p.y,
            p.size,
            p.rotation,
            p.opacity
          );
        }
      });

      // Draw additional doodle elements - zigzag lines
      ctx.strokeStyle = `rgba(0,0,0,${0.07 * (stableProps.opacity / 0.3)})`;
      ctx.lineWidth = 1;
      for (let i = 0; i < 5; i++) {
        const startX = Math.random() * canvas.width;
        const startY = Math.random() * canvas.height;
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        let x = startX;
        let y = startY;
        for (let j = 0; j < 8; j++) {
          x += (Math.random() - 0.5) * 60;
          y += (Math.random() - 0.5) * 60;
          ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      requestAnimationFrame(animate);
    };

    // Start everything
    loadImagesAndInit().then(() => {
      animate();
    });

    return () => {
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [stableProps]);

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ zIndex: 1 }}
      />

      <div
        className="absolute inset-0 pointer-events-none z-[3] opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,0,0,0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.5) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      {children}
    </div>
  );
};

export default AnimatedBackground;