'use strict'


const headerButton = document.querySelector(`.Header-button`)
const menuOverlay = document.querySelector(`.MenuOverlay`)
console.log(headerButton)
console.log(menuOverlay)

headerButton.addEventListener(`click`, (e) => {
    menuOverlay.classList.toggle(`isVisible`)
    headerButton.classList.toggle(`isOpen`)
})

const headerA = document.querySelectorAll('.Header-a')

headerA.forEach((valor) => {
    valor.addEventListener('mouseover', () => {
        valor.classList.add('isActive')
    })

    valor.addEventListener('mouseout', () => {
        valor.classList.remove('isActive')
    })
})







const sectionImgs = document.querySelectorAll('.Section-img')
const lightboxes = document.querySelectorAll('.Lightbox')
const lightboxButtons = document.querySelectorAll('.Lightbox-button')

const handleOpenLightbox = (i) => lightboxes[i].classList.add('isVisible')
const handleCloseLightbox = (i) => lightboxes[i].classList.remove('isVisible')

sectionImgs.forEach((img, i) => img.addEventListener('click', () => handleOpenLightbox(i)))
lightboxButtons.forEach((button, i) => button.addEventListener('click', () => handleCloseLightbox(i)))


