const display = document.getElementById("display");
const button = document.querySelectorAll(".btn");

button.forEach(btn => {
    btn.addEventListener("click", () => {
        if(btn.innerText === "="){
            try{
                display.value = eval(display.value);
            }
            catch(err){
                display.value = "ERROR";
            }
        }
        else if(btn.innerText === 'C'){
            display.value = display.value = "";
        }
        else{
            display.value += btn.innerText;
        }
        
    });
});
