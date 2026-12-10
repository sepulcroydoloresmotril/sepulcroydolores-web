import { homePhotos, conferencePhotos } from "../data/siteImages";

const SLIDER = [
    {
        id: 1,
        alt: 'Fotografía antigua de Nuestro Padre Jesús en su Santo Sepulcro',
        name: 'slider/slider1',
        src: homePhotos.historica
    },
    {
        id: 2,
        alt: 'El Santo Sepulcro en su estación de penitencia por las calles de Motril',
        name: 'slider/slider2',
        src: homePhotos.procesion
    },
    {
        id: 3,
        alt: "Vista del Santo Sepulcro saliendo de la Iglesia Mayor de la Encarnación con la plaza de España al fondo llena de gente",
        name: 'conferences/conference1',
        src: conferencePhotos.conference1
    },
    {
        id: 3,
        alt: "Interior de la Iglesia Mayor de la Encarnación de Motril con Nuestro Padre Jesús en su Santo Sepulcro tras realizar un via crucis por las calles de Motril",
        name: 'conferences/conference2',
        src: conferencePhotos.conference2
    },
    {
        id: 4,
        alt: "Cuadrro El Santo Entierro - Burgkmair, Hans del Museo Nacional Thyssen-Bornemisza",
        name: 'conferences/conference3',
        src: conferencePhotos.conference3
    }

] as const;

export default SLIDER;