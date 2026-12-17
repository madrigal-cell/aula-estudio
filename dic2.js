/* ===== Ampliación 14 dic: ATEDU (Itinerario en Google Maps), Inglés (Photo description + modal verbs) y aviso de plazo en Biología ===== */
(function(){
var A=SUBJECTS.ate, I=SUBJECTS.ing, B=SUBJECTS.bio;

/* ---------- ATEDU · Itinerario del viaje por Marruecos ---------- */
if(A){
A.tema=`Conociendo Marruecos · Itinerario del viaje`;
A.task={id:'atask2', title:`Itinerario del viaje en Google Maps (individual)`, due:`Sin fecha en Classroom (se pidió hacerlo el lunes 14 de diciembre)`, instr:`Marca en un mapa el recorrido del viaje por Marruecos: Tánger Ville, Asila, Meknés, Fez, Meknés y Merzouga. Manda una captura de pantalla e indica los kilómetros. Otra opción: pintarlo en un mapa de Marruecos.`, steps:[
  {t:'read', h:`Qué se pide`, body:`Vas a dibujar **el viaje** de la excursión en un mapa. Es un trabajo **individual**.

- Marcar las paradas.
- Indicar los **kilómetros**.
- Entregar una **captura de pantalla**.

[[ok:Otra opción válida: pintarlo a mano en un mapa de Marruecos.]]`},
  {t:'read', h:`Las paradas, en orden`, body:`<div class="levels"><div class="level"><b>1</b><span>Tánger Ville</span></div><div class="level"><b>2</b><span>Asila</span></div><div class="level"><b>3</b><span>Meknés</span></div><div class="level"><b>4</b><span>Fez</span></div><div class="level"><b>5</b><span>Meknés (otra vez)</span></div><div class="level"><b>6</b><span>Merzouga</span></div></div>

[[warn:Meknés sale dos veces en la lista de la tarea. Vas, visitas Fez y vuelves.]]`},
  {t:'order', h:`Ordena el viaje`, q:`Toca las paradas en el orden del viaje.`, items:[`Tánger Ville`,`Asila`,`Meknés (ida)`,`Fez`,`Meknés (vuelta)`,`Merzouga`]},
  {t:'read', h:`En Google Maps, paso a paso`, body:`<div class="levels"><div class="level"><b>1</b><span>Abre Google Maps y toca **Cómo llegar**.</span></div><div class="level"><b>2</b><span>Elige el **coche**.</span></div><div class="level"><b>3</b><span>Salida: **Tánger Ville**. Destino: **Asila**.</span></div><div class="level"><b>4</b><span>Usa **Añadir destino** (o Añadir parada) para las demás.</span></div><div class="level"><b>5</b><span>Mira que el orden sea el correcto.</span></div></div>

[[ok:En el ordenador, el botón está debajo de las paradas. En el iPad, en los tres puntos.]]`},
  {t:'read', h:`Los kilómetros y la captura`, body:`Google Maps pone los **km totales** junto a la ruta.

Haz la captura cuando se vean **las paradas y los km**.

${say(`Di en voz alta las paradas mientras las señalas con el dedo.`)}`},
  {t:'write', h:`Apunta tus kilómetros`, q:`¿Cuántos kilómetros tiene tu recorrido completo?`, hint:`Escribe el número que te da Google Maps y la unidad: km.`},
  {t:'read', h:`Antes de entregar`, body:`<div class="levels"><div class="level"><b>✔</b><span>Están las **seis** paradas, en orden.</span></div><div class="level"><b>✔</b><span>Se ve el recorrido en el mapa.</span></div><div class="level"><b>✔</b><span>Has escrito los **km**.</span></div><div class="level"><b>✔</b><span>La captura está subida a **Itinerario Google Maps**.</span></div></div>`}
]};
}

/* ---------- INGLÉS · Photo description + modal verbs ---------- */
if(I){
var oldI=I.task;
I.task={id:'itask4', title:`Photo description (vídeo) y modal verbs (pg 115 y 116)`, due:`Sin fecha en Classroom (publicada el 14 de diciembre)`, instr:`Sube el vídeo de tu Photo Description a la tarea "PHOTO DESCRIPTION" de Classroom. Haz las actividades de modal verbs: página 115, actividades 1 y 2, y página 116, actividad 3.`, steps:[
  {t:'read', h:`Qué se pide (14 de diciembre)`, body:`<div class="levels"><div class="level"><b>1</b><span>**Vídeo** describiendo una foto. Se sube a **PHOTO DESCRIPTION**.</span></div><div class="level"><b>2</b><span>Modal verbs: página **115**, actividades **1 y 2**.</span></div><div class="level"><b>3</b><span>Página **116**, actividad **3**.</span></div></div>`},
  {t:'read', h:`La foto, en cuatro frases`, body:`Mira la foto de lo grande a lo pequeño.

<div class="levels"><div class="level"><b>1</b><span>**Dónde**: In this photo, I can see…</span></div><div class="level"><b>2</b><span>**Quién o qué**: There is… / There are…</span></div><div class="level"><b>3</b><span>**Qué hacen**: He is …ing / They are …ing</span></div><div class="level"><b>4</b><span>**Tu opinión**: I think they are…</span></div></div>`},
  {t:'example', h:`Ejemplo: una foto de un parque`, intro:`Imagina una chica corriendo en un parque.`, steps:[
    {why:`Primero, dónde.`, html:`In this photo, I can see a park.`},
    {why:`Después, quién.`, html:`There is a girl.`},
    {why:`Qué hace: is + verbo con -ing.`, html:`She is running.`},
    {why:`Tu opinión.`, html:`I think she is happy.`}
  ]},
  {t:'write', h:`Ahora tú: tu foto`, q:`Escribe tus cuatro frases sobre tu foto. Luego grábate diciéndolas.`, hint:`In this photo, I can see… / There is… / … is …ing / I think…`},
  {t:'read', h:`Antes de grabar`, body:`Lee tus frases **dos veces** en voz alta.

Pon la foto delante. Habla despacio.

[[ok:Si te trabas, respira y repite solo esa frase.]]

${say(`Ensaya una vez: In this photo, I can see…`)}`},
  {t:'read', h:`Modal verbs: la idea`, body:`Un modal acompaña a otro verbo.

<div class="tblwrap"><table class="tbl"><tr><th>Modal</th><th>Idea</th></tr><tr><td>can</td><td>puedo</td></tr><tr><td>should</td><td>deberías (consejo)</td></tr><tr><td>must</td><td>debes (obligación)</td></tr></table></div>

[[warn:Después del modal, el verbo va sin "to" y sin "s": She should sleep.]]

Mira también el cuadro de tu libro.`},
  {t:'quiz', q:`Elige la frase correcta.`, opts:[`She should to sleep more.`,`She should sleep more.`,`She should sleeps more.`], a:1, why:`Detrás de should va el verbo solo: sleep.`},
  {t:'read', h:`Antes de entregar`, body:`<div class="levels"><div class="level"><b>✔</b><span>El vídeo **se oye y se ve**.</span></div><div class="level"><b>✔</b><span>Está subido a **PHOTO DESCRIPTION**.</span></div><div class="level"><b>✔</b><span>Página 115: actividades **1 y 2**.</span></div><div class="level"><b>✔</b><span>Página 116: actividad **3**.</span></div></div>`}
 ].concat(oldI&&oldI.steps?[{t:'read', h:`Tareas anteriores de Inglés`, body:`Debajo tienes la guía anterior: Reading de la página 38 y la Unit 2.`}].concat(oldI.steps):[])};
}

/* ---------- BIOLOGÍA · el plazo de Ejercicios2 ya acabó ---------- */
if(B&&B.task&&B.task.id==='btask5'){
B.task.due=`Plazo cerrado: acabó el domingo 13 de diciembre`;
B.task.steps.unshift({t:'read', h:`Ojo: el plazo ya acabó`, body:`Classroom ya **no acepta** la tarea Ejercicios2.

Puedes hacerla igual para estudiar.

[[warn:Pregunta a la profesora si puedes entregarla y cómo.]]`});
}
})();

/* ===== Ampliación 17 dic: Biología (dieta equilibrada y Ejercicios3) y Tecnología (planning 2º trimestre) ===== */
(function(){
var B=SUBJECTS.bio, T=SUBJECTS.tec;

if(B){
B.lessons.push(
 {id:'b22', title:`La dieta equilibrada`, mins:9, steps:[
  {t:'recall', h:`Repaso de 1 minuto`, qs:[[`¿Cuántas kcal da 1 g de grasa?`,`9 kcal`],[`¿Qué es el VCT?`,`Las kcal diarias recomendadas según tu TMB y tu ejercicio`]]},
  {t:'read', h:`Todo lo de un día`, body:`Piensa en ayer: desayuno, comida, cena, bebidas…

Todo lo que comes y bebes en **24 horas** es tu **dieta**.

[[idea:Dieta no significa adelgazar. Es lo que comes en un día.]]`},
  {t:'read', h:`Cuándo es equilibrada`, body:`Una dieta es **equilibrada y saludable** si da:

- la **energía** que necesitas;
- los **nutrientes** que necesitas;
- en las **cantidades** adecuadas.

Así el cuerpo funciona bien.`},
  {t:'read', h:`Los cinco requisitos`, body:`<div class="levels"><div class="level"><b>1</b><span>**Adaptada** a ti: peso, sexo, edad y actividad.</span></div><div class="level"><b>2</b><span>Con **todos los nutrientes**, sin faltas ni excesos.</span></div><div class="level"><b>3</b><span>Con los **porcentajes** recomendados.</span></div><div class="level"><b>4</b><span>Con **calorías suficientes** y peso estable.</span></div><div class="level"><b>5</b><span>**Variada y moderada**.</span></div></div>`},
  {t:'read', h:`Los porcentajes, en dibujo`, body:`Imagina 100 casillas de comida:

<div class="tblwrap"><table class="tbl"><tr><th>Nutriente</th><th>Casillas</th></tr><tr><td>Glúcidos</td><td>**57 %**</td></tr><tr><td>Lípidos</td><td>25 %</td></tr><tr><td>Proteínas</td><td>15 %</td></tr><tr><td>Fibra</td><td>3 %</td></tr></table></div>

[[ok:Ancla: los glúcidos ocupan más de la mitad.]]`},
  {t:'quiz', q:`¿Qué nutriente debe tener el porcentaje más alto?`, opts:[`Glúcidos`,`Proteínas`,`Lípidos`], a:0, why:`Glúcidos: 57 %. Son más de la mitad.`},
  {t:'read', h:`La dieta mediterránea`, body:`Es **equilibrada** y buena para el **corazón**.

- Muchas **frutas y verduras**.
- **Aceite de oliva** casi siempre.
- **Pan, legumbres y cereales**.
- Más **pescado** que carne.
- Poco **azúcar**.

${say(`Dilo en voz alta: mediterránea, aceite de oliva y pescado.`)}`},
  {t:'quiz', q:`¿Qué es típico de la dieta mediterránea?`, opts:[`Mucha carne y mantequilla`,`Aceite de oliva, verduras y pescado`], a:1, why:`Usa aceite de oliva y prioriza el pescado frente a la carne.`}
 ]},
 {id:'b23', title:`La pirámide de los alimentos`, mins:9, steps:[
  {t:'recall', h:`Repaso de 1 minuto`, qs:[[`¿Qué es la dieta?`,`Lo que comes y bebes en 24 horas`],[`¿Qué aceite usa la dieta mediterránea?`,`El de oliva`]]},
  {t:'read', h:`Una torre de comida`, body:`Imagina una torre. Lo de **abajo** se toma **más veces**. Lo de la **punta**, casi nunca.

Eso es la **pirámide**: cuántas **raciones al día** tomar de cada grupo.`},
  {t:'read', h:`Abajo: lo que más`, body:`<div class="tblwrap"><table class="tbl"><tr><th>Alimento</th><th>Al día</th></tr><tr><td>Agua</td><td>**4 a 6 vasos**</td></tr><tr><td>Cereales, pan y patatas</td><td>**5 a 10** raciones (según tu ejercicio)</td></tr></table></div>

Además, **60 minutos** de actividad física.`},
  {t:'read', h:`En medio: a diario`, body:`<div class="tblwrap"><table class="tbl"><tr><th>Alimento</th><th>Raciones al día</th></tr><tr><td>Frutas</td><td>**3 a 4**</td></tr><tr><td>Verduras</td><td>**2 a 3**</td></tr><tr><td>Lácteos</td><td>**2 a 3**</td></tr><tr><td>Grasas y aceites</td><td>**2 a 3**</td></tr><tr><td>Carne, pescado, huevos, legumbres, frutos secos</td><td>**1 a 3**, alternando</td></tr></table></div>

[[ok:La punta (dulces y azúcar): opcional y de vez en cuando.]]`},
  {t:'quiz', q:`¿Cuántas raciones de fruta al día?`, opts:[`1`,`3 a 4`,`5 a 10`], a:1, why:`Frutas: 3 a 4. De 5 a 10 son los cereales y patatas.`},
  {t:'quiz', q:`¿Qué va en la punta?`, opts:[`Verduras`,`Dulces y golosinas`], a:1, why:`La punta es lo ocasional: dulces, golosinas y azúcar.`},
  {t:'order', h:`De abajo a arriba`, q:`Toca de la base de la pirámide a la punta.`, items:[`Agua`,`Pan y cereales`,`Frutas y verduras`,`Dulces`]}
 ]},
 {id:'b24', title:`Las cinco comidas del día`, mins:8, steps:[
  {t:'recall', h:`Repaso de 1 minuto`, qs:[[`¿Cuántos vasos de agua recomienda la pirámide?`,`De 4 a 6`],[`¿Dónde están los dulces?`,`En la punta`]]},
  {t:'read', h:`Repartir la energía`, body:`Imagina tu energía del día como una **tarta**. No se come de golpe.

La Sociedad Española de Endocrinología y Nutrición (**SEEN**) recomienda **cinco comidas**.`},
  {t:'read', h:`Cuánto cada una`, body:`<div class="tblwrap"><table class="tbl"><tr><th>Comida</th><th>Parte del VCT</th></tr><tr><td>Desayuno</td><td>**15 %**</td></tr><tr><td>Media mañana</td><td>**10 %**</td></tr><tr><td>Comida</td><td>**30 a 35 %**</td></tr><tr><td>Merienda</td><td>**15 %**</td></tr><tr><td>Cena</td><td>**25 a 30 %**</td></tr></table></div>

La comida: dos platos, postre y pan.`},
  {t:'example', h:`Ejemplo: media mañana`, intro:`Una persona inventada con VCT de 2000 kcal.`, steps:[
   {why:`Busca el porcentaje.`, html:`Media mañana = 10 %`},
   {why:`10 % es dividir entre 10.`, html:`2000 ÷ 10 = **200 kcal**`}
  ]},
  {t:'example', h:`Ahora tú: la comida al 30 %`, intro:`Mismo VCT: 2000 kcal. Hazlo en el cuaderno y luego destapa.`, steps:[
   {why:`Primero el 10 %.`, html:`2000 ÷ 10 = 200`},
   {why:`30 % son tres veces el 10 %.`, html:`200 × 3 = **600 kcal**`}
  ]},
  {t:'quiz', q:`¿Qué comida aporta más?`, opts:[`El desayuno`,`La comida`], a:1, why:`La comida: del 30 al 35 %. El desayuno, el 15 %.`}
 ]}
);
B.tema=`03. La alimentación. Dietas saludables`;

var prev=(B.task&&B.task.steps)||[];
var reuse=prev.filter(function(s){return /^(Ejercicio \d|Apunta tus)/.test(s.h||'');});
B.task={id:'btask6', title:`Ejercicios 3. La alimentación (ejercicios 1, 3, 6, 7, 9 y 10)`, due:`Venció el miércoles 16 de diciembre, 23:59 (sin entregar)`, instr:`Resuelve el PDF "EJERCICIOS (2)": ejercicios 1, 3, 6, 7, 9 y 10. Sube fotos o PDF a la tarea "16.12.2026 Ejercicios3. La alimentación." de Classroom. Pregunta a la profesora si aún puedes entregarla.`, steps:[
  {t:'read', h:`Qué se pide`, body:`**Ejercicios3** venció el **miércoles 16** y aparece sin entregar.

<div class="levels"><div class="level"><b>1</b><span>Ejercicios **1, 3, 6 y 7**: los mismos de Ejercicios2.</span></div><div class="level"><b>2</b><span>Ejercicio **9**: raciones al día. **Nuevo**.</span></div><div class="level"><b>3</b><span>Ejercicio **10**: el plato saludable. **Nuevo**.</span></div></div>

[[ok:Súbela cuanto antes y avisa a la profesora. Antes, mira las lecciones b22 y b23.]]`},
  {t:'example', h:`Ejercicio 9 resuelto (para comprobar)`, intro:`Primero hazlo tú con la pirámide. Luego destapa.`, steps:[
   {why:`a) y h): verduras y frutas.`, html:`Verduras **2 a 3**. Frutas **3 a 4**.`},
   {why:`b), c), f), i): comparten grupo.`, html:`Huevos, frutos secos, legumbres y pescado: **1 a 3**, alternando entre ellos.`},
   {why:`d) Agua.`, html:`**4 a 6 vasos**.`},
   {why:`e) Las patatas van con los cereales.`, html:`Patatas: **5 a 10** (junto con cereales, según tu ejercicio).`},
   {why:`g) y j): lácteos y aceites.`, html:`Lácteos **2 a 3**. Aceites **2 a 3**.`}
  ]},
  {t:'read', h:`Ejercicio 10: el plato de Harvard`, body:`Es un dibujo de un plato dividido en partes.

<div class="tblwrap"><table class="tbl"><tr><th>Parte</th><th>Qué pone</th></tr><tr><td>Medio plato</td><td>Verduras y frutas</td></tr><tr><td>Un cuarto</td><td>Cereales</td></tr><tr><td>Un cuarto</td><td>Proteínas</td></tr><tr><td>Fuera</td><td>Aceite saludable y agua</td></tr></table></div>`},
  {t:'example', h:`10 a: cada alimento, su grupo`, intro:`Mira el plato del PDF. Luego destapa.`, steps:[
   {why:`Amarillos (energía).`, html:`Pan, pasta, arroz: **Grupo I**. Aceite de oliva: **Grupo II**.`},
   {why:`Rojos (construir).`, html:`Pescado, pollo, nueces y huevos: **Grupo III**. Lácteos: **Grupo IV**.`},
   {why:`Verdes (regular).`, html:`Verduras: **Grupo V**. Frutas: **Grupo VI**.`},
   {why:`El agua.`, html:`Está en el **centro** de la rueda.`}
  ]},
  {t:'example', h:`10 b: cinco recomendaciones y comparación`, intro:`Escribe las cinco. Luego destapa.`, steps:[
   {why:`1 y 2.`, html:`**Medio plato** de verduras y frutas variadas. **Un cuarto** de cereales, mejor integrales.`},
   {why:`3 y 4.`, html:`**Un cuarto** de proteínas: pescado, pollo y nueces; poca carne roja. Aceite saludable, mejor de **oliva**.`},
   {why:`5.`, html:`**Agua** y bebidas sin azúcar. Lácteos 1 o 2 veces al día.`},
   {why:`Parecidos con la pirámide SENC.`, html:`Las dos piden muchas frutas y verduras, cereales, aceite y agua.`},
   {why:`Diferencias.`, html:`Lácteos: plato 1 a 2, pirámide 2 a 3. En la pirámide la base son los cereales; en el plato lo más grande son verduras y frutas.`}
  ]},
  {t:'example', h:`10 c: ¿a qué dieta se parece?`, intro:`Piensa y destapa.`, steps:[
   {why:`Fíjate en el aceite, el pescado y las verduras.`, html:`A la **dieta mediterránea**.`},
   {why:`Razona.`, html:`Muchas frutas y verduras, aceite de oliva, cereales, pescado antes que carne roja y poco azúcar.`}
  ]},
  {t:'read', h:`Los ejercicios 1, 3, 6 y 7`, body:`Son los mismos de Ejercicios2. Si ya los hiciste, **repásalos y súbelos** aquí.

Sus soluciones vienen a continuación.`}
 ].concat(reuse,[
  {t:'read', h:`Antes de entregar`, body:`<div class="levels"><div class="level"><b>✔</b><span>Están los ejercicios **1, 3, 6, 7, 9 y 10**.</span></div><div class="level"><b>✔</b><span>En 6 y 7 se ven las **operaciones**.</span></div><div class="level"><b>✔</b><span>En el 10 has contestado **a, b y c**.</span></div><div class="level"><b>✔</b><span>Fotos subidas a **Ejercicios3** y profesora avisada.</span></div></div>`}
 ])};
}

/* ---------- TECNOLOGÍA · planning del 2º trimestre ---------- */
if(T&&T.task&&T.task.id==='ttask3'){
T.task.due=`Se entrega el viernes 5 de marzo de 2027`;
T.task.steps.unshift({t:'read', h:`Ya hay fechas`, body:`Planning del 2º trimestre:

<div class="tblwrap"><table class="tbl"><tr><th>Cuándo</th><th>Qué</th></tr><tr><td>13 ene a 3 feb</td><td>Energías y consumo</td></tr><tr><td>5 y 10 feb</td><td>Comprar, tirar, comprar</td></tr><tr><td>**vie 12 feb**</td><td>**Test del 2º trimestre**</td></tr><tr><td>17 feb a 5 mar</td><td>Proyecto vivienda 3D</td></tr><tr><td>**vie 5 mar**</td><td>**Entrega de la vivienda**</td></tr></table></div>`});
}
})();

/* ===== Ampliación 17 dic (tarde): Inglés (párrafo "How do you stay healthy?") ===== */
(function(){
var I=SUBJECTS.ing;
if(!I)return;
var prevI=(I.task&&I.task.steps)||[];
I.task={id:'itask5', title:`Párrafo "How do you stay healthy?" con phrasal verbs`, due:`Sin fecha en Classroom (publicado el 17 de diciembre)`, instr:`Escribe un párrafo de 3 o 4 líneas que responda a "How do you stay healthy?". Usa phrasal verbs. Para coger ideas, mira la actividad 2 de la página 40.`, steps:[
  {t:'read', h:`Qué se pide (17 de diciembre)`, body:`<div class="levels"><div class="level"><b>1</b><span>Responde: **How do you stay healthy?**</span></div><div class="level"><b>2</b><span>Escribe **3 o 4 líneas**.</span></div><div class="level"><b>3</b><span>Usa **phrasal verbs**.</span></div></div>

[[ok:Coge ideas de la actividad 2 de la página 40.]]`},
  {t:'read', h:`Phrasal verb: dos piezas`, body:`**work** es trabajar.

Añade **out**: **work out** es hacer ejercicio.

[[idea:Verbo + palabra pequeña = significado nuevo.]]`},
  {t:'read', h:`Cuatro para hablar de salud`, body:`<div class="tblwrap"><table class="tbl"><tr><th>Phrasal verb</th><th>Significa</th></tr><tr><td>**work out**</td><td>hacer ejercicio</td></tr><tr><td>**warm up**</td><td>calentar</td></tr><tr><td>**cut down on**</td><td>tomar o hacer menos</td></tr><tr><td>**give up**</td><td>dejar de</td></tr></table></div>

[[warn:Son ejemplos. Primero usa los de tu libro.]]

${say(`Dilo en voz alta: work out, warm up, cut down on.`)}`},
  {t:'quiz', q:`I cut down on sweets. ¿Qué significa?`, opts:[`Como menos dulces`,`Compro más dulces`], a:0, why:`Cut down on es reducir: menos cantidad.`},
  {t:'input', q:`Completa: I work ___ twice a week. (Hago ejercicio.)`, a:`out`, hint:`Mira la tabla: hacer ejercicio.`, why:`Hacer ejercicio es work out.`},
  {t:'example', h:`Ejemplo: un párrafo`, intro:`Es de una persona inventada. Destapa frase a frase.`, steps:[
    {why:`Empieza con la pregunta convertida en respuesta.`, html:`To stay healthy, I work out twice a week.`},
    {why:`Añade qué haces antes.`, html:`I always warm up first.`},
    {why:`Añade algo de comida.`, html:`I try to cut down on sweets.`}
  ]},
  {t:'write', h:`Ahora tú: tu párrafo`, q:`¿Cómo te cuidas tú? Escribe 3 o 4 líneas.`, hint:`To stay healthy, I… / I work out… / I try to cut down on… / I also…`},
  {t:'read', h:`Antes de entregar`, body:`<div class="levels"><div class="level"><b>✔</b><span>Tiene **3 o 4 líneas**.</span></div><div class="level"><b>✔</b><span>Hay **phrasal verbs**. Subráyalos.</span></div><div class="level"><b>✔</b><span>Cada frase empieza con **mayúscula**.</span></div></div>`}
 ].concat(prevI.length?[{t:'read', h:`Sigue pendiente: vídeo y modal verbs`, body:`Debajo tienes la guía del **14 de diciembre**: Photo description y modal verbs.`}].concat(prevI):[])};
})();
