export function yellowSubmarine(id){
  document.getElementById(id).style.backgroundColor = "yellow"

}
export function changeSize(id, altura){
  document.getElementById(id).style.height = altura
}
export function countWords(id) {
  return document.getElementById(id).innerText.split(' ').length;
}

export function mostrarOpciones() {
  let lista = document.getElementById('opciones');
  let resultado = document.getElementById('resultado');

  for (let i = 0; i < lista.options.length; i++) {
    resultado.innerHTML += lista.options[i].value + '<br>';
  }
}
