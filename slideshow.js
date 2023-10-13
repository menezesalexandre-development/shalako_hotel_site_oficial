var i = 0;
var images = [];
var time = 1000;

//LISTA DE IMAGENS
images[0] = 'sobre_nos/slideshow/img/frente.jpg';
images[1] = 'sobre_nos/slideshow/img/piscina.jpg';
images[2] = 'sobre_nos/slideshow/img/quarto.jpg';
images[3] = 'sobre_nos/slideshow/img/recepcao.jpg';
images[4] = 'sobre_nos/slideshow/img/restaurante.jpg';
images[5] = 'sobre_nos/slideshow/img/salaocafe.jpg';
images[6] = 'sobre_nos/slideshow/img/salatv.jpg';
images[7] = 'sobre_nos/slideshow/img/entrada.jpg';

//TROCA DE IMAGEM
function changeImg(){
    document.slide.src = images[i];

    if(i < images.length - 1){
        i++;
    } else {
        i = 0;
    }

    setTimeout("changeImg()", time)
}

window.onload = changeImg;
