var wakeuptime;
var dstime;
var sleeptime;
var noon = 12;

function showCurrentTime() {
    var clock = document.getElementById('clock');

    var currentTime = new Date();

    var hours = currentTime.getHours();
    var minutes = currentTime.getMinutes();
    var seconds = currentTime.getSeconds();

    var meridian = 'AM';

    if (hours >= noon) {
        meridian = 'PM';
    }

    if (minutes < 10) {
        minutes = '0' + minutes;
    }

    if (seconds < 10) {
        seconds = '0' + seconds;
    }

    var clockTime = hours + ':' + minutes + ':' + seconds + ' ' + meridian + '!';

    clock.innerText = clockTime;

    changeimgage();
}

function changeimgage() {
    var time = new Date().getHours();

    var imageHTML = document.getElementById('timeImage');

    var image = "images/fotot3/ds_clock.png";

    if (time === wakeuptime) {
        image = "images/fotot3/morning.gif";
        console.log("its morning time");
    }else if (time === dstime) {
        image = "images/fotot3/class.gif";
        console.log("its class time");
    }else if (time === sleeptime) {
        image = "images/fotot3/night.gif";
        console.log("its night time");
    }

    imageHTML.src = image;
}

function updateClock() {
    var wakeUpTimeSelector = document.getElementById("wakeUpTimeSelector");
    wakeuptime = parseInt(wakeUpTimeSelector.value);
    var dsTimeSelector = document.getElementById("dsTimeSelector");
    dstime = parseInt(dsTimeSelector.value);
    var sleepTimeSelector = document.getElementById("sleepTimeSelector");
    sleeptime = parseInt(sleepTimeSelector.value);
}
updateClock();

var saveButton = document.getElementById("saveButton");
saveButton.addEventListener("click", updateClock);

setInterval(showCurrentTime, 1000);

