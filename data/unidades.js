// Conversor: grandeza → unidades [nome, símbolo, quanto vale na unidade do SI]. Temperatura é à parte, porque muda também o zero.
export const grandezas = [
  { id: "comprimento", nome: "Comprimento", unidades: [["metro", "m", 1], ["quilômetro", "km", 1e3], ["centímetro", "cm", 1e-2], ["milímetro", "mm", 1e-3], ["micrômetro", "μm", 1e-6], ["nanômetro", "nm", 1e-9], ["angstrom", "Å", 1e-10], ["polegada", "in", 0.0254], ["pé", "ft", 0.3048], ["milha terrestre", "mi", 1609.344], ["milha náutica", "NM", 1852], ["unidade astronômica", "UA", 149597870700], ["ano-luz", "al", 9460730472580800]], de: 1, para: 0 },
  { id: "area", nome: "Área", unidades: [["metro quadrado", "m²", 1], ["centímetro quadrado", "cm²", 1e-4], ["milímetro quadrado", "mm²", 1e-6], ["quilômetro quadrado", "km²", 1e6], ["hectare", "ha", 1e4]], de: 1, para: 0 },
  { id: "volume", nome: "Volume", unidades: [["metro cúbico", "m³", 1], ["litro", "L", 1e-3], ["mililitro ou cm³", "mL", 1e-6]], de: 1, para: 0 },
  { id: "massa", nome: "Massa", unidades: [["quilograma", "kg", 1], ["grama", "g", 1e-3], ["miligrama", "mg", 1e-6], ["tonelada", "t", 1e3], ["unidade de massa atômica", "u", 1.66053906892e-27], ["libra", "lb", 0.45359237]], de: 1, para: 0 },
  { id: "tempo", nome: "Tempo", unidades: [["segundo", "s", 1], ["minuto", "min", 60], ["hora", "h", 3600], ["dia", "d", 86400], ["milissegundo", "ms", 1e-3]], de: 2, para: 0 },
  { id: "velocidade", nome: "Velocidade", unidades: [["metro por segundo", "m/s", 1], ["quilômetro por hora", "km/h", 1 / 3.6], ["nó", "kn", 1852 / 3600], ["milha por hora", "mph", 0.44704]], de: 1, para: 0 },
  { id: "pressao", nome: "Pressão", unidades: [["pascal", "Pa", 1], ["atmosfera", "atm", 101325], ["milímetro de mercúrio", "mmHg", 101325 / 760], ["bar", "bar", 1e5], ["quilopascal", "kPa", 1e3]], de: 1, para: 0 },
  { id: "energia", nome: "Energia", unidades: [["joule", "J", 1], ["caloria", "cal", 4.184], ["quilocaloria", "kcal", 4184], ["quilowatt-hora", "kWh", 3.6e6], ["elétron-volt", "eV", 1.602176634e-19], ["atmosfera-litro", "atm·L", 101.325]], de: 1, para: 0, obs: "A caloria aqui vale 4,184 J. Muitas provas mandam usar 4,2 ou 4,0." },
  { id: "forca", nome: "Força", unidades: [["newton", "N", 1], ["quilograma-força", "kgf", 9.80665], ["dina", "dyn", 1e-5]], de: 1, para: 0 },
  { id: "potencia", nome: "Potência", unidades: [["watt", "W", 1], ["quilowatt", "kW", 1e3], ["cavalo-vapor", "cv", 735.49875], ["horse-power", "hp", 745.6998715822701]], de: 2, para: 0 },
  { id: "angulo", nome: "Ângulo", unidades: [["radiano", "rad", 1], ["grau", "°", Math.PI / 180], ["volta", "volta", 2 * Math.PI]], de: 1, para: 0 },
  { id: "temperatura", nome: "Temperatura", unidades: [["kelvin", "K", 1, 0], ["grau Celsius", "°C", 1, 273.15], ["grau Fahrenheit", "°F", 5 / 9, 459.67 * 5 / 9]], de: 1, para: 0 },
];
// valor no SI = valor × fator + zero
export const converter = (x, [, , f, z = 0], [, , g, w = 0]) => (x * f + z - w) / g;

// "1.234,5", "1.500", "2,5e-3" ou "0.002": o ponto é milhar quando separa grupos de três
export function lerNumero(t) {
  let s = t.trim().replace(/\s/g, "").replace("−", "-");
  if (s.includes(",") || /^[+-]?[1-9]\d{0,2}(\.\d{3})+$/.test(s)) s = s.replaceAll(".", "").replace(",", ".");
  return /^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d{1,3})?$/i.test(s) ? Number(s) : null;
}
// até 6 algarismos; muito grande ou muito pequeno vira potência de 10: { base, expoente }
export function mostrar(x) {
  if (x !== 0 && (Math.abs(x) >= 1e6 || Math.abs(x) < 1e-3)) {
    let [b, e] = x.toExponential(5).split("e");
    return { base: Number(b).toLocaleString("pt-BR", { maximumFractionDigits: 5 }), expoente: Number(e) };
  }
  return { base: x.toLocaleString("pt-BR", { maximumSignificantDigits: 6 }) };
}

// Valores do CODATA 2022, arredondados. [nome, símbolo, número, expoente, unidade, valor comum em prova]; _ é índice e ^ é expoente.
export const constantes = [
  ["Velocidade da luz no vácuo", "c", "2,998", 8, "m/s", "3 · 10^8"],
  ["Gravitação universal", "G", "6,674", -11, "N·m²/kg²", "6,7 · 10^−11"],
  ["Gravidade padrão", "g", "9,807", 0, "m/s²", "10 ou 9,8"],
  ["Constante eletrostática no vácuo", "k", "8,988", 9, "N·m²/C²", "9 · 10^9"],
  ["Permissividade do vácuo", "ε_0", "8,854", -12, "F/m"],
  ["Permeabilidade do vácuo", "μ_0", "1,257", -6, "T·m/A", "4π · 10^−7"],
  ["Carga elementar", "e", "1,602", -19, "C", "1,6 · 10^−19"],
  ["Constante de Planck", "h", "6,626", -34, "J·s", "6,6 · 10^−34"],
  ["Constante de Planck, em eV", "h", "4,136", -15, "eV·s"],
  ["Constante de Stefan-Boltzmann", "σ", "5,670", -8, "W/(m²·K⁴)"],
  ["Constante de Boltzmann", "k", "1,381", -23, "J/K"],
  ["Constante de Avogadro", "N_A", "6,022", 23, "mol⁻¹", "6 · 10^23"],
  ["Constante dos gases", "R", "8,314", 0, "J/(mol·K)", "8,3"],
  ["Constante dos gases, em atm e litro", "R", "0,08206", 0, "atm·L/(mol·K)", "0,082"],
  ["Constante de Faraday", "F", "9,649", 4, "C/mol", "96 500"],
  ["Volume molar a 0 °C e 1 atm", "V_m", "22,41", 0, "L/mol", "22,4"],
  ["Massa do elétron", "m_e", "9,109", -31, "kg"],
  ["Massa do próton", "m_p", "1,673", -27, "kg"],
  ["Massa do nêutron", "m_n", "1,675", -27, "kg"],
  ["Unidade de massa atômica", "u", "1,661", -27, "kg", "1,66 · 10^−27"],
  ["Constante de Rydberg", "R_∞", "1,097", 7, "m⁻¹", "1,1 · 10^7"],
];
export const prefixos = [["tera", "T", 12], ["giga", "G", 9], ["mega", "M", 6], ["quilo", "k", 3], ["hecto", "h", 2], ["deca", "da", 1], ["deci", "d", -1], ["centi", "c", -2], ["mili", "m", -3], ["micro", "μ", -6], ["nano", "n", -9], ["pico", "p", -12], ["femto", "f", -15]];
