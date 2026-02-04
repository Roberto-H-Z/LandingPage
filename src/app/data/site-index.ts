import { Breadcrumbs } from "../pages/breadcrumbs/breadcrumbs";

export type SiteItemType = 'pagina' | 'seccion';

export type SiteItem = {
    id: string;
    title: string;
    description: string;
    path: string; 
    type: SiteItemType;
    section: string;
    keywords: string[];
    otro?: string; 
};

export const SITE_INDEX: SiteItem[] = [
    {
        id: 'inicio',
        title: 'Inicio',
        description: 'Bienvenido a la página del sitio practica.',
        path: '/',
        type: 'pagina',
        section: 'Estructura del Sitio',
        keywords: ['inicio', 'bienvenido', 'página principal'],
        otro: 'valor adicional'
    },
    {
        id: 'elementos',
        title: 'Elementos',
        description: 'Página de elementos del sitio.',
        path: '/elementos',
        type: 'pagina',
        section: 'Estructura del Sitio',
        keywords: ['elementos', 'componentes', 'funciones']
    },
    {
        id: 'menu',
        title: 'Menú',
        description: 'Sección del menú de navegación.',
        path: '/menu',
        type: 'pagina',
        section: 'Estructura del Sitio',
        keywords: ['menú', 'navegación', 'navbar', 'links', 'persistente']
    },
    {
        id: 'breadcrumbs',
        title: 'Breadcrumbs',
        description: 'Sección de migas de pan para navegación.',
        path: '/breadcrumbs',
        type: 'pagina',
        section: 'Estructura del Sitio',
        keywords: ['breadcrumbs', 'migas', 'ruta', 'navegación', 'ux']
    },
    {
        id: 'mapa',
        title: 'Mapa del Sitio',
        description: 'Página del mapa del sitio.',
        path: '/mapa',
        type: 'pagina',
        section: 'Estructura del Sitio',
        keywords: ['mapa', 'sitio', 'navegación', 'estructura']
    },
    {
        id: 'error404',
        title: 'Error 404',
        description: 'Página de error 404 - Página no encontrada.',
        path: '/error404',
        type: 'pagina',
        section: 'Estructura del Sitio',
        keywords: ['error', '404', 'no encontrado', 'página no encontrada']
    }
]

