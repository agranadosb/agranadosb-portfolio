// Only type imports: routes.ts loads this file, to declare a route per post, before the @/ alias
// exists.
import type { Post } from "@/api/blog/Post";

export const POSTS: Post[] = [
  {
    id: "abacus",
    slug: "nobody-misses-the-abacus",
    title: "Nobody misses the abacus",
    published: "2026-11-29",
    summary: [
      "Could we compute a billion digits of pi with an abacus? ",
      { cite: "From the Abacus to the Digital Revolution" },
      " is a book about how computing power has driven society and science forward.",
    ],
    body: [
      [
        "Could we compute a billion digits of pi with an abacus? ",
        { cite: "From the Abacus to the Digital Revolution" },
        " is a book about how computing power has driven society and science forward. It's a journey from tally marks carved into bones to digital computers, following the thread of time across different regions of the world. The way it uses pi to tell the story is brilliant: we go from two correct decimal places to over a billion digits in just over two millennia. You can clearly see the progress, and how humanity as a whole has built this mountain of calculation, stone by stone.",
      ],
      [
        "What struck me most was how everything is driven by optimization and practicality. With a clear goal in mind, computation, notations and tools are created, refined or discarded over time, in favor of whatever makes calculation faster and easier. Despite the power of inertia, practicality won out over time, just as Roman numerals slowly but surely lost the fight against Hindu-Arabic ones. Hindu-Arabic numerals won not for being new, but for being better. This, I believe, is a principle worth rallying behind. Nostalgia is sweet and warm. But holding on to suboptimal habits out of nostalgia or fear won't help us grow and improve. Better to embrace whatever does.",
      ],
      [
        "Software is no different. It changes, it grows, it improves. Systems, like everything else, evolve, and we should play our part in it. Usually, change comes bit by bit, but every now and then breaking changes arrive and evolution explodes. The past and the familiar cast a long shadow, but practicality and facts will light the way. Memories are for learning from, not for dwelling on the good old days. That's why we calculate on smartphones, not on an abacus.",
      ],
      ["That's why we develop using AI, just as we once handed machine code over to the compiler."],
    ],
  },
];
