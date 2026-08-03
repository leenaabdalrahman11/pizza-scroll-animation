import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./pizzaScroll.css";

gsap.registerPlugin(ScrollTrigger);

export default function PizzaScroll() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const frameStart = 2;
    const frameEnd = 150;
    const frameCount = frameEnd - frameStart + 1;

    const images = [];
    const pizza = {
      frame: 0,
    };

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    function resizeCanvas() {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = window.innerWidth * pixelRatio;
      canvas.height = window.innerHeight * pixelRatio;

      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;

      render();
    }

    function drawImageCover(img) {
      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;

      const imageWidth = img.naturalWidth;
      const imageHeight = img.naturalHeight;

      const scale = Math.max(
        canvasWidth / imageWidth,
        canvasHeight / imageHeight
      );

      const drawWidth = imageWidth * scale;
      const drawHeight = imageHeight * scale;

      const x = (canvasWidth - drawWidth) / 2;
      const y = (canvasHeight - drawHeight) / 2;

      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, canvasWidth, canvasHeight);

      ctx.drawImage(
        img,
        x,
        y,
        drawWidth,
        drawHeight
      );
    }

    function render() {
      const currentFrame = Math.round(pizza.frame);
      const img = images[currentFrame];

      if (!img || !img.complete || !img.naturalWidth) {
        return;
      }

      drawImageCover(img);
    }

    for (let i = frameStart; i <= frameEnd; i++) {
      const img = new Image();

      img.src = `/frames/pizza_${String(i).padStart(4, "0")}.webp`;

      const imageIndex = i - frameStart;

      img.onload = () => {
        if (imageIndex === Math.round(pizza.frame)) {
          render();
        }
      };

      images.push(img);
    }

    resizeCanvas();

    window.addEventListener("resize", resizeCanvas);

    const animation = gsap.to(pizza, {
      frame: frameCount - 1,
      snap: {
        frame: 1,
      },
      ease: "none",

      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "+=3000",
        scrub: 1,
        pin: true,
        anticipatePin: 1,
      },

      onUpdate: render,
    });

    return () => {
      window.removeEventListener("resize", resizeCanvas);

      animation.scrollTrigger?.kill();
      animation.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="pizza-section"
    >
      <canvas ref={canvasRef} />
    </section>
  );
}