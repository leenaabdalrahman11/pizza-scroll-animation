import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./pizzaScroll.css";

gsap.registerPlugin(ScrollTrigger);

export default function PizzaScroll() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);

  const introTextRef = useRef(null);
  const firstGroupRef = useRef(null);
  const secondGroupRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const introText = introTextRef.current;

    const firstGroupLeft = firstGroupRef.current.querySelector(
      ".pizza-info--left-middle"
    );

    const firstGroupRight = firstGroupRef.current.querySelectorAll(
      ".pizza-info--right-top, .pizza-info--right-bottom"
    );

    const firstGroupItems =
      firstGroupRef.current.querySelectorAll(".pizza-info");
    const secondGroupItems =
      secondGroupRef.current.querySelectorAll(".pizza-info");

    const frameStart = 1;
    const frameEnd = 121;
    const frameCount = frameEnd - frameStart + 1;

    const images = [];

    const pizza = {
      frame: 0,
    };

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    function resizeCanvas() {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

      const width = section.clientWidth;
      const height = section.clientHeight;

      canvas.width = width * pixelRatio;
      canvas.height = height * pixelRatio;

      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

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

      ctx.drawImage(img, x, y, drawWidth, drawHeight);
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

    const gsapContext = gsap.context(() => {
      gsap.set(introText, {
        autoAlpha: 1,
        x: 0,
        y: 0,
      });

      gsap.set(firstGroupLeft, {
        autoAlpha: 0,
        x: -80,
        y: 0,
      });

      gsap.set(firstGroupRight, {
        autoAlpha: 0,
        x: 80,
        y: 20,
      });

      gsap.set(secondGroupItems, {
        autoAlpha: 0,
        y: 50,
      });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=5500",
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      timeline.to(
        pizza,
        {
          frame: frameCount - 1,
          snap: {
            frame: 1,
          },
          ease: "none",
          duration: 14,
          onUpdate: render,
        },
        0
      );

      timeline.to(
        introText,
        {
          autoAlpha: 0,
          x: -120,
          y: -20,
          duration: 1.2,
          ease: "power2.inOut",
        },
        2
      );

      timeline.to(
        firstGroupLeft,
        {
          autoAlpha: 1,
          x: 0,
          y: 0,
          duration: 1.2,
          ease: "power2.out",
        },
        5
      );

      timeline.to(
        firstGroupRight,
        {
          autoAlpha: 1,
          x: 0,
          y: 0,
          duration: 1.2,
          stagger: 0.35,
          ease: "power2.out",
        },
        6.3
      );
      timeline.to(
        introText,
        {
          autoAlpha: 0,
          x: -120,
          y: -20,
          duration: 1.2,
          ease: "power2.inOut",
        },
        2.5
      );

      timeline.to(
        firstGroupLeft,
        {
          autoAlpha: 1,
          x: 0,
          y: 0,
          duration: 1.2,
          ease: "power2.out",
        },
        5
      );

      timeline.to(
        firstGroupRight,
        {
          autoAlpha: 1,
          x: 0,
          y: 0,
          duration: 1.2,
          stagger: 0.35,
          ease: "power2.out",
        },
        6.3
      );

      timeline.to(
        firstGroupItems,
        {
          autoAlpha: 0,
          y: -40,
          duration: 1.2,
          stagger: 0.08,
          ease: "power2.inOut",
        },
        10
      );

      timeline.to(
        secondGroupItems,
        {
          autoAlpha: 1,
          y: 0,
          duration: 1.2,
          stagger: 0.18,
          ease: "power2.out",
        },
        11.2
      );
    });
    return () => {
      window.removeEventListener("resize", resizeCanvas);
      gsapContext.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} className="pizza-section" dir="rtl">
      <canvas ref={canvasRef} />

      <div ref={introTextRef} className="intro-text">
        <span className="pizza-label">طازجة كل يوم</span>
        <h1>
          مذاق لا يُقاوم
          <br />
          في كل قطعة
        </h1>
        <p>
          مكونات طازجة، جبنة ذائبة، ونكهة ستبقى في ذاكرتك.
        </p>
        <button type="button" className="pizza-button">
          اطلب الآن
        </button>
      </div>

      <div
        ref={firstGroupRef}
        className="text-group text-group--first"
      >
        <div className="pizza-info pizza-info--right-top">
          <span className="pizza-label">مكونات مختارة</span>

          <h2>طازجة كل يوم</h2>

          <p>
            نختار المكونات بعناية لنضمن لك أفضل نكهة.
          </p>
        </div>

        <div className="pizza-info pizza-info--right-bottom">
          <span className="pizza-label">مباشرة من الفرن</span>

          <h2>ساخنة ومقرمشة</h2>

          <p>
            نحضّر كل طلب في وقته ليصل إليك ساخنًا.
          </p>
        </div>

        <div className="pizza-info pizza-info--left-middle">
          <span className="pizza-label">مذاق مختلف</span>

          <h2>
            البيتزا كما
            <br />
            يجب أن تكون
          </h2>
        </div>
      </div>

      <div
        ref={secondGroupRef}
        className="text-group text-group--second"
      >
        <div className="pizza-info pizza-info--right-top">
          <span className="pizza-label">موزاريلا أصلية</span>

          <h2>جبنة تمتد مع كل قطعة</h2>

          <p>
            جبنة ذائبة بطعم غني لا يمكنك مقاومته.
          </p>
        </div>

        <div className="pizza-info pizza-info--right-bottom">
          <span className="pizza-label">عجينة يومية</span>

          <h2>خفيفة ومقرمشة</h2>

          <p>
            عجينة محضّرة يوميًا وحواف ذهبية لذيذة.
          </p>
        </div>

        <div className="pizza-info pizza-info--left-middle">
          <span className="pizza-label">اختَر نكهتك</span>

          <h2>
            قطعة واحدة
            <br />
            لن تكفي
          </h2>

          <button type="button" className="pizza-button">
            تصفّح القائمة
          </button>
        </div>
      </div>
    </section>
  );
}