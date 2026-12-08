import {Injectable, Service} from '@angular/core';
import {Llibre} from '../componentes/Llibre';

@Injectable({
  providedIn: 'root'
})
export class Servei1 {
  text: any
  crearLlibre(): Llibre {

    return new Llibre('El Senyor dels Anells', ['Fantasia', 'Aventura', 'Ficció']);
  }
}
