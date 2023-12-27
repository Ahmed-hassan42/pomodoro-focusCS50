let d ="50m 00s";
let d2 = 50;
let x = 0;
let check = false;
document.getElementById("demo").innerHTML = d;
function sixty(){
  clearInterval(x);
  d ="60m 00s";
  d2 = 60;
  document.getElementById("demo").innerHTML = d;
}
function fifty(){
  clearInterval(x);
  d ="50m 00s";
  d2 = 50;
  document.getElementById("demo").innerHTML = d;
}
function forty(){
  clearInterval(x);
  d ="40m 00s";
  d2 = 40;
  document.getElementById("demo").innerHTML = d;

}

function start() {

  var countDownDate = new Date().getTime() + (d2*60*1000);
  if (check == true){
    clearInterval(x);
  }

  // Update the count down every 1 second
  x = setInterval(function() {

      check = true;
      // Get today's date and time
      var now = new Date().getTime();

      // Find the distance between now and the count down date
      var distance = countDownDate - now;

      // Time calculations for days, hours, minutes and seconds
      var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      var seconds = Math.floor((distance % (1000 * 60)) / 1000);

      // Output the result in an element with id="demo"
      document.getElementById("demo").innerHTML = hours + "h "
      + minutes + "m " + seconds + "s ";

      // If the count down is over, write some text
      if (distance < 0) {
        clearInterval(x);
          document.getElementById("demo").innerHTML = "Finished. Take a 10 minute break";
      }
  }, 1000);
}

  // this code is ispired from https://www.w3schools.com/howto/howto_js_countdown.asp




