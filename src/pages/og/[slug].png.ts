import type { APIRoute, GetStaticPaths } from "astro";
import { ogImage } from "../../lib/og";
import { getWork } from "../../lib/work";

const fixed = [
  { slug: "home", kicker: "Open to roles", title: "Secure AWS infrastructure, written down so another engineer can follow.", foot: "Selected work" },
  { slug: "work", kicker: "Work", title: "Things I've built, and how they hold up.", foot: "Case studies" },
  { slug: "about", kicker: "About", title: "I build the infrastructure so it can be trusted.", foot: "About" },
  { slug: "cv", kicker: "Curriculum vitae", title: "Simeon Siaka", foot: "Projects, credentials, skills" },
];

export const getStaticPaths: GetStaticPaths = async () => {
  const work = await getWork();
  return [
    ...fixed.map((f) => ({ params: { slug: f.slug }, props: f })),
    ...work.map((w) => ({
      params: { slug: w.id },
      props: {
        kicker: w.data.kind,
        title: w.data.title,
        foot: "Case study",
        accent: w.data.accent,
      },
    })),
  ];
};

export const GET: APIRoute = async ({ props }) => {
  const png = await ogImage(props as { kicker: string; title: string; foot: string; accent?: string });
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
};
