import {Component, OnInit} from '@angular/core';
import { yellowSubmarine, changeSize, countWords, mostrarOpciones} from './funcions.js';
import {Servei1} from '../../servicios/servei1'
import {Component2} from '../component2/component2';
import {Llibre} from '../Llibre';
@Component({
  imports: [
    Component2
  ],
  selector: 'app-exercicis',
  styleUrl: './exercicis.css',
  templateUrl: './exercicis.html',
})
export class Exercicis implements OnInit{
  texto: string = "Texto ejemplo1";
  llibre: Llibre;

  constructor(private Servicio: Servei1) {
    this.llibre = this.Servicio.crearLlibre();

  }

  ngOnInit(): void {
    let ex1 = document.getElementById("ex1");
    ex1!.innerHTML = ex1!.innerHTML.toUpperCase()

    let ex2 = document.getElementById("ex2");
    ex2!.innerHTML = document.URL

    yellowSubmarine("ex3")

    changeSize("ex4", "100px")

    countWords("ex6")

    let ex7 = document.createElement("img")
    ex7.src = "./image.jpg"
    document.body.appendChild(ex7)

    this.Servicio.text = document.getElementById("texto")!.innerHTML
  }

  protected readonly countWords = countWords;
}
