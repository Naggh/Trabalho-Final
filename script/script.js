maxTam = 36;
minTam = 12;
let flag = 1;

  function Contraste(){

    let bt = document.getElementById('AltoConstraste');
    console.log(flag)
    if (flag == 1){
        document.body.classList.add("alto-contraste");
        flag = 0;
    } else{
        document.body.classList.remove("alto-contraste");
        flag = 1;
    }
  }

  function AumentarTamFonte(){
    
    let novoTam = 0;
    const html = document.documentElement
    let tamAtual =  parseFloat(window.getComputedStyle(html).fontSize);
    
    if (tamAtual < maxTam){

    novoTam = tamAtual + 2;
    html.style.fontSize = novoTam + 'px';
  }
}

  function DiminuirTamFonte(){
    let novoTam = 0;
    const html = document.documentElement
    let tamAtual =  parseFloat(window.getComputedStyle(html).fontSize);

    if (tamAtual > minTam){
    novoTam = tamAtual - 2;
    html.style.fontSize = novoTam + 'px';
  }
}