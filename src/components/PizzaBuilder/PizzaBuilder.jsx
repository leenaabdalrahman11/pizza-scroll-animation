import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./pizzaBuilder.css";
import { useState } from "react";
gsap.registerPlugin(ScrollTrigger);

export default function PizzaBuilder() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const pizzaSelectedRef = useRef(false);
  const introTextRef = useRef(null);
  const firstGroupRef = useRef(null);
  const animationRef = useRef(null);
  const pizzaTimelineRef = useRef(null);
  const pizzaMenuRef = useRef(null);
  const pepperoniReverseRef = useRef(false);
  const doughInfoRef = useRef(null);
  const pizzaRef = useRef({
    frame: 0
  });
  const pepperoniRef = useRef({
    frame: 0
  });
  const pepperoniEnd = 82;
  const renderRef = useRef(null);
  const pizzaModeRef = useRef("dough");
  const [selectedPizza, setSelectedPizza] = useState(null);
  const selectPizza = (type) => {

    setSelectedPizza(type);

    if (type === "pepperoni") {

      pizzaSelectedRef.current = true;
      pepperoniReverseRef.current = false;
      pizzaTimelineRef.current?.pause();
      pizzaModeRef.current = "pepperoni";

      pepperoniRef.current.frame = 0;


      gsap.killTweensOf(pepperoniRef.current);


      gsap.to(pepperoniRef.current, {
        frame: pepperoniEnd - 1,
        duration: 4,
        snap: {
          frame: 1
        },
        ease: "none",
        onUpdate: () => {
          renderRef.current();
        }
      });

    }

  };
  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const introText = introTextRef.current;

    const firstGroupItems =
      firstGroupRef.current.querySelectorAll(".pizza-info");


    const frameStart = 1;
    const frameEnd = 121;

    const frameCount = frameEnd - frameStart + 1;
    const pepperoniStart = 1;
    const pepperoniEnd = 82;
    const images = [];
    const pepperoniImages = [];
    const pizza = pizzaRef.current;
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
    function drawImageContain(img) {
      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;

      const imageWidth = img.naturalWidth;
      const imageHeight = img.naturalHeight;

      const scale = Math.min(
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

      let img;
      if (pizzaModeRef.current === "dough") {

        const currentFrame = Math.round(pizza.frame);
        img = images[currentFrame];

      }


      if (pizzaModeRef.current === "pepperoni") {

        const currentFrame =
          Math.round(pepperoniRef.current.frame);

        img = pepperoniImages[currentFrame];

      }

      if (!img || !img.complete || !img.naturalWidth) {
        return;
      }


      drawImageContain(img);

    }
    renderRef.current = render;
    for (let i = frameStart; i <= frameEnd; i++) {
      const img = new Image();

      img.src = `/douph/pizza_${String(i).padStart(4, "0")}.webp`;

      const imageIndex = i - frameStart;

      img.onload = () => {
        if (imageIndex === Math.round(pizza.frame)) {
          render();
        }
      };

      images.push(img);
    }
    for (let i = pepperoniStart; i <= pepperoniEnd; i++) {

      const img = new Image();

      img.src =
        `/pepperoni_frames/pepperoni_${String(i).padStart(4, "0")}.webp`;

      pepperoniImages.push(img);

    }
    resizeCanvas();

    window.addEventListener("resize", resizeCanvas);

    const gsapContext = gsap.context(() => {
      gsap.set(introText, {
        autoAlpha: 1,
        x: 0,
        y: 0,
      });
gsap.set(doughInfoRef.current,{
  autoAlpha:1,
  x:0
});

      const rightText = firstGroupRef.current.querySelector(
        ".pizza-info--right-top"
      );

      const leftText = firstGroupRef.current.querySelector(
        ".pizza-info--left-middle"
      );


      gsap.set(rightText, {
        autoAlpha: 0,
        x: 80,
      });


      gsap.set(leftText, {
        autoAlpha: 0,
        x: -80,
      });
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=5500",
          scrub: 1,
          pin: true,
          invalidateOnRefresh: true,

          onUpdate: (self) => {

            if (
              pizzaModeRef.current === "pepperoni" &&
              self.direction === -1 &&
              !pepperoniReverseRef.current
            ) {

              pepperoniReverseRef.current = true;

              pizzaSelectedRef.current = false;

              gsap.killTweensOf(pepperoniRef.current);


              gsap.to(pepperoniRef.current, {
                frame: 0,
                duration: 2,
                snap: {
                  frame: 1
                },
                ease: "none",

                onUpdate: () => {
                  renderRef.current();
                },

                onComplete: () => {

                  pizzaModeRef.current = "dough";

                  pepperoniReverseRef.current = false;


                  pizzaRef.current.frame =
                    self.progress * (frameCount - 1);


                  renderRef.current();

                  pizzaTimelineRef.current.progress(self.progress);

                }

              });

            }

          }

        }
      });

      pizzaTimelineRef.current = timeline;
      timeline.to(
        pizza,
        {
          frame: frameCount - 1,
          snap: {
            frame: 1,
          },
          ease: "none",
          duration: 14,
          onUpdate: () => {

            if (pizzaModeRef.current === "dough") {
              render();
            }

          },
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
        3
      );
timeline.to(
  doughInfoRef.current,
  {
    autoAlpha:0,
    x:-80,
    duration:1,
    ease:"power2.inOut"
  },
  3
);

      timeline.to(
        firstGroupItems,
        {
          autoAlpha: 1,
          y: 0,
          duration: 1.2,
          stagger: 0.2,
          ease: "power2.out",
        },
        6
      );


      timeline.to(
        firstGroupItems,
        {
          autoAlpha: 0,
          y: -40,
          duration: 1,
          stagger: 0.1,
          ease: "power2.inOut",
        },
        10
      );


      const pizzaCards =
        pizzaMenuRef.current.querySelectorAll(".pizza-card");


      gsap.set(pizzaCards, {
        autoAlpha: 0,
        y: 60,
      });


      timeline.to(
        pizzaCards,
        {
          autoAlpha: 1,
          y: 0,
          stagger: 0.15,
          duration: 1,
          ease: "power3.out"
        },
        11
      );


    });

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      gsapContext.revert();
    };
  }, []);
  const pizzaTypes = [
    {
      id: "pepperoni",
      name: "بيتزا بيبروني",
      desc: "موزاريلا وشرائح بيبروني"
    },
    {
      id: "veggie",
      name: "بيتزا خضار",
      desc: "خضار طازجة ومكونات مختارة"
    },
    {
      id: "buffalo",
      name: "بافلو تشيدر",
      desc: "دجاج وصوص بافلو وتشيدر"
    },
    {
      id: "white",
      name: "وايت صوص",
      desc: "صوص أبيض وجبنة كريمية"
    },
    {
      id: "bbq",
      name: "بيتزا باربيكيو",
      desc: "دجاج مشوي وصوص باربيكيو"
    },
    {
      id: "chicken",
      name: "بيتزا دجاج",
      desc: "قطع دجاج وموزاريلا"
    }
  ];
  return (
    <section ref={sectionRef} className="pizza-section" dir="rtl">
      <canvas ref={canvasRef} />

      <div ref={introTextRef} className="intro-text">
        <span className="pizza-label">
          الخطوة الأولى
        </span>

        <h1>
          نبدأ من
          <br />
          عجينة طازجة
        </h1>

        <p>
          عجينة يومية بملمس ناعم تُفرد بعناية
          لتصبح أساس بيتزا مثالية.
        </p>

        <button className="pizza-button">
          اختر بيتزتك
        </button>
      </div>

      <div ref={doughInfoRef} className="dough-info">
        <span className="pizza-label">
          صناعة يومية
        </span>

        <h2>
          عجينة تُحضّر
          <br />
          بكل عناية
        </h2>

        <p>
          نبدأ بعجينة طازجة
          تُجهّز لتمنح البيتزا قوامها المثالي.
        </p>

      </div>


      <div
        ref={firstGroupRef}
        className="text-group text-group--first"
      >

        <div className="pizza-info pizza-info--right-top">
          <span className="pizza-label">
            فرد مثالي
          </span>

          <h2>
            رقيقة من الداخل
            <br />
            وحوافها متوازنة
          </h2>

          <p>
            نفرد العجينة ببطء لتحافظ على قوامها وطراوتها.
          </p>
        </div>


        <div className="pizza-info pizza-info--left-middle">
          <span className="pizza-label">
            جاهزة للخطوة التالية
          </span>

          <h2>
            قاعدة البيتزا
            <br />
            أصبحت جاهزة
          </h2>

          <p>
            الآن تبدأ رحلة إضافة الصوص والمكونات التي تحبها.
          </p>

        </div>

      </div>

      <div
        ref={pizzaMenuRef}
        className="pizza-menu"
      >

        {
          pizzaTypes.map((pizza) => (
            <div
              key={pizza.id}
              className="pizza-card"
              onClick={() => selectPizza(pizza.id)}
            >

              <h3>
                {pizza.name}
              </h3>

              <p>
                {pizza.desc}
              </p>

            </div>
          ))
        }

      </div>


    </section>
  );
}