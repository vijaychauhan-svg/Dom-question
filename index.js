function addheading(){
    let heading =document.createElement("H1");
    heading.innerText="Mern Stack";
    document.getElementById("container").appendChild(heading);
}
addheading();

function firstHeading(){
 let firstHeading = document.querySelector("h1");
console.log(firstHeading);

}
firstHeading();

 function updateClock() {
            let now = new Date();  

            let hours = now.getHours().toString().padStart(2, '0');
            let minutes = now.getMinutes().toString().padStart(2, '0');
            let seconds = now.getSeconds().toString().padStart(2, '0');

            document.getElementById("clock").innerText = 
                `${hours}:${minutes}:${seconds}`;
        }

        setInterval(updateClock, 1000); 
        updateClock(); 

        function replaceText() {
            document.getElementById("text").innerText = "Welcome to Elevation academy";
        }
        replaceText();

         function hideText() {
            document.getElementById("hero-text").style.display = "none";
        }
        hideText();