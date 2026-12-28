// Problemas curtos de Geografia que pedem conta, com números sorteados. Mesmo formato de problemas.js.
import { fr, inteiro, um } from "./contas";
import { de, q, v } from "./problemas";

const escalas = [25, 50, 100, 200, 250, 500, 1000, 2000, 5000]; // em milhares
const pontos = (n) => `${String(n).replace(/\B(?=(\d{3})+$)/g, ".")}`;
const mil = (n) => pontos(n * 1000);
const hora = (h) => `${h} h`;
const meridiano = (n) => (n === 0 ? "sobre o meridiano de Greenwich" : `a ${Math.abs(n) * 15}° ${n < 0 ? "O" : "L"}`);
const utc = (n) => (n === 0 ? "UTC" : `UTC${n < 0 ? "−" : "+"}${Math.abs(n)}`);

export const areasGeografia = [
  { id: "escala", nome: "Escala e cartografia", gera: de([
    (s) => { const N = um(escalas, s), d = inteiro(2, 12, s); return q(`Num mapa na escala 1:${mil(N)}, duas cidades estão a ${d} cm uma da outra. Qual é a distância real em linha reta?`, fr(d * N, 100), "km", `1:${mil(N)} quer dizer que 1 cm no mapa vale ${v(N / 100)} km; D = ${d} · ${v(N / 100)}`); },
    (s) => { const N = um(escalas, s), d = inteiro(2, 12, s); return q(`Dois pontos estão a ${v((d * N) / 100)} km um do outro. Qual é a distância entre eles num mapa na escala 1:${mil(N)}?`, fr(d), "cm", `1 cm no mapa vale ${v(N / 100)} km; d = ${v((d * N) / 100)} ÷ ${v(N / 100)}`); },
    (s) => { const N = um(escalas.slice(2), s), d = inteiro(2, 9, s); return q(`Uma estrada de ${v((d * N) / 100)} km aparece com ${d} cm no mapa. Quantos quilômetros reais cabem em 1 cm do mapa?`, fr(N, 100), "km", `escala = distância no mapa ÷ distância real; ${v((d * N) / 100)} km ÷ ${d} cm = ${v(N / 100)} km por cm, ou 1:${mil(N)}`); },
    (s) => { const N = um([50, 100, 200, 500], s), a = inteiro(2, 6, s), b = inteiro(2, 6, s); return q(`Num mapa na escala 1:${mil(N)}, uma reserva é um retângulo de ${a} cm por ${b} cm. Qual é a área real?`, fr(a * b * N * N, 10000), "km^{2}", `1 cm no mapa vale ${v(N / 100)} km, então os lados têm ${v((a * N) / 100)} km e ${v((b * N) / 100)} km; A = ${v((a * N) / 100)} · ${v((b * N) / 100)}`); },
    (s) => { const e = um([10, 20, 50, 100], s), n = inteiro(2, 6, s), h = e * inteiro(4, 20, s); return q(`Num mapa topográfico, a diferença entre duas curvas de nível vizinhas é de ${e} m. Uma trilha sai da curva de ${h} m e sobe até a ${n}ª curva acima dela. A que altitude chega?`, fr(h + n * e), "m", `cada curva sobe ${e} m; altitude = ${h} + ${n} · ${e}`); },
    (s) => { const p = inteiro(2, 30, s), d = um([200, 400, 500, 1000, 2000], s); return q(`Uma encosta sobe ${v((p * d) / 100)} m em ${d} m na horizontal. Qual é a declividade?`, fr(p), "%", `declividade = 100 · desnível ÷ distância horizontal = 100 · ${v((p * d) / 100)} ÷ ${d}`); },
  ]) },
  { id: "fusos", nome: "Fusos horários", gera: de([
    (s) => { let a, b, h, r; do { a = inteiro(-8, 9, s); b = inteiro(-8, 9, s); h = inteiro(1, 22, s); r = h + b - a; } while (a === b || r < 0 || r > 23); return q(`São ${hora(h)} numa cidade ${meridiano(a)}. Que horas são, no mesmo dia, numa cidade ${meridiano(b)}? Use os fusos teóricos, de 15°.`, fr(r), "h", `cada 15° de longitude vale 1 h, e a leste é mais tarde; diferença = ${Math.abs(b - a) * 15} ÷ 15 = ${Math.abs(b - a)} h; hora = ${h} ${b > a ? "+" : "−"} ${Math.abs(b - a)}`); },
    (s) => { const n = inteiro(2, 11, s); return q(`Pelos fusos teóricos, dois lugares têm ${n} h de diferença. Quantos graus de longitude os separam?`, fr(15 * n), "graus", `a Terra gira 360° em 24 h, ou 15° por hora; Δ = 15 · ${n}`); },
    (s) => { let b, h, d, r; do { b = inteiro(-8, 9, s); h = inteiro(0, 20, s); d = inteiro(3, 14, s); r = h + d + b + 3; } while (b === -3 || h + d > 23 || r < 0 || r > 23); const dif = b + 3; return q(`Um avião sai de Brasília (UTC−3) às ${hora(h)} e voa ${d} h até uma cidade em ${utc(b)}. Que horas são no destino quando ele chega, no mesmo dia?`, fr(r), "h", `em Brasília serão ${h} + ${d} = ${h + d} h; o destino está ${Math.abs(dif)} h ${dif > 0 ? "à frente" : "atrás"}; hora = ${h + d} ${dif > 0 ? "+" : "−"} ${Math.abs(dif)}`); },
  ]) },
  { id: "populacao", nome: "População", gera: de([
    (s) => { const d = inteiro(2, 90, s), a = inteiro(2, 40, s) * 100; return q(`Um município tem ${pontos(d * a)} habitantes e ${a} km^{2}. Qual é a densidade demográfica?`, fr(d), "hab/km^{2}", `densidade = população ÷ área = ${pontos(d * a)} ÷ ${a}`); },
    (s) => { const m = inteiro(5, 14, s), n = m + inteiro(1, 25, s); return q(`Um país tem natalidade de ${n} por mil e mortalidade de ${m} por mil. Qual é o crescimento vegetativo, em porcentagem?`, fr(n - m, 10), "%", `crescimento vegetativo = natalidade − mortalidade = ${n} − ${m} = ${n - m} por mil; dividindo por 10, vira ${v((n - m) / 10)}%`); },
    (s) => { const p = inteiro(2, 60, s) * 100, u = inteiro(6, 19, s) * 5; return q(`Uma região tem ${p} mil habitantes e taxa de urbanização de ${u}%. Quantos mil vivem na área rural?`, fr(p * (100 - u), 100), "mil", `na área rural vivem 100 − ${u} = ${100 - u}%; rural = ${v((100 - u) / 100)} · ${p}`); },
    (s) => { const p = inteiro(2, 40, s), n = um([10, 15, 20, 25, 30], s) * p, o = um([5, 8, 12, 14], s) * p; return q(`Numa cidade, a cada ano nascem ${n} pessoas, morrem ${o}, chegam ${p * 6} e saem ${p * 4}. Quanto a população cresce no ano?`, fr(n - o + 2 * p), "pessoas", `crescimento = nascimentos − mortes + chegadas − saídas = ${n} − ${o} + ${p * 6} − ${p * 4}`); },
    (s) => { const r = um([40, 45, 50, 55, 60, 75, 80], s), a = inteiro(1, 9, s) * 100, f = (r * a) / 100, i = Math.round((f * inteiro(2, 5, s)) / 10); return q(`Uma população tem ${v(f - i)} mil jovens, ${a} mil adultos em idade de trabalhar e ${i} mil idosos. Qual é a razão de dependência?`, fr(r), "%", `razão de dependência = 100 · (jovens + idosos) ÷ adultos = 100 · (${v(f - i)} + ${i}) ÷ ${a}`); },
  ]) },
  { id: "clima", nome: "Clima e água", gera: de([
    (s) => { const n = inteiro(-12, 18, s), x = n + inteiro(5, 25, s), sinal = (k) => (k < 0 ? `−${-k}` : `${k}`); return q(`O mês mais quente de um lugar tem média de ${sinal(x)} °C e o mais frio, de ${sinal(n)} °C. Qual é a amplitude térmica anual?`, fr(x - n), "°C", `amplitude = maior média − menor média = ${sinal(x)} − ${n < 0 ? `(${sinal(n)})` : n}`); },
    (s) => { const t = inteiro(22, 34, s), k = inteiro(1, 6, s) * 500; return q(`Ao nível do mar faz ${t} °C. Se a temperatura cai 6 °C a cada 1000 m, quanto faz a ${k} m de altitude?`, fr(t * 500 - 3 * k, 500), "°C", `T = T_{0} − 6 · altitude ÷ 1000 = ${t} − 6 · ${k} ÷ 1000 = ${t} − ${(6 * k) / 1000}`); },
    (s) => { const a = inteiro(2, 30, s) * 10, u = um([5, 10, 15, 20], s) / 10; return q(`Um rio tem seção de ${a} m^{2} e a água anda a ${v(u)} m/s. Qual é a vazão?`, fr(a * u * 10, 10), "m^{3}/s", `vazão = área · velocidade = ${a} · ${v(u)}`); },
    (s) => { const c = inteiro(5, 120, s), a = um([2, 5, 10, 20, 50], s); return q(`Choveram ${c} mm num terreno de ${a} m^{2}. Quantos litros de água caíram nele?`, fr(c * a), "L", `1 mm de chuva é 1 litro em cada metro quadrado; volume = ${c} · ${a}`); },
  ]) },
  { id: "economia", nome: "Campo e economia", gera: de([
    (s) => { const p = um([2, 4, 5, 8, 10, 20, 25, 50], s), r = inteiro(3, 60, s); return q(`Um país tem PIB de ${p * r} bilhões de dólares e ${p} milhões de habitantes. Qual é o PIB per capita, em mil dólares?`, fr(r), "mil dólares", `PIB per capita = PIB ÷ população; ${p * r} bilhões ÷ ${p} milhões = ${r} mil`); },
    (s) => { const a = inteiro(2, 40, s) * 10, t = inteiro(2, 9, s); return q(`Uma fazenda colheu ${a * t} toneladas de grãos em ${a} hectares. Qual é a produtividade?`, fr(t), "t/ha", `produtividade = produção ÷ área = ${a * t} ÷ ${a}`); },
    (s) => { let x, m; do { x = inteiro(12, 95, s); m = inteiro(12, 95, s); } while (x === m); return q(`Um país exportou ${x} bilhões de dólares e importou ${m} bilhões. Qual é o saldo da balança comercial? Se for déficit, use o sinal de menos.`, fr(x - m), "bilhões", `saldo = exportações − importações = ${x} − ${m}`); },
    (s) => { const k = inteiro(2, 30, s); return q(`Um assentamento tem ${k} km^{2}. Quantos hectares são?`, fr(100 * k), "ha", `1 ha é um quadrado de 100 m de lado, 10.000 m^{2}, então 1 km^{2} = 100 ha; A = ${k} · 100`); },
  ]) },
];
