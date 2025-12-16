var tl = gsap.timeline();

tl.from("#nav h5",{
    y:-50,
    opacity:0,
    duration:0.6,
    stagger:0.3
})

tl.from("#content h1",{
    x:-500,
    opacity:0,
    duration:0.8,
    stagger:0.3
})

tl.from("#content img",{
    x:300,
    duration:0.8,
    opacity:0,
    rotate: 50,
    stagger:0.4
})

tl.from("#bottom h5",{
    y:100,
    duration:0.5,
    opacity:0,
    rotate: 20,
    stagger:0.3
})

