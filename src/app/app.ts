import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Exercicis} from './componentes/exercicis/exercicis';

@Component({
  imports: [RouterOutlet, Exercicis],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('AngularDOMLuisPelaez');
}
