gsap.from('.header',{
    y:'-40',
    opacity:0,
    duration:1.4,
})

gsap.to('.container1 h2',{
    x:'-164%',
    color:'black',
    scrollTrigger:{
        trigger:'.container1 h2',
        scroller:'body',
        scrub:4,
        start:'top top',
        end:'+=400',
        pin:true
    }
})
gsap.to('.container2 .box',{
    x:'-400vw',
    scrollTrigger:{
        trigger:'.container2',
        scroller:'body',
        scrub:4,
        start:'top top',
        end:'+=500%',
        pin:true
    }
})