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







const sectionIntro = document.querySelector(`.Section-img--intro`)
const lightboxIntro = document.querySelector(`.Lightbox-intro`)
const lightboxImg = document.querySelector(`.Lightbox-img--intro`)
const buttonIntro = document.querySelector(`.Lightbox-button--intro`)

console.log(sectionIntro)
console.log(lightboxIntro)


sectionIntro.addEventListener(`click`, (e) => {
    lightboxIntro.classList.add(`isVisible`)
})


buttonIntro.addEventListener(`click`, (e) => {
    lightboxIntro.classList.remove(`isVisible`)
})


const sectionPag = document.querySelector(`.Section-img--pag`)
const lightboxPag = document.querySelector(`.Lightbox-pag`)
const lightboxPg = document.querySelector(`.Lightbox-img--pag`)
const buttonPag = document.querySelector(`.Lightbox-button--pag`)

console.log(sectionPag)
console.log(lightboxPag)


sectionPag.addEventListener(`click`, (e) => {
    lightboxPag.classList.add(`isVisible`)
})


buttonPag.addEventListener(`click`, (e) => {
    lightboxPag.classList.remove(`isVisible`)
})


const sectionScalea = document.querySelector(`.Section-img--scalea`)
const lightboxScalea = document.querySelector(`.Lightbox-scalea`)
const lightboxSc = document.querySelector(`.Lightbox-img--scalea`)
const buttonScalea = document.querySelector(`.Lightbox-button--scalea`)

console.log(sectionScalea)
console.log(lightboxScalea)


sectionScalea.addEventListener(`click`, (e) => {
    lightboxScalea.classList.add(`isVisible`)
})


buttonScalea.addEventListener(`click`, (e) => {
    lightboxScalea.classList.remove(`isVisible`)
})



const sectionSil = document.querySelector(`.Section-img--silestone`)
const lightboxSil = document.querySelector(`.Lightbox-silestone`)
const lightboxSl = document.querySelector(`.Lightbox-img--silestone`)
const buttonSil = document.querySelector(`.Lightbox-button--silestone`)

console.log(sectionSil)
console.log(lightboxSil)


sectionSil.addEventListener(`click`, (e) => {
    lightboxSil.classList.add(`isVisible`)
})


buttonSil.addEventListener(`click`, (e) => {
    lightboxSil.classList.remove(`isVisible`)
})


const sectionUkiyo = document.querySelector(`.Section-img--ukiyo`)
const lightboxUkiyo = document.querySelector(`.Lightbox-ukiyo`)
const lightboxUk = document.querySelector(`.Lightbox-img--ukiyo`)
const buttonUkiyo = document.querySelector(`.Lightbox-button--ukiyo`)

console.log(sectionUkiyo)
console.log(lightboxUkiyo)


sectionUkiyo.addEventListener(`click`, (e) => {
    lightboxUkiyo.classList.add(`isVisible`)
})


buttonUkiyo.addEventListener(`click`, (e) => {
    lightboxUkiyo.classList.remove(`isVisible`)
})













//animación para abrir las imágenes y verlas en grande
const sectionEntrevista = document.querySelector(`.Section-img--entrevista`)
const lightboxEntrevista = document.querySelector(`.Lightbox-entrevista`)
const lightboxEnt = document.querySelector(`.Lightbox-img--entrevista`)
const buttonEntrevista = document.querySelector(`.Lightbox-button--entrevista`)

console.log(sectionEntrevista)
console.log(lightboxEntrevista)


sectionEntrevista.addEventListener(`click`, (e) => {
    lightboxEntrevista.classList.add(`isVisible`)
})


buttonEntrevista.addEventListener(`click`, (e) => {
    lightboxEntrevista.classList.remove(`isVisible`)
})



const sectionCarmen = document.querySelector(`.Section-img--carmen`)
const lightboxCarmen = document.querySelector(`.Lightbox-carmen`)
const lightboxCr = document.querySelector(`.Lightbox-img--carmen`)
const buttonCarmen = document.querySelector(`.Lightbox-button--carmen`)

console.log(sectionCarmen)
console.log(lightboxCarmen)


sectionCarmen.addEventListener(`click`, (e) => {
    lightboxCarmen.classList.add(`isVisible`)
})


buttonCarmen.addEventListener(`click`, (e) => {
    lightboxCarmen.classList.remove(`isVisible`)
})


const sectionAvila = document.querySelector(`.Section-img--avila`)
const lightboxAvila = document.querySelector(`.Lightbox-avila`)
const lightboxAv = document.querySelector(`.Lightbox-img--avila`)
const buttonAvila = document.querySelector(`.Lightbox-button--avila`)

console.log(sectionAvila)
console.log(lightboxAvila)


sectionAvila.addEventListener(`click`, (e) => {
    lightboxAvila.classList.add(`isVisible`)
})


buttonAvila.addEventListener(`click`, (e) => {
    lightboxAvila.classList.remove(`isVisible`)
})


const sectionBlanca = document.querySelector(`.Section-img--blanca`)
const lightboxBlanca = document.querySelector(`.Lightbox-blanca`)
const lightboxBln = document.querySelector(`.Lightbox-img--blanca`)
const buttonBlanca = document.querySelector(`.Lightbox-button--blanca`)

console.log(sectionBlanca)
console.log(lightboxBlanca)


sectionBlanca.addEventListener(`click`, (e) => {
    lightboxBlanca.classList.add(`isVisible`)
})


buttonBlanca.addEventListener(`click`, (e) => {
    lightboxBlanca.classList.remove(`isVisible`)
})


const sectionElena = document.querySelector(`.Section-img--elena`)
const lightboxElena = document.querySelector(`.Lightbox-elena`)
const lightboxEle = document.querySelector(`.Lightbox-img--elena`)
const buttonElena = document.querySelector(`.Lightbox-button--elena`)

console.log(sectionElena)
console.log(lightboxElena)


sectionElena.addEventListener(`click`, (e) => {
    lightboxElena.classList.add(`isVisible`)
})


buttonElena.addEventListener(`click`, (e) => {
    lightboxElena.classList.remove(`isVisible`)
})