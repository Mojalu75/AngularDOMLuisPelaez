export function yellowSubmarine(id){
  document.getElementById(id).style.backgroundColor = "yellow"

}
export function changeSize(id, altura){
  document.getElementById(id).style.height = altura
}
export function countWords(id){
  return document.getElementById(id).innerText.split(" ").length
}
