function locomotiveAnime() {
  gsap.registerPlugin(ScrollTrigger);

  const locoScroll = new LocomotiveScroll({
    el: document.querySelector("#main"),
    smooth: true,
  });

  locoScroll.on("scroll", ScrollTrigger.update);

  ScrollTrigger.scrollerProxy("#main", {
    scrollTop(value) {
      return arguments.length
        ? locoScroll.scrollTo(value, 0, 0)
        : locoScroll.scroll.instance.scroll.y;
    },

    getBoundingClientRect() {
      return {
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight,
      };
    },

    pinType: document.querySelector("#main").style.transform
      ? "transform"
      : "fixed",
  });

  ScrollTrigger.addEventListener("refresh", () => {
    locoScroll.update();
  });

  ScrollTrigger.refresh();
}

function loaderAnimation() {
  var tl = gsap.timeline();

  tl.from(".line h1", {
    y: 170,
    opacity: 0,
    stagger: 0.4,
    duration: 0.5,
    delay: 0.5,
  });

  tl.from("#line1-part1", {
    opacity: 0,
    onStart: function () {
      // loader timer code
      var h5timer = document.querySelector("#line1-part1 h5");
      var grow = 0;
      setInterval(function () {
        if (grow < 100) {
          h5timer.innerHTML = grow++;
        } else {
          h5timer.innerHTML = grow;
        }
      }, 28);
    },
  });
  tl.to(".line h2", {
    animationName: "anime",
    opcaity: 1,
  });
  tl.to("#loader", {
    opacity: 0,
    duration: 0.4,
    delay: 0,
    display: "none",
  });
  tl.from("#page1", {
    y: 1000,
    opacity: 0,
    duration: 1,
    ease: Power4,
  });
  tl.from("#nav", {
    opacity: 0,
  });
  tl.from("#hero1 h1, #hero2 h1, #hero3 h2, #hero4 h1", {
    y: 150,
    stagger: 0.2,
  });

  tl.from(
    "#hero1, #page2",
    {
      opacity: 0,
    },
    "-=1.2",
  );
  tl.from("#index1 h4", {
    opacity: 0,
  });
} // loader animation
function crsrAnime() {
  document.addEventListener("mousemove", function (dets) {
    gsap.to("#crsr", {
      top: dets.y,
      left: dets.x,
    });
  });

  Shery.makeMagnet("#nav-part2 h4");
} //cursur animation
crsrAnime();
loaderAnimation();
locomotiveAnime();

function sheryAnimation() {
  Shery.imageEffect(".img-div", {
    style: 5,
    config: {
      a: { value: 2, range: [0, 30] },
      b: { value: 0.25, range: [-1, 1] },
      zindex: { value: "-999699", range: [-9999999, 9999999] },
      aspect: { value: 0.6969832528613511 },
      ignoreShapeAspect: { value: true },
      shapePosition: { value: { x: 0, y: 0 } },
      shapeScale: { value: { x: 0.5, y: 0.5 } },
      shapeEdgeSoftness: { value: 0, range: [0, 0.5] },
      shapeRadius: { value: 0, range: [0, 2] },
      currentScroll: { value: 0 },
      scrollLerp: { value: 0.07 },
      gooey: { value: true },
      infiniteGooey: { value: false },
      growSize: { value: 4, range: [1, 15] },
      durationOut: { value: 1, range: [0.1, 5] },
      durationIn: { value: 1.5, range: [0.1, 5] },
      displaceAmount: { value: 0.5 },
      masker: { value: true },
      maskVal: { value: 1.43, range: [1, 5] },
      scrollType: { value: 0 },
      geoVertex: { range: [1, 64], value: 1 },
      noEffectGooey: { value: true },
      onMouse: { value: 0 },
      noise_speed: { value: 0.84, range: [0, 10] },
      metaball: { value: 0.56, range: [0, 2] },
      discard_threshold: { value: 0.59, range: [0, 1] },
      antialias_threshold: { value: 0.05, range: [0, 0.1] },
      noise_height: { value: 0.38, range: [0, 2] },
      noise_scale: { value: 6.87, range: [0, 100] },
    },
    // debug: true,
    gooey: true,
  });
}

sheryAnimation();
