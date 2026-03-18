document.addEventListener("DOMContentLoaded", () => {
    gsap.registerPlugin(Flip, CustomEase);

    CustomEase.create("hop", "M0,0 C0.355,0.022 0.448,0.079 0.5,0.5 0.542,0.846 0.615,1 1,1");

    CustomEase.create("hop2", "M0,0 C0.078,0.617 0.114,0.716 0.255,0.828 0.373,0.922 0.561,1 1,1");

    // Removed SplitType for .site-info h2 because text was replaced with images

    const mainTl = gsap.timeline();
    const revealer = gsap.timeline();
    const scaleTl = gsap.timeline();

    revealer.to(".r-1", {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
        duration: 1.5,
        ease: "hop",
    }).to(".r-2", {
        clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
        duration: 1.5,
        ease: "hop",
    }, "<")

    scaleTl.to(".img:first-child", {
        scale: 1,
        duration: 1.5,
        ease: "power4.inOut",
    })

    const images = document.querySelectorAll(".img:not(:first-child)");
    images.forEach((image) => {
        scaleTl.to(image, {
            opacity: 1,
            scale: 1,
            duration: 0.7,
            ease: "power3.out",
        }, ">-0.5")
    })

    mainTl.add(revealer).add(scaleTl, "-=1.25").add(() => {
        document.querySelectorAll(".img:not(.main)").forEach((image) => {
            image.remove();
        })

        const state = Flip.getState(".main");

        const imagesContainer = document.querySelector(".images");
        imagesContainer.classList.add("stacked-container");

        document.querySelectorAll(".main").forEach((image, index) => {
            image.classList.add("stacked");
            image.style.order = index;
            gsap.set(".img.stacked", {
                clearProps: "transform, top, left",
            })
        })

        return Flip.from(state, {
            duration: 2,
            ease: "hop",
            absolute: true,
            stagger: {
                amount: -0.3,
            }
        })
    }).to(".word h1, .word p, .line p, .info-img", {
        y: 0,
        duration: 3,
        ease: "hop2",
        stagger: 0.1,
        delay: 1.25,
    }).to(".cover-img", {
        clipPath: "polygon(0 100%, 100% 100%, 100% 0%, 0% 0%)",
        duration: 1.5,
        ease: "hop",
        delay: -4.75
    })


})
