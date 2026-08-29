import React, { useEffect, useRef, useState } from "react";
import './Menu.css'
export default function Menu() {
    const [rotation, setRotation] = useState(0);
    const STEP = 120;
    const SLOT_ANGLES = [-125, -75, -25, 25, 75, 125];
    const RENDERED_COUNT = 6;
    const [currentIndex, setCurrentIndex] = useState(0);
    const isDragging = useRef(false);
    const lastX = useRef(0);
    const [dragOffset, setDragOffset] = useState(0);
    const dragOffsetRef = useRef(0);
    const [dragging, setDragging] = useState(false);

useEffect(() => {
    let animationFrame;
    let lastTime = performance.now();

    const AUTO_SPEED = 0.012;

    const animate = (time) => {
        const delta = Math.min(time - lastTime, 30);
        lastTime = time;

        if (!isDragging.current) {
            setRotation((prev) => prev + delta * 0.0025);

            let nextOffset =
                dragOffsetRef.current - delta * AUTO_SPEED;

            if (nextOffset <= -STEP) {
                nextOffset += STEP;

                setCurrentIndex(
                    (prev) => (prev + 1) % pizzas.length
                );
            }

            dragOffsetRef.current = nextOffset;
            setDragOffset(nextOffset);
        }

        animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
        cancelAnimationFrame(animationFrame);
    };
}, []);
    const pizzas = [
        {
            id: 1,
            name: "مارغريتا",
            ingredients: [
                "صلصة الطماطم",
                "جبنة موزاريلا",
                "ريحان طازج"
            ],
            image: "/Menu/Margherita.png"
        },
        {
            id: 2,
            name: "دجاج",
            ingredients: [
                "صلصة الطماطم",
                "جبنة موزاريلا",
                "دجاج مشوي",
                "فطر"
            ],
            image: "/Menu/Chicken.png"
        },
        {
            id: 3,
            name: "بيبروني",
            ingredients: [
                "صلصة الطماطم",
                "جبنة موزاريلا",
                "بيبروني"
            ],
            image: "/Menu/Pepperoni.png"
        },
        {
            id: 4,
            name: "خضار",
            ingredients: [
                "صلصة الطماطم",
                "جبنة موزاريلا",
                "فطر",
                "فلفل ملون",
                "زيتون",
                "بصل"
            ],
            image: "/Menu/Vegetarian.png"
        },
        {
            id: 5,
            name: "دجاج باربكيو",
            ingredients: [
                "صلصة باربكيو",
                "جبنة موزاريلا",
                "دجاج مشوي",
                "بصل",
                "صوص باربكيو"
            ],
            image: "/Menu/BBQChicken.png"
        },
        {
            id: 6,
            name: "أربع أجبان",
            ingredients: [
                "جبنة موزاريلا",
                "جبنة شيدر",
                "جبنة بارميزان",
                "جبنة جورجونزولا"
            ],
            image: "/Menu/FourCheese.png"
        }
    ];
    const renderedPizzas = Array.from(
        { length: RENDERED_COUNT },
        (_, slot) => {
            return pizzas[
                (currentIndex - 1 + slot + pizzas.length) % pizzas.length
            ];
        }
    );
    const getDisplayAngle = (slot, progress) => {
        const current = SLOT_ANGLES[slot];

        if (progress < 0) {
            const prev = SLOT_ANGLES[Math.max(slot - 1, 0)];
            return current + (prev - current) * Math.abs(progress);
        }

        if (progress > 0) {
            const next = SLOT_ANGLES[Math.min(slot + 1, SLOT_ANGLES.length - 1)];
            return current + (next - current) * progress;
        }

        return current;
    };
    const handleMouseDown = (e) => {
        isDragging.current = true;
        setDragging(true);
        lastX.current = e.clientX;
    };
    const handleMouseMove = (e) => {
        if (!isDragging.current) return;

        const currentX = e.clientX;
        const difference = currentX - lastX.current;
        lastX.current = currentX;

        setRotation((prev) => prev + difference * 0.3);

        let nextOffset = dragOffsetRef.current + difference;

        if (nextOffset <= -STEP) {
            setCurrentIndex((prev) => (prev + 1) % pizzas.length);
            nextOffset += STEP;
        } else if (nextOffset >= STEP) {
            setCurrentIndex((prev) => (prev - 1 + pizzas.length) % pizzas.length);
            nextOffset -= STEP;
        }

        dragOffsetRef.current = nextOffset;
        setDragOffset(nextOffset);
    };

const handleMouseUp = () => {
    isDragging.current = false;
    setDragging(false);
};

    return (
        <>
            <section className="menu-section w-full flex flex-col items-center justify-between">
                <div className="flex flex-col items-center justify-center text-center py-8">

                    <span className="
            mb-3
            text-[#f7a21b]
            text-sm
            md:text-base
            font-semibold
            tracking-[0.25em]
            uppercase
        ">
                        اكتشف قائمتنا
                    </span>

                    <h1 className="
            text-white
            text-4xl
            md:text-5xl
            lg:text-6xl
            font-black
            leading-tight
            select-none
        ">
                        لفّ البيتزا
                        <span className="text-[#f7a21b]"> واكتشف النكهات</span>
                    </h1>

                    <p className="
            mt-4
            text-white/60
            text-sm
            md:text-base
            font-medium
            select-none
        ">
                        اسحب البيتزا يمينًا أو يسارًا لاستكشاف الأنواع
                    </p>

                </div>
                <div

                    className="relative w-[80vw] h-[70vh] overflow-hidden select-none"
                    onMouseDown={handleMouseDown}
                    onMouseMove={handleMouseMove}
                    onMouseUp={handleMouseUp}
                    onDragStart={(e) => e.preventDefault()}
                >
                    <div
                        className="
        absolute
        w-[90vh]
        h-[90vh]
        left-1/2
        top-[25%]
    "
                        style={{
                            transform: `
            translateX(-50%)
            rotate(${rotation}deg)
        `
                        }}
                    >
                        <img
                            src="/Menu/MainPizzaMenu.png"
                            className="
        no-image-drag
        pointer-events-none
        absolute
        w-[90%]
        h-[90%]
        object-contain
        left-1/2
        top-1/2
        -translate-x-1/2
        -translate-y-1/2
        select-none
    "
                            draggable={false}
                            onDragStart={(e) => e.preventDefault()}
                        />
                    </div>
{renderedPizzas.map((pizza, slot) => {
    const progress = dragOffset / STEP;
    const angle = getDisplayAngle(slot, progress);

    return (
        <div
            key={pizza.id}
            className="absolute left-1/2 top-[100%]"
            style={{
                transform: `
                    translate(-50%, -50%)
                    rotate(${angle}deg)
                    translateY(-60vh)
                    rotate(${-angle}deg)
                `,
                transition: "none",
                willChange: "transform",
            }}
        >
            <div className="flex flex-col items-center gap-2">
                <img
                    src={pizza.image}
                    alt={pizza.name}
                    className="
                        w-[15%]
                        h-[15%]
                        object-contain
                        pointer-events-none
                        select-none
                        no-image-drag
                    "
                    draggable={false}
                    onDragStart={(e) => e.preventDefault()}
                />

                <div className="text-white text-[30px] font-bold whitespace-nowrap select-none">
                    {pizza.name}
                </div>
            </div>
        </div>
    );
})}
                </div>

            </section>
        </>
    )
}
