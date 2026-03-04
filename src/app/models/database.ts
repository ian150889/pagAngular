import { DataBase } from "./models";

export const dataBas: DataBase[] = [
    {   
        id: 5,
        nombre: 'Fotos Arequipa',
        categoria: 'Blanco y Negro',
        descripcion: 'Serie fotográfica de la arquitectura colonial de Arequipa en monocromo.', 
        imagenes: [
            {
                sitio:'Plaza San Fransisco',
                anio: 2025,
                descripcion: 'Dia de paso',
                url: 'img/bwAqp01.jpg' 
            },
            {
                sitio:'Yanahuara',
                anio: 2025,
                descripcion: 'Dia de paso',
                url: 'img/bwAqp02.jpg'
            },
            {
                sitio:'Yanahuara',
                anio: 2025,
                descripcion: 'Dia de paso',
                url: 'img/bwAqp03.jpg'
            },
            {
                sitio:'Siglo xx',
                anio: 2025,
                descripcion: 'Dia de paso',
                url: 'img/bwAqp04.jpg'
            },
            {
                sitio:'Ejercito',
                anio: 2025,
                descripcion: 'Tomando un descan',
                url: 'img/bwAqp05.jpg'
            }
        ]
    },
    {   
        id: 6,
        nombre: 'Fotos Arequipa',
        categoria: 'Color',
        descripcion: 'Capturas vibrantes de los paisajes y flores de la ciudad blanca.', // <--- ESTO FALTABA
        imagenes: [
            {
                sitio:'Puente Grau',
                anio: 2025,
                descripcion: 'Dia de paso',
                url: 'img/coAqp01.jpg'
            },
            {
                sitio:'Yanahuara',
                anio: 2025,
                descripcion: 'Dia de paso',
                url: 'img/colAqp05.jpg'
            },
            {
                sitio:'Plaza',
                anio: 2025,
                descripcion: 'Dia de paso',
                url: 'img/colAqp04.jpg'
            },
            {
                sitio:'Flor',
                anio: 2025,
                descripcion: 'Dia de paso',
                url: 'img/colAqp06.jpg'
            }
        ]
    },
    {   
        id: 7,
        nombre: 'Flores',
        categoria: 'Amarillas',
        descripcion: 'Capturas vibrantes de flores de la ciudad blanca.', 
        imagenes: [
            {
                sitio:'Puente Grau',
                anio: 2025,
                descripcion: 'Dia de paso',
                url: 'img/flor01.jpg'
            },
            {
                sitio:'Yanahuara',
                anio: 2025,
                descripcion: 'Dia de paso',
                url: 'img/flor02.jpg'
            },
            {
                sitio:'Plaza',
                anio: 2025,
                descripcion: 'Dia de paso',
                url: 'img/flor03.jpg'
            },
            {
                sitio:'Flor',
                anio: 2025,
                descripcion: 'Dia de paso',
                url: 'img/flor04.jpg'
            }
        ]
    },
];