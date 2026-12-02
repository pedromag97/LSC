// Responde em Markdown aos agentes de IA que pedem "Accept: text/markdown".
// Browsers (que pedem text/html) seguem para o HTML normal, sem alterações.
export default async (request, context) => {
  const accept = request.headers.get("accept") || "";
  if (!accept.includes("text/markdown")) return; // segue para o HTML

  const res = await fetch(new URL("/llms.txt", request.url));
  if (!res.ok) return;
  const md = await res.text();

  return new Response(md, {
    headers: {
      "content-type": "text/markdown; charset=utf-8",
      "vary": "Accept",
      "x-markdown-tokens": String(Math.ceil(md.length / 4)),
      "link": '</llms.txt>; rel="describedby"; type="text/markdown", </sitemap.xml>; rel="sitemap"; type="application/xml"',
    },
  });
};

export const config = { path: ["/", "/index.html"] };
