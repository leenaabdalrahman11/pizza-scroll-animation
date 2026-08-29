import { useEffect, useRef, useState } from "react";
import "./reviewsOrbit.css";

function wrapIndex(index, length) {
    return (index + length) % length;
}

const reviews = [
    {
        id: 1,
        name: "سارة أحمد",
        avatar: "/images/reviews/sarah.png",
        rating: 5,
        comment: "كانت البيتزا طازجة ولذيذة ومليئة بالنكهات!",
        pizza: {
            name: "مارغريتا",
            image: "/Menu/Margherita.png",
        },
        date: "2026-08-20",
        verified: true,
    },
    {
        id: 2,
        name: "آدم خليل",
        avatar: "/images/reviews/adam.png",
        rating: 4,
        comment: "أحببت العجينة المقرمشة ونكهة البيبروني الحارة.",
        pizza: {
            name: "بيبروني",
            image: "/Menu/Pepperoni.png",
        },
        date: "2026-08-18",
        verified: true,
    },
    {
        id: 3,
        name: "لينا عمر",
        avatar: "/images/reviews/lina.png",
        rating: 5,
        comment: "بيتزا الدجاج كانت رائعة بكل معنى الكلمة!",
        pizza: {
            name: "دجاج",
            image: "/Menu/Chicken.png",
        },
        date: "2026-08-15",
        verified: true,
    },
    {
        id: 4,
        name: "نور علي",
        avatar: "/images/reviews/noor.png",
        rating: 5,
        comment:
            "خضروات طازجة، وجبنة مثالية، وتقديم جميل.",
        pizza: {
            name: "خضار",
            image: "/Menu/Vegetarian.png",
        },
        date: "2026-08-12",
        verified: false,
    },
];

function getCircularOffset(index, activeIndex, length) {
    let offset = index - activeIndex;

    if (offset > length / 2) offset -= length;
    if (offset < -length / 2) offset += length;

    return offset;
}

const dateFormatter = new Intl.DateTimeFormat("ar", {
    month: "short",
    day: "numeric",
    year: "numeric",
});
function UserAvatar({ name, src }) {
    const [imageError, setImageError] = useState(false);
    const firstLetter = name?.trim().charAt(0).toUpperCase() || "?";

    if (!src || imageError) {
        return (
            <div
                className="review-card__avatar review-card__avatar--fallback"
                aria-label={name}
            >
                {firstLetter}
            </div>
        );
    }

    return (
        <img
            className="review-card__avatar"
            src={src}
            alt={name}
            draggable="false"
            onError={() => setImageError(true)}
        />
    );
}
export default function ReviewsOrbit() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [radius, setRadius] = useState(360);
    const [paused, setPaused] = useState(false);

    const dragRef = useRef(null);
    const suppressClickRef = useRef(false);

    useEffect(() => {
        function updateRadius() {
            const responsiveRadius = window.innerWidth * 0.37;

            setRadius(
                Math.min(540, Math.max(245, responsiveRadius))
            );
        }

        updateRadius();
        window.addEventListener("resize", updateRadius);

        return () => {
            window.removeEventListener("resize", updateRadius);
        };
    }, []);

    useEffect(() => {
        if (paused || reviews.length <= 1) return;

        const interval = window.setInterval(() => {
            setActiveIndex((currentIndex) =>
                wrapIndex(currentIndex + 1, reviews.length)
            );
        }, 4500);

        return () => window.clearInterval(interval);
    }, [paused]);

    function changeReview(direction) {
        setActiveIndex((currentIndex) =>
            wrapIndex(currentIndex + direction, reviews.length)
        );
    }

    function handlePointerDown(event) {
        dragRef.current = {
            startX: event.clientX,
            moved: false,
        };

        event.currentTarget.setPointerCapture(event.pointerId);
        setPaused(true);
    }

    function handlePointerMove(event) {
        if (!dragRef.current) return;

        const difference = event.clientX - dragRef.current.startX;

        if (Math.abs(difference) > 8) {
            dragRef.current.moved = true;
        }
    }

    function handlePointerUp(event) {
        if (!dragRef.current) return;

        const difference = event.clientX - dragRef.current.startX;

        if (Math.abs(difference) > 50) {
            changeReview(difference < 0 ? 1 : -1);
        }

        suppressClickRef.current = dragRef.current.moved;
        dragRef.current = null;
        setPaused(false);

        window.requestAnimationFrame(() => {
            suppressClickRef.current = false;
        });
    }

    function handlePointerCancel() {
        dragRef.current = null;
        setPaused(false);
    }

    function handleCardClick(index) {
        if (suppressClickRef.current) return;

        setActiveIndex(index);
    }

    function handleTilt(event, isActive) {
        if (!isActive || dragRef.current) return;

        const card = event.currentTarget;
        const surface = card.querySelector(".review-card__surface");
        const rect = card.getBoundingClientRect();

        const mouseX = (event.clientX - rect.left) / rect.width;
        const mouseY = (event.clientY - rect.top) / rect.height;

        const rotateY = (mouseX - 0.5) * 12;
        const rotateX = -(mouseY - 0.5) * 9;

        surface.style.setProperty("--tilt-x", `${rotateX}deg`);
        surface.style.setProperty("--tilt-y", `${rotateY}deg`);
    }

    function resetTilt(event) {
        const surface = event.currentTarget.querySelector(
            ".review-card__surface"
        );

        surface.style.setProperty("--tilt-x", "0deg");
        surface.style.setProperty("--tilt-y", "0deg");
    }

    function handleKeyboard(event) {
        if (event.key === "ArrowRight") {
            changeReview(1);
        }

        if (event.key === "ArrowLeft") {
            changeReview(-1);
        }
    }

    function handleArrowPointerDown(event) {
        event.stopPropagation();
    }

    function handleArrowClick(event, direction) {
        event.stopPropagation();
        changeReview(direction);
    }

    return (
        <section className="reviews-orbit" dir="rtl" lang="ar">
            <div className="reviews-orbit__heading">
                <span className="reviews-orbit__eyebrow">
                    تجارب عملائنا
                </span>

                <h2>ما هو رأي الزبائن ؟</h2>

                <p>
                    اسحب التقييمات، اختر بطاقة، أو استخدم الأسهم.
                </p>
            </div>

            <div
                className="reviews-orbit__viewport"
                tabIndex={0}
                aria-label="عارض تقييمات العملاء"
                onKeyDown={handleKeyboard}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerCancel}
                onDragStart={(event) => event.preventDefault()}
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
            >
                <div className="reviews-orbit__world">
                    <div className="reviews-orbit__pizza" aria-hidden="true">
                        <div className="reviews-orbit__pizza-glow" />

                        <img
                            src="/Menu/MainPizzaMenu.png"
                            alt=""
                            draggable="false"
                        />
                    </div>

                    {reviews.map((review, index) => {
                        const offset = getCircularOffset(
                            index,
                            activeIndex,
                            reviews.length
                        );
                        const angle = offset * 58;

                        const distance = Math.abs(offset);
                        const angleInRadians = (angle * Math.PI) / 180;

                        const x = Math.sin(angleInRadians) * radius;
                        const z =
                            Math.cos(angleInRadians) * radius - radius;

                        const y = distance * 18;
                        const rotateY = angle * -0.42;

                        const scale = Math.max(
                            0.76,
                            1 - distance * 0.07
                        );

                        const opacity = Math.max(
                            0.38,
                            1 - distance * 0.2
                        );
                        const isActive = index === activeIndex;

                        return (
                            <button
                                type="button"
                                key={review.id}
                                className={`review-card-shell ${isActive ? "is-active" : ""
                                    }`}
                                style={{
                                    transform: `
                    translate(-50%, -50%)
                    translate3d(${x}px, ${y}px, ${z}px)
                    rotateY(${rotateY}deg)
                    scale(${scale})
                  `,
                                    opacity,
                                    zIndex: 20 - distance,
                                    filter: isActive
                                        ? "blur(0)"
                                        : `blur(${distance * 1.7}px)`,
                                }}
                                aria-label={`عرض تقييم ${review.name}`}
                                aria-current={isActive ? "true" : undefined}
                                onClick={() => handleCardClick(index)}
                                onPointerMove={(event) =>
                                    handleTilt(event, isActive)
                                }
                                onPointerLeave={resetTilt}
                            >
                                <article className="review-card__surface">
                                    <div className="review-card__top">
                                        <UserAvatar
    name={review.name}
    src={review.avatar}
/>

                                        <div className="review-card__customer">
                                            <strong>{review.name}</strong>

                                            <div className="review-card__metadata">
                                                {review.verified && (
                                                    <span className="review-card__verified">
                                                        ✓ موثّق
                                                    </span>
                                                )}

                                                <time dateTime={review.date}>
                                                    {dateFormatter.format(
                                                        new Date(`${review.date}T00:00:00`)
                                                    )}
                                                </time>
                                            </div>
                                        </div>
                                    </div>

                                    <div
                                        className="review-card__stars"
                                        aria-label={`${review.rating} من 5 نجوم`}
                                    >
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <span
                                                key={star}
                                                className={`review-star ${star <= review.rating
                                                        ? "is-filled"
                                                        : ""
                                                    }`}
                                                style={{ "--star-index": star }}
                                                aria-hidden="true"
                                            >
                                                ★
                                            </span>
                                        ))}
                                    </div>

                                    <blockquote className="review-card__comment">
                                        “{review.comment}”
                                    </blockquote>

                                    <div className="review-card__order">
                                        <img
                                            src={review.pizza.image}
                                            alt={review.pizza.name}
                                            draggable="false"
                                        />

                                        <div>
                                            <span>طلب</span>
                                            <strong>{review.pizza.name}</strong>
                                        </div>

                                        <span className="review-card__order-arrow">
                                            ↗
                                        </span>
                                    </div>
                                </article>
                            </button>
                        );
                    })}

                    <button
                        type="button"
                        className="reviews-orbit__arrow reviews-orbit__arrow--left"
                        aria-label="التقييم السابق"
                        style={{ zIndex: 50, pointerEvents: "auto" }}
                        onPointerDown={handleArrowPointerDown}
                        onClick={(event) => handleArrowClick(event, -1)}
                    >
                        ←
                    </button>

                    <button
                        type="button"
                        className="reviews-orbit__arrow reviews-orbit__arrow--right"
                        aria-label="التقييم التالي"
                        style={{ zIndex: 50, pointerEvents: "auto" }}
                        onPointerDown={handleArrowPointerDown}
                        onClick={(event) => handleArrowClick(event, 1)}
                    >
                        →
                    </button>
                </div>
            </div>

            <div className="reviews-orbit__dots">
                {reviews.map((review, index) => (
                    <button
                        type="button"
                        key={review.id}
                        className={
                            index === activeIndex ? "is-active" : ""
                        }
                        aria-label={`الانتقال إلى التقييم ${index + 1}`}
                        onClick={() => setActiveIndex(index)}
                    />
                ))}
            </div>
        </section>
    );
}
