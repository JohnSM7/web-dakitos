export type Testimonial = {
  name: string;
  initial: string;
  rating: number;
  date: string;
  text: string;
  source: 'Google' | 'TripAdvisor' | 'Uber Eats';
};

export const testimonials: Testimonial[] = [
  {
    name: 'María González',
    initial: 'M',
    rating: 5,
    date: 'hace 2 semanas',
    text: 'La mejor comida venezolana de Madrid. Las cachapas son una locura, esponjosas y con un queso de mano espectacular. El trato fue maravilloso, te hacen sentir como en casa.',
    source: 'Google',
  },
  {
    name: 'Carlos Rivero',
    initial: 'C',
    rating: 5,
    date: 'hace 1 mes',
    text: 'Como venezolano lejos de casa, encontrar Dakitos fue una bendición. El pabellón sabe a abuela, los tequeños son perfectos. ¡Volveré sin falta!',
    source: 'Google',
  },
  {
    name: 'Laura Martínez',
    initial: 'L',
    rating: 5,
    date: 'hace 3 semanas',
    text: 'Probé las arepas Reina Pepiada y me cambió el día. Sabores auténticos, precios justos y un equipo encantador. Lo recomiendo 100%.',
    source: 'Google',
  },
  {
    name: 'Andrés Ferrer',
    initial: 'A',
    rating: 5,
    date: 'hace 1 semana',
    text: 'La Picada Dakitos para compartir es brutal. Llegamos cuatro y salimos felices y llenos. El maracuyá natural es de otro mundo.',
    source: 'Google',
  },
  {
    name: 'Sofía Pérez',
    initial: 'S',
    rating: 5,
    date: 'hace 2 meses',
    text: 'Fui un domingo a probar el sancocho y quedé enamorada. Ambiente familiar, música suave, y un sabor que te transporta directo a Caracas.',
    source: 'TripAdvisor',
  },
  {
    name: 'Javier López',
    initial: 'J',
    rating: 5,
    date: 'hace 4 días',
    text: 'Pedí a domicilio por Uber Eats: llegó caliente, bien envasado y delicioso. La cachapa con carne mechada está entre las mejores que he probado.',
    source: 'Uber Eats',
  },
];
