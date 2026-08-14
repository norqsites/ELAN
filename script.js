/* =========================================================
   ÉLAN — MAIN JAVASCRIPT
   GSAP + ScrollTrigger
========================================================= */

gsap.registerPlugin(ScrollTrigger);


/* =========================================================
   HERO INTRO ANIMATION
========================================================= */

const heroTimeline = gsap.timeline({
    defaults: {
        ease: "power3.out"
    }
});

heroTimeline

    .from(".nav-logo", {
        y: 20,
        opacity: 0,
        duration: 1
    })

    .from(".eyebrow", {
        y: 20,
        opacity: 0,
        duration: 0.8
    }, "-=0.5")

    .from(".hero-title span", {
        y: 80,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15
    }, "-=0.4")

    .from(".hero-description", {
        y: 25,
        opacity: 0,
        duration: 0.8
    }, "-=0.6")

    .from(".watch-wrapper", {
        x: 100,
        opacity: 0,
        scale: 0.92,
        duration: 1.5,
        ease: "power3.out"
    }, "-=1")

    .from(".scroll-indicator", {
        opacity: 0,
        y: 15,
        duration: 0.8
    }, "-=0.5");


/* =========================================================
   WATCH SCROLL ANIMATION
========================================================= */

const watchScrollTimeline = gsap.timeline({

    scrollTrigger: {

        trigger: ".watch-scroll",

        start: "top top",

        end: "bottom bottom",

        scrub: 1,

        pin: ".watch-scroll-inner",

        anticipatePin: 1

    }

});


/* =========================================================
   SECOND SECTION — TEXT STATES
========================================================= */

const scrollLines =
    gsap.utils.toArray(".scroll-line");


/*
    Initial state

    LINE 1 = visible
    LINE 2 = hidden
    LINE 3 = hidden
    LINE 4 = hidden
*/

gsap.set(".line-1", {
    opacity: 1,
    y: 0
});

gsap.set(
    ".line-2, .line-3, .line-4",
    {
        opacity: 0,
        y: 50
    }
);


/* =========================================================
   SECOND SECTION — WATCH + TEXT CHOREOGRAPHY
========================================================= */

watchScrollTimeline


    /* -----------------------------------------
       STATE 1
       TIME, REFINED.
    ----------------------------------------- */

    .to(".scroll-watch-wrapper", {

        x: "-12vw",

        y: "5vh",

        scale: 0.92,

        rotate: -2,

        duration: 1

    })


    /* -----------------------------------------
       STATE 1 → STATE 2
       CRAFTED BY HAND.
    ----------------------------------------- */

    .to(".line-1", {

        opacity: 0,

        y: -50,

        duration: 0.5

    })


    .to(".line-2", {

        opacity: 1,

        y: 0,

        duration: 0.5

    }, "<")


    .to(".scroll-watch-wrapper", {

        x: "-22vw",

        y: "8vh",

        scale: 0.82,

        rotate: 2,

        duration: 1

    })


    /* -----------------------------------------
       STATE 2 → STATE 3
       BUILT FOR PRECISION.
    ----------------------------------------- */

    .to(".line-2", {

        opacity: 0,

        y: -50,

        duration: 0.5

    })


    .to(".line-3", {

        opacity: 1,

        y: 0,

        duration: 0.5

    }, "<")


    .to(".scroll-watch-wrapper", {

        x: "-8vw",

        y: "2vh",

        scale: 0.74,

        rotate: -1,

        duration: 1

    })


    /* -----------------------------------------
       STATE 3 → STATE 4
       MADE TO LAST.
    ----------------------------------------- */

    .to(".line-3", {

        opacity: 0,

        y: -50,

        duration: 0.5

    })


    .to(".line-4", {

        opacity: 1,

        y: 0,

        duration: 0.5

    }, "<")


    .to(".scroll-watch-wrapper", {

        x: "5vw",

        y: "0vh",

        scale: 0.68,

        rotate: 1,

        duration: 1

    })


    /* -----------------------------------------
       PROGRESS LINE
    ----------------------------------------- */

    .to(".progress-fill", {

        height: "100%",

        duration: 3

    }, 0);


/* =========================================
   PARALLAX PHOTOGRAPHY
========================================= */

const parallaxTimeline = gsap.timeline({

    scrollTrigger: {

        trigger: ".parallax-section",

        start: "top top",

        end: "bottom bottom",

        scrub: 1

    }

});


/* =========================================
   BACKGROUND CAMERA MOVEMENT
========================================= */

parallaxTimeline.to(".parallax-background", {

    y: -80,

    scale: 1.08,

    duration: 2,

    ease: "none"

}, 0);


/* =========================================
   WATCH DEPTH MOVEMENT
========================================= */

parallaxTimeline.to(".parallax-watch", {

    y: -120,

    x: -60,

    scale: 1.06,

    rotate: -2,

    duration: 2,

    ease: "none"

}, 0);


/* =========================================
   TITLE MOVEMENT
========================================= */

parallaxTimeline.to(".parallax-title", {

    y: -180,

    x: 40,

    duration: 2,

    ease: "none"

}, 0);


/* =========================================
   DESCRIPTION MOVEMENT
========================================= */

parallaxTimeline.to(".parallax-description", {

    y: -100,

    duration: 2,

    ease: "none"

}, 0);


/* =========================================
   LABEL MOVEMENT
========================================= */

parallaxTimeline.to(".parallax-label", {

    y: -40,

    duration: 2,

    ease: "none"

}, 0);


/* =========================================
   PARALLAX IMAGE REVEAL
========================================= */

gsap.fromTo(
    ".parallax-background",

    {
        clipPath: "inset(8% 6% 8% 6%)"
    },

    {
        clipPath: "inset(0% 0% 0% 0%)",

        ease: "none",

        scrollTrigger: {

            trigger: ".parallax-section",

            start: "top bottom",

            end: "top top",

            scrub: 1

        }

    }
);


/* =========================================================
   COLLECTION REVEALS
========================================================= */

gsap.utils
    .toArray(".collection-item")
    .forEach((item) => {


        const image =
            item.querySelector(
                ".collection-image"
            );


        const info =
            item.querySelector(
                ".collection-info"
            );


        /* -----------------------------------------
           IMAGE REVEAL
        ----------------------------------------- */

        if (image) {

            gsap.from(image, {

                y: 100,

                opacity: 0,

                duration: 1.2,

                ease: "power3.out",

                scrollTrigger: {

                    trigger: item,

                    start: "top 80%",

                    toggleActions:
                        "play none none reverse"

                }

            });

        }


        /* -----------------------------------------
           TEXT REVEAL
        ----------------------------------------- */

        if (info) {

            gsap.from(info, {

                y: 60,

                opacity: 0,

                duration: 1,

                delay: 0.15,

                ease: "power3.out",

                scrollTrigger: {

                    trigger: item,

                    start: "top 80%",

                    toggleActions:
                        "play none none reverse"

                }

            });

        }

    });


/* =========================================================
   COLLECTION IMAGE HOVER
========================================================= */

if (window.innerWidth > 768) {

    document
        .querySelectorAll(".collection-image")
        .forEach((container) => {


            const image =
                container.querySelector("img");


            if (!image) return;


            container.addEventListener(
                "mousemove",
                (event) => {


                    const rect =
                        container.getBoundingClientRect();


                    const x =
                        event.clientX -
                        rect.left;


                    const y =
                        event.clientY -
                        rect.top;


                    const moveX =
                        (x / rect.width - 0.5) * 12;


                    const moveY =
                        (y / rect.height - 0.5) * 12;


                    gsap.to(image, {

                        x: moveX,

                        y: moveY,

                        scale: 1.04,

                        duration: 0.6,

                        ease: "power3.out"

                    });

                }
            );


            container.addEventListener(
                "mouseleave",
                () => {


                    gsap.to(image, {

                        x: 0,

                        y: 0,

                        scale: 1,

                        duration: 0.8,

                        ease: "power3.out"

                    });

                }
            );

        });

}


/* =========================================================
   FINAL CTA ANIMATION
========================================================= */

const ctaTimeline = gsap.timeline({

    scrollTrigger: {

        trigger: ".final-cta",

        start: "top 75%",

        toggleActions:
            "play none none reverse"

    }

});


ctaTimeline

    /* -----------------------------------------
       LABEL
    ----------------------------------------- */

    .from(".cta-label", {

        y: 30,

        opacity: 0,

        duration: 0.8,

        ease: "power3.out"

    })


    /* -----------------------------------------
       TITLE
    ----------------------------------------- */

    .from(".cta-title span", {

        y: 100,

        opacity: 0,

        duration: 1.2,

        stagger: 0.12,

        ease: "power3.out"

    }, "-=0.4")


    /* -----------------------------------------
       DESCRIPTION
    ----------------------------------------- */

    .from(".cta-description", {

        y: 30,

        opacity: 0,

        duration: 0.8,

        ease: "power3.out"

    }, "-=0.7")


    /* -----------------------------------------
       BUTTON
    ----------------------------------------- */

    .from(".cta-button", {

        y: 25,

        opacity: 0,

        duration: 0.8,

        ease: "power3.out"

    }, "-=0.5")


    /* -----------------------------------------
       FOOTER
    ----------------------------------------- */

    .from(".cta-footer", {

        opacity: 0,

        duration: 0.8

    }, "-=0.4");


/* =========================================================
   SMOOTH NAVIGATION
========================================================= */

document
    .querySelectorAll(".nav-links a")
    .forEach((link) => {


        link.addEventListener(
            "click",
            (event) => {


                event.preventDefault();


                const target =
                    document.querySelector(
                        link.getAttribute("href")
                    );


                if (!target) return;


                target.scrollIntoView({

                    behavior: "smooth"

                });

            }
        );

    });


/* =========================================================
   CUSTOM CURSOR
========================================================= */

if (window.innerWidth > 768) {


    const cursor =
        document.querySelector(
            ".custom-cursor"
        );


    if (cursor) {


        window.addEventListener(
            "mousemove",
            (event) => {


                gsap.to(cursor, {

                    x: event.clientX,

                    y: event.clientY,

                    duration: 0.35,

                    ease: "power3.out"

                });


                gsap.to(cursor, {

                    opacity: 1,

                    duration: 0.3

                });

            }
        );


        document
            .querySelectorAll(
                "a, button, .collection-image"
            )
            .forEach((element) => {


                element.addEventListener(
                    "mouseenter",
                    () => {


                        gsap.to(cursor, {

                            scale: 2.5,

                            duration: 0.4,

                            ease: "power3.out"

                        });

                    }
                );


                element.addEventListener(
                    "mouseleave",
                    () => {


                        gsap.to(cursor, {

                            scale: 1,

                            duration: 0.4,

                            ease: "power3.out"

                        });

                    }
                );

            });

    }

}


/* =========================================================
   MAGNETIC CTA
========================================================= */

if (window.innerWidth > 768) {


    const magneticButton =
        document.querySelector(
            ".magnetic-button"
        );


    if (magneticButton) {


        magneticButton.addEventListener(
            "mousemove",
            (event) => {


                const rect =
                    magneticButton
                        .getBoundingClientRect();


                const x =
                    event.clientX -
                    rect.left -
                    rect.width / 2;


                const y =
                    event.clientY -
                    rect.top -
                    rect.height / 2;


                gsap.to(
                    magneticButton,
                    {

                        x: x * 0.12,

                        y: y * 0.12,

                        duration: 0.4,

                        ease: "power3.out"

                    }
                );

            }
        );


        magneticButton.addEventListener(
            "mouseleave",
            () => {


                gsap.to(
                    magneticButton,
                    {

                        x: 0,

                        y: 0,

                        duration: 0.6,

                        ease: "power3.out"

                    }
                );

            }
        );

    }

}


/* =========================================================
   MOBILE ANIMATION ADJUSTMENTS
========================================================= */

if (window.innerWidth <= 768) {


    /* -----------------------------------------
       SIMPLIFY WATCH MOVEMENT
    ----------------------------------------- */

    gsap.set(".watch-wrapper", {

        scale: 0.8

    });


    /* -----------------------------------------
       REDUCE PARALLAX DISTANCE
    ----------------------------------------- */

    gsap.set(".parallax-watch", {

        y: 0

    });

}


/* =========================================================
   REFRESH SCROLLTRIGGER
========================================================= */

window.addEventListener(
    "load",
    () => {

        ScrollTrigger.refresh();

    }
);