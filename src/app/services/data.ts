
import { Injectable } from '@angular/core';
import { DataBase } from '../models/models';
import { dataBas } from '../models/database'; // La data real

@Injectable({
  providedIn: 'root'
})
export class Data {
  
  private misDatos: DataBase[] = dataBas; 

  constructor() {}

  obtenerFotos(): DataBase[] {
    return this.misDatos;
  }
}