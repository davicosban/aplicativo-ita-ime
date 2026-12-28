// Problemas curtos de Física, com números sorteados na hora. g = 10 m/s² em todos.
// p: enunciado; u: unidade da resposta; r: [numerador, denominador]; como: preparo; equação base = conta = resposta (^{n} é expoente e a/b com números vira fração).
import { fr, inteiro, um } from "./contas";

export const q = (p, r, u, como) => ({ p, r, u, como });
export const de = (gera) => (s) => um(gera, s)(s);
export const v = (n) => String(n).replace(".", ",");

export const areas = [
  { id: "cinematica", nome: "Cinemática", gera: de([
    (s) => { const k = inteiro(1, 6, s), t = inteiro(4, 20, s); return q(`Um carro anda a ${18 * k} km/h. Quantos metros ele percorre em ${t} s?`, fr(5 * k * t), "m", `${18 * k} km/h = ${5 * k} m/s; Δs = v · t = ${5 * k} · ${t}`); },
    (s) => { const v0 = inteiro(2, 15, s), a = inteiro(2, 6, s), t = inteiro(3, 12, s); return q(`Um móvel a ${v0} m/s acelera a ${a} m/s^{2}. Que velocidade ele tem depois de ${t} s?`, fr(v0 + a * t), "m/s", `v = v_{0} + a · t = ${v0} + ${a} · ${t}`); },
    (s) => { const a = inteiro(1, 5, s) * 2, t = inteiro(3, 12, s); return q(`Um carro parte do repouso com aceleração de ${a} m/s^{2}. Quantos metros ele percorre em ${t} s?`, fr((a * t * t) / 2), "m", `Δs = a · t^{2} ÷ 2 = ${a} · ${t}^{2} ÷ 2`); },
    (s) => { const a = inteiro(1, 4, s) * 2, t = inteiro(3, 8, s), d = (a * t * t) / 2; return q(`Um carro a ${a * t} m/s freia e para em ${d} m. Qual é o módulo da aceleração?`, fr(a), "m/s^{2}", `v^{2} = 2 · a · Δs; a = v^{2} ÷ (2 · Δs) = ${a * t}^{2} ÷ (2 · ${d})`); },
    (s) => { const t = inteiro(1, 8, s); return q(`Uma pedra é solta de ${5 * t * t} m de altura. Com que velocidade ela chega ao chão, sem resistência do ar?`, fr(10 * t), "m/s", `v^{2} = 2 · g · h; v = √(2 · g · h) = √(2 · 10 · ${5 * t * t})`); },
    (s) => { const n = inteiro(1, 20, s) * 30; return q(`Uma roda dá ${n} voltas por minuto. Qual é a frequência dela em hertz?`, fr(n, 60), "Hz", `f = voltas ÷ segundos = ${n} ÷ 60`); },
  ]) },
  { id: "forcas", nome: "Forças", gera: de([
    (s) => { const m = inteiro(2, 12, s), a = inteiro(1, 6, s), A = inteiro(2, 20, s); return q(`Um bloco de ${m} kg é puxado por uma força horizontal de ${m * a + A} N. O atrito é de ${A} N. Qual é a aceleração?`, fr(a), "m/s^{2}", `F − A = m · a; a = (F − A) ÷ m = (${m * a + A} − ${A}) ÷ ${m}`); },
    (s) => { const m = inteiro(4, 9, s) * 10, a = inteiro(1, 4, s); return q(`Uma pessoa de ${m} kg está num elevador que sobe com aceleração de ${a} m/s^{2} para cima. Que força o piso faz nela?`, fr(m * (10 + a)), "N", `N − P = m · a; N = m · (g + a) = ${m} · (10 + ${a})`); },
    (s) => { const m = inteiro(2, 20, s), k = inteiro(1, 6, s); return q(`Um bloco de ${m} kg desliza num piso horizontal com coeficiente de atrito cinético 0,${k}. Quanto vale o atrito?`, fr(m * k), "N", `A = μ · N = μ · m · g = ${v(k / 10)} · ${m} · 10`); },
    (s) => { const k = inteiro(2, 12, s) * 50, x = inteiro(1, 10, s) * 2; return q(`Uma mola de constante ${k} N/m é esticada em ${x} cm. Que força ela faz?`, fr(k * x, 100), "N", `${x} cm = ${v(x / 100)} m; F = k · x = ${k} · ${v(x / 100)}`); },
    (s) => { const m = inteiro(1, 6, s), w = inteiro(1, 4, s), R = inteiro(1, 5, s), vel = w * R; return q(`Um corpo de ${m} kg gira num círculo de raio ${R} m a ${vel} m/s. Qual é a força centrípeta?`, fr(m * vel * vel, R), "N", `F = m · v^{2} ÷ R = ${m} · ${vel}^{2} ÷ ${R}`); },
    (s) => { const a = inteiro(1, 5, s), b = inteiro(1, 6, s), c = inteiro(2, 8, s); return q(`Dois blocos encostados, de ${c} kg e ${b} kg, estão num piso sem atrito. Uma força de ${a * (b + c)} N empurra o primeiro. Que força ele faz no segundo?`, fr(a * b), "N", `F = (m_{1} + m_{2}) · a, então a = ${a * (b + c)} ÷ ${b + c} = ${a} m/s²; N = m_{2} · a = ${b} · ${a}`); },
  ]) },
  { id: "energia", nome: "Energia e quantidade de movimento", gera: de([
    (s) => { const m = inteiro(1, 10, s) * 2, vel = inteiro(2, 15, s); return q(`Qual é a energia cinética de um corpo de ${m} kg a ${vel} m/s?`, fr((m * vel * vel) / 2), "J", `E = m · v^{2} ÷ 2 = ${m} · ${vel}^{2} ÷ 2`); },
    (s) => { const t = inteiro(2, 10, s), h = inteiro(2, 12, s), k = inteiro(1, 9, s); return q(`Uma bomba ergue ${k * t} kg de água a ${h} m de altura em ${t} s. Qual é a potência média?`, fr(10 * k * h), "W", `P = m · g · h ÷ t = ${k * t} · 10 · ${h} ÷ ${t}`); },
    (s) => { const a = inteiro(1, 6, s), b = inteiro(1, 6, s), f = inteiro(1, 5, s), vel = f * (a + b); return q(`Um carrinho de ${a} kg a ${vel} m/s bate em outro de ${b} kg, parado, e os dois seguem juntos. Qual é a velocidade final?`, fr(a * f), "m/s", `m_{1} · v = (m_{1} + m_{2}) · V; V = m_{1} · v ÷ (m_{1} + m_{2}) = ${a} · ${vel} ÷ (${a} + ${b})`); },
    (s) => { const m = inteiro(1, 9, s), vel = inteiro(2, 10, s) * 2, t = um([2, 4, 5, 10], s); return q(`Um corpo de ${m} kg, parado, chega a ${vel} m/s em ${t} s. Qual é a força resultante média?`, fr(m * vel, t), "N", `F · Δt = m · Δv; F = m · Δv ÷ Δt = ${m} · ${vel} ÷ ${t}`); },
    (s) => { const F = inteiro(2, 20, s) * 5, d = inteiro(2, 20, s); return q(`Uma força de ${F} N, que faz 60° com o deslocamento, puxa uma caixa por ${d} m. Qual é o trabalho dela?`, fr(F * d, 2), "J", `W = F · d · cos 60° = ${F} · ${d} · 1/2`); },
    (s) => { const k = inteiro(1, 10, s) * 100, x = inteiro(1, 6, s) * 10; return q(`Uma mola de constante ${k} N/m está comprimida em ${x} cm. Quanta energia ela guarda?`, fr(k * x * x, 20000), "J", `${x} cm = ${v(x / 100)} m; E = k · x^{2} ÷ 2 = ${k} · ${v(x / 100)}^{2} ÷ 2`); },
  ]) },
  { id: "calor", nome: "Fluidos e calor", gera: de([
    (s) => { const h = inteiro(2, 40, s); return q(`Qual é a pressão causada só por uma coluna de ${h} m de água? A densidade é 1000 kg/m^{3}.`, fr(10 * h), "kPa", `p = d · g · h, em Pa, e 1 kPa = 1000 Pa; p = d · g · h ÷ 1000 = 1000 · 10 · ${h} ÷ 1000`); },
    (s) => { const V = inteiro(2, 30, s); return q(`Um corpo de ${V} litros está todo dentro da água, de densidade 1000 kg/m^{3}. Qual é o empuxo?`, fr(10 * V), "N", `${V} L = ${v(V / 1000)} m³; E = d · V · g = 1000 · ${v(V / 1000)} · 10`); },
    (s) => { const m = inteiro(2, 20, s) * 50, a = inteiro(2, 6, s) * 5, b = a + inteiro(2, 10, s) * 5; return q(`Quantas quilocalorias aquecem ${m} g de água de ${a} °C a ${b} °C? O calor específico é 1 cal/(g · °C).`, fr(m * (b - a), 1000), "kcal", `Q = m · c · ΔT, em calorias; Q = m · c · ΔT ÷ 1000 = ${m} · 1 · (${b} − ${a}) ÷ 1000`); },
    (s) => { const m = inteiro(2, 30, s) * 10; return q(`Quantas quilocalorias derretem ${m} g de gelo a 0 °C? O calor latente é 80 cal/g.`, fr(m * 80, 1000), "kcal", `Q = m · L, em calorias; Q = m · L ÷ 1000 = ${m} · 80 ÷ 1000`); },
    (s) => { const n = inteiro(2, 9, s), T = um([400, 500, 600], s); return q(`Um gás ocupa ${3 * n} L a 27 °C. À mesma pressão, que volume ele ocupa a ${T - 273} °C?`, fr((n * T) / 100), "L", `27 °C = 300 K e ${T - 273} °C = ${T} K; V_{1} ÷ T_{1} = V_{2} ÷ T_{2}; V_{2} = V_{1} · T_{2} ÷ T_{1} = ${3 * n} · ${T} ÷ 300`); },
    (s) => { const C = inteiro(-4, 20, s) * 5, F = (9 * C) / 5 + 32; return q(`Quanto é ${String(C).replace("-", "−")} °C em graus Fahrenheit?`, fr(F), "°F", `F = 1,8 · C + 32 = 1,8 · ${C < 0 ? `(−${-C})` : C} + 32`); },
    (s) => { const Q = inteiro(5, 40, s) * 10, W = inteiro(1, 20, s) * 10; return q(`Um gás recebe ${Q} J de calor e realiza ${W} J de trabalho. Quanto varia a energia interna?`, fr(Q - W), "J", `ΔU = Q − W = ${Q} − ${W}`); },
  ]) },
  { id: "eletricidade", nome: "Eletricidade", gera: de([
    (s) => { const R = inteiro(2, 30, s), i = inteiro(2, 9, s); return q(`Um resistor de ${R} Ω é ligado a ${R * i} V. Qual é a corrente?`, fr(i), "A", `U = R · i; i = U ÷ R = ${R * i} ÷ ${R}`); },
    (s) => { const [a, b] = um([[3, 6], [6, 12], [4, 12], [10, 15], [20, 30], [12, 12], [20, 20], [30, 60], [5, 20], [8, 24], [10, 40], [15, 30]], s); return q(`Qual é a resistência equivalente de ${a} Ω e ${b} Ω em paralelo?`, fr(a * b, a + b), "Ω", `R = R_{1} · R_{2} ÷ (R_{1} + R_{2}) = ${a} · ${b} ÷ (${a} + ${b})`); },
    (s) => { const R = um([2, 4, 5, 10, 20], s), U = R * inteiro(2, 12, s); return q(`Que potência um resistor de ${R} Ω dissipa quando ligado a ${U} V?`, fr((U * U) / R), "W", `P = U^{2} ÷ R = ${U}^{2} ÷ ${R}`); },
    (s) => { const P = inteiro(1, 11, s) * 500, h = inteiro(1, 8, s); return q(`Um aparelho de ${P} W fica ligado ${h} h por dia. Quanta energia ele gasta em 30 dias?`, fr(P * h * 30, 1000), "kWh", `E = P · t, em Wh; E = P · t ÷ 1000 = ${P} · ${h} · 30 ÷ 1000`); },
    (s) => { const i = inteiro(1, 10, s), t = inteiro(1, 10, s); return q(`Uma corrente de ${i} A passa por um fio durante ${t} min. Quanta carga atravessa o fio?`, fr(i * t * 60), "C", `${t} min = ${t * 60} s; Q = i · Δt = ${i} · ${t * 60}`); },
    (s) => { const i = inteiro(1, 5, s), r = inteiro(1, 3, s), R = inteiro(3, 15, s); return q(`Uma bateria de ${i * (R + r)} V e resistência interna ${r} Ω alimenta um resistor de ${R} Ω. Qual é a corrente?`, fr(i), "A", `E = (R + r) · i; i = E ÷ (R + r) = ${i * (R + r)} ÷ (${R} + ${r})`); },
  ]) },
  { id: "ondas", nome: "Ondas e óptica", gera: de([
    (s) => { const l = inteiro(2, 20, s), f = inteiro(2, 30, s); return q(`Uma onda de comprimento ${l} m tem frequência de ${f} Hz. Qual é a velocidade dela?`, fr(l * f), "m/s", `v = λ · f = ${l} · ${f}`); },
    (s) => { const t = inteiro(1, 8, s); return q(`Uma pessoa grita e ouve o eco ${t} s depois. O som anda a 340 m/s. A que distância está a parede?`, fr(170 * t), "m", `v = 2 · d ÷ t; d = v · t ÷ 2 = 340 · ${t} ÷ 2`); },
    (s) => { const [f, p] = um([[10, 15], [10, 30], [20, 30], [12, 20], [6, 10], [20, 60], [10, 20], [12, 30], [15, 40], [15, 60]], s); return q(`Um objeto está a ${p} cm de uma lente convergente de distância focal ${f} cm. A que distância da lente se forma a imagem?`, fr(f * p, p - f), "cm", `1 ÷ f = 1 ÷ p + 1 ÷ p'; p' = f · p ÷ (p − f) = ${f} · ${p} ÷ (${p} − ${f})`); },
    (s) => { const R = inteiro(3, 40, s) * 2; return q(`Um espelho esférico côncavo tem raio de curvatura de ${R} cm. Qual é a distância focal?`, fr(R / 2), "cm", `f = R ÷ 2 = ${R} ÷ 2`); },
    (s) => { const a = um([20, 30, 36, 40, 45, 60, 72, 90, 120], s), n = 360 / a; return q(`Dois espelhos planos formam um ângulo de ${a}°. Quantas imagens aparecem de um objeto que está no plano bissetor?`, fr(n - 1), "", `N = 360° ÷ α − 1 = 360 ÷ ${a} − 1`); },
    (s) => { const n = inteiro(2, 6, s), L = inteiro(1, 12, s) * n; return q(`Uma corda de ${L} m, presa nas pontas, vibra no ${n}º harmônico. Qual é o comprimento de onda?`, fr(2 * L, n), "m", `L = n · λ ÷ 2; λ = 2 · L ÷ n = 2 · ${L} ÷ ${n}`); },
  ]) },
];
