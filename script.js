const hrsNeedle = document.querySelector(".clock-body .hrs-needle");
const minNeedle = document.querySelector(".clock-body .min-needle");
const secNeedle = document.querySelector(".clock-body .sec-needle");

setInterval(() => {
    let date = new Date();

    let hrs = date.getHours();
    let min = date.getMinutes();
    let sec = date.getSeconds();

    //define the rotation of each needle
    let hRotation = `${(30 * hrs) + (min / 2) + (3 * sec / 120)}deg`;
    let mRotation = `${(6 * min) + (sec / 10)}deg`;
    let sRotation = `${(6 * sec)}deg`

    hrsNeedle.style.setProperty("--rotate", hRotation);
    minNeedle.style.setProperty("--rotate", mRotation);
    secNeedle.style.setProperty("--rotate", sRotation);
 
}, 1000);