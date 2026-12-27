(function () {
//modo estricto
'use strict'

//Menu desplegable en el menú cuando haya que hacer responsive en versiones reducidas

const headerButton = document.querySelector(`.Header-button`)
const menuOverlay = document.querySelector(`.MenuOverlay`)

headerButton.addEventListener(`click`, (e) => {
    menuOverlay.classList.toggle(`isVisible`)
    headerButton.classList.toggle(`isOpen`)
})



// Efecto de grosor en los enlaces del menú

const headerA = document.querySelectorAll('.Header-a')

headerA.forEach((valor) => {
    valor.addEventListener('mouseover', () => {
        valor.classList.add('isActive')
    })

    valor.addEventListener('mouseout', () => {
        valor.classList.remove('isActive')
    })
})

})()
