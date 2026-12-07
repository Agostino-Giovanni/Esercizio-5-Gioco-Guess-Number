let n=[], c=7, casuale=Math.floor(Math.random() * 100) + 1;;
function istruzioni() {
  let p, i;
  p=document.getElementById('istruzioni'); 
  i=document.getElementById('icona');

  p.classList.toggle("d-none");
  i.classList.toggle("bi-arrow-right-circle");
  i.classList.toggle("bi-arrow-down-circle-fill")
}
function gioca(){
  let g, s;
  g=document.getElementById("gioco");
  g.classList.toggle("d-none");
  console.log(casuale);

}
function inserisci(){
  let ins, num, t, s;
  num=document.getElementById("numero").value;
  sfondo=document.getElementById("gioco");
  if(num>=0 && num!=" " && n.length<7){
  c=c-1;
  n.push(num);
  console.log(n)
  ins=document.getElementById("inseriti");
  ins.innerHTML=n.join(" - ");
  t=document.getElementById("tentativi");
  t.innerHTML=c;
  s=document.getElementById("suggerimenti");
  if(num>casuale){
    s.innerHTML=("Il numero è piu piccolo di quello inserito");
  }
  else if(num<casuale){
  s.innerHTML=("Il numero è piu grande di quello inserito");
  }
  else{
    sfondo.classList.add("bg-success");
    s.innerHTML=("HAI VINTO");
  }
  if(c==0){
  sfondo.classList.add("bg-danger");
    s.innerHTML=("HAI PERSO IL NUMERO ERA " + casuale);
  }
  }

}


