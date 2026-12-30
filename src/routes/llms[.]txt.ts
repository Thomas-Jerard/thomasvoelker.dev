import { createFileRoute } from "@tanstack/react-router";

const body = `# Thomas Voelker

> Thomas Voelker, founder of Orilo and Cozzo Labs LLC, Greater Pittsburgh.

- [Home](https://thomasvoelker.dev/): Thomas Voelker — founder-led, agent-backed studio work and independent product.
- [About](https://thomasvoelker.dev/about): Background, companies, education, and hobbies.
- [Contact](https://thomasvoelker.dev/contact): Email Thomas@cozzo.io. No live calls.

## Orilo

Founder-led, agent-backed studio for design, websites, and marketing, under 7homais Limited. Live work: web design and development, brand and content, search and conversion, business systems. Social media and paid advertising are planned.
Live: https://orilo.io/

Client work (not this site): Reinforce Gym, Prime Stretch, Pevarnik Bros.

## Cozzo

Independent comparison and benchmark site for AI voice agents, AI receptionists, speech APIs, telephony, and voice models. Prices come from each vendor's own page. No paid rankings. Run by Cozzo Labs LLC (founded by Thomas Voelker).
Live: https://cozzo.io/ · X: https://x.com/cozzoio
Project page: https://thomasvoelker.dev/work/cozzo

## Also

Ohio University, B.S. Biology, honors. Previously Mercor, UPMC, ADP, Capstone Logistics.
`;

export const Route = createFileRoute("/llms.txt")({
  server: {
    handlers: {
      GET: async () =>
        new Response(body, {
          headers: { "Content-Type": "text/plain; charset=utf-8" },
        }),
    },
  },
});
