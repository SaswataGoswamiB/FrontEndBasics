new LocomotiveScroll({
    el:document.querySelector("#main"),
    smooth : true
});


// Split each `h1` under `#page2` into individual `<span>` characters
document.querySelectorAll("#page2 h1").forEach(h1 => {
    console.log(h1);
    const text = h1.textContent;
    console.log(text);
    const chars = text.split("");
    console.log(chars);
    var clutter = "";
    chars.forEach(char => {
        clutter += `<span>${char}</span>`;
    });
    h1.innerHTML = clutter;
});


gsap.to("#page2 h1 span",{
    color:"#E3E3C4",
    stagger : 0.1,
    scrollTrigger : {
        trigger : "#page2 h1",
        scroller : "body",
        start : "top 60%",
        end : "top 10%",
        // markers : true,
        scrub : 4
    }
});