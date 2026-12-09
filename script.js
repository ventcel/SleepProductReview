(function(){
  var box=document.getElementById('cookies');
  function liberar(){document.body.classList.add('liberado')}
  function fechar(valor){
    box.classList.add('sai');
    setTimeout(function(){box.style.display='none'},260);
    liberar();
    document.getElementById('alvo').focus({preventScroll:true});
  }
  document.getElementById('aceitar').onclick=function(){fechar('aceito');document.getElementById('alvo').click()};
  document.getElementById('recusar').onclick=function(){fechar('recusado')};
})();