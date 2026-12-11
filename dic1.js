/* ===== Ampliación 10 dic: Biología (Tema 3 · La alimentación), Geografía (Creamos nuestro Estado), Tecnología (Digitalización vivienda) e Inglés (Unit 3) ===== */
(function(){
var B=SUBJECTS.bio, G=SUBJECTS.geo, T=SUBJECTS.tec, I=SUBJECTS.ing;

/* ---------- BIOLOGÍA · Unidad 03 · La alimentación y las dietas saludables ---------- */
if(B){
B.tema=`03. La alimentación. Dietas saludables`;
B.lessons.push(
 {id:'b18', title:`Alimentos y nutrientes: no es lo mismo`, mins:8, steps:[
  {t:'read', h:`Piensa en tu desayuno`, body:`Esta mañana has comido algo: pan, leche, fruta…

Eso que **eliges y te comes** son **alimentos**.

Dentro de cada alimento hay piezas muy pequeñas que usan tus células. Esas piezas son los **nutrientes**.

[[idea:Alimento = lo que pones en el plato. Nutriente = lo que llega a tus células.]]`},
  {t:'read', h:`Alimentación y nutrición`, body:`<div class="tblwrap"><table class="tbl"><tr><th>Alimentación</th><th>Nutrición</th></tr><tr><td>**Consciente y voluntaria**: tú decides</td><td>**Inconsciente e involuntaria**: pasa sola</td></tr><tr><td>Elegir y comer alimentos</td><td>Ocurre **en las células**</td></tr></table></div>

La nutrición no puede existir sin la alimentación.

[[ok:Ancla: alimentación = el supermercado (tú eliges). Nutrición = la fábrica de dentro (trabaja sola).]]`},
  {t:'quiz', q:`Elegir un bocadillo en la cafetería es…`, opts:[`Alimentación`,`Nutrición`], a:0, why:`Lo decides tú, a propósito. Eso es alimentación.`},
  {t:'read', h:`Los nutrientes`, body:`Los nutrientes son las **biomoléculas** de los alimentos.

- **Inorgánicos**: agua y sales minerales.
- **Orgánicos**: glúcidos, lípidos, proteínas y vitaminas.

Los alimentos se convierten en nutrientes gracias a la **digestión**.

${say(`Dilo en voz alta: la digestión convierte alimentos en nutrientes.`)}`},
  {t:'read', h:`Tres trabajos de los nutrientes`, body:`<div class="levels"><div class="level"><b>1</b><span>**Energéticos**: dan **energía**. Glúcidos y grasas.</span></div><div class="level"><b>2</b><span>**Estructurales**: **construyen y reparan** tejidos. Proteínas, sales minerales sólidas y algunos lípidos.</span></div><div class="level"><b>3</b><span>**Reguladores**: hacen que el cuerpo **funcione bien**. Vitaminas y sales minerales solubles.</span></div></div>

[[ok:Ancla: energéticos = gasolina; estructurales = ladrillos; reguladores = mecánico.]]`},
  {t:'quiz', q:`Las proteínas son nutrientes…`, opts:[`Estructurales`,`Energéticos`,`Reguladores`], a:0, why:`Las proteínas son los ladrillos: sirven para crecer y reparar tejidos.`},
  {t:'quiz', q:`Las vitaminas son nutrientes…`, opts:[`Energéticos`,`Reguladores`], a:1, why:`Las vitaminas son el mecánico: ayudan a que el cuerpo funcione bien.`},
  {t:'input', q:`¿Cómo se llama el proceso que convierte los alimentos en nutrientes?`, a:['digestión','digestion','ladigestión','ladigestion'], hint:`Ocurre en el aparato digestivo.`, why:`Es la digestión: rompe los alimentos en nutrientes que la célula puede usar.`}
 ]},
 {id:'b19', title:`La rueda de los alimentos: seis grupos`, mins:10, steps:[
  {t:'recall', h:`Repaso de 1 minuto`, qs:[[`¿Qué diferencia hay entre alimento y nutriente?`,`El alimento es lo que comes; el nutriente es la biomolécula que llega a las células`],[`Nombra los tres tipos de nutrientes según su función`,`Energéticos, estructurales y reguladores`]]},
  {t:'read', h:`Una rueda con colores`, body:`Los alimentos se clasifican por el **nutriente que más tienen**.

La **rueda de los alimentos** los reparte en **seis grupos**. Cada color indica su función:

<div class="levels"><div class="level"><b>🟡</b><span>**Amarillo**: función **energética**.</span></div><div class="level"><b>🔴</b><span>**Rojo**: función **estructural**.</span></div><div class="level"><b>🟢</b><span>**Verde**: función **reguladora**.</span></div></div>

En el centro: **beber agua** y hacer **ejercicio**.`},
  {t:'read', h:`Grupos I y II: amarillos (energía)`, body:`<div class="tblwrap"><table class="tbl"><tr><th>Grupo</th><th>Rico en</th><th>Ejemplos</th></tr><tr><td>**I**</td><td>**Glúcidos**</td><td>Pan, patatas, cereales (arroz, pasta)</td></tr><tr><td>**II**</td><td>**Lípidos**</td><td>Aceites, mantequilla, tocino</td></tr></table></div>

[[ok:Ancla: el Grupo I es la "panadería"; el Grupo II es la "aceitera".]]`},
  {t:'read', h:`Grupos III y IV: rojos (construir)`, body:`<div class="tblwrap"><table class="tbl"><tr><th>Grupo</th><th>Rico en</th><th>Ejemplos</th></tr><tr><td>**III**</td><td>**Proteínas**</td><td>Carne, pescado, huevos, **legumbres**, frutos secos</td></tr><tr><td>**IV**</td><td>**Proteínas**</td><td>Leche y derivados (yogur, queso)</td></tr></table></div>

[[warn:Las legumbres (lentejas, garbanzos, alubias) van en el Grupo III, con la carne y el pescado.]]`},
  {t:'read', h:`Grupos V y VI: verdes (regular)`, body:`<div class="tblwrap"><table class="tbl"><tr><th>Grupo</th><th>Rico en</th><th>Ejemplos</th></tr><tr><td>**V**</td><td>Vitaminas, sales minerales solubles y **fibra**</td><td>Verduras y hortalizas</td></tr><tr><td>**VI**</td><td>Vitaminas, sales minerales solubles y **fibra**</td><td>Frutas</td></tr></table></div>

${say(`Dilo en voz alta: cinco, verduras; seis, frutas.`)}`},
  {t:'quiz', q:`¿En qué grupo van los macarrones?`, opts:[`Grupo I`,`Grupo III`,`Grupo V`], a:0, why:`La pasta es un cereal: rica en glúcidos, Grupo I (amarillo).`},
  {t:'quiz', q:`¿En qué grupo van los garbanzos?`, opts:[`Grupo I`,`Grupo III`], a:1, why:`Son legumbres. Las legumbres van con la carne y el pescado: Grupo III.`},
  {t:'quiz', q:`¿En qué grupo va el yogur?`, opts:[`Grupo IV`,`Grupo II`], a:0, why:`Es un derivado de la leche: Grupo IV.`},
  {t:'order', h:`Ordena los grupos`, q:`Toca los alimentos en el orden de la rueda, del Grupo I al VI.`, items:[`Pan`,`Aceite`,`Pescado`,`Leche`,`Lechuga`,`Manzana`]}
 ]},
 {id:'b20', title:`La energía de los alimentos: calorías`, mins:8, steps:[
  {t:'recall', h:`Repaso de 1 minuto`, qs:[[`¿En qué grupo de la rueda van las lentejas?`,`Grupo III`],[`¿Qué color tienen los grupos energéticos?`,`Amarillo`]]},
  {t:'read', h:`La batería de tu cuerpo`, body:`Tu móvil necesita batería. Tus células también.

Los **nutrientes energéticos** guardan **energía** en sus enlaces químicos. Las células la sacan de ahí.

La energía se mide en **julios (J)**. En nutrición se usa la **caloría (cal)** o la **kilocaloría (kcal)**.

[[idea:1 kcal = 1000 cal.]]`},
  {t:'read', h:`Cuánta energía da cada gramo`, body:`<div class="tblwrap"><table class="tbl"><tr><th>1 gramo de…</th><th>Da</th></tr><tr><td>Glúcidos</td><td>**4 kcal**</td></tr><tr><td>Lípidos (grasas)</td><td>**9 kcal**</td></tr><tr><td>Proteínas</td><td>**4 kcal**</td></tr></table></div>

[[ok:Ancla: "4 – 9 – 4". Las grasas dan más del doble.]]`},
  {t:'quiz', q:`¿Qué da más energía: 1 g de grasa o 1 g de glúcidos?`, opts:[`1 g de grasa`,`1 g de glúcidos`], a:0, why:`La grasa da 9 kcal por gramo; los glúcidos, 4.`},
  {t:'example', h:`Ejemplo: 10 g de aceite`, intro:`El aceite es casi todo grasa. ¿Cuánta energía tiene?`, steps:[
   {why:`Mira la tabla: grasa = 9 kcal cada gramo.`, html:`1 g → 9 kcal`},
   {why:`Hay 10 gramos: multiplica.`, html:`10 × 9 = **90 kcal**`}
  ]},
  {t:'example', h:`Ahora tú: 20 g de azúcar`, intro:`El azúcar es todo glúcido. Hazlo en el cuaderno y luego destapa.`, steps:[
   {why:`Glúcidos = 4 kcal cada gramo.`, html:`1 g → 4 kcal`},
   {why:`Hay 20 gramos.`, html:`20 × 4 = **80 kcal**`}
  ]},
  {t:'read', h:`Otras unidades`, body:`<div class="tblwrap"><table class="tbl"><tr><td>1 J</td><td>= 0,24 cal</td></tr><tr><td>1 cal</td><td>= 4,18 J</td></tr><tr><td>1 kcal</td><td>= 1000 cal</td></tr></table></div>

No hace falta memorizar los decimales: tenlos a mano en la libreta.`}
 ]},
 {id:'b21', title:`TMB y VCT: cuánta energía necesitas`, mins:12, steps:[
  {t:'recall', h:`Repaso de 1 minuto`, qs:[[`¿Cuántas kcal da 1 g de grasa?`,`9 kcal`],[`¿Cuántas kcal da 1 g de proteína?`,`4 kcal`]]},
  {t:'read', h:`Un coche parado con el motor encendido`, body:`Aunque estés tumbada sin hacer nada, tu cuerpo gasta energía: respira, bombea sangre, mantiene la temperatura.

Ese gasto mínimo en reposo es la **tasa metabólica basal (TMB)**.

Depende del **peso**, la **talla**, la **edad**, el **sexo** y el **clima**.

[[idea:TMB = la energía mínima diaria para funcionar en reposo.]]`},
  {t:'read', h:`Cómo se mide la TMB`, body:`Para medirla, la persona debe estar:

- relajada y en completo reposo, pero **despierta**;
- en **ayunas de 12 horas**;
- a **20 °C**.`},
  {t:'read', h:`La fórmula de la TMB`, body:`Se calcula en **kcal**:

<div class="levels"><div class="level"><b>♀</b><span>Mujeres: (10 · **peso** kg) + (6,25 · **altura** cm) − (5 · **edad**) − **161**</span></div><div class="level"><b>♂</b><span>Hombres: (10 · **peso** kg) + (6,25 · **altura** cm) − (5 · **edad**) + **5**</span></div></div>

[[ok:Truco: haz cada paréntesis por separado con la calculadora y apúntalo. Al final, suma y resta.]]`},
  {t:'example', h:`Ejemplo: TMB de Ana (40 años, 60 kg, 165 cm)`, intro:`Una persona inventada. Mira cada paso.`, steps:[
   {why:`Primer paréntesis: 10 por el peso.`, html:`10 × 60 = **600**`},
   {why:`Segundo: 6,25 por la altura.`, html:`6,25 × 165 = **1031,25**`},
   {why:`Tercero: 5 por la edad.`, html:`5 × 40 = **200**`},
   {why:`Ahora junta: suma los dos primeros, resta el tercero y resta 161 (es mujer).`, html:`600 + 1031,25 − 200 − 161 = **1270,25 kcal**`}
  ]},
  {t:'example', h:`Ahora tú: TMB de Javier (30 años, 70 kg, 175 cm)`, intro:`Es hombre: al final se suma 5. Hazlo en el cuaderno y luego destapa.`, steps:[
   {why:`10 por el peso.`, html:`10 × 70 = **700**`},
   {why:`6,25 por la altura.`, html:`6,25 × 175 = **1093,75**`},
   {why:`5 por la edad.`, html:`5 × 30 = **150**`},
   {why:`Junta y suma 5.`, html:`700 + 1093,75 − 150 + 5 = **1648,75 kcal**`}
  ]},
  {t:'read', h:`El VCT: la TMB más el ejercicio`, body:`El **valor calórico total (VCT)** son las kcal diarias recomendadas según tu **TMB** y el **ejercicio** que haces a la semana.

**VCT = TMB × número de tu grupo**

<div class="tblwrap"><table class="tbl"><tr><th>Grupo</th><th>Ejercicio</th><th>Multiplica por</th></tr><tr><td>1</td><td>Poco o ninguno</td><td>1,2</td></tr><tr><td>2</td><td>Ligero (1-3 días/semana)</td><td>1,375</td></tr><tr><td>3</td><td>Moderado (3-5 días)</td><td>1,55</td></tr><tr><td>4</td><td>Fuerte (6-7 días)</td><td>1,725</td></tr><tr><td>5</td><td>Muy fuerte (entreno duro 2 veces al día)</td><td>1,9</td></tr></table></div>`},
  {t:'quiz', q:`¿Qué es siempre más grande?`, opts:[`El VCT`,`La TMB`], a:0, why:`El VCT es la TMB multiplicada por un número mayor que 1, así que siempre es más grande.`},
  {t:'example', h:`Ejemplo: VCT de Ana (grupo 2)`, intro:`Ana hace ejercicio ligero. Su TMB es 1270,25 kcal.`, steps:[
   {why:`Grupo 2: multiplica por 1,375.`, html:`1270,25 × 1,375 = **1746,6 kcal** (unas 1747)`},
   {why:`Si pasara al grupo 3, multiplica por 1,55.`, html:`1270,25 × 1,55 = **1968,9 kcal** (unas 1969)`},
   {why:`¿Cuántas kcal más podría tomar? Resta.`, html:`1969 − 1747 = **222 kcal** más`}
  ]},
  {t:'example', h:`Ahora tú: VCT de Javier (grupo 3)`, intro:`TMB de Javier: 1648,75 kcal. Hazlo en el cuaderno y luego destapa.`, steps:[
   {why:`Grupo 3: por 1,55.`, html:`1648,75 × 1,55 = **2555,6 kcal** (unas 2556)`},
   {why:`Grupo siguiente (4): por 1,725.`, html:`1648,75 × 1,725 = **2844,1 kcal** (unas 2844)`},
   {why:`Diferencia.`, html:`2844 − 2556 = **288 kcal** más`}
  ]},
  {t:'read', h:`Comer menos o más que el VCT`, body:`Según la presentación:

- Si alguien ingiere **menos** kcal de las que le corresponden, **puede perder peso**.
- Si ingiere **más**, **puede ganarlo**.

[[idea:La TMB es el mínimo: la ingesta diaria debe ser, como mínimo, la TMB.]]`}
 ]}
);

B.task={id:'btask5', title:`Ejercicios 2 y esquemas. La alimentación (ejercicios 1, 3, 6 y 7)`, due:`Domingo 13 de diciembre, 23:59`, instr:`Resuelve los ejercicios del PDF "EJERCICIOS" (Unidad 03): el 1 (gráficas de cuatro alimentos), el 3 (seis fotos de alimentos), el 6 (tu TMB) y el 7 (tu VCT). Sube fotos o PDF a la tarea "11.12.2026 Ejercicios2. Esquemas. La alimentación." de Classroom. La fecha se ha ampliado al domingo 13 de diciembre.`, steps:[
  {t:'read', h:`Qué se pide`, body:`La tarea **"Ejercicios2. Esquemas. La alimentación"** vence el **domingo 13 de diciembre, a las 23:59**. La fecha se ha ampliado: antes era el viernes 11.

<div class="levels"><div class="level"><b>1</b><span>Ejercicio **1**: cuatro gráficas. ¿Qué alimento es cada una y de qué grupo?</span></div><div class="level"><b>2</b><span>Ejercicio **3**: seis fotos. Grupo, nutrientes y su función.</span></div><div class="level"><b>3</b><span>Ejercicio **6**: calcula **tu TMB**.</span></div><div class="level"><b>4</b><span>Ejercicio **7**: preguntas sobre **tu VCT**.</span></div></div>

[[warn:El título ahora dice también **"Esquemas"**, pero Classroom no explica cuáles. Seguramente es el esquema de la unidad 03. Pregunta a la profesora o a un compañero y súbelo junto a los ejercicios.]]

[[warn:La tarea "Ejercicios1" (ejercicios 1 y 3) venció el miércoles 9 y aparece sin entregar. Son los mismos ejercicios 1 y 3: haz las dos tareas a la vez y súbelas.]]
[[ok:Antes, haz las lecciones b19 (rueda) y b21 (TMB y VCT).]]`},
  {t:'read', h:`Ejercicio 1: las gráficas`, body:`Para un menú escolar se estudiaron cuatro alimentos: **lentejas, pollo, arroz y cerezas**.

<div class="tblwrap"><table class="tbl"><tr><th>Gráfica</th><th>Lo que más tiene</th></tr><tr><td>A</td><td>86 g glúcidos, 7 g proteínas, 6 g agua</td></tr><tr><td>B</td><td>84 g agua, 13,5 g glúcidos, 1,5 g fibra</td></tr><tr><td>C</td><td>54 g glúcidos, 24 g proteínas, 12 g fibra, 9 g agua</td></tr><tr><td>D</td><td>72 g agua, 21 g proteínas, 6 g lípidos</td></tr></table></div>

[[ok:Pista: busca la barra más alta y pregúntate qué alimento es "casi todo eso".]]`},
  {t:'example', h:`Ejercicio 1 resuelto (para comprobar)`, intro:`Primero hazlo tú. Luego destapa cada gráfica.`, steps:[
   {why:`A: casi todo glúcidos, poca agua. Es un cereal seco.`, html:`A = **arroz** → **Grupo I** (rico en glúcidos, energético).`},
   {why:`B: casi todo agua, algo de azúcar y fibra. Es una fruta.`, html:`B = **cerezas** → **Grupo VI** (frutas, reguladoras).`},
   {why:`C: muchos glúcidos, bastantes proteínas y mucha fibra. Es una legumbre.`, html:`C = **lentejas** → **Grupo III** (legumbres, ricas en proteínas).`},
   {why:`D: agua, proteínas y algo de grasa, sin glúcidos. Es carne.`, html:`D = **pollo** → **Grupo III** (carne, rica en proteínas).`}
  ]},
  {t:'example', h:`Ejercicio 3 resuelto (para comprobar)`, intro:`Mira cada foto del PDF y responde (a) grupo y nutrientes y (b) función. Luego destapa.`, steps:[
   {why:`A: plátanos, fresas, manzanas, naranjas.`, html:`**Frutas** → Grupo **VI**. Vitaminas, sales minerales solubles y fibra. Función **reguladora**.`},
   {why:`B: pescados.`, html:`**Pescado** → Grupo **III**. Proteínas. Función **estructural** (crecer y reparar tejidos).`},
   {why:`C: lechuga, tomate, zanahoria.`, html:`**Verduras y hortalizas** → Grupo **V**. Vitaminas, sales minerales solubles y fibra. Función **reguladora**.`},
   {why:`D: arroz y pasta.`, html:`**Cereales** → Grupo **I**. Glúcidos. Función **energética**.`},
   {why:`E: alubias, lentejas, garbanzos.`, html:`**Legumbres** → Grupo **III**. Proteínas. Función **estructural**.`},
   {why:`F: quesos.`, html:`**Lácteos** → Grupo **IV**. Proteínas. Función **estructural**.`}
  ]},
  {t:'read', h:`Ejercicio 6: tu TMB`, body:`Necesitas **tu peso (kg)**, **tu altura (cm)** y **tu edad**. Usa la fórmula de **mujeres**:

(10 · peso) + (6,25 · altura) − (5 · edad) − 161

<div class="levels"><div class="level"><b>1</b><span>Calcula y apunta **cada paréntesis** con la calculadora.</span></div><div class="level"><b>2</b><span>Suma los dos primeros, resta el tercero y resta 161.</span></div><div class="level"><b>3</b><span>Escribe qué significa: la energía **mínima** que gasta tu cuerpo **en un día en reposo**.</span></div></div>

[[ok:Mira el ejemplo de Ana en la lección b21: es igual, con tus números.]]`},
  {t:'example', h:`Ejercicio 7: respuestas (para comprobar)`, intro:`Contesta en la libreta y luego destapa. En c, d, f y g usas tus datos.`, steps:[
   {why:`a) Definición.`, html:`El **VCT** es la ingesta de kcal diarias recomendada según la **TMB** y el **ejercicio** que se hace a la semana.`},
   {why:`b) Relación VCT-TMB.`, html:`**VCT = TMB × un número** que depende del ejercicio (de 1,2 a 1,9). El VCT es la TMB más la energía extra de la actividad física.`},
   {why:`c) Tu deporte.`, html:`Cuenta los **días por semana** que haces deporte (Educación Física incluida si quieres) y busca tu **grupo** en la tabla (1 a 5).`},
   {why:`d) Tu VCT.`, html:`Multiplica **tu TMB × el número de tu grupo**. Ejemplo con Ana: 1270,25 × 1,375 ≈ 1747 kcal.`},
   {why:`e) Menos o más.`, html:`Si ingiero **menos** kcal que mi VCT, **puedo perder peso**. Si ingiero **más**, **puedo ganarlo**.`},
   {why:`f) Grupo siguiente.`, html:`Multiplica **tu TMB × el número del grupo siguiente** al tuyo.`},
   {why:`g) Kcal extra.`, html:`**Resta**: VCT del apartado f − VCT del apartado d. Ejemplo con Ana: 1969 − 1747 = 222 kcal.`}
  ]},
  {t:'write', h:`Apunta tus cálculos`, q:`Escribe aquí tu TMB y tu VCT paso a paso. Se guarda y lo puedes copiar.`, hint:`Un paréntesis por línea. Redondea al final.`},
  {t:'read', h:`Antes de entregar`, body:`<div class="levels"><div class="level"><b>✔</b><span>Ejercicio 1: **cuatro alimentos** con su **grupo** y la razón.</span></div><div class="level"><b>✔</b><span>Ejercicio 3: **seis fotos**, cada una con grupo, nutrientes y función.</span></div><div class="level"><b>✔</b><span>Ejercicios 6 y 7: se ven **todas las operaciones**.</span></div><div class="level"><b>✔</b><span>Has añadido el **esquema** de la unidad (si es lo que pide la profesora).</span></div><div class="level"><b>✔</b><span>Has subido fotos a **Ejercicios2** (domingo 13, 23:59) y también a **Ejercicios1** (con retraso).</span></div></div>

[[warn:También aparece sin entregar "Actividad del azúcar" (vencía el 4 de diciembre). Pregunta a la profesora si aún se puede subir.]]`}
 ]};
}

/* ---------- GEOGRAFÍA · Creamos nuestro Estado ---------- */
if(G){
G.tema=`Tema 2 · Los Estados del Mundo · Proyecto "Creamos nuestro Estado"`;
G.lessons.push(
 {id:'g26', title:`Inventa un Estado con las piezas del Tema 2`, mins:10, steps:[
  {t:'recall', h:`Repaso de 1 minuto`, qs:[[`¿Cuáles son los tres componentes de un Estado?`,`Territorio, población y poder`],[`¿Qué diferencia hay entre monarquía y república?`,`En la monarquía el jefe del Estado es un rey; en la república, un presidente`]]},
  {t:'read', h:`Un país de mentira, con reglas de verdad`, body:`Vas a **inventar un Estado** con tu grupo.

Es inventado, pero debe usar **todo lo del Tema 2**: tipo de gobierno, religión, territorio, fronteras…

[[idea:Cada decisión de vuestro Estado = una palabra del Tema 2.]]`},
  {t:'read', h:`Las cuatro preguntas que lo definen`, body:`<div class="tblwrap"><table class="tbl"><tr><th>Pregunta</th><th>Opciones del tema</th></tr><tr><td>¿Quién es el jefe del Estado?</td><td>**Monarquía** o **república**</td></tr><tr><td>¿Quién manda y cómo?</td><td>**Democracia** o **dictadura**</td></tr><tr><td>¿Y la religión?</td><td>**Laico**, **confesional** o **teocracia**</td></tr><tr><td>¿Cómo se reparte el territorio?</td><td>**Centralizado** o **descentralizado**</td></tr></table></div>`},
  {t:'quiz', q:`Si en vuestro Estado los libros sagrados son la ley y gobiernan los religiosos, es…`, opts:[`Una teocracia`,`Un Estado laico`], a:0, why:`Teocracia: los libros sagrados son la ley y los religiosos gobiernan.`},
  {t:'quiz', q:`Si hay elecciones libres y separación de poderes, es…`, opts:[`Una democracia`,`Una dictadura`], a:0, why:`Participación ciudadana y separación de poderes son las marcas de la democracia.`},
  {t:'read', h:`Los símbolos`, body:`Todo Estado tiene **símbolos**: **bandera**, **himno**, **lema**, **moneda**, **capital**.

Pensad qué significa cada color de vuestra bandera. Así es más fácil explicarla en la exposición.

${say(`Dilo en voz alta: bandera, himno, lema y moneda.`)}`},
  {t:'read', h:`La constitución`, body:`La **constitución** es la ley más importante. En el documento os piden **cinco artículos** (y otros si queréis).

Un artículo es **una frase corta** con una regla. Por ejemplo:

- "Todas las personas son iguales ante la ley."
- "El Parlamento hace las leyes."

[[ok:Truco: el artículo 1 suele decir qué tipo de Estado es (democracia, monarquía o república).]]`}
 ]}
);

var oldG=G.task;
G.task={id:'gtask5', title:`Creamos nuestro Estado (proyecto en grupo + presentación)`, due:`Exposición la semana que viene (Classroom no da fecha)`, instr:`Con vuestro grupo, completad el documento "Estados imaginados" y pasadlo todo a una presentación digital bien maquetada para exponerla a la clase la semana que viene. Cuanto más completa la explicación, mejor nota.`, steps:[
  {t:'read', h:`Qué se pide`, body:`Tarea **"Creamos nuestro Estado"** (publicada hoy, 10 puntos). Es **en grupo**.

<div class="levels"><div class="level"><b>1</b><span>Completad el **documento "Estados imaginados"** (el PDF de la tarea).</span></div><div class="level"><b>2</b><span>Pasadlo todo a una **presentación digital**.</span></div><div class="level"><b>3</b><span>**Exponedla** a la clase **la semana que viene**.</span></div></div>

[[warn:La profesora pide que todo esté bien presentado y maquetado. Cuanto más completo, mejor nota.]]
[[ok:Antes, haz la lección g26.]]`},
  {t:'read', h:`Los apartados del documento`, body:`<div class="tblwrap"><table class="tbl"><tr><th>N.º</th><th>Apartado</th></tr><tr><td>1</td><td>**Nombre** del Estado</td></tr><tr><td>2</td><td>**Símbolos**: bandera, lema, himno, moneda…</td></tr><tr><td>3</td><td>**Características**: jefatura del Estado, régimen político, religión, organización territorial</td></tr><tr><td>4</td><td>**Constitución**: artículos 1 a 5 y otros</td></tr><tr><td>5</td><td>**Geografía física**: territorio, fronteras…</td></tr><tr><td>6</td><td>**Breve historia** (real o imaginaria)</td></tr></table></div>

Al final hay una **autoevaluación** de 4 sesiones (del 1 al 5).`},
  {t:'read', h:`Qué más quiere ver la profesora`, body:`Además del documento, podéis añadir:

- una **pequeña historia** del país (se pide **antes de empezar**);
- **elecciones**: si hay y cómo se elige a los gobernantes;
- **separación de poderes**;
- **fronteras** con otros países;
- **recursos naturales** y **atractivos**;
- **acuerdos y conflictos** con otros países, **organizaciones internacionales**, **ODS**.`},
  {t:'example', h:`Ejemplo inventado (para comprobar que lo entiendes, no para copiar)`, intro:`Mira cómo cada decisión usa una palabra del Tema 2.`, steps:[
   {why:`Nombre y símbolos.`, html:`**República de Verdemar**. Bandera verde y azul (bosques y mar). Lema: "Juntos cuidamos". Moneda: el **coral**.`},
   {why:`Características.`, html:`**República** (presidenta elegida), **democracia**, Estado **laico**, **descentralizado** en 4 regiones con competencias propias.`},
   {why:`Constitución.`, html:`Art. 1: Verdemar es una república democrática. Art. 2: hay separación de poderes. Art. 3: elecciones cada 4 años…`},
   {why:`Geografía e historia.`, html:`Isla con montañas y ríos; frontera **natural** (el mar). Se independizó hace 100 años.`}
  ]},
  {t:'write', h:`Vuestro Estado en una frase`, q:`Escribe el nombre de vuestro Estado y sus cuatro características (jefatura, régimen, religión, territorio).`, hint:`Ejemplo: "X es una monarquía democrática, aconfesional y centralizada."`},
  {t:'read', h:`Antes de exponer`, body:`<div class="levels"><div class="level"><b>✔</b><span>Están los **6 apartados** del documento.</span></div><div class="level"><b>✔</b><span>Cada característica usa **una palabra del Tema 2**.</span></div><div class="level"><b>✔</b><span>La presentación tiene **poco texto** y **imágenes** (bandera, mapa).</span></div><div class="level"><b>✔</b><span>Cada miembro sabe **qué parte explica**.</span></div><div class="level"><b>✔</b><span>Habéis **ensayado** una vez en voz alta.</span></div></div>`},
  {t:'read', h:`Siguen sin entregar en Classroom`, body:`Aparecen **sin entregar** y sin fecha: **"Tarea 1. Tema 2"** (comentario de noticias) y **"Los Estados del Mundo. Presentación"**. La **"Actividad 1. Resumen del tema"** vencía el 13 de noviembre.

Pregunta a la profesora si todavía cuentan. Debajo tienes las guías tal como estaban.`}
 ].concat(oldG&&oldG.steps?oldG.steps:[])};
}

/* ---------- TECNOLOGÍA · Digitalización de la vivienda ---------- */
if(T){
T.tema=`La cuestión energética · Vivienda: digitalización de la planta`;
T.lessons.push(
 {id:'tp2', title:`Del croquis a mano al plano digital`, mins:8, steps:[
  {t:'recall', h:`Repaso de 1 minuto`, qs:[[`¿Qué zonas tenía que tener el apartamento del croquis?`,`Recibidor, sala de estar, cocina, zona de estudio en el salón, dormitorio y baño`],[`¿Qué es la escala?`,`La relación entre lo dibujado y lo real (por ejemplo, 1 cm = 50 cm)`]]},
  {t:'read', h:`Tu croquis, ahora en el ordenador`, body:`Ya hicisteis la planta **a mano**. Ahora toca pasarla a un **programa de diseño**.

El profesor propone **Home by Me** (home.by.me/es), gratis, para dibujar la casa en **3D**.

[[idea:Digitalizar = copiar tu croquis con las mismas medidas, pero en el ordenador.]]`},
  {t:'read', h:`Medidas reales, no centímetros del papel`, body:`En el programa se trabaja con **medidas reales**.

Usa tu escala para pasar del papel a la realidad. Si usaste 1 cm = 50 cm:

<div class="tblwrap"><table class="tbl"><tr><th>En el papel</th><th>En la realidad</th></tr><tr><td>2 cm</td><td>1 m</td></tr><tr><td>8 cm</td><td>4 m</td></tr><tr><td>12 cm</td><td>6 m</td></tr></table></div>`},
  {t:'example', h:`Ejemplo: una pared de 7 cm en el croquis`, intro:`Escala 1 cm = 50 cm.`, steps:[
   {why:`Cada centímetro del papel son 50 cm reales.`, html:`7 × 50 = 350 cm`},
   {why:`Pásalo a metros: divide entre 100.`, html:`350 cm = **3,5 m**`}
  ]},
  {t:'example', h:`Ahora tú: una pared de 10 cm en el croquis`, intro:`Misma escala. Hazlo en el cuaderno y luego destapa.`, steps:[
   {why:`Multiplica por 50.`, html:`10 × 50 = 500 cm`},
   {why:`Divide entre 100.`, html:`500 cm = **5 m**`}
  ]},
  {t:'quiz', q:`¿Qué se valora en esta tarea?`, opts:[`Ser fiel y preciso al croquis y usar bien las apps`,`Que la casa sea lo más grande posible`], a:0, why:`El profesor valora la fidelidad y precisión a los conceptos y el buen uso de las apps.`}
 ]}
);
T.task={id:'ttask3', title:`Digitalización vivienda (por parejas)`, due:`Sin fecha en Classroom`, instr:`Por parejas, digitalizad la planta que hicisteis a mano en el primer trimestre y añadid perspectivas sugerentes de la vivienda que expliquen sus ideas. Programa propuesto: Home by Me (home.by.me/es).`, steps:[
  {t:'read', h:`Qué se pide`, body:`Tarea **"Digitalización vivienda. Trabajo por parejas"** (2 de diciembre, 10 puntos). No tiene fecha en Classroom.

<div class="levels"><div class="level"><b>1</b><span>**Digitalizad la planta** que hicisteis a mano.</span></div><div class="level"><b>2</b><span>Añadid **perspectivas sugerentes** (vistas en 3D) que **expliquen las ideas** de la vivienda.</span></div><div class="level"><b>3</b><span>Entregad en Classroom.</span></div></div>

[[ok:Antes, haz la lección tp2.]]`},
  {t:'read', h:`Cómo se valora`, body:`- Ser **fiel y preciso** al croquis y a los conceptos.
- **Buscar y usar** las apps que mejor resultado den.

Mide los criterios 6.1 (usar dispositivos digitales de forma eficiente y segura) y 6.2 (crear contenidos digitales y respetar los derechos de autor).`},
  {t:'example', h:`Plan de trabajo con tu pareja (para comprobar)`, intro:`Decidid cada paso y luego destapad para comparar.`, steps:[
   {why:`Primero, las medidas.`, html:`Con vuestra escala, pasad a **metros reales** cada pared del croquis y apuntadlas.`},
   {why:`Después, el esqueleto.`, html:`En el programa, dibujad **las paredes** con esas medidas y repartid las **seis zonas**.`},
   {why:`Luego, puertas, ventanas y muebles.`, html:`Colocadlos **en el mismo sitio** que en el croquis.`},
   {why:`Por último, las perspectivas.`, html:`Haced **capturas en 3D** de las zonas más interesantes y escribid una frase sobre la idea de cada una.`}
  ]},
  {t:'read', h:`Antes de entregar`, body:`<div class="levels"><div class="level"><b>✔</b><span>La planta digital **coincide** con el croquis a mano.</span></div><div class="level"><b>✔</b><span>Están las **seis zonas**.</span></div><div class="level"><b>✔</b><span>Hay **varias perspectivas** en 3D con su explicación.</span></div><div class="level"><b>✔</b><span>Las imágenes que no son vuestras llevan su **autor**.</span></div><div class="level"><b>✔</b><span>Sabéis **cómo se entrega** (pregúntalo si no está claro).</span></div></div>`}
 ]};
}

/* ---------- INGLÉS · Unit 3 · Staying healthy ---------- */
if(I){
I.tema=`Unit 3 · Staying healthy`;
var oldI=I.task;
I.task={id:'itask3', title:`Unit 3: Reading task (pg 38) + vocabulario, y la entrevista de la Unit 2`, due:`Sin fecha en Classroom`, instr:`Sube fotos de la tarea de clase del 9 de diciembre (página 38: leer y traducir el Reading, actividades 1, 2 y 3, y después 4 y 5). Siguen sin entregar la entrevista en pareja (vídeo + writing) y los ejercicios de la Unit 2.`, steps:[
  {t:'read', h:`Qué se pide`, body:`**Reading task (9 de diciembre)**, página **38** del libro:

<div class="levels"><div class="level"><b>1</b><span>**Leer y traducir** el Reading.</span></div><div class="level"><b>2</b><span>Hacer las actividades **1, 2 y 3**.</span></div><div class="level"><b>3</b><span>Después del Reading, actividades **4 y 5**.</span></div><div class="level"><b>4</b><span>**Subir fotos** a la tarea de Classroom.</span></div></div>`},
  {t:'read', h:`Cómo empezar la Unit 3 (30 nov)`, body:`El profesor pidió para empezar la unidad:

- Hacer un **esquema** de la Unit 3.
- **Apuntes del vocabulario** de la página **45** y su **traducción** (en la sección de apuntes).
- Actividades de vocabulario de la página **37**: **1, 2, 4 y 5**.

[[ok:Truco para traducir: primero subraya las palabras que no sabes, busca solo esas y luego lee la frase entera.]]`},
  {t:'read', h:`Siguen sin entregar`, body:`- **Interview: writing & speaking** (25 nov): subir el **vídeo de la entrevista en pareja** y la **foto del writing**.
- **Unit 2**: Present perfect 1 y 2, y Vocab 1.

[[warn:Ninguna tiene fecha, pero aparecen sin entregar en Classroom.]]`},
  {t:'read', h:`Antes de subir las fotos`, body:`<div class="levels"><div class="level"><b>✔</b><span>Se ve **la traducción** del Reading.</span></div><div class="level"><b>✔</b><span>Están las actividades **1, 2, 3, 4 y 5**, numeradas.</span></div><div class="level"><b>✔</b><span>Las fotos están **derechas y se leen**.</span></div></div>`}
 ].concat(oldI&&oldI.steps?[{t:'read', h:`Guía de la Unit 2`, body:`Debajo tienes la guía anterior de la Unit 2, por si quieres terminar esos ejercicios.`}].concat(oldI.steps):[])};
}
})();
