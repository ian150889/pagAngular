
import { Component, OnInit } from '@angular/core';
import { Data } from '../../services/data'; 
import { DataBase } from '../../models/models'; 
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-galeria',
  imports:[CommonModule],
  standalone: true,
  templateUrl: './galeria.html',
  styleUrls: ['./galeria.css']
})
export class Galeria implements OnInit {
  dataBas: DataBase[] = [];
  
  
  albumSeleccionado: DataBase | null = null; 

  constructor(private _dataService: Data) {}

  ngOnInit(): void {
    this.dataBas = this._dataService.obtenerFotos();
  }

  abrirAlbum(album: DataBase) {
    this.albumSeleccionado = album; 
  }

  cerrarAlbum() { 
    this.albumSeleccionado = null;
  }
}