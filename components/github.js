// Grava data/admin.json direto no repositório. Quem decide se a chave vale é o GitHub, a cada pedido: a tela não protege nada sozinha.
const dono = "davicosban";
const repo = `https://api.github.com/repos/${dono}/aplicativo-ita-ime`;
const arquivo = `${repo}/contents/data/admin.json`;

export const criarChave = `https://github.com/settings/personal-access-tokens/new?${new URLSearchParams({ name: "Admin do site", target_name: dono, contents: "write", expires_in: "90" })}`;

async function pedir(chave, url, opcoes) {
  const r = await fetch(url, {
    ...opcoes,
    cache: "no-store",
    credentials: "omit",
    referrerPolicy: "no-referrer",
    headers: { Accept: "application/vnd.github+json", Authorization: `Bearer ${chave}`, ...(opcoes?.body && { "Content-Type": "application/json" }) },
  }).catch(() => { throw new Error("Sem conexão com o GitHub. Tente de novo."); });
  if (r.ok) return r.json();
  throw new Error({
    401: "O GitHub não aceitou a chave. Ela pode ter vencido ou sido apagada.",
    403: "Esta chave não tem permissão para mudar o site.",
    404: "Esta chave não tem acesso ao repositório do site.",
    409: "O site mudou enquanto você editava. Recarregue a página e refaça as mudanças.",
    422: "O site mudou enquanto você editava. Recarregue a página e refaça as mudanças.",
  }[r.status] ?? `O GitHub respondeu com erro ${r.status}. Tente de novo mais tarde.`);
}

const abrir = (base64) => new TextDecoder().decode(Uint8Array.from(atob(base64.replace(/\s/g, "")), (c) => c.charCodeAt(0)));
const fechar = (texto) => btoa(Array.from(new TextEncoder().encode(texto), (b) => String.fromCharCode(b)).join(""));

export async function entrar(chave) {
  const eu = await pedir(chave, "https://api.github.com/user");
  if (eu.login?.toLowerCase() !== dono) throw new Error("Esta chave é de outra conta. Só o autor entra aqui.");
  const { content, sha } = await pedir(chave, `${arquivo}?ref=main`);
  return { sha, mudancas: JSON.parse(abrir(content)) };
}

// sha: a versão que foi lida. Se alguém gravou depois, o GitHub recusa em vez de apagar.
export async function publicar(chave, mudancas, sha) {
  const r = await pedir(chave, arquivo, {
    method: "PUT",
    body: JSON.stringify({ message: "Mudanças feitas na área do autor", branch: "main", sha, content: fechar(`${JSON.stringify(mudancas, null, 2)}\n`) }),
  });
  return r.content.sha;
}
