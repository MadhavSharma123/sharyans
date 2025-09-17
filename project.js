var tl = gsap.timeline();

tl.from("#line h1", {
    y: 150,
    stagger: 0.25,
    duration: 0.6,
    delay: 0.5,
});
tl.from("#line-part1 , #line h2", {
    opacity: 0,
    onStart: function () {
        let h5timer = document.querySelector("#line-part1 h5");
        let grow = 0;
        setInterval(function () {
            if (grow < 100) {
                h5timer.innerHTML = grow++;
            } else {
                h5timer.innerHTML = grow;
            }
        }, 30)
    }
})
tl.to("#line h2",{
    animationName : "anime",
    opacity:1,
})

tl.to("#loder", {
    opacity: 0,
    duration: 0.2,
    delay: 4,
})
tl.from("#page1", {
    delay: 0.2,
    y: 1600,
    opacity: 0,
    duration : 0.6,
    ease:Power4,

})
tl.to("#loder",{
    display : "none",
    
})