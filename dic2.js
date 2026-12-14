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
