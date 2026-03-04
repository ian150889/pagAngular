import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { Presentacion } from './pages/presentacion/presentacion';
import { Footer } from './components/footer/footer';
import { Galeria } from './pages/galeria/galeria';
import { Nosotros } from './pages/nosotros/nosotros';
import { Contacto } from './pages/contacto/contacto';

@Component({
  selector: 'app-root',
  imports: [Header,Presentacion,Footer,Nosotros,Galeria,Contacto],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('pagAngular');
}
 