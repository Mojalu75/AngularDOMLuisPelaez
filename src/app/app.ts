import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Exercicis} from './componentes/exercicis/exercicis';
import {Component2} from './componentes/component2/component2';

@Component({
  imports: [RouterOutlet, Exercicis, Component2],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('AngularDOMLuisPelaez');
}
