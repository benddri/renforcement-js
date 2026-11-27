let valeur = document.getElementById("valeur")
let buttonMoins = document.getElementById("moins")
let buttonPlus = document.getElementById("plus")
let buttonReset = document.getElementById("reset")
let compt = 0
function display() {
    valeur.textContent = compt;
    valeur.classList.toggle("text-emerald-500", compt > 0)
    valeur.classList.toggle("text-red-500", compt < 0)
    valeur.classList.toggle("text-white", compt == 0)


}
buttonPlus.addEventListener("click", () => {

    compt++
    display()

})
buttonMoins.addEventListener("click", () => {
    compt--
    display()


})
buttonReset.addEventListener("click", () => {

        compt = 0
        display()
    

  
}
)