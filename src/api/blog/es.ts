// Only type imports: routes.ts loads this file, to declare a route per post, before the @/ alias
// exists.
import type { Post } from "@/api/blog/Post";

export const POSTS: Post[] = [
  {
    id: "abacus",
    slug: "nadie-echa-de-menos-el-abaco",
    title: "Nadie echa de menos el ábaco",
    published: "2026-11-29",
    summary: [
      "¿Podríamos calcular 1.000.000.000 de decimales de pi con un ábaco? ",
      { cite: "Del ábaco a la revolución digital" },
      " es un libro que versa principalmente sobre cómo la capacidad de cómputo ha impulsado la sociedad y la ciencia.",
    ],
    body: [
      [
        "¿Podríamos calcular 1.000.000.000 de decimales de pi con un ábaco? ",
        { cite: "Del ábaco a la revolución digital" },
        " es un libro que versa principalmente sobre cómo la capacidad de cómputo ha impulsado la sociedad y la ciencia. Un periplo que va desde las muescas en huesos hasta los ordenadores digitales, siguiendo el hilo conductor del tiempo por diferentes regiones. Es magnífica la puesta en escena usando pi: ver cómo pasamos de calcular dos decimales exactos a más de mil millones en poco más de dos milenios. Se pueden apreciar claramente los avances y cómo toda la humanidad ha aportado a la montaña del cálculo y la computación.",
      ],
      [
        "La parte que más me atrae es cómo todo se basa en la optimización y lo práctico. Con un objetivo claro, el cómputo, se van creando, mejorando o descartando las diferentes notaciones e instrumentos en beneficio de aquello que mejora el cálculo, tanto en rapidez como en facilidad de uso. Y aunque las inercias tienen mucho poder, lo práctico acaba erosionándolas, igual que los números indoarábigos acabaron, lenta pero inexorablemente, con los romanos. No ganaron por ser nuevos, sino por ser mejores. Esa lógica es la que, a mi parecer, debemos tener como bandera. La nostalgia es bonita y cálida, pero es importante no aferrarse a hábitos subóptimos por ella o por miedo, y abrazar aquello que nos haga desarrollarnos y mejorar.",
      ],
      [
        "El software no es distinto, pues cambia, se extiende y mejora. No es estático, no es invariante. Los sistemas, como todo, evolucionan, y debemos ser partícipes. A veces los cambios son paulatinos y moderados, pero de vez en cuando llegan los grandes saltos, las sacudidas, la explosión de la evolución. Entonces las sombras de lo pasado y lo conocido empiezan a crecer, pero lo práctico y los hechos nos alumbrarán el camino. Los recuerdos están para aprender de ellos, pero no para estancarnos en el pasado. Por ello calculamos con el móvil y no con el ábaco.",
      ],
      [
        "Por ello desarrollamos con IA, igual que un día dejamos el código máquina en manos del compilador.",
      ],
    ],
  },
];
