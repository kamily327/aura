

const menu = document.getElementById('symbol')
const menuList = document.querySelectorAll("#menu-mobile ul")
const menuLink = document.querySelectorAll('#menu-mobile ul li a')
const closeMenu = document.getElementById('close-menu')
menu.addEventListener('click' , function(){
    menuList.forEach(function(item){
        item.classList.toggle('hidden')
    })
    menu.classList.toggle('hidden')
    closeMenu.classList.toggle('hidden')
})

closeMenu.addEventListener('click', function(){
    menuList.forEach(function(item){
        item.classList.add('hidden')
    })
    closeMenu.classList.add('hidden')
    menu.classList.remove('hidden')
})
menuLink.forEach(item => {
    item.addEventListener('click', function(){
        menuList.forEach(function(item){
            item.classList.add('hidden')
        })
        closeMenu.classList.add('hidden')
        menu.classList.remove('hidden')
    })
})







































  let depoimentos = [
    {
        nome:'Adriana L.',
        mensagem:'Simplesmente amei o atendimento! Desde o primeiro contato, tudo foi feito com muito cuidado e carinho.',
        foto: '../img/depoimento-1.png'
    },
  {
    nome: 'Beatriz C.',
    mensagem:'Fiquei surpresa com a qualidade e o profissionalismo. Já virei cliente fiel! Obrigada por cada detalhe.',
    foto: '../img/depoimento-2.png',
  },
 {
    nome: 'Fabiana M.',
    mensagem:'Me encantei com o atendimento e a dedicação. Agora sou cliente fiel! Obrigada por tanta atenção.',
    foto: '../img/depoimento-3.png',
 }];
 let atual = 0
 function mudarDepoimento(index){
    let atual = depoimentos[index]
   document.querySelector('.nome').textContent = atual.nome
   document.querySelector('.img-de').src = atual.foto;
  document.querySelector('.mensagem').textContent = atual.mensagem

atual = index
 }

 mudarDepoimento(atual)


const bolinha01 = document.querySelector('.bl1')
const bolinha02 = document.querySelector('.bl2')
const bolinha03 = document.querySelector('.bl3')
bolinha01.addEventListener('click', function(){
    mudarDepoimento(0)
})
bolinha02.addEventListener('click', function(){
    mudarDepoimento(1)
})
bolinha03.addEventListener('click', function(){
    mudarDepoimento(2)
});;


setInterval(() => {
    atual = (atual + 1) % depoimentos.length
    mudarDepoimento(atual)
}, 7000);


 