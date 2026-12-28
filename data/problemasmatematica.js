// Problemas curtos de Matemática, com números sorteados. Mesmo formato de problemas.js.
import { escrever, fr, inteiro, um } from "./contas";
import { de, q } from "./problemas";

const n0 = (n) => (n < 0 ? `(−${-n})` : `${n}`);
const sinal = (n) => (n < 0 ? `− ${-n}` : `+ ${n}`);
const decimal = (p) => ({ ...p, decimal: true });
const menos = (n) => String(n).replace("-", "−");
const fat = (n) => (n < 2 ? 1 : n * fat(n - 1));
const comb = (n, p) => fat(n) / fat(p) / fat(n - p);
const ternos = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25], [15, 20, 25], [10, 24, 26], [20, 21, 29]];

export const areasMatematica = [
  { id: "sequencias", nome: "PA e PG", gera: de([
    (s) => { const a = inteiro(-9, 12, s), r = inteiro(2, 9, s), n = inteiro(8, 30, s); return q(`Numa PA, o primeiro termo é ${menos(a)} e a razão é ${r}. Qual é o ${n}º termo?`, fr(a + (n - 1) * r), "", `a_{n} = a_{1} + (n − 1) · r = ${n0(a)} + (${n} − 1) · ${r}`); },
    (s) => { const a = inteiro(1, 9, s), r = inteiro(2, 6, s), n = inteiro(5, 20, s), b = a + (n - 1) * r; return q(`Uma PA de ${n} termos começa em ${a} e termina em ${b}. Qual é a soma dos termos?`, fr((n * (a + b)) / 2), "", `S = (a_{1} + a_{n}) · n ÷ 2 = (${a} + ${b}) · ${n} ÷ 2`); },
    (s) => { const a = inteiro(1, 6, s), k = um([2, 3], s), n = inteiro(4, k === 2 ? 9 : 6, s); return q(`Numa PG, o primeiro termo é ${a} e a razão é ${k}. Qual é o ${n}º termo?`, fr(a * k ** (n - 1)), "", `a_{n} = a_{1} · q^{n − 1} = ${a} · ${k}^{${n - 1}}`); },
    (s) => { const d = inteiro(2, 6, s), a = inteiro(1, 12, s) * (d - 1); return q(`Qual é a soma dos infinitos termos da PG de primeiro termo ${a} e razão 1/${d}?`, fr((a * d) / (d - 1)), "", `S = a_{1} ÷ (1 − q) = ${a} ÷ (1 − 1/${d})`); },
  ]) },
  { id: "contagem", nome: "Contagem e probabilidade", gera: de([
    (s) => { const n = inteiro(5, 10, s), p = inteiro(2, 4, s); return q(`De quantos modos se escolhem ${p} pessoas de um grupo de ${n}?`, fr(comb(n, p)), "", `C(n, p) = n! ÷ (p! · (n − p)!) = ${Array.from({ length: p }, (_, i) => n - i).join(" · ")} ÷ ${fat(p)}`); },
    (s) => { const n = inteiro(5, 9, s), p = inteiro(2, 3, s), l = Array.from({ length: p }, (_, i) => n - i); return q(`Quantas senhas de ${p} algarismos diferentes se formam com os algarismos de 1 a ${n}?`, fr(l.reduce((a, b) => a * b)), "", `A(n, p) = n · (n − 1) · …, com p fatores = ${l.join(" · ")}`); },
    (s) => { const [w, c, total] = um([["AMOR", "4!", 24], ["PROVA", "5!", 120], ["ARARA", "5! ÷ (3! · 2!)", 10], ["BANANA", "6! ÷ (3! · 2!)", 60], ["CASA", "4! ÷ 2!", 12], ["OVO", "3! ÷ 2!", 3], ["TESTE", "5! ÷ (2! · 2!)", 30], ["FORMULA", "7!", 5040]], s); return q(`Quantos anagramas tem a palavra ${w}?`, fr(total), "", `letras repetidas dividem a conta; P = ${c}`); },
    (s) => { const a = inteiro(2, 8, s), b = inteiro(2, 8, s); return q(`Uma urna tem ${a} bolas azuis e ${b} verdes. Tira-se uma ao acaso. Qual é a chance de sair azul?`, fr(a, a + b), "", `P = casos favoráveis ÷ casos possíveis = ${a} ÷ (${a} + ${b})`); },
    (s) => { const a = inteiro(2, 6, s), b = inteiro(2, 6, s), t = a + b; return q(`Uma urna tem ${a} bolas azuis e ${b} verdes. Tiram-se duas, sem devolver. Qual é a chance de as duas serem azuis?`, fr(a * (a - 1), t * (t - 1)), "", `P = P(1ª azul) · P(2ª azul) = ${a}/${t} · ${a - 1}/${t - 1}`); },
    (s) => { const k = inteiro(2, 12, s), c = 6 - Math.abs(k - 7); return q(`Dois dados são lançados. Qual é a chance de a soma ser ${k}?`, fr(c, 36), "", `P = casos favoráveis ÷ casos possíveis = ${c} ÷ 36`); },
  ]) },
  { id: "plana", nome: "Geometria plana", gera: de([
    (s) => { const [a, b, c] = um(ternos, s); return q(`Os catetos de um triângulo retângulo medem ${a} cm e ${b} cm. Quanto mede a hipotenusa?`, fr(c), "cm", `a^{2} = b^{2} + c^{2}; a = √(${a}^{2} + ${b}^{2})`); },
    (s) => { const n = inteiro(5, 20, s); return q(`Qual é a soma dos ângulos internos de um polígono convexo de ${n} lados?`, fr((n - 2) * 180), "graus", `S = (n − 2) · 180 = (${n} − 2) · 180`); },
    (s) => { const n = inteiro(4, 15, s); return q(`Quantas diagonais tem um polígono convexo de ${n} lados?`, fr((n * (n - 3)) / 2), "", `d = n · (n − 3) ÷ 2 = ${n} · (${n} − 3) ÷ 2`); },
    (s) => { const B = inteiro(6, 20, s), b = inteiro(2, 5, s), h = inteiro(2, 10, s); return q(`Um trapézio tem bases ${B} cm e ${b} cm e altura ${h} cm. Qual é a área?`, fr((B + b) * h, 2), "cm^{2}", `A = (B + b) · h ÷ 2 = (${B} + ${b}) · ${h} ÷ 2`); },
    (s) => { const k = inteiro(2, 6, s), a = inteiro(2, 12, s); return q(`Dois triângulos são semelhantes, na razão 1 para ${k}. A área do menor é ${a} cm^{2}. Qual é a do maior?`, fr(a * k * k), "cm^{2}", `razão das áreas = k^{2}; A = ${a} · ${k}^{2}`); },
    (s) => { const [a, b, c] = um(ternos, s); return q(`Um triângulo retângulo tem catetos ${a} cm e ${b} cm e hipotenusa ${c} cm. Qual é o raio da circunferência inscrita?`, fr((a + b - c) / 2), "cm", `r = (b + c − a) ÷ 2, com a = hipotenusa; r = (${a} + ${b} − ${c}) ÷ 2`); },
  ]) },
  { id: "espacial", nome: "Geometria espacial", gera: de([
    (s) => { const r = inteiro(1, 9, s), h = inteiro(2, 12, s); return q(`Um cilindro tem raio ${r} cm e altura ${h} cm. Qual é o volume, em múltiplos de π?`, fr(r * r * h), "π cm^{3}", `V = π · r^{2} · h, contando em π; V = r^{2} · h = ${r}^{2} · ${h}`); },
    (s) => { const r = inteiro(1, 9, s), h = inteiro(1, 6, s) * 3; return q(`Um cone tem raio ${r} cm e altura ${h} cm. Qual é o volume, em múltiplos de π?`, fr((r * r * h) / 3), "π cm^{3}", `V = π · r^{2} · h ÷ 3, contando em π; V = r^{2} · h ÷ 3 = ${r}^{2} · ${h} ÷ 3`); },
    (s) => { const r = inteiro(1, 6, s) * 3; return q(`Uma esfera tem raio ${r} cm. Qual é o volume, em múltiplos de π?`, fr((4 * r ** 3) / 3), "π cm^{3}", `V = 4 · π · r^{3} ÷ 3, contando em π; V = 4 · r^{3} ÷ 3 = 4 · ${r}^{3} ÷ 3`); },
    (s) => { const l = inteiro(2, 12, s), h = inteiro(1, 6, s) * 3; return q(`Uma pirâmide de base quadrada tem lado ${l} cm e altura ${h} cm. Qual é o volume?`, fr((l * l * h) / 3), "cm^{3}", `V = A_{base} · h ÷ 3 = ${l}^{2} · ${h} ÷ 3`); },
    (s) => { const [F, V] = um([[4, 4], [6, 8], [8, 6], [12, 20], [20, 12], [5, 6], [5, 5], [7, 10], [8, 12], [14, 24]], s); return q(`Um poliedro convexo tem ${F} faces e ${V} vértices. Quantas arestas ele tem?`, fr(F + V - 2), "", `V − A + F = 2; A = V + F − 2 = ${V} + ${F} − 2`); },
    (s) => { const [a, b, c] = um([[1, 2, 2], [2, 3, 6], [1, 4, 8], [4, 4, 7], [2, 6, 9], [6, 6, 7], [2, 4, 4], [3, 6, 6], [2, 10, 11]], s); return q(`Uma caixa mede ${a} cm, ${b} cm e ${c} cm. Quanto mede a diagonal dela?`, fr(Math.sqrt(a * a + b * b + c * c)), "cm", `d = √(a^{2} + b^{2} + c^{2}) = √(${a}^{2} + ${b}^{2} + ${c}^{2})`); },
  ]) },
  { id: "analitica", nome: "Geometria analítica", gera: de([
    (s) => { const [a, b, c] = um(ternos, s), x = inteiro(-5, 5, s), y = inteiro(-5, 5, s); return q(`Qual é a distância entre os pontos (${menos(x)}, ${menos(y)}) e (${menos(x + a)}, ${menos(y + b)})?`, fr(c), "", `d = √(Δx^{2} + Δy^{2}) = √(${a}^{2} + ${b}^{2})`); },
    (s) => { const x = inteiro(-5, 5, s), y = inteiro(-6, 6, s), dx = inteiro(1, 6, s), dy = inteiro(-8, 8, s); return q(`Qual é o coeficiente angular da reta que passa por (${menos(x)}, ${menos(y)}) e (${menos(x + dx)}, ${menos(y + dy)})?`, fr(dy, dx), "", `m = Δy ÷ Δx = ${n0(dy)} ÷ ${dx}`); },
    (s) => { const [a, b, c] = um([[3, 4, 5], [4, 3, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10]], s), x = inteiro(1, 6, s), y = inteiro(1, 6, s), k = inteiro(1, 9, s); return q(`Qual é a distância do ponto (${x}, ${y}) à reta ${a}x + ${b}y + ${k} = 0?`, fr(a * x + b * y + k, c), "", `d = |a · x + b · y + c| ÷ √(a^{2} + b^{2}) = (${a} · ${x} + ${b} · ${y} + ${k}) ÷ √(${a}^{2} + ${b}^{2})`); },
    (s) => { const p = inteiro(1, 6, s), k = inteiro(1, 6, s), r = inteiro(1, 9, s), c = p * p + k * k - r * r; return q(`Qual é o raio da circunferência x^{2} + y^{2} − ${2 * p}x − ${2 * k}y${c ? ` ${sinal(c)}` : ""} = 0?`, fr(r), "", `r^{2} = x_{0}^{2} + y_{0}^{2} − c, com centro (${p}, ${k}); r = √(${p}^{2} + ${k}^{2} − ${n0(c)})`); },
    (s) => { const a = inteiro(1, 9, s), b = inteiro(1, 9, s), c = inteiro(1, 9, s), d = inteiro(1, 9, s); return q(`Qual é a área do triângulo de vértices (0, 0), (${a}, ${b}) e (${-c < 0 ? `−${c}` : 0}, ${d})?`, fr(Math.abs(a * d + b * c), 2), "", `A = |x_{1} · y_{2} − x_{2} · y_{1}| ÷ 2 = (${a} · ${d} − (−${c}) · ${b}) ÷ 2`); },
  ]) },
  { id: "funcoes", nome: "Funções e matrizes", gera: de([
    (s) => { const a = um([1, 2, 3, -1, -2], s), p = inteiro(-4, 5, s) || 2, k = inteiro(-9, 9, s), b = -2 * a * p, c = a * p * p + k; const t = `${a === 1 ? "" : a === -1 ? "−" : menos(a)}x^{2} ${b < 0 ? "−" : "+"} ${Math.abs(b)}x${c ? ` ${sinal(c)}` : ""}`; return q(`Qual é o valor ${a > 0 ? "mínimo" : "máximo"} da função f(x) = ${t}?`, fr(k), "", `x_{v} = −b ÷ (2 · a) = ${menos(p)}; y_{v} = f(${menos(p)}) = ${n0(a)} · ${n0(p)}^{2} + ${n0(b)} · ${n0(p)} + ${n0(c)}`); },
    (s) => { const [a, b, c, d] = Array.from({ length: 4 }, () => inteiro(-5, 9, s)); return q(`Qual é o determinante da matriz de linhas (${menos(a)}, ${menos(b)}) e (${menos(c)}, ${menos(d)})?`, fr(a * d - b * c), "", `det = a · d − b · c = ${n0(a)} · ${n0(d)} − ${n0(b)} · ${n0(c)}`); },
    (s) => { const a = inteiro(2, 6, s), b = inteiro(-9, 9, s), x = inteiro(-5, 9, s); return q(`Se f(x) = ${a}x ${sinal(b)}, qual é o valor de f^{−1}(${menos(a * x + b)})?`, fr(x), "", `f(x) = ${menos(a * x + b)}, então ${a}x = ${menos(a * x)}; x = ${n0(a * x)} ÷ ${a}`); },
    (s) => { const a = inteiro(2, 5, s), b = inteiro(1, 9, s), c = inteiro(2, 4, s), x = inteiro(1, 5, s); return q(`Se f(x) = ${a}x + ${b} e g(x) = x^{${c === 4 ? 3 : 2}}, quanto vale f(g(${x}))?`, fr(a * x ** (c === 4 ? 3 : 2) + b), "", `g(${x}) = ${x ** (c === 4 ? 3 : 2)}; f(g(${x})) = ${a} · ${x ** (c === 4 ? 3 : 2)} + ${b}`); },
    (s) => { const r = inteiro(1, 9, s), t = inteiro(2, 9, s), a = um([1, 2, 3], s); return q(`Qual é o produto das raízes de ${a === 1 ? "" : a}x^{2} − ${a * (r + t)}x + ${a * r * t} = 0?`, fr(r * t), "", `P = c ÷ a = ${a * r * t} ÷ ${a}`); },
    (s) => { const [a, b] = um([[3, 4], [6, 8], [5, 12], [8, 15], [4, 3], [12, 5]], s); return q(`Qual é o módulo do número complexo ${a} + ${b}i?`, fr(Math.sqrt(a * a + b * b)), "", `|z| = √(a^{2} + b^{2}) = √(${a}^{2} + ${b}^{2})`); },
  ]) },
  { id: "trigonometria", nome: "Trigonometria e logaritmos", gera: de([
    (s) => { const [b, c, a, g] = um([[3, 8, 7, 60], [5, 8, 7, 60], [7, 15, 13, 60], [8, 15, 13, 60], [5, 21, 19, 60], [16, 21, 19, 60], [3, 5, 7, 120], [7, 8, 13, 120], [5, 16, 19, 120], [6, 10, 14, 120], [9, 15, 21, 120]], s); return q(`Dois lados de um triângulo medem ${b} e ${c} e formam um ângulo de ${g}°. Quanto mede o terceiro lado?`, fr(a), "", `a^{2} = b^{2} + c^{2} − 2 · b · c · cos ${g}°; a = √(${b}^{2} + ${c}^{2} − 2 · ${b} · ${c} · ${g === 60 ? "1/2" : "(−1/2)"})`); },
    (s) => { const [a, b, c] = um(ternos.slice(0, 7), s); return q(`Se x é agudo e sen x = ${escrever(fr(a, c))}, quanto vale cos x?`, fr(b, c), "", `sen^{2} x + cos^{2} x = 1; cos x = √(1 − sen^{2} x) = √(1 − (${escrever(fr(a, c))})^{2})`); },
    (s) => { const [a, b, c] = um([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [7, 24, 25]], s); return q(`Se sen x = ${a}/${c} e cos x = ${b}/${c}, quanto vale sen 2x?`, fr(2 * a * b, c * c), "", `sen 2x = 2 · sen x · cos x = 2 · ${a}/${c} · ${b}/${c}`); },
    (s) => { const a = inteiro(2, 20, s); return q(`Num triângulo, o lado oposto ao ângulo de 30° mede ${a}. Qual é o raio da circunferência circunscrita?`, fr(a), "", `a ÷ sen A = 2 · R; R = a ÷ (2 · sen 30°) = ${a} ÷ (2 · 1/2)`); },
    (s) => { const a = inteiro(-5, 9, s), b = inteiro(2, 9, s); return q(`Qual é o valor máximo de f(x) = ${menos(a)} + ${b} · sen x?`, fr(a + b), "", `sen x vai de −1 a 1, e o máximo é com sen x = 1; f = ${menos(a)} + ${b}`); },
    (s) => { const [n, t, r] = um([[6, "0,30 + 0,48", 78], [12, "2 · 0,30 + 0,48", 108], [18, "0,30 + 2 · 0,48", 126], [8, "3 · 0,30", 90], [24, "3 · 0,30 + 0,48", 138], [9, "2 · 0,48", 96], [5, "1 − 0,30", 70], [15, "0,48 + 1 − 0,30", 118]], s); return decimal(q(`Use log 2 = 0,30 e log 3 = 0,48. Quanto vale log ${n}?`, fr(r, 100), "", `${{ 6: "6 = 2 · 3", 12: "12 = 2^{2} · 3", 18: "18 = 2 · 3^{2}", 8: "8 = 2^{3}", 24: "24 = 2^{3} · 3", 9: "9 = 3^{2}", 5: "5 = 10 ÷ 2", 15: "15 = 3 · 10 ÷ 2" }[n]}; log ${n} = ${t}`)); },
    (s) => { const T = inteiro(2, 12, s), k = inteiro(2, 8, s); return q(`Uma cultura de bactérias dobra a cada ${T} h. Em quantas horas ela fica ${2 ** k} vezes maior?`, fr(T * k), "h", `2^{t ÷ ${T}} = ${2 ** k} = 2^{${k}}, então t ÷ ${T} = ${k}; t = ${k} · ${T}`); },
  ]) },
  { id: "complexos", nome: "Complexos e polinômios", so: ["ita", "militares", "fuvest"], gera: de([
    (s) => { const [a, b, c, d] = Array.from({ length: 4 }, () => inteiro(1, 9, s)); return q(`Qual é a parte real de (${a} + ${b}i) · (${c} + ${d}i)?`, fr(a * c - b * d), "", `i^{2} = −1, então a parte real é a · c − b · d; = ${a} · ${c} − ${b} · ${d}`.replace("; = ", "; Re = ")); },
    (s) => { const [a, b, c, d] = Array.from({ length: 4 }, () => inteiro(1, 9, s)); return q(`Qual é o coeficiente de i em (${a} + ${b}i) · (${c} − ${d}i)?`, fr(b * c - a * d), "", `Im = b · c − a · d = ${b} · ${c} − ${a} · ${d}`); },
    (s) => { const a = um([-3, -2, -1, 1, 2, 3], s), b = um([-5, -4, -3, -2, 2, 3, 4, 5], s), c = um([-9, -7, -5, -2, 2, 4, 6, 8], s), d = um([-9, -5, -1, 1, 4, 7], s); return q(`Qual é o resto da divisão de x^{3} ${sinal(b)}x^{2} ${sinal(c)}x ${sinal(d)} por x ${sinal(-a)}?`, fr(a ** 3 + b * a * a + c * a + d), "", `resto = P(${menos(a)}); resto = ${n0(a)}^{3} ${sinal(b)} · ${n0(a)}^{2} ${sinal(c)} · ${n0(a)} ${sinal(d)}`); },
    (s) => { const [a, b, c] = Array.from({ length: 3 }, () => inteiro(1, 6, s)), S = a + b + c, D = a * b + a * c + b * c, P = a * b * c, soma = s() < 0.5; return q(`Qual é ${soma ? "a soma" : "o produto"} das raízes de x^{3} − ${S}x^{2} + ${D}x − ${P} = 0?`, fr(soma ? S : P), "", soma ? `S = −b ÷ a = −(−${S}) ÷ 1` : `P = −d ÷ a = −(−${P}) ÷ 1`); },
    (s) => { const [a, b] = um([[3, 4], [4, 3], [6, 8], [5, 12]], s), n = inteiro(2, 3, s); return q(`Se z = ${a} + ${b}i, quanto vale o módulo de z^{${n}}?`, fr(Math.sqrt(a * a + b * b) ** n), "", `|z^{n}| = |z|^{n}, com |z| = √(a^{2} + b^{2}); |z^{${n}}| = (√(${a}^{2} + ${b}^{2}))^{${n}}`); },
    (s) => { const r = inteiro(1, 6, s), S = um([2, 3, 4, 5, 6, 7, 8, 9].filter((n) => n !== r), s), P = r * (S - r); return q(`${r} é raiz de x^{2} − ${S}x ${sinal(P)} = 0. Quanto vale a outra raiz?`, fr(S - r), "", `a soma das raízes é −b ÷ a = ${S}; x_{2} = ${S} − ${r}`); },
  ]) },
  { id: "estatistica", nome: "Estatística e juros", gera: de([
    (s) => { const l = Array.from({ length: 5 }, () => inteiro(2, 20, s)); return decimal(q(`Qual é a média de ${l.slice(0, 4).join(", ")} e ${l[4]}?`, fr(l.reduce((a, b) => a + b), 5), "", `média = soma ÷ quantidade = (${l.join(" + ")}) ÷ 5`)); },
    (s) => { const l = Array.from({ length: 6 }, () => inteiro(1, 30, s)), o = [...l].sort((a, b) => a - b); return decimal(q(`Qual é a mediana de ${l.slice(0, 5).join(", ")} e ${l[5]}?`, fr(o[2] + o[3], 2), "", `em ordem: ${o.join(", ")}; a mediana é a média dos dois do meio = (${o[2]} + ${o[3]}) ÷ 2`)); },
    (s) => { const a = inteiro(3, 10, s), b = inteiro(3, 10, s), p = inteiro(1, 4, s), r = 5 - p; return decimal(q(`Uma prova com nota ${a} tem peso ${p} e outra com nota ${b} tem peso ${r}. Qual é a média ponderada?`, fr(a * p + b * r, 5), "", `média = (soma de nota · peso) ÷ (soma dos pesos) = (${a} · ${p} + ${b} · ${r}) ÷ (${p} + ${r})`)); },
    (s) => { const l = [inteiro(4, 8, s), inteiro(4, 8, s), inteiro(4, 8, s)], M = um([6, 7], s); return q(`As três primeiras notas foram ${l[0]}, ${l[1]} e ${l[2]}. Quanto é preciso tirar na quarta para a média ser ${M}?`, fr(4 * M - l[0] - l[1] - l[2]), "", `a soma das quatro tem de ser 4 · ${M}; x = 4 · ${M} − ${l.join(" − ")}`); },
    (s) => { const C = inteiro(2, 20, s) * 100, i = um([1, 2, 3, 5], s), t = inteiro(2, 12, s); return q(`Quanto rendem R$ ${C} a juros simples de ${i}% ao mês, em ${t} meses?`, fr((C * i * t) / 100), "reais", `J = C · i · t = ${C} · ${i} ÷ 100 · ${t}`); },
    (s) => { const C = inteiro(1, 12, s) * 100, i = um([10, 20], s), t = inteiro(2, 3, s); return q(`Qual é o total de R$ ${C} depois de ${t} anos a juros compostos de ${i}% ao ano?`, fr(C * (100 + i) ** t, 100 ** t), "reais", `M = C · (1 + i)^{t} = ${C} · 1,${i / 10}^{${t}}`); },
  ]) },
  { id: "derivadas", nome: "Limites, derivadas e integrais", so: ["militares"], gera: de([
    (s) => { const a = inteiro(2, 5, s), b = inteiro(2, 9, s), x = inteiro(1, 5, s); return q(`Se f(x) = ${a}x^{2} + ${b}x, quanto vale f'(${x})?`, fr(2 * a * x + b), "", `f'(x) = 2 · ${a} · x + ${b}; f'(${x}) = 2 · ${a} · ${x} + ${b}`); },
    (s) => { const a = inteiro(2, 6, s), x = inteiro(-3, 3, s) || 2; return q(`Qual é o coeficiente angular da reta tangente a y = x^{3} − ${a}x no ponto de abscissa ${menos(x)}?`, fr(3 * x * x - a), "", `y' = 3 · x^{2} − ${a}; m = 3 · ${n0(x)}^{2} − ${a}`); },
    (s) => { const a = inteiro(2, 12, s); return q(`Qual é o limite de (x^{2} − ${a * a}) ÷ (x − ${a}) quando x tende a ${a}?`, fr(2 * a), "", `x^{2} − ${a * a} = (x − ${a}) · (x + ${a}), e o x − ${a} se cancela; o limite é x + ${a} em x = ${a}, L = ${a} + ${a}`); },
    (s) => { const k = inteiro(2, 9, s), b = inteiro(2, 6, s); return q(`Qual é a integral de ${k}x, de 0 a ${b}?`, fr(k * b * b, 2), "", `a primitiva é ${k} · x^{2} ÷ 2; I = ${k} · ${b}^{2} ÷ 2`); },
    (s) => { const a = inteiro(1, 3, s), b = a + inteiro(1, 3, s); return q(`Qual é a área entre o gráfico de y = 3x^{2} e o eixo x, de x = ${a} a x = ${b}?`, fr(b ** 3 - a ** 3), "", `a primitiva de 3 · x^{2} é x^{3}; A = ${b}^{3} − ${a}^{3}`); },
    (s) => { const a = inteiro(1, 4, s), b = inteiro(2, 9, s), t = inteiro(1, 6, s); return q(`A posição de um móvel é s = t^{3} + ${a}t^{2} + ${b}t, no SI. Qual é a velocidade dele em t = ${t} s?`, fr(3 * t * t + 2 * a * t + b), "m/s", `v = ds/dt = 3 · t^{2} + 2 · ${a} · t + ${b} = 3 · ${t}^{2} + 2 · ${a} · ${t} + ${b}`); },
  ]) },
];
