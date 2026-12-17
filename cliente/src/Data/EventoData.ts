export interface EventoItem {
    id: string;
    fecha: string;
    titulo: string;
    descripcion: string;
    img: string;
    alt: string;
}

export const DATA_EVENTOS: EventoItem[] = [
    {
        id: '01',
        fecha: 'Oct 28, 2026',
        titulo: 'Cata A ciegas: Descubre tu Perfil de Café',
        descripcion: 'Una experiencia sensorial guiada por nuestro Barista Head donde degustarás 4 variedades de origen sin etiqueta para identificar notas, acidez y cuerpo.',
        img: new URL('../assets/Eventos/CataACiegas.png', import.meta.url).href,
        alt: 'Cata A ciegas'
    },
    {
        id: '02',
        fecha: 'Nov 10, 2026',
        titulo: 'Tarde de Jazz & Cold Brew',
        descripcion: 'Música en vivo acompañando una carta especial de bebidas frías de autor y la presentación de nuestro Cold Brew macerado por 18 horas.',
        img: new URL('../assets/Eventos/TardeDeJazz&ColdBrew.png', import.meta.url).href,
        alt: 'Tarde de Jazz y Cold Brew'
    },
    {
        id: '03',
        fecha: 'Dec 15, 2026',
        titulo: 'Masterclass: Arte Latte para Aficionados',
        descripcion: 'Aprende las técnicas de texturización de leche y vertidos básicos para crear corazones, tulipanes y rosettas en tus tazas.',
        img: new URL('../assets/Eventos/MasterClass.png', import.meta.url).href,
        alt: 'Masterclass de Arte Latte'
    },
    {
        id: '04',
        fecha: 'Jan 20, 2027',
        titulo: 'Taller de Métodos de Extracción Filtrados',
        descripcion: 'Descubre las diferencias entre V60, Chemex y Prensa Francesa. Aprende a controlar el molido, la temperatura y los tiempos para la taza perfecta.',
        img: new URL('../assets/Eventos/TallersMetodosExtraccion.png', import.meta.url).href,
        alt: 'Taller de Métodos de Extracción'
    },
    {
        id: '05',
        fecha: 'Feb 14, 2027',
        titulo: 'Noche de Café & Maridaje con Repostería',
        descripcion: 'Una velada especial donde combinamos 3 granos de especialidad con postres artesanales de la casa diseñados para potenciar sus notas dulces.',
        img: new URL('../assets/Eventos/TardeDeCafeReposteria.png', import.meta.url).href,
        alt: 'Noche de Café y Repostería'
    },
    {
        id: '06',
        fecha: 'Mar 08, 2027',
        titulo: 'Encuentro con el Productor: Orígenes de Huila',
        descripcion: 'Charla en vivo con agricultores invitados de Colombia. Conoce la historia detrás del cultivo, el beneficio del grano y la sostenibilidad en origen.',
        img: new URL('../assets/Eventos/EncuentroProduductor.png', import.meta.url).href,
        alt: 'Encuentro con el Productor'
    },
    {
        id: '07',
        fecha: 'Apr 18, 2027',
        titulo: 'Competencia Interna de Baristas GoodCafe',
        descripcion: 'Acompaña a nuestro equipo en una demostración en vivo de habilidades, preparación de bebidas de autor y calibración de espresso en tiempo récord.',
        img: new URL('../assets/Eventos/CompetenciaInternaBaristas.png', import.meta.url).href,
        alt: 'Competencia Interna de Baristas'
    },
    {
        id: '08',
        fecha: 'May 22, 2027',
        titulo: 'Workshop de Mixología con Café',
        descripcion: 'Explora cócteles clásicos y contemporáneos con base de café. Aprende a preparar Espresso Martini, Carajillo de la casa y tónicos fríos.',
        img: new URL('../assets/Eventos/WorkShop.png', import.meta.url).href,
        alt: 'Workshop de Mixología'
    },
    {
        id: '09',
        fecha: 'Jun 12, 2027',
        titulo: 'Apertura de la Terraza Nocturna & Acústico',
        descripcion: 'Inauguración de nuestro espacio al aire libre para noches de verano, con promociones especiales en carajillos y música acústica en directo.',
        img: new URL('../assets/Eventos/TerrazaNocturna.png', import.meta.url).href,
        alt: 'Terraza Nocturna y Acústico'
    }
];