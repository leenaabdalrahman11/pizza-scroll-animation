import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./PizzaSizes.css";

gsap.registerPlugin(ScrollTrigger);


const PizzaSizes = () => {

    const sectionRef = useRef(null);

    const smallRef = useRef(null);
    const mediumRef = useRef(null);
    const largeRef = useRef(null);


    const labelRef = useRef(null);
    const titleRef = useRef(null);
    const descRef = useRef(null);

    const sizeNameRef = useRef(null);
    const sizeCmRef = useRef(null);
    const priceRef = useRef(null);



    useEffect(() => {


        const label = labelRef.current;
        const title = titleRef.current;
        const desc = descRef.current;

        const sizeName = sizeNameRef.current;
        const sizeCm = sizeCmRef.current;
        const price = priceRef.current;



        const sizeData = {

            small: {
                label: "CHOOSE YOUR SIZE",
                title: "اختر حجم\nبيتزتك",
                desc: "بيتزا خفيفة ومثالية لشخص واحد",
                name: "Small",
                cm: "20 cm",
                price: "25 ₪"
            },


            medium: {
                label: "PERFECT BALANCE",
                title: "الحجم المتوسط\nللمشاركة",
                desc: "اختيار مثالي لعائلة صغيرة بطعم غني",
                name: "Medium",
                cm: "30 cm",
                price: "40 ₪"
            },


            large: {
                label: "SHARE THE MOMENT",
                title: "الحجم الكبير\nللحظات الكبيرة",
                desc: "بيتزا تكفي الجميع مع نكهة لا تنسى",
                name: "Large",
                cm: "40 cm",
                price: "60 ₪"
            }

        };



        const updateText = (data) => {


            gsap.to(
                [
                    label,
                    title,
                    desc,
                    sizeName,
                    sizeCm,
                    price
                ],
                {
                    opacity: 0,
                    y: -20,
                    duration: 0.25,

                    onComplete: () => {


                        label.textContent = data.label;


                        title.innerHTML =
                            data.title.replace(
                                "\n",
                                "<br/>"
                            );


                        desc.textContent = data.desc;


                        sizeName.textContent = data.name;

                        sizeCm.textContent = data.cm;

                        price.textContent = data.price;



                        gsap.to(
                            [
                                label,
                                title,
                                desc,
                                sizeName,
                                sizeCm,
                                price
                            ],
                            {
                                opacity: 1,
                                y: 0,
                                duration: 0.5,
                                ease: "power2.out"
                            }
                        );


                    }

                }
            );


        };




        const ctx = gsap.context(() => {


            gsap.set(
                [
                    mediumRef.current,
                    largeRef.current
                ],
                {
                    opacity: 0,
                    scale: 0.7,
                    x: 80
                }
            );




            const tl = gsap.timeline({

                scrollTrigger: {

                    trigger: sectionRef.current,

                    start: "top top",

                    end: "+=3500",

                    scrub: 1,

                    pin: true,

                }

            });

            tl.to(
                smallRef.current,
                {
                    opacity: 0,
                    scale: 0.7,
                    x: -80,
                    duration: 1,
                    ease: "power2.inOut"
                }
            )

                .to({}, {

                    duration: 0.1,

                    onStart: () => {

                        updateText(sizeData.medium);

                    },


                    onReverseComplete: () => {

                        updateText(sizeData.small);

                    }

                })



                .to(
                    mediumRef.current,
                    {
                        opacity: 1,
                        scale: 1,
                        x: 0,
                        duration: 1,
                        ease: "power2.out"
                    }
                )



                .to(
                    mediumRef.current,
                    {
                        opacity: 0,
                        scale: 0.7,
                        x: -80,
                        duration: 1,
                        ease: "power2.inOut"
                    }
                )



                .to({}, {

                    duration: 0.1,

                    onStart: () => {

                        updateText(sizeData.large);

                    },


                    onReverseComplete: () => {

                        updateText(sizeData.medium);

                    }

                })



                .to(
                    largeRef.current,
                    {
                        opacity: 1,
                        scale: 1,
                        x: 0,
                        duration: 1,
                        ease: "power2.out"
                    }
                );



        }, sectionRef);



        return () => ctx.revert();



    }, []);

    return (

        <section
            ref={sectionRef}
            className="pizza-sizes"
        >


            <div className="size-wrapper">



                <div className="size-text">



                    <span ref={labelRef}>
                        CHOOSE YOUR SIZE
                    </span>



                    <h1 ref={titleRef}>
                        اختر حجم
                        <br />
                        بيتزتك
                    </h1>



                    <p ref={descRef}>
                        بيتزا مصنوعة حسب رغبتك
                    </p>




                    <div className="size-price">


                        <h3 ref={sizeNameRef}>
                            Small
                        </h3>


                        <p ref={sizeCmRef}>
                            20 cm
                        </p>


                        <strong ref={priceRef}>
                            25 ₪
                        </strong>


                    </div>



                </div>






                <div className="pizza-display">


                    <div
                        ref={smallRef}
                        className="pizza-size-item"
                    >

                        <img
                            src="/sizes/small.webp"
                            alt="small pizza"
                        />

                    </div>





                    <div
                        ref={mediumRef}
                        className="pizza-size-item"
                    >

                        <img
                            src="/sizes/medium.webp"
                            alt="medium pizza"
                        />

                    </div>





                    <div
                        ref={largeRef}
                        className="pizza-size-item"
                    >

                        <img
                            src="/sizes/large.webp"
                            alt="large pizza"
                        />

                    </div>



                </div>



            </div>



        </section>

    );

};


export default PizzaSizes;