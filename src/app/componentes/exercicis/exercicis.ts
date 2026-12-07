import {Component, OnInit} from '@angular/core';

@Component({
  imports: [],
  selector: 'app-exercicis',
  styleUrl: './exercicis.css',
  templateUrl: './exercicis.html',
})
export class Exercicis implements OnInit{
  constructor() {

  }

  ngOnInit(): void {
    let ex1 = document.getElementById("ex1");
    ex1!.innerHTML = ex1!.innerHTML.toUpperCase()
    }
}
