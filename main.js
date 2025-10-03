
const my_buton = document.querySelector(".my_buton")
const input_num = document.querySelector(".input_num")
const resultado = document.querySelector(".resultado")

my_buton.addEventListener("click", function(){
    if (input_num.value > 0){
        resultado.textContent  = "es positivo"
        resultado.style.animation = "none";
        void resultado.offsetWidth;
        resultado.style.animation = "myAnimation 2s ease-in 1";
            
    }else {
        resultado.textContent  = "es negativo"
        resultado.style.animation = "none";
        void resultado.offsetWidth;
        resultado.style.animation = "my_nega 2s ease-in 1";
            
    }
})

const my_buton_1 = document.querySelector(".my_buton_1")
const input_num_1 = document.querySelector(".input_num_1")
const resultado_1 = document.querySelector(".resultado_1")
my_buton_1.addEventListener("click", function(){
    if (input_num_1.value > 17){
        resultado_1.textContent  = "es mayor de edad"
        resultado_1.style.backgroundColor = "rgba(205, 117, 117, 1)"
  
    }else {
        resultado_1.textContent  = "es menor de edad"
        resultado_1.style.backgroundColor = "rgba(103, 155, 130, 1)"
   
    }
})
let valorx=10
const my_buton_2 = document.querySelector(".my_buton_2")
const platillos = document.querySelector(".platillos")
const resultado_2 = document.querySelector(".resultado_2")
my_buton_2.addEventListener("click", function(){
    resultado_2.textContent  = `el plato es  ${platillos.value}` 
    resultado_2.style.backgroundColor = `rgba(${valorx}, 155, 130, 1)`
    valorx = valorx + 90
})