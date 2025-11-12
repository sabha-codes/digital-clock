let teddy = new Date();
teddy.setHours(9);
teddy.setMinutes(20);
teddy.setSeconds(19);
console.log(teddy.setHours(9), teddy.setMinutes(20), teddy.setSeconds(19));
console.log(teddy);

const container = document.getElementById("#time")
function toys() {
    let teddy = new Date;
    time.innerText = teddy.getHours(9) + ":" + teddy.getMinutes(20) + ":" + teddy.getSeconds(19);
}
toys();
setInterval(toys, 1000);





