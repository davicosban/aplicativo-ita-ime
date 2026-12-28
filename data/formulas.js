// Formulário: conteúdo padrão do ensino médio, escrito para o site.
// tema: [título, tópicos do site em que ele aparece, fórmulas]; fórmula: [nome, TeX, observação].
// Sem o quarto item, vale para todas as cartas; "+" marca o que só costuma ser cobrado no ITA, no IME e nas militares.
const r = String.raw;

const matematica = [
  ["Conjuntos e funções", ["conjuntos", "funcoes", "conjuntos-e-funcoes"], [
    ["União de dois conjuntos", r`n(A\cup B)=n(A)+n(B)-n(A\cap B)`],
    ["União de três conjuntos", r`\begin{aligned}&n(A\cup B\cup C)=\\&\quad n(A)+n(B)+n(C)\\&\quad{}-n(A\cap B)-n(A\cap C)\\&\quad{}-n(B\cap C)+n(A\cap B\cap C)\end{aligned}`],
    ["Quantidade de subconjuntos", r`2^{n}`, "n é o número de elementos do conjunto.", "+"],
    ["Raízes da equação do 2º grau", r`x=\dfrac{-b\pm\sqrt{\Delta}}{2a},\quad \Delta=b^{2}-4ac`],
    ["Soma e produto das raízes", r`x_1+x_2=-\dfrac{b}{a},\qquad x_1\,x_2=\dfrac{c}{a}`],
    ["Vértice da parábola", r`x_V=-\dfrac{b}{2a},\qquad y_V=-\dfrac{\Delta}{4a}`],
  ]],
  ["Exponencial e logaritmo", ["funcao-exponencial", "logaritmos", "exponencial-e-logaritmo", "funcoes"], [
    ["Definição", r`\log_a b=x\iff a^{x}=b`, "Com a > 0, a ≠ 1 e b > 0."],
    ["Produto e quociente", r`\log_a(bc)=\log_a b+\log_a c,\qquad \log_a\dfrac{b}{c}=\log_a b-\log_a c`],
    ["Potência", r`\log_a b^{n}=n\log_a b`],
    ["Mudança de base", r`\log_a b=\dfrac{\log_c b}{\log_c a}`],
    ["Potência na base", r`\log_{a^{k}} b=\dfrac{1}{k}\log_a b`, "Com k ≠ 0.", "+"],
  ]],
  ["Progressões", ["progressao-aritmetica", "progressao-geometrica", "progressoes", "sequencias"], [
    ["Termo geral da PA", r`a_n=a_1+(n-1)\,r`],
    ["Soma da PA", r`S_n=\dfrac{(a_1+a_n)\,n}{2}`],
    ["Termo geral da PG", r`a_n=a_1\,q^{\,n-1}`],
    ["Soma da PG finita", r`S_n=\dfrac{a_1\,(q^{n}-1)}{q-1}`, "Com q ≠ 1."],
    ["Soma da PG infinita", r`S=\dfrac{a_1}{1-q}`, "Só quando |q| < 1."],
  ]],
  ["Porcentagem, juros e estatística", ["porcentagem-e-juros", "estatistica"], [
    ["Aumento ou desconto", r`V=V_0\,(1\pm i)`, "i é a taxa em decimal: 15% vira 0,15."],
    ["Juros simples", r`J=C\,i\,t,\qquad M=C\,(1+i\,t)`],
    ["Juros compostos", r`M=C\,(1+i)^{t}`],
    ["Média ponderada", r`\bar{x}=\dfrac{p_1x_1+p_2x_2+\dots+p_nx_n}{p_1+p_2+\dots+p_n}`],
    ["Variância e desvio padrão", r`\sigma^{2}=\dfrac{(x_1-\bar{x})^{2}+\dots+(x_n-\bar{x})^{2}}{n},\qquad \sigma=\sqrt{\sigma^{2}}`],
  ]],
  ["Combinatória e probabilidade", ["combinatoria-e-probabilidade", "contagem", "probabilidade"], [
    ["Permutação", r`P_n=n!`],
    ["Permutação com repetição", r`P_n^{a,b,\dots}=\dfrac{n!}{a!\,b!\cdots}`],
    ["Arranjo", r`A_{n,p}=\dfrac{n!}{(n-p)!}`],
    ["Combinação", r`C_{n,p}=\binom{n}{p}=\dfrac{n!}{p!\,(n-p)!}`],
    ["Permutação circular", r`(n-1)!`, undefined, "+"],
    ["Soluções de x₁ + … + xₖ = n", r`\binom{n+k-1}{k-1}`, "Com cada x inteiro e maior ou igual a zero.", "+"],
    ["Termo geral do binômio (a + b)ⁿ", r`T_{p+1}=\binom{n}{p}\,a^{\,n-p}\,b^{\,p}`, undefined, "+"],
    ["Probabilidade", r`P(A)=\dfrac{n(A)}{n(\Omega)}`, "Com todos os resultados igualmente prováveis."],
    ["Um ou outro", r`P(A\cup B)=P(A)+P(B)-P(A\cap B)`],
    ["Probabilidade condicional", r`P(A\mid B)=\dfrac{P(A\cap B)}{P(B)}`],
    ["Exatamente k sucessos em n tentativas", r`P=\binom{n}{k}\,p^{k}\,(1-p)^{n-k}`],
  ]],
  ["Matrizes, determinantes e sistemas", ["matrizes-determinantes-e-sistemas"], [
    ["Determinante 2 × 2", r`\begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc`],
    ["Produto e inversa", r`\det(AB)=\det A\cdot\det B,\qquad \det A^{-1}=\dfrac{1}{\det A}`],
    ["Múltiplo da matriz", r`\det(kA)=k^{n}\det A`, "A é quadrada, de ordem n."],
    ["Regra de Cramer", r`x_i=\dfrac{D_i}{D}`, "Quando D ≠ 0."],
    ["Inversa pela adjunta", r`A^{-1}=\dfrac{1}{\det A}\,\operatorname{adj}A`, undefined, "+"],
    ["Determinante de Vandermonde", r`\begin{vmatrix}1&1&1\\a&b&c\\a^{2}&b^{2}&c^{2}\end{vmatrix}=(b-a)(c-a)(c-b)`, undefined, "+"],
  ]],
  ["Números complexos", ["numeros-complexos", "polinomios-e-numeros-complexos"], [
    ["Módulo", r`z=a+bi,\qquad |z|=\sqrt{a^{2}+b^{2}},\qquad z\,\bar{z}=|z|^{2}`],
    ["Forma trigonométrica", r`z=|z|\,(\cos\theta+i\sen\theta)`],
    ["Potência (De Moivre)", r`z^{n}=|z|^{n}\,(\cos n\theta+i\sen n\theta)`],
    ["Raízes n-ésimas", r`w_k=\sqrt[n]{|z|}\left(\cos\dfrac{\theta+2k\pi}{n}+i\sen\dfrac{\theta+2k\pi}{n}\right)`, "k = 0, 1, …, n − 1.", "+"],
  ]],
  ["Polinômios", ["polinomios", "polinomios-e-numeros-complexos"], [
    ["Teorema do resto", r`P(x)=(x-a)\,Q(x)+P(a)`],
    ["Relações de Girard no 3º grau", r`\begin{gathered}ax^{3}+bx^{2}+cx+d=0\\[4pt]x_1+x_2+x_3=-\dfrac{b}{a}\\[4pt]x_1x_2+x_1x_3+x_2x_3=\dfrac{c}{a}\\[4pt]x_1x_2x_3=-\dfrac{d}{a}\end{gathered}`],
    ["Diferença e soma de cubos", r`a^{3}\pm b^{3}=(a\pm b)(a^{2}\mp ab+b^{2})`],
    ["Raízes racionais", r`x=\dfrac{p}{q}\ \Rightarrow\ p\mid a_0\ \text{ e }\ q\mid a_n`, "Coeficientes inteiros e fração irredutível.", "+"],
  ]],
  ["Trigonometria", ["trigonometria"], [
    ["Relação fundamental", r`\sen^{2}x+\cos^{2}x=1,\qquad \tg x=\dfrac{\sen x}{\cos x}`],
    ["Lei dos senos", r`\dfrac{a}{\sen\hat{A}}=\dfrac{b}{\sen\hat{B}}=\dfrac{c}{\sen\hat{C}}=2R`, "R é o raio da circunferência circunscrita."],
    ["Lei dos cossenos", r`a^{2}=b^{2}+c^{2}-2bc\cos\hat{A}`],
    ["Seno e cosseno da soma", r`\begin{gathered}\sen(a\pm b)=\sen a\cos b\pm\sen b\cos a\\\cos(a\pm b)=\cos a\cos b\mp\sen a\sen b\end{gathered}`],
    ["Arco duplo", r`\sen 2x=2\sen x\cos x,\qquad \cos 2x=\cos^{2}x-\sen^{2}x`],
    ["Tangente da soma", r`\tg(a\pm b)=\dfrac{\tg a\pm\tg b}{1\mp\tg a\,\tg b}`, undefined, "+"],
    ["Soma em produto", r`\begin{gathered}\sen p+\sen q=2\sen\dfrac{p+q}{2}\cos\dfrac{p-q}{2}\\[4pt]\cos p+\cos q=2\cos\dfrac{p+q}{2}\cos\dfrac{p-q}{2}\\[4pt]\cos p-\cos q=-2\sen\dfrac{p+q}{2}\sen\dfrac{p-q}{2}\end{gathered}`, undefined, "+"],
    ["Em função da tangente da metade", r`\sen x=\dfrac{2t}{1+t^{2}},\qquad \cos x=\dfrac{1-t^{2}}{1+t^{2}},\qquad t=\tg\dfrac{x}{2}`, undefined, "+"],
  ]],
  ["Geometria plana", ["geometria-plana"], [
    ["Pitágoras e relações no triângulo retângulo", r`a^{2}=b^{2}+c^{2},\qquad h^{2}=mn,\qquad b^{2}=am`, "a é a hipotenusa, h a altura até ela, m a projeção de b e n a de c."],
    ["Área do triângulo", r`S=\dfrac{b\,h}{2}=\dfrac{ab\sen\hat{C}}{2}`],
    ["Área pelos lados (Heron)", r`S=\sqrt{p(p-a)(p-b)(p-c)}`, "p é a metade do perímetro."],
    ["Área pelos raios", r`S=p\,r=\dfrac{abc}{4R}`, "r é o raio da inscrita e R o da circunscrita.", "+"],
    ["Triângulo equilátero", r`h=\dfrac{\ell\sqrt{3}}{2},\qquad S=\dfrac{\ell^{2}\sqrt{3}}{4}`],
    ["Trapézio e losango", r`S=\dfrac{(B+b)\,h}{2},\qquad S=\dfrac{D\,d}{2}`],
    ["Círculo e setor", r`C=2\pi r,\qquad S=\pi r^{2},\qquad S_{\text{setor}}=\dfrac{\theta r^{2}}{2}`, "θ em radianos."],
    ["Ângulos do polígono convexo", r`S_i=180^\circ\,(n-2),\qquad d=\dfrac{n(n-3)}{2}`, "d é o número de diagonais."],
    ["Potência de ponto", r`PA\cdot PB=PC\cdot PD=PT^{2}`, "P fora do círculo, com duas secantes e uma tangente em T.", "+"],
    ["Bissetriz interna", r`\dfrac{AB}{BD}=\dfrac{AC}{CD}`, "AD é bissetriz do ângulo A.", "+"],
    ["Relação de Stewart", r`b^{2}m+c^{2}n=a\,(d^{2}+mn)`, "A ceviana d divide o lado a em m, junto de c, e n, junto de b.", "+"],
    ["Quadrilátero inscrito (Ptolomeu)", r`AC\cdot BD=AB\cdot CD+BC\cdot AD`, undefined, "+"],
  ]],
  ["Geometria espacial", ["geometria-espacial"], [
    ["Prisma e cilindro", r`V=A_b\,h,\qquad V=\pi r^{2}h,\qquad A_{\text{lat}}=2\pi rh`],
    ["Pirâmide e cone", r`V=\dfrac{A_b\,h}{3},\qquad V=\dfrac{\pi r^{2}h}{3},\qquad A_{\text{lat}}=\pi r g`, "Área lateral do cone, com g geratriz."],
    ["Esfera", r`V=\dfrac{4}{3}\pi R^{3},\qquad A=4\pi R^{2}`],
    ["Diagonal do paralelepípedo e do cubo", r`D=\sqrt{a^{2}+b^{2}+c^{2}},\qquad D=a\sqrt{3}`],
    ["Relação de Euler", r`V-A+F=2`, "Vértices, arestas e faces de um poliedro convexo."],
    ["Tronco de pirâmide", r`V=\dfrac{h}{3}\left(B+\sqrt{B\,b}+b\right)`, "B e b são as áreas das bases.", "+"],
    ["Tetraedro regular", r`h=\dfrac{a\sqrt{6}}{3},\qquad V=\dfrac{a^{3}\sqrt{2}}{12}`, undefined, "+"],
  ]],
  ["Geometria analítica", ["geometria-analitica", "geometria-analitica-no-espaco"], [
    ["Distância e ponto médio", r`d=\sqrt{(x_2-x_1)^{2}+(y_2-y_1)^{2}},\qquad M=\left(\dfrac{x_1+x_2}{2},\dfrac{y_1+y_2}{2}\right)`],
    ["Reta", r`m=\dfrac{y_2-y_1}{x_2-x_1},\qquad y-y_0=m\,(x-x_0)`],
    ["Retas paralelas e perpendiculares", r`m_1=m_2,\qquad m_1\,m_2=-1`],
    ["Distância de ponto a reta", r`d=\dfrac{|ax_0+by_0+c|}{\sqrt{a^{2}+b^{2}}}`],
    ["Área do triângulo", r`S=\dfrac{1}{2}\left|\begin{vmatrix}x_1&y_1&1\\x_2&y_2&1\\x_3&y_3&1\end{vmatrix}\right|`],
    ["Circunferência", r`(x-x_0)^{2}+(y-y_0)^{2}=r^{2}`],
    ["Elipse", r`\dfrac{x^{2}}{a^{2}}+\dfrac{y^{2}}{b^{2}}=1,\qquad a^{2}=b^{2}+c^{2},\qquad e=\dfrac{c}{a}`, "Focos no eixo x.", "+"],
    ["Hipérbole", r`\dfrac{x^{2}}{a^{2}}-\dfrac{y^{2}}{b^{2}}=1,\qquad c^{2}=a^{2}+b^{2},\qquad y=\pm\dfrac{b}{a}x`, "Focos no eixo x; a última é a das assíntotas.", "+"],
    ["Parábola", r`y^{2}=4cx`, "Foco em (c, 0) e diretriz x = −c.", "+"],
  ]],
  ["Limites, derivadas e integrais", ["limites-derivadas-e-integrais"], [
    ["Limites fundamentais", r`\lim_{x\to0}\dfrac{\sen x}{x}=1,\qquad \lim_{x\to\infty}\left(1+\dfrac{1}{x}\right)^{x}=e`, undefined, "+"],
    ["Derivadas", r`(x^{n})'=n\,x^{n-1},\quad (\sen x)'=\cos x,\quad (\cos x)'=-\sen x,\quad (e^{x})'=e^{x},\quad (\ln x)'=\dfrac{1}{x}`, undefined, "+"],
    ["Produto, quociente e composta", r`(uv)'=u'v+uv',\qquad \left(\dfrac{u}{v}\right)'=\dfrac{u'v-uv'}{v^{2}},\qquad [f(g(x))]'=f'(g(x))\,g'(x)`, undefined, "+"],
    ["Integral da potência", r`\int x^{n}\,dx=\dfrac{x^{n+1}}{n+1}+C`, "Com n ≠ −1.", "+"],
  ]],
];

const fisica = [
  ["Cinemática", ["cinematica", "movimento", "mecanica"], [
    ["Velocidade e aceleração médias", r`v_m=\dfrac{\Delta s}{\Delta t},\qquad a_m=\dfrac{\Delta v}{\Delta t}`],
    ["Movimento uniformemente variado", r`s=s_0+v_0t+\dfrac{at^{2}}{2},\qquad v=v_0+at`],
    ["Equação de Torricelli", r`v^{2}=v_0^{2}+2a\,\Delta s`],
    ["Lançamento oblíquo", r`A=\dfrac{v_0^{2}\sen 2\theta}{g},\qquad H=\dfrac{v_0^{2}\sen^{2}\theta}{2g}`, "Alcance e altura máxima, saindo do chão e chegando no mesmo nível."],
    ["Movimento circular", r`v=\omega R,\qquad \omega=\dfrac{2\pi}{T}=2\pi f,\qquad a_c=\dfrac{v^{2}}{R}=\omega^{2}R`],
  ]],
  ["Dinâmica e estática", ["mecanica", "leis-de-newton", "estatica"], [
    ["Segunda lei de Newton", r`\vec{F}_R=m\,\vec{a}`],
    ["Peso, mola e atrito", r`P=mg,\qquad F=kx,\qquad f_c=\mu_c N,\qquad f_e\le\mu_e N`],
    ["Resultante centrípeta", r`F_c=\dfrac{mv^{2}}{R}`],
    ["Momento de uma força", r`M=F\,d`, "d é a distância do ponto à linha de ação da força."],
    ["Equilíbrio", r`\sum\vec{F}=\vec{0},\qquad \sum M=0`],
    ["Centro de massa", r`x_{CM}=\dfrac{m_1x_1+m_2x_2+\dots}{m_1+m_2+\dots}`, undefined, "+"],
  ]],
  ["Trabalho, energia e colisões", ["mecanica", "trabalho-e-energia", "impulso-e-colisoes", "trabalho-energia-e-colisoes"], [
    ["Trabalho e potência", r`\tau=F\,d\cos\theta,\qquad P=\dfrac{\tau}{\Delta t}=F\,v`, "F v vale para força na direção da velocidade."],
    ["Energias", r`E_c=\dfrac{mv^{2}}{2},\qquad E_{pg}=mgh,\qquad E_{pe}=\dfrac{kx^{2}}{2}`],
    ["Teorema da energia cinética", r`\tau_R=\Delta E_c`],
    ["Impulso e quantidade de movimento", r`\vec{Q}=m\vec{v},\qquad \vec{I}=\vec{F}\,\Delta t=\Delta\vec{Q}`],
    ["Conservação na colisão", r`m_1v_1+m_2v_2=m_1v_1'+m_2v_2'`],
    ["Coeficiente de restituição", r`e=\dfrac{|v_2'-v_1'|}{|v_1-v_2|}`, "1 na colisão elástica e 0 quando os corpos seguem juntos."],
  ]],
  ["Gravitação", ["gravitacao", "gravitacao-e-fisica-moderna", "mecanica"], [
    ["Lei da gravitação", r`F=\dfrac{G\,M\,m}{r^{2}},\qquad g=\dfrac{G\,M}{r^{2}}`],
    ["Terceira lei de Kepler", r`\dfrac{T^{2}}{r^{3}}=\dfrac{4\pi^{2}}{G\,M}`],
    ["Velocidade em órbita circular", r`v=\sqrt{\dfrac{GM}{r}}`],
    ["Energia e escape", r`E_p=-\dfrac{GMm}{r},\qquad v_e=\sqrt{\dfrac{2GM}{R}}`, "Energia zero no infinito.", "+"],
  ]],
  ["Hidrostática", ["hidrostatica"], [
    ["Densidade e pressão", r`d=\dfrac{m}{V},\qquad p=\dfrac{F}{A}`],
    ["Pressão numa profundidade (Stevin)", r`p=p_0+dgh`],
    ["Prensa hidráulica (Pascal)", r`\dfrac{F_1}{A_1}=\dfrac{F_2}{A_2}`],
    ["Empuxo (Arquimedes)", r`E=d_{\text{líq}}\,V_{\text{sub}}\,g`],
    ["Vazão e Bernoulli", r`A_1v_1=A_2v_2,\qquad p+dgh+\dfrac{dv^{2}}{2}=\text{constante}`, "Líquido ideal em regime permanente.", "+"],
  ]],
  ["Termologia", ["termologia", "calor-e-termodinamica"], [
    ["Escalas de temperatura", r`\dfrac{C}{5}=\dfrac{F-32}{9},\qquad K=C+273`],
    ["Dilatação", r`\Delta L=L_0\,\alpha\,\Delta T,\qquad \Delta V=V_0\,\gamma\,\Delta T,\qquad \gamma=3\alpha`],
    ["Calor sensível e latente", r`Q=mc\,\Delta T,\qquad Q=mL`],
    ["Condução de calor (Fourier)", r`\Phi=\dfrac{k\,A\,\Delta T}{L}`],
    ["Gás ideal", r`pV=nRT,\qquad \dfrac{p_1V_1}{T_1}=\dfrac{p_2V_2}{T_2}`, "T em kelvin; a segunda, com n constante."],
    ["Primeira lei da termodinâmica", r`\Delta U=Q-\tau`, "τ é o trabalho feito pelo gás."],
    ["Rendimento e ciclo de Carnot", r`\eta=\dfrac{\tau}{Q_q}=1-\dfrac{Q_f}{Q_q},\qquad \eta_{\text{Carnot}}=1-\dfrac{T_f}{T_q}`],
    ["Gás monoatômico", r`U=\dfrac{3}{2}nRT`, undefined, "+"],
    ["Mayer e adiabática", r`C_p-C_v=R,\qquad pV^{\gamma}=\text{constante},\qquad \gamma=\dfrac{C_p}{C_v}`, "Capacidades por mol; adiabática reversível.", "+"],
  ]],
  ["Oscilações e ondas", ["movimento-harmonico-simples", "ondulatoria", "mhs-e-ondas", "ondas", "ondas-e-som"], [
    ["Velocidade da onda", r`v=\lambda f`],
    ["Massa-mola e pêndulo", r`T=2\pi\sqrt{\dfrac{m}{k}},\qquad T=2\pi\sqrt{\dfrac{L}{g}}`, "Pêndulo com oscilações pequenas."],
    ["Movimento harmônico simples", r`x=A\cos(\omega t+\varphi),\qquad v_{\text{máx}}=\omega A,\qquad a=-\omega^{2}x`, undefined, "+"],
    ["Onda na corda (Taylor)", r`v=\sqrt{\dfrac{F}{\mu}},\qquad \mu=\dfrac{m}{L}`],
    ["Corda e tubo aberto", r`f_n=\dfrac{n\,v}{2L}`, "n = 1, 2, 3…"],
    ["Tubo fechado numa ponta", r`f_n=\dfrac{n\,v}{4L}`, "Só n ímpar: 1, 3, 5…"],
    ["Efeito Doppler", r`f'=f\,\dfrac{v\pm v_o}{v\mp v_f}`, "Os sinais de cima são para quem se aproxima; os de baixo, para quem se afasta."],
    ["Nível sonoro", r`\beta=10\log\dfrac{I}{I_0}`, "Em decibéis, com I₀ = 10⁻¹² W/m².", "+"],
  ]],
  ["Óptica", ["optica", "optica-fisica"], [
    ["Índice de refração", r`n=\dfrac{c}{v}`],
    ["Lei de Snell", r`n_1\sen\theta_1=n_2\sen\theta_2`],
    ["Ângulo limite", r`\sen L=\dfrac{n_{\text{menor}}}{n_{\text{maior}}}`],
    ["Equação de Gauss", r`\dfrac{1}{f}=\dfrac{1}{p}+\dfrac{1}{p'},\qquad A=\dfrac{i}{o}=-\dfrac{p'}{p}`, "Espelhos e lentes; p′ negativo é imagem virtual."],
    ["Espelho esférico", r`f=\dfrac{R}{2}`],
    ["Vergência da lente", r`V=\dfrac{1}{f}`, "Em dioptrias, com f em metros."],
    ["Fabricantes de lentes", r`\dfrac{1}{f}=\left(\dfrac{n_{\text{lente}}}{n_{\text{meio}}}-1\right)\left(\dfrac{1}{R_1}+\dfrac{1}{R_2}\right)`, "R positivo na face convexa e negativo na côncava.", "+"],
    ["Fenda dupla (Young)", r`\Delta y=\dfrac{\lambda\,D}{d}`, "Distância entre franjas claras vizinhas.", "+"],
  ]],
  ["Eletrostática", ["eletrostatica", "eletricidade"], [
    ["Lei de Coulomb", r`F=\dfrac{k\,|Q\,q|}{d^{2}}`],
    ["Campo e potencial de uma carga", r`E=\dfrac{k\,|Q|}{d^{2}},\qquad V=\dfrac{k\,Q}{d}`],
    ["Força e campo", r`\vec{F}=q\,\vec{E}`],
    ["Trabalho e campo uniforme", r`\tau_{AB}=q\,(V_A-V_B),\qquad U=E\,d`],
    ["Capacitor", r`C=\dfrac{Q}{U},\qquad E=\dfrac{QU}{2}=\dfrac{CU^{2}}{2}`, "E é a energia guardada."],
    ["Capacitor plano", r`C=\dfrac{\varepsilon A}{d}`, undefined, "+"],
    ["Lei de Gauss", r`\Phi=\dfrac{Q_{\text{int}}}{\varepsilon_0}`, undefined, "+"],
  ]],
  ["Eletrodinâmica", ["eletrodinamica", "eletricidade", "eletrodinamica-e-magnetismo"], [
    ["Corrente e leis de Ohm", r`i=\dfrac{\Delta Q}{\Delta t},\qquad U=R\,i,\qquad R=\dfrac{\rho L}{A}`],
    ["Potência", r`P=U\,i=R\,i^{2}=\dfrac{U^{2}}{R}`],
    ["Associação de resistores", r`R_{\text{série}}=R_1+R_2+\dots,\qquad \dfrac{1}{R_{\text{par}}}=\dfrac{1}{R_1}+\dfrac{1}{R_2}+\dots`],
    ["Gerador e receptor", r`U=\varepsilon-r\,i,\qquad U=\varepsilon'+r'\,i`],
    ["Ponte de Wheatstone em equilíbrio", r`R_1R_3=R_2R_4`, "Resistores opostos."],
    ["Potência máxima do gerador", r`P_{\text{máx}}=\dfrac{\varepsilon^{2}}{4r}`, "Quando a resistência externa é igual a r.", "+"],
  ]],
  ["Eletromagnetismo", ["eletromagnetismo", "eletrodinamica-e-magnetismo", "magnetismo"], [
    ["Campo do fio reto e da espira", r`B=\dfrac{\mu_0\,i}{2\pi d},\qquad B=\dfrac{\mu_0\,i}{2R}`, "Fio longo; espira circular, no centro."],
    ["Campo do solenoide", r`B=\dfrac{\mu_0\,N\,i}{L}`],
    ["Força sobre carga e sobre fio", r`F=|q|\,v\,B\sen\theta,\qquad F=B\,i\,L\sen\theta`],
    ["Raio da órbita da carga", r`R=\dfrac{mv}{|q|B}`, "Velocidade perpendicular ao campo."],
    ["Fluxo e lei de Faraday", r`\Phi=B\,A\cos\theta,\qquad \varepsilon=-\dfrac{\Delta\Phi}{\Delta t}`],
    ["Transformador ideal", r`\dfrac{U_1}{U_2}=\dfrac{N_1}{N_2}=\dfrac{i_2}{i_1}`],
    ["Barra que corta o campo", r`\varepsilon=B\,L\,v`, "Barra, velocidade e campo perpendiculares entre si.", "+"],
  ]],
  ["Física moderna", ["fisica-moderna", "gravitacao-e-fisica-moderna"], [
    ["Energia do fóton", r`E=hf=\dfrac{hc}{\lambda}`],
    ["Efeito fotoelétrico", r`E_{c,\text{máx}}=hf-W`, "W é a função trabalho do metal."],
    ["Massa e energia", r`E=mc^{2}`],
    ["Onda de matéria (De Broglie)", r`\lambda=\dfrac{h}{mv}`, "Com v bem menor que c.", "+"],
    ["Átomo de Bohr (hidrogênio)", r`E_n=-\dfrac{13{,}6\ \text{eV}}{n^{2}}`, undefined, "+"],
    ["Relatividade restrita", r`\gamma=\dfrac{1}{\sqrt{1-v^{2}/c^{2}}},\qquad \Delta t=\gamma\,\Delta t_0,\qquad L=\dfrac{L_0}{\gamma}`, undefined, "+"],
  ]],
];

const quimica = [
  ["Mol e gases", ["estequiometria", "gases", "estequiometria-e-gases"], [
    ["Quantidade de matéria", r`n=\dfrac{m}{M}=\dfrac{N}{N_A},\qquad N_A\approx 6{,}02\cdot10^{23}\ \text{mol}^{-1}`],
    ["Gás ideal", r`PV=nRT`, "R = 0,082 atm·L/(mol·K) = 8,31 J/(mol·K)."],
    ["Pressão parcial (Dalton)", r`P_A=x_A\,P_{\text{total}},\qquad x_A=\dfrac{n_A}{n_{\text{total}}}`],
    ["Densidade do gás", r`d=\dfrac{PM}{RT}`],
    ["Efusão (Graham)", r`\dfrac{v_1}{v_2}=\sqrt{\dfrac{M_2}{M_1}}`, undefined, "+"],
    ["Van der Waals", r`\left(P+\dfrac{an^{2}}{V^{2}}\right)(V-nb)=nRT`, undefined, "+"],
  ]],
  ["Soluções", ["solucoes-e-propriedades-coligativas", "solucoes", "titulometria"], [
    ["Concentração comum e em mol/L", r`C=\dfrac{m}{V},\qquad \mathcal{M}=\dfrac{n}{V}=\dfrac{m}{M\,V}`, "V em litros."],
    ["Título e densidade", r`\tau=\dfrac{m_{\text{soluto}}}{m_{\text{solução}}},\qquad C=1000\,d\,\tau`, "C em g/L e d em g/mL."],
    ["Diluição", r`\mathcal{M}_1V_1=\mathcal{M}_2V_2`],
    ["Molalidade", r`W=\dfrac{n_{\text{soluto}}}{m_{\text{solvente}}}`, "Massa do solvente em kg.", "+"],
    ["Ebulição e congelamento", r`\Delta T_e=K_e\,W\,i,\qquad \Delta T_c=K_c\,W\,i`, undefined, "+"],
    ["Pressão osmótica", r`\pi=\mathcal{M}\,R\,T\,i`, undefined, "+"],
    ["Fator de Van’t Hoff", r`i=1+\alpha\,(q-1)`, "q é o número de íons por fórmula e α o grau de ionização.", "+"],
  ]],
  ["Termoquímica", ["termoquimica", "termoquimica-e-cinetica"], [
    ["Entalpia de reação", r`\Delta H=\sum H_{\text{produtos}}-\sum H_{\text{reagentes}}`, "Com as entalpias de formação."],
    ["Pelas energias de ligação", r`\Delta H=\sum E_{\text{rompidas}}-\sum E_{\text{formadas}}`],
    ["Lei de Hess", r`\Delta H=\Delta H_1+\Delta H_2+\dots`],
    ["Energia livre de Gibbs", r`\Delta G=\Delta H-T\,\Delta S`, "Espontânea quando ΔG < 0, com T e P constantes.", "+"],
    ["Gibbs e equilíbrio", r`\Delta G^{\circ}=-RT\ln K`, undefined, "+"],
  ]],
  ["Cinética", ["cinetica", "cinetica-e-equilibrio", "termoquimica-e-cinetica", "velocidade-e-equilibrio"], [
    ["Velocidade média", r`v_m=\dfrac{|\Delta[\,\cdot\,]|}{\Delta t}`],
    ["Lei da velocidade", r`v=k\,[A]^{x}\,[B]^{y}`, "Os expoentes vêm do experimento ou da etapa lenta."],
    ["Primeira ordem", r`[A]=[A]_0\,e^{-kt},\qquad t_{1/2}=\dfrac{\ln2}{k}`, undefined, "+"],
    ["Arrhenius", r`k=A\,e^{-E_a/RT}`, undefined, "+"],
  ]],
  ["Equilíbrio químico e iônico", ["equilibrio-quimico-e-ionico", "cinetica-e-equilibrio", "equilibrio-quimico", "velocidade-e-equilibrio"], [
    ["Constante de equilíbrio", r`aA+bB\rightleftharpoons cC+dD,\qquad K_c=\dfrac{[C]^{c}\,[D]^{d}}{[A]^{a}\,[B]^{b}}`],
    ["pH e pOH", r`\text{pH}=-\log[\text{H}^{+}],\qquad \text{pH}+\text{pOH}=14`, "A soma vale 14 a 25 °C."],
    ["Produto iônico da água", r`K_w=[\text{H}^{+}][\text{OH}^{-}]=10^{-14}`, "A 25 °C."],
    ["Kp e Kc", r`K_p=K_c\,(RT)^{\Delta n}`, "Δn conta só os gases.", "+"],
    ["Diluição de Ostwald", r`K=\dfrac{\alpha^{2}\mathcal{M}}{1-\alpha}`, undefined, "+"],
    ["Solução-tampão", r`\text{pH}=\text{p}K_a+\log\dfrac{[\text{base}]}{[\text{ácido}]}`, undefined, "+"],
    ["Produto de solubilidade", r`K_{ps}=[\text{C}^{y+}]^{x}\,[\text{A}^{x-}]^{y}`, "Para o sal CₓAᵧ.", "+"],
  ]],
  ["Eletroquímica", ["eletroquimica"], [
    ["Tensão da pilha", r`\Delta E^{\circ}=E^{\circ}_{\text{red, cátodo}}-E^{\circ}_{\text{red, ânodo}}`],
    ["Carga na eletrólise", r`Q=i\,t,\qquad n_{e^-}=\dfrac{Q}{F},\qquad F\approx96\,500\ \text{C/mol}`],
    ["Equação de Nernst", r`E=E^{\circ}-\dfrac{0{,}059}{n}\log Q`, "A 25 °C, em volts.", "+"],
    ["Gibbs e tensão", r`\Delta G^{\circ}=-nF\,\Delta E^{\circ}`, undefined, "+"],
  ]],
  ["Radioatividade", ["radioatividade"], [
    ["Emissões alfa e beta", r`{}^{A}_{Z}X\to{}^{4}_{2}\alpha+{}^{A-4}_{Z-2}Y,\qquad {}^{A}_{Z}X\to{}^{\ \ 0}_{-1}\beta+{}^{\ \ A}_{Z+1}Y`],
    ["Meia-vida", r`m=\dfrac{m_0}{2^{x}},\qquad x=\dfrac{t}{t_{1/2}}`],
    ["Constante de decaimento", r`N=N_0\,e^{-\lambda t},\qquad t_{1/2}=\dfrac{\ln2}{\lambda}`, undefined, "+"],
  ]],
];

const partes = { matematica, fisica, quimica };
const avancadas = new Set(["ita", "militares"]);
const ancora = (materia, titulo) => `${materia}-${titulo.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z]+/g, "-")}`;

// o que serve a uma carta: só temas que ela tem, com os tópicos correspondentes
export function formulasDe(carta) {
  return Object.entries(partes).map(([slug, temas]) => {
    const materia = carta.materias.find((m) => m.slug === slug);
    if (!materia) return null;
    const topicos = carta.topicos(slug);
    return {
      slug,
      nome: materia.nome,
      temas: temas.map(([titulo, slugs, formulas]) => ({
        id: ancora(slug, titulo),
        titulo,
        topicos: topicos.filter((t) => slugs.includes(t.slug)),
        formulas: formulas.filter(([, , , nivel]) => !nivel || avancadas.has(carta.id)).map(([nome, tex, obs]) => ({ nome, tex, obs })),
      })).filter((t) => t.topicos.length && t.formulas.length),
    };
  }).filter(Boolean);
}

export const temasDoTopico = (carta, materia, topico) =>
  (formulasDe(carta).find((m) => m.slug === materia)?.temas ?? []).filter((t) => t.topicos.some((x) => x.slug === topico));

export function descricaoDasFormulas(carta, slug) {
  const m = formulasDe(carta).find((x) => x.slug === slug);
  return m ? { title: `Fórmulas de ${m.nome}`, description: `Fórmulas de ${m.nome} da carta ${carta.nome}: ${m.temas.map((t) => t.titulo).join(", ")}.` } : {};
}
