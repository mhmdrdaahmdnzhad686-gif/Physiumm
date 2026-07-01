let timer;
let running = false;

let speeds = [];
let times = [];
let distances = [];

let wheelFront;
let wheelBack;



function startGame(){

    if(running) return;

    running = true;

    speeds = [];
    times = [];
    distances = [];


    let inputSpeed =
    Number(document.getElementById("v0").value);


    let unit =
    document.getElementById("speedUnit").value;


    let v;


    if(unit === "kmh"){
        v = inputSpeed / 3.6;
    }
    else{
        v = inputSpeed;
    }



    let a =
    Number(document.getElementById("a").value);



    let d =
    Number(document.getElementById("d").value);



    let car =
    document.getElementById("car");


    let truck =
    document.getElementById("truck");



    wheelFront =
    document.getElementById("wheelFront");


    wheelBack =
    document.getElementById("wheelBack");



    let t = 0;



    timer = setInterval(()=>{


        t += 0.05;



        let speed = v + a*t;


        if(speed < 0){

            speed = 0;

        }




        let move =
        v*t + 0.5*a*t*t;




        car.style.left =
        (100 + move*5)+"px";






        // چرخش لاستیک‌ها

        if(speed > 0){


            let wheelSpeed =
            Math.max(
            0.08,
            0.35 - speed/100
            );


            wheelFront.style.animationDuration =
            wheelSpeed+"s";


            wheelBack.style.animationDuration =
            wheelSpeed+"s";


            wheelFront.classList.add("spin");

            wheelBack.classList.add("spin");


        }
        else{


            wheelFront.classList.remove("spin");

            wheelBack.classList.remove("spin");


        }







        // داده دقیق برای نمودار

        speeds.push(Number(speed.toFixed(2)));

        times.push(Number(t.toFixed(2)));

        distances.push(Number(move.toFixed(2)));







        document.getElementById("speed").innerHTML =
        Math.round(speed*3.6);



        document.getElementById("time").innerHTML =
        t.toFixed(1);



        document.getElementById("distance").innerHTML =
        Math.round(Math.max(0,d-move));








        // برخورد


        let carBox =
        car.getBoundingClientRect();


        let truckBox =
        truck.getBoundingClientRect();




        if(
        carBox.right >= truckBox.left &&
        carBox.left <= truckBox.right
        ){


            finish(
            v,
            a,
            d,
            "💥 برخورد با تریلی"
            );


            return;

        }







        // توقف


        if(speed <= 0){


            finish(
            v,
            a,
            d,
            "🛑 توقف کامل"
            );


        }



    },50);



}









function finish(v,a,d,result){


    clearInterval(timer);

    running=false;



    if(wheelFront && wheelBack){

        wheelFront.classList.remove("spin");

        wheelBack.classList.remove("spin");

    }






    document.getElementById("gamePage")
    .style.display="none";



    document.getElementById("analysisPage")
    .style.display="block";







    let stopDistance =
    (v*v)/(2*Math.abs(a));



    let stopTime =
    v/Math.abs(a);




    let remaining =
    d-stopDistance;





    let distanceText;



    if(remaining > 0){


        distanceText =

        `
        📏 فاصله:
        ${Math.round(remaining)}
        متر
        `;


    }

    else{


        distanceText =

        `
        💥 برخورد -
        فاصله پس از برخورد:
        ${Math.round(Math.abs(remaining))}
        متر
        `;


    }








    document.getElementById("info").innerHTML = `


    <h2>${result}</h2>



    <p>
    🚗 سرعت اولیه:
    ${Math.round(v*3.6)}
    km/h
    </p>



    <p>
    ⏱️ زمان توقف:
    ${Math.round(stopTime)}
    ثانیه
    </p>




    <p>
    📐 فاصله توقف:
    ${Math.round(stopDistance)}
    متر
    </p>



    <p>
    ${distanceText}
    </p>



    <hr>



    <h3>فرمول‌ها:</h3>


    <p>
    v = v₀ + at
    </p>


    <p>
    x = v₀t + ½at²
    </p>


    `;



    drawCharts();


}
function drawCharts(){



let maxTime = Math.max(...times);



let step;



if(maxTime <= 10){

    step = 1;

}

else if(maxTime <= 50){

    step = 5;

}

else if(maxTime <= 100){

    step = 10;

}

else{

    step = 20;

}






let chartOptions = {


responsive:true,


maintainAspectRatio:false,



plugins:{


legend:{


display:true

}


},



scales:{


x:{


ticks:{


autoSkip:true,


maxTicksLimit:10


},



title:{


display:true,

text:"زمان (ثانیه)"

}


},



y:{


ticks:{


precision:0

}


}



}



};









new Chart(

document.getElementById("speedChart"),

{

type:"line",


data:{


labels:times,


datasets:[{

label:"سرعت (m/s)",

data:speeds,

tension:0,

pointRadius:0,

borderWidth:3

}]


},


options:{


...chartOptions,


plugins:{


...chartOptions.plugins,


title:{


display:true,

text:"نمودار سرعت - زمان"

}


}



}



}

);









new Chart(

document.getElementById("distanceChart"),

{

type:"line",


data:{


labels:times,


datasets:[{

label:"مکان (m)",

data:distances,

tension:0,

pointRadius:0,

borderWidth:3

}]


},


options:{


...chartOptions,


plugins:{


...chartOptions.plugins,


title:{


display:true,

text:"نمودار مکان - زمان"

}


}



}



}

);



}