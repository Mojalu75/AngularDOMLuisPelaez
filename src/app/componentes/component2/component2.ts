import {Component, Input, OnInit} from '@angular/core';
import {Servei1} from '../../servicios/servei1'

@Component({
  imports: [],
  selector: 'app-component2',
  styleUrl: './component2.css',
  templateUrl: './component2.html',
})
export class Component2 implements OnInit {
  @Input() texto: string = "";
  constructor(private servei: Servei1) {

  }

  ngOnInit(): void {
    document.getElementById("texto2")!.innerHTML = this.servei.text

  }


}
