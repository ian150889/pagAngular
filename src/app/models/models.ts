export interface IEvidencia{
    url: string;
    sitio: string;      
    anio: number;      
    descripcion: string;
}

export interface DataBase{
    id: number;
    nombre: string;
    categoria: string; 
    descripcion: string;
    imagenes: IEvidencia[]
}