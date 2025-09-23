function extracursur (){
    

  const cursor = document.querySelector("#crsr");

  // Ensure cursor is styled correctly
  gsap.set(cursor, {
    position: "fixed",
    pointerEvents: "none",
    zIndex: 9999,
    xPercent: -50,
    yPercent: -50
  });

  // Use quickSetter for better performance
  const setX = gsap.quickSetter(cursor, "x", "px");
  const setY = gsap.quickSetter(cursor, "y", "px");

  document.addEventListener("mousemove", (e) => {
    setX(e.clientX);
    setY(e.clientY);
  });
}

function loadingAnimation(){
   var tl = gsap.timeline();
tl.from(".line h1", {
    y: 150,
    stagger: 0.2,
    duration: 0.3,
    delay: 0.2,
});

// --- START: The Fix ---
// Animate the opacity of the line and start the counter at the same time
tl.from("#line1-part1", {
    opacity: 0,
    duration: 1, // Give it some duration
}, "counter-start"); // Use a label to sync animations

// The counter animation itself
let h5timer = document.querySelector("#line1-part1 h5");
let counter = { value: 0 }; // Create a dummy object to animate
tl.to(counter, {
    value: 100,
    duration: 3.33, // 100 increments * 33ms per increment
    ease: "none",
    onUpdate: function () {
        // Update the HTML on every frame of the animation
        h5timer.innerHTML = Math.round(counter.value);
    }
}, "counter-start"); // Start at the same label

tl.from(".line h2", {
    opacity: 0
}, "counter-start") // Also sync this animation
// --- END: The Fix ---

tl.to("#loader", {
    y: -1000,
    opacity: 0,
    duration: 0.5,
    delay: 0.2, // Small delay after the counter finishes
});
tl.from("#page1", {
    y: 1600,
    opacity: 0,
    duration: 0.3,
    ease: "power4.out"
});
tl.to("#loader", {
    display: "none",
});
tl.from("#nav", {
    opacity: 0,
});
tl.from("#hero1 h1, #hero2 h1, #hero3 h2, #hero4 h1, #hero3 h3", {
    y: 120,
    stagger: 0.1,
});
tl.from("#hero1 h1 , #page2", {
   opacity:0,

},"-=1.2");
}
function locomotive(){
 

    gsap.registerPlugin(ScrollTrigger);

// Using Locomotive Scroll from Locomotive https://github.com/locomotivemtl/locomotive-scroll

const locoScroll = new LocomotiveScroll({
  el: document.querySelector("#main"),
  smooth: true
});
// each time Locomotive Scroll updates, tell ScrollTrigger to update too (sync positioning)
locoScroll.on("scroll", ScrollTrigger.update);

// tell ScrollTrigger to use these proxy methods for the "#main" element since Locomotive Scroll is hijacking things
ScrollTrigger.scrollerProxy("#main", {
  scrollTop(value) {
    return arguments.length ? locoScroll.scrollTo(value, 0, 0) : locoScroll.scroll.instance.scroll.y;
  }, // we don't have to define a scrollLeft because we're only scrolling vertically.
  getBoundingClientRect() {
    return {top: 0, left: 0, width: window.innerWidth, height: window.innerHeight};
  },
  // LocomotiveScroll handles things completely differently on mobile devices - it doesn't even transform the container at all! So to get the correct behavior and avoid jitters, we should pin things with position: fixed on mobile. We sense it by checking to see if there's a transform applied to the container (the LocomotiveScroll-controlled element).
  pinType: document.querySelector("#main").style.transform ? "transform" : "fixed"
});



// each time the window updates, we should refresh ScrollTrigger and then update LocomotiveScroll. 
ScrollTrigger.addEventListener("refresh", () => locoScroll.update());

// after everything is set up, refresh() ScrollTrigger and update LocomotiveScroll because padding may have been added for pinning, etc.
ScrollTrigger.refresh();


}
function sheryanimation() {
    Shery.imageEffect(".image-wrapper", {
        style: 5, // Style 5 (ripple) is quite popular
        gooey: true,
        // you can change other parameters here
    });
}
function flag(){
  document.addEventListener("mousemove",function(dets){
  gsap.to("#flage",{
    x:dets.x,
    y:dets.y
  })
});
document.querySelector("#hero3").addEventListener("mouseenter",function(){
  gsap.to("#flage",{
    opacity:1,

  })
})
document.querySelector("#hero3").addEventListener("mouseleave",function(){
  gsap.to("#flage",{
    opacity:0,
    
  })
})
}




flag();
extracursur();  
loadingAnimation();
locomotive();
sheryanimation();