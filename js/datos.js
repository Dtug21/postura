/* ---------- Figuras SVG (mismo dibujante que Piso Pélvico; lienzo 240×160, suelo y=140) ---------- */
function PZ(b,o){var r={},k;for(k in b)r[k]=b[k];for(k in o)r[k]=o[k];return r}
var SUP={h:[62,124],n:[82,128],p:[132,128],k:[160,100],f:[186,137],k2:[164,101],f2:[191,137],e:[102,134],w:[122,135],e2:[104,133],w2:[124,134]};
var STAND={h:[120,22],n:[120,42],p:[120,88],k:[121,113],f:[120,138],k2:[125,113],f2:[126,138],e:[122,64],w:[123,86],e2:[125,64],w2:[126,86]};
var SEAT={h:[119,34],n:[118,52],p:[120,98],k:[160,98],f:[160,138],k2:[163,99],f2:[163,138],e:[125,75],w:[150,92],e2:[128,75],w2:[152,92]};
var TABLE=PZ(SUP,{k:[132,96],f:[166,96],k2:[135,98],f2:[169,98]});
var QUAD={h:[58,86],n:[78,94],p:[150,96],k:[150,134],f:[186,134],k2:[153,134],f2:[189,134],e:[79,114],w:[80,134],e2:[83,114],w2:[84,134]};
var SIDE={h:[58,118],n:[78,125],p:[130,127],k:[164,112],f:[150,136],k2:[167,114],f2:[156,137],e:[96,112],w:[112,104],e2:[99,114],w2:[115,107]};
var PRONE={h:[60,126],n:[80,131],p:[134,132],k:[170,134],f:[206,135],k2:[172,134],f2:[208,135],e:[60,135],w:[38,135],e2:[62,135],w2:[40,135]};
var MAT='<rect x="30" y="136" width="190" height="5" rx="2.5" fill="var(--accent)" opacity=".28"/>';
var CHAIR='<g stroke="var(--faint)" stroke-width="5" stroke-linecap="round"><line x1="98" y1="105" x2="150" y2="105"/><line x1="102" y1="105" x2="102" y2="139"/><line x1="146" y1="105" x2="146" y2="139"/><line x1="100" y1="105" x2="100" y2="58"/></g>';
function WALL(x){return '<rect x="'+x+'" y="0" width="7" height="140" fill="var(--faint)" opacity=".45"/>'}
var TABLA='<rect x="20" y="108" width="108" height="8" rx="3" fill="var(--faint)" opacity=".55"/><line x1="30" y1="116" x2="30" y2="139" stroke="var(--faint)" stroke-width="5"/><line x1="118" y1="116" x2="118" y2="139" stroke="var(--faint)" stroke-width="5"/>';
var ROLL='<circle cx="104" cy="129" r="10" fill="var(--warm)" opacity=".55"/>';
/* g: punto del brillo (articulación o [x,y]); gc: 'a' activar (verde azulado) o 't' soltar (naranjo) */
var FIGS={
 chin:{a:SUP,b:PZ(SUP,{h:[64,127]}),g:'n',gc:'a',pr:MAT},
 chinlift:{a:SUP,b:PZ(SUP,{h:[70,112]}),g:'n',gc:'a',pr:MAT},
 resp:{g:'p',gc:'a',a:PZ(SUP,{e:[98,116],w:[112,118]}),b:PZ(SUP,{e:[98,114],w:[112,112]}),br:1,pr:MAT},
 resp90:{g:'p',gc:'a',a:PZ(TABLE,{f:[178,98],f2:[181,100],k:[146,92],k2:[149,94]}),b:PZ(TABLE,{f:[178,98],f2:[181,100],k:[146,92],k2:[149,94]}),br:1,pr:MAT+WALL(184)},
 pared:{a:PZ(STAND,{e:[114,58],w:[116,36],e2:[117,58],w2:[119,36]}),b:PZ(STAND,{e:[116,24],w:[118,4],e2:[119,24],w2:[121,4]}),g:[114,56],gc:'a',pr:WALL(104)},
 ytw:{a:PRONE,b:PZ(PRONE,{h:[58,122],e:[58,124],w:[36,116],e2:[60,124],w2:[38,117]}),g:[100,126],gc:'a',pr:MAT},
 serrato:{a:{h:[142,34],n:[134,50],p:[112,92],k:[110,115],f:[108,138],k2:[114,115],f2:[112,138],e:[146,68],w:[172,52],e2:[149,68],w2:[174,53]},b:{h:[138,36],n:[129,52],p:[110,92],k:[110,115],f:[108,138],k2:[114,115],f2:[112,138],e:[151,52],w:[172,52],e2:[153,53],w2:[174,53]},g:[124,66],gc:'a',pr:WALL(176)},
 serratoq:{a:QUAD,b:PZ(QUAD,{n:[78,88],h:[58,80]}),g:[90,94],gc:'a',pr:MAT},
 remo:{a:PZ(STAND,{e:[140,62],w:[160,62],e2:[143,62],w2:[163,62]}),b:PZ(STAND,{e:[104,64],w:[122,62],e2:[107,64],w2:[125,62]}),band:[226,62],g:[112,56],gc:'a'},
 facepull:{a:PZ(STAND,{e:[140,40],w:[160,34],e2:[143,40],w2:[163,34]}),b:PZ(STAND,{e:[104,36],w:[124,24],e2:[107,36],w2:[127,24]}),band:[226,28],g:[112,52],gc:'a'},
 pect:{a:PZ(STAND,{e:[104,44],w:[104,22],e2:[107,44],w2:[107,22]}),b:PZ(STAND,{h:[134,26],n:[130,46],p:[124,90],k:[138,112],f:[142,138],k2:[114,113],f2:[106,138],e:[106,46],w:[104,22],e2:[109,46],w2:[107,22]}),g:[128,54],gc:'t',pr:WALL(96)},
 trap:{a:STAND,b:PZ(STAND,{h:[132,30],e:[138,34],w:[130,18]}),g:'n',gc:'t'},
 psoas:{a:{h:[112,28],n:[112,48],p:[112,94],k:[148,96],f:[150,138],k2:[100,138],f2:[70,138],e:[106,70],w:[114,90],e2:[109,70],w2:[117,90]},b:{h:[121,30],n:[120,50],p:[122,96],k:[152,98],f:[150,138],k2:[100,138],f2:[70,138],e:[114,72],w:[124,92],e2:[117,72],w2:[127,92]},g:[116,104],gc:'t',pr:MAT},
 nino:{a:{h:[150,126],n:[134,116],p:[96,114],k:[126,136],f:[92,138],k2:[129,136],f2:[95,138],e:[160,132],w:[186,136],e2:[163,132],w2:[189,136]},b:{h:[152,128],n:[135,119],p:[94,118],k:[126,136],f:[92,138],k2:[129,136],f2:[95,138],e:[162,133],w:[190,136],e2:[165,133],w2:[193,136]},g:[112,112],gc:'t',pr:MAT},
 gato:{a:PZ(QUAD,{h:[62,104]}),b:PZ(QUAD,{h:[54,78]}),pr:MAT},
 foam:{a:{h:[64,112],n:[84,120],p:[134,128],k:[162,100],f:[188,137],k2:[166,101],f2:[193,137],e:[66,100],w:[58,110],e2:[69,101],w2:[60,111]},b:{h:[58,126],n:[80,125],p:[134,128],k:[162,100],f:[188,137],k2:[166,101],f2:[193,137],e:[60,112],w:[52,122],e2:[63,113],w2:[54,123]},g:[100,120],gc:'t',pr:MAT+ROLL},
 almeja:{a:SIDE,b:PZ(SIDE,{k:[158,94]}),g:'p',gc:'a',pr:MAT+'<ellipse cx="56" cy="133" rx="20" ry="6" fill="var(--faint)" opacity=".55"/>'},
 pared_test:{a:STAND,b:STAND,pr:WALL(110)},
 thomas:{a:{h:[42,96],n:[60,102],p:[110,104],k:[100,74],f:[80,90],k2:[140,110],f2:[148,136],e:[80,86],w:[98,78],e2:[83,87],w2:[100,79]},b:{h:[42,96],n:[60,102],p:[110,104],k:[100,74],f:[80,90],k2:[140,110],f2:[148,136],e:[80,86],w:[98,78],e2:[83,87],w2:[100,79]},g:'p',gc:'t',pr:TABLA},
 pecmin:{a:PZ(SUP,{k:[166,132],f:[204,134],k2:[168,132],f2:[206,134]}),b:PZ(SUP,{k:[166,132],f:[204,134],k2:[168,132],f2:[206,134]}),g:[86,122],gc:'t',pr:MAT},
 sentado:{g:'p',gc:'a',a:SEAT,b:SEAT,br:1,pr:CHAIR},
 /* respaldo SVG de los que tienen figura 3D */
 puente:{a:SUP,b:PZ(SUP,{p:[134,102],k:[166,94],k2:[170,95]}),g:'p',gc:'a',pr:MAT},
 puente1:{a:SUP,b:PZ(SUP,{p:[134,102],k:[166,94],k2:[172,90],f2:[210,80]}),g:'p',gc:'a',pr:MAT},
 deadbug:{g:'p',gc:'a',a:PZ(TABLE,{e:[84,106],w:[86,84],e2:[87,107],w2:[89,85]}),b:PZ(TABLE,{e:[84,106],w:[86,84],k:[166,122],f:[202,118],e2:[58,122],w2:[36,120]}),pr:MAT},
 birddog:{a:QUAD,b:PZ(QUAD,{e:[54,90],w:[30,88],k2:[186,94],f2:[222,92]}),g:'p',gc:'a',pr:MAT},
 plancha:{a:{h:[50,100],n:[70,108],p:[130,114],k:[166,124],f:[202,134],k2:[169,125],f2:[205,134],e:[72,134],w:[98,134],e2:[75,134],w2:[101,134]},b:null,g:'p',gc:'a',pr:MAT},
 lateral:{g:'p',gc:'a',a:{h:[70,90],n:[84,102],p:[138,132],k:[172,134],f:[206,136],e:[84,136],w:[108,136],e2:[106,108],w2:[128,122]},b:{h:[68,84],n:[84,96],p:[140,112],k:[172,124],f:[206,136],e:[84,136],w:[108,136],e2:[106,100],w2:[130,110]},pr:MAT},
 rumano:{a:PZ(STAND,{e:[124,66],w:[130,90],e2:[127,66],w2:[133,90]}),b:{h:[172,72],n:[154,78],p:[104,86],k:[110,112],f:[116,138],k2:[113,112],f2:[119,138],e:[154,100],w:[152,122],e2:[157,100],w2:[155,122]},g:'p',gc:'a'}
};
FIGS.plancha.b=FIGS.plancha.a;
for(var _k in FIGS){if(!FIGS[_k].b)FIGS[_k].b=FIGS[_k].a}

/* ---------- Ejercicios ---------- */
/* tipo: act = activar (lo inhibido) · sol = soltar (lo tenso) · resp = respiración */
var EX={
 resp:{n:'Respiración diafragmática 360°',tipo:'resp',br:{i:4,o:6,p:1},zona:'Diafragma',fig:'resp',
  pasos:['Acostado boca arriba, rodillas dobladas. Una mano en el pecho y otra en el abdomen.','Inhala por la nariz 4 s: se expanden el abdomen y las costillas hacia los lados y atrás. La mano del pecho casi no se mueve.','Exhala lento por la boca 6 s, como empañando un vidrio, hasta que las costillas bajen.','Pausa 1–2 s y repite.'],
  siente:'Las costillas bajas se abren como un paraguas; el cuello queda quieto y suelto.',
  error:'Subir los hombros o inflar solo la guata empujando hacia afuera.',
  por:'Con la postura adelantada respiras con el pecho y los músculos del cuello (escalenos, ECM), lo que mantiene tensos el trapecio y el elevador. Volver al diafragma descarga el cuello.'},
 resp90:{n:'Respiración 90/90 con pies en la pared',tipo:'resp',br:{i:4,o:7,p:2},zona:'Diafragma y abdomen',fig:'resp90',
  pasos:['Acostado, pies en la pared con caderas y rodillas a 90°.','Presiona suave los talones contra la pared hasta sentir que la parte de atrás del muslo trabaja y la lumbar toca el suelo.','Inhala por la nariz 4 s hacia la espalda y los costados.','Exhala completo por la boca 6–8 s; al final aprieta suave el abdomen bajo, como cerrando un cierre.'],
  siente:'La pelvis se acomoda (deja de ir hacia adelante) y las costillas bajan.',
  error:'Arquear la lumbar o empujar con los pies tan fuerte que se tensa el cuello.',
  por:'Reposiciona pelvis y costillas, baja la tensión del psoas y la lumbar, y entrena la exhalación completa.'},
 chin:{n:'Retracción de mentón acostado',tipo:'act',zona:'Flexores profundos del cuello',fig:'chin',
  pasos:['Acostado, cabeza apoyada, mirada al techo.','Desliza la nuca hacia el suelo como asintiendo suave ("sí" muy chico), haciendo papada.','Sostén sin despegar la cabeza; la garganta debe estar blanda.','Suelta lento.'],
  siente:'Un trabajo profundo y pequeño delante del cuello, no en la mandíbula.',
  error:'Apretar los dientes o usar el músculo grueso del lado del cuello (ECM).',
  por:'Los flexores profundos son los primeros en "apagarse" con la cabeza adelantada. Son la base para corregirla.'},
 chinlift:{n:'Retracción de mentón con cabeza despegada',tipo:'act',zona:'Flexores profundos del cuello',fig:'chinlift',
  pasos:['Acostado, haz primero la retracción de mentón (papada).','Sin perderla, despega la cabeza 1–2 cm del suelo.','Sostén el tiempo indicado. Si el mentón se adelanta, terminó la repetición.','Baja la cabeza primero y luego suelta el mentón.'],
  siente:'Esfuerzo delante del cuello y que la cabeza "pesa".',
  error:'Que el mentón apunte al techo o que tiemble la cabeza: descansa.',
  por:'Fortalece la resistencia de los flexores profundos, que es justamente lo que mide la prueba de cuello.'},
 pared:{n:'Deslizamiento en la pared (W → Y)',tipo:'act',zona:'Trapecio medio e inferior',fig:'pared',
  pasos:['Espalda, nuca y glúteos contra la pared; pies a 10 cm. Mentón un poco adentro.','Brazos en W: codos y dorsos de las manos tocando la pared.','Desliza hacia arriba a una Y sin despegar codos, manos ni lumbar.','Baja llevando las escápulas hacia abajo y atrás.'],
  siente:'Trabajo bajo y entre las escápulas.',
  error:'Arquear la lumbar para llegar más arriba; sube solo hasta donde lo mantienes.',
  por:'Activa el trapecio inferior y medio y abre el pecho al mismo tiempo.'},
 ytw:{n:'Y-T-W boca abajo',tipo:'act',zona:'Trapecio medio e inferior, romboides',fig:'ytw',
  pasos:['Boca abajo, frente sobre una toalla enrollada, mentón adentro.','Y: brazos arriba en diagonal, pulgares al techo; despega los brazos llevando las escápulas hacia abajo.','T: brazos en cruz; despega juntando las escápulas.','W: codos doblados; llévalos hacia las costillas juntando las escápulas. Cada letra cuenta como una repetición.'],
  siente:'Trabajo entre y bajo las escápulas, no en el trapecio de arriba.',
  error:'Subir los hombros a las orejas o levantar la cabeza.',
  por:'Es el ejercicio clave para el trapecio inferior, medio y los romboides, los inhibidos del síndrome cruzado superior.'},
 serrato:{n:'Flexión en la pared con empuje final',tipo:'act',zona:'Serrato mayor',fig:'serrato',
  pasos:['De pie a un paso largo de la pared, inclínate y apoya las manos a la altura de los hombros. Cuerpo recto como tabla, brazos estirados.','Dobla los codos y acerca el pecho a la pared (flexión).','Estira los codos para volver.','Al terminar de estirar, sigue empujando la pared: las escápulas se separan y la espalda alta se redondea un poco. Ese empuje final es el ejercicio.'],
  siente:'El costado de las costillas, bajo la axila.',
  error:'Encoger los hombros al empujar.',
  por:'El serrato pega la escápula a las costillas. Si está débil, el hombro se va adelante y el trapecio de arriba compensa.'},
 serratoq:{n:'Empuje de serrato en cuatro apoyos o plancha',tipo:'act',zona:'Serrato mayor',fig:'serratoq',
  pasos:['En cuatro apoyos (nivel 3) o en plancha alta (nivel 4).','Sin doblar los codos, deja que el pecho baje entre las escápulas.','Empuja el suelo y separa las escápulas, redondeando un poco la parte alta de la espalda.','Controla en ambas direcciones.'],
  siente:'Costillas bajo las axilas.',
  error:'Mover la lumbar en vez de las escápulas.',
  por:'Progresión del serrato con más carga.'},
 remo:{n:'Remo con banda elástica',tipo:'act',zona:'Romboides y trapecio medio',fig:'remo',
  pasos:['De pie, banda anclada a la altura del pecho, brazos estirados.','Primero junta las escápulas, después dobla los codos.','Lleva los codos atrás, pegados al cuerpo, sin subir los hombros.','Pausa 2 s y vuelve lento.'],
  siente:'Entre las escápulas.',
  error:'Tirar con los bíceps o echar la cabeza adelante.',
  por:'Da fuerza a los retractores de la escápula, opuestos al pectoral acortado.'},
 facepull:{n:'Face pull con rotación externa',tipo:'act',zona:'Trapecio medio e inferior, manguito rotador',fig:'facepull',
  pasos:['Banda anclada sobre la cabeza.','Tira hacia la cara abriendo los codos.','Al final rota para que las manos queden a los lados de la cabeza, pulgares atrás.','Pausa y vuelve lento.'],
  siente:'Parte de atrás del hombro y entre las escápulas.',
  error:'Arquear la lumbar o adelantar el mentón.',
  por:'Integra la retracción con la rotación externa: el patrón contrario a los hombros caídos hacia adelante.'},
 puente:{n:'Puente de glúteos',tipo:'act',zona:'Glúteo mayor',fig:'puente',
  pasos:['Acostado, rodillas dobladas, pies al ancho de la cadera.','Exhala, inclina la pelvis (lumbar al suelo) y aprieta los glúteos.','Sube la cadera hasta alinear hombros, cadera y rodillas.','Sostén y baja vértebra por vértebra.'],
  siente:'Los glúteos, no la lumbar ni los isquiotibiales.',
  error:'Arquear la espalda para subir más alto. Si se acalambra atrás del muslo, acerca los pies.',
  por:'Despierta el glúteo mayor, el inhibido del síndrome cruzado inferior, y estira el psoas de forma activa.'},
 puente1:{n:'Puente a una pierna',tipo:'act',zona:'Glúteo mayor',fig:'puente1',
  pasos:['Como el puente, pero con una pierna estirada en línea con el muslo.','Sube con el glúteo de la pierna de apoyo.','La pelvis no debe caerse hacia el lado que está en el aire.','Baja controlado.'],
  siente:'Glúteo del lado de apoyo.',
  error:'Que la pelvis se ladee o que la lumbar haga el trabajo.',
  por:'Más carga y control: el glúteo trabaja como al caminar y subir escaleras.'},
 deadbug:{n:'Dead bug (bicho muerto)',tipo:'act',zona:'Abdomen profundo',fig:'deadbug',
  pasos:['Boca arriba, brazos al techo, caderas y rodillas a 90°.','Exhala y pega la lumbar al suelo (sin aplastarla fuerte).','Estira un brazo atrás y la pierna contraria adelante sin que la lumbar se despegue.','Vuelve y cambia de lado.'],
  siente:'Abdomen bajo firme; la espalda quieta.',
  error:'Que la lumbar se arquee: acorta el recorrido.',
  por:'Fortalece el abdomen sin acortar el psoas, cosa que sí hacen los abdominales clásicos.'},
 birddog:{n:'Bird dog (perro de caza)',tipo:'act',zona:'Abdomen, glúteo y espalda',fig:'birddog',
  pasos:['Cuatro apoyos: manos bajo los hombros y rodillas bajo la cadera.','Estira el brazo y la pierna contraria hasta la línea del cuerpo.','Sostén sin rotar la pelvis; imagina un vaso de agua sobre la lumbar.','Vuelve lento y cambia.'],
  siente:'Glúteo de la pierna estirada y abdomen estabilizando.',
  error:'Levantar la pierna más alto que la cadera (arquea la lumbar).',
  por:'Entrena la cadena glúteo-abdomen-espalda en posición neutra.'},
 plancha:{n:'Plancha de antebrazos',tipo:'act',zona:'Abdomen',fig:'plancha',
  pasos:['Antebrazos bajo los hombros, cuerpo en línea.','Mete un poco la pelvis (cola hacia abajo) y aprieta los glúteos.','Empuja el suelo con los antebrazos: no te cuelgues de los hombros.','Respira corto y constante.'],
  siente:'Abdomen y glúteos.',
  error:'Cadera caída (carga la lumbar) o muy alta.',
  por:'Resistencia del abdomen con la pelvis en neutro.'},
 lateral:{n:'Plancha lateral',tipo:'act',zona:'Oblicuos y glúteo medio',fig:'lateral',
  pasos:['De lado, codo bajo el hombro, rodillas dobladas (más fácil) o piernas estiradas.','Sube la cadera hasta que el cuerpo quede recto.','Hombro lejos de la oreja.','Sostén y cambia de lado.'],
  siente:'Costado del abdomen y cadera.',
  error:'Que la cadera se vaya hacia atrás.',
  por:'Estabiliza la pelvis de lado; complementa el glúteo.'},
 almeja:{n:'Almeja (clamshell)',tipo:'act',zona:'Glúteo medio',fig:'almeja',
  pasos:['De lado, caderas y rodillas dobladas, talones juntos.','Sin mover la pelvis hacia atrás, abre la rodilla de arriba.','Pausa 1 s y baja lento.','Con banda sobre las rodillas en el nivel 2.'],
  siente:'La parte de atrás y el costado de la cadera.',
  error:'Rotar la pelvis para abrir más.',
  por:'El glúteo medio acompaña al mayor en la estabilidad de la pelvis.'},
 rumano:{n:'Bisagra de cadera (peso muerto rumano)',tipo:'act',zona:'Glúteo mayor e isquiotibiales',fig:'rumano',
  pasos:['De pie, rodillas un poco dobladas. Nivel 3: con un palo en la espalda (nuca, entre escápulas y sacro). Nivel 4: con mancuernas.','Lleva la cadera atrás como cerrando una puerta con el trasero; la espalda queda recta.','Baja hasta sentir el estiramiento atrás del muslo.','Sube apretando los glúteos y lleva la cadera adelante sin arquear la lumbar.'],
  siente:'Glúteos y la parte de atrás de los muslos.',
  error:'Redondear la espalda o perder los tres puntos de contacto del palo.',
  por:'Enseña a moverte desde la cadera y no desde la lumbar. Es el patrón para agacharte y levantar cosas en el día a día (y con pacientes).'},
 pect:{n:'Elongación de pectoral en la puerta',tipo:'sol',zona:'Pectoral mayor y menor',fig:'pect',
  pasos:['Antebrazo apoyado en el marco de la puerta, codo a la altura del hombro.','Deja el antebrazo fijo en el marco y da un paso adelante, como atravesando la puerta, hasta sentir el estiramiento en el pecho.','Mantén el mentón adentro y las costillas abajo; no arquees la lumbar.','Respira lento; en cada exhalación avanza un poco.'],
  siente:'Estiramiento en el pecho, sin hormigueo en el brazo.',
  error:'Hormigueo o dolor en el hombro: baja el codo o avanza menos.',
  por:'El pectoral acortado tira los hombros hacia adelante y apaga los músculos de la espalda alta.'},
 trap:{n:'Elongación de trapecio superior y elevador',tipo:'sol',zona:'Trapecio superior, elevador de la escápula',fig:'trap',
  pasos:['Sentado, sujeta el borde de la silla con la mano derecha (el hombro queda abajo).','Trapecio: lleva la oreja izquierda al hombro izquierdo.','Elevador: gira la nariz hacia la axila izquierda y deja caer la cabeza.','La mano izquierda solo apoya el peso, sin tirar. Repite al otro lado.'],
  siente:'Estiramiento desde la nuca hacia el hombro.',
  error:'Tirar fuerte de la cabeza o dejar subir el hombro.',
  por:'Son los que más trabajan de más cuando la cabeza va adelantada y respiras con el pecho.'},
 psoas:{n:'Elongación de psoas en estocada arrodillada',tipo:'sol',zona:'Psoas-ilíaco',fig:'psoas',
  pasos:['Una rodilla en el suelo (con cojín) y el otro pie adelante.','Mete la pelvis (cola abajo) y aprieta el glúteo de la pierna de atrás.','Solo con eso ya debería estirar. Si no, lleva el cuerpo un poco adelante sin arquear.','Para más, sube el brazo del lado de atrás e inclínate hacia el lado contrario.'],
  siente:'Delante de la cadera de la pierna de atrás.',
  error:'Arquear la lumbar: el estiramiento se va a la espalda.',
  por:'El psoas acortado inclina la pelvis hacia adelante y apaga al glúteo.'},
 nino:{n:'Postura del niño con respiración',tipo:'sol',zona:'Sacroespinal (lumbar)',fig:'nino',
  pasos:['De rodillas, siéntate sobre los talones y lleva el pecho a los muslos.','Brazos estirados adelante o al costado del cuerpo.','Respira hacia la espalda baja: siente que se expande al inhalar.','Relájate en cada exhalación.'],
  siente:'Estiramiento suave en la espalda baja.',
  error:'Si molestan las rodillas, pon un cojín entre glúteos y talones.',
  por:'Suelta los extensores lumbares, que están tensos en el síndrome cruzado inferior.'},
 gato:{n:'Gato-vaca',tipo:'sol',zona:'Movilidad de la columna',fig:'gato',
  pasos:['Cuatro apoyos.','Exhala y redondea la espalda, mirando al ombligo.','Inhala y deja caer el abdomen mirando adelante, sin forzar el cuello.','Muévete vértebra por vértebra.'],
  siente:'La columna se mueve por partes.',
  error:'Ir rápido o colgarse de los hombros.',
  por:'Devuelve movilidad a una columna que pasa muchas horas fija.'},
 foam:{n:'Extensión dorsal sobre rodillo o toalla',tipo:'sol',zona:'Columna dorsal (joroba)',fig:'foam',
  pasos:['Rodillo o toalla enrollada bajo la espalda alta, a la altura de las escápulas.','Manos detrás de la cabeza sosteniéndola; glúteos en el suelo.','Exhala y extiende sobre el rodillo sin arquear la lumbar.','Muévelo un poco más arriba o abajo (nunca en la lumbar ni en el cuello).'],
  siente:'Apertura en la parte alta de la espalda.',
  error:'Hacerlo sobre la zona lumbar.',
  por:'La espalda alta rígida y encorvada obliga al cuello a adelantarse. Moverla es clave para que el resto se pueda corregir.'}
};

/* ---------- Niveles ---------- */
/* s series · n repeticiones · t segundos (por rep si hay n) · l por lado */
var LV=[null,
 {n:'Despertar',meta:'Aprender a sentir y activar lo que está apagado, y soltar lo tenso.',sem:'3 a 4 semanas',
  r:[{id:'resp',s:1,t:180},{id:'chin',s:2,n:10,t:5},{id:'pared',s:2,n:8},{id:'serrato',s:2,n:10},{id:'puente',s:3,n:10,t:3},{id:'deadbug',s:2,n:6,l:1,v:'Solo brazos o solo piernas'},{id:'almeja',s:2,n:12,l:1},{id:'pect',s:2,t:30,l:1},{id:'trap',s:2,t:30,l:1},{id:'psoas',s:2,t:30,l:1},{id:'nino',s:1,t:60},{id:'gato',s:1,n:8}]},
 {n:'Control',meta:'Sostener las posiciones correctas más tiempo y con menos ayuda.',sem:'4 semanas',
  r:[{id:'resp90',s:1,n:6},{id:'chinlift',s:3,n:6,t:8},{id:'ytw',s:2,n:6},{id:'remo',s:3,n:12},{id:'serrato',s:2,n:12},{id:'puente1',s:3,n:8,l:1,v:'Puente con marcha: alterna una pierna arriba'},{id:'deadbug',s:3,n:8,l:1},{id:'birddog',s:2,n:8,l:1,t:3},{id:'plancha',s:3,t:30},{id:'almeja',s:2,n:15,l:1,v:'Con banda elástica'},{id:'foam',s:1,n:8},{id:'pect',s:2,t:45,l:1},{id:'psoas',s:2,t:45,l:1}]},
 {n:'Fuerza',meta:'Agregar carga y resistencia a lo que ya controlas.',sem:'5 semanas',
  r:[{id:'resp90',s:1,n:6},{id:'chinlift',s:3,n:8,t:10},{id:'ytw',s:3,n:8,v:'Con 0,5–1 kg por mano'},{id:'remo',s:3,n:15},{id:'serratoq',s:3,n:12,v:'En cuatro apoyos'},{id:'puente1',s:3,n:10,l:1},{id:'deadbug',s:3,n:10,l:1,v:'Con banda o peso liviano en las manos'},{id:'birddog',s:3,n:8,l:1,t:5},{id:'plancha',s:3,t:45},{id:'lateral',s:2,t:30,l:1},{id:'rumano',s:3,n:10,v:'Con palo en la espalda'},{id:'foam',s:1,n:8},{id:'pect',s:1,t:60,l:1},{id:'psoas',s:1,t:60,l:1}]},
 {n:'Integración',meta:'Fuerza en patrones de la vida diaria y el trabajo. Mantención a largo plazo.',sem:'Indefinido',
  r:[{id:'resp90',s:1,n:5},{id:'chinlift',s:3,n:10,t:15},{id:'facepull',s:3,n:15},{id:'ytw',s:3,n:10,v:'Con 1–2 kg por mano'},{id:'serratoq',s:3,n:12,v:'En plancha alta'},{id:'puente1',s:3,n:12,l:1,v:'Con los hombros en un banco o sillón'},{id:'rumano',s:3,n:10,v:'Con mancuernas'},{id:'plancha',s:3,t:60},{id:'lateral',s:3,t:40,l:1},{id:'birddog',s:3,n:10,l:1,t:5},{id:'pect',s:1,t:60,l:1},{id:'psoas',s:1,t:60,l:1}]}
];

/* ---------- Pruebas (evaluación inicial y reevaluaciones) ---------- */
/* dir: 1 = más es mejor, -1 = menos es mejor; v/a: umbral verde / amarillo */
var TESTS={
 neck:{n:'Resistencia del cuello',u:'s',fig:'chinlift',tipo:'crono',dir:1,v:30,a:15,zona:'cuello',
  how:['Acostado boca arriba, rodillas dobladas.','Mete el mentón (papada) y despega la cabeza 2–3 cm.','Inicia el cronómetro y detenlo cuando el mentón se adelante, la cabeza caiga o aparezca dolor.'],
  ref:'Referencia: menos de 15 s es débil; 30–40 s es lo esperable en adultos sanos.'},
 wall:{n:'Distancia nuca–pared',u:'cm',fig:'pared_test',tipo:'num',dir:-1,v:0,a:3,zona:'cuello',max:15,step:1,
  how:['Ponte de pie con talones, glúteos y espalda alta contra la pared, relajado y sin forzar.','Mira al frente, con la mirada horizontal (no levantes el mentón).','Mide (o estima con los dedos, cada dedo ≈ 1,5 cm) la distancia entre la nuca y la pared.'],
  ref:'0 cm (la nuca toca sin esfuerzo) es lo ideal. Mientras mayor la distancia, más adelantada está la cabeza.'},
 pec:{n:'Largo del pectoral menor',u:'cm',fig:'pecmin',tipo:'num',dir:-1,v:2.5,a:4,zona:'hombros',max:12,step:.5,
  how:['Acostado boca arriba en el suelo, piernas estiradas y brazos relajados al costado.','Que otra persona mida (o pon un objeto recto al lado) la distancia entre la parte de atrás del hombro (acromion) y el suelo.','Mide el lado peor.'],
  ref:'Hasta ~2,5 cm es normal. Más alto = hombro tirado hacia adelante por el pectoral.'},
 arms:{n:'Brazos arriba en la pared',u:'',fig:'pared',tipo:'sel',zona:'hombros',opts:['Sí, sin arquear','Solo arqueando la lumbar','No llego'],sc:[2,1,0],
  how:['Espalda contra la pared, pies a 10 cm y lumbar apoyada.','Sube los brazos estirados hacia arriba por delante.','¿Los pulgares tocan la pared sin que la lumbar se despegue?'],
  ref:'Mide la movilidad de la espalda alta y los hombros.'},
 thomas:{n:'Prueba de Thomas (psoas)',u:'',fig:'thomas',tipo:'sel',zona:'cadera',opts:['Los dos muslos bajan bien','Un lado queda arriba','Los dos quedan arriba'],sc:[2,1,0],
  how:['Siéntate en el borde de una cama firme o mesa y acuéstate abrazando ambas rodillas al pecho.','Suelta una pierna y déjala colgar relajada; la otra sigue abrazada.','Si el muslo que cuelga queda por encima de la horizontal (no toca la cama), el psoas está acortado. Repite al otro lado.'],
  ref:'Lo ideal: el muslo queda apoyado o bajo la horizontal y la rodilla dobla cerca de 90°.'},
 bridge:{n:'Puente a una pierna',u:'s',fig:'puente1',tipo:'crono',dir:1,v:30,a:15,zona:'gluteo',lados:1,
  how:['Puente con una pierna estirada en línea con el muslo.','Cronometra hasta que la pelvis caiga, se ladee o se acalambre la parte de atrás del muslo.','Hazlo con ambos lados; se cuenta el lado más débil.'],
  ref:'Menos de 15 s es glúteo débil. 30 s o más está bien. Una diferencia de más de 10 s entre lados es una asimetría a trabajar.'},
 plank:{n:'Plancha',u:'s',fig:'plancha',tipo:'crono',dir:1,v:60,a:30,zona:'core',
  how:['Plancha de antebrazos con el cuerpo recto.','Cronometra hasta que la cadera caiga, la lumbar duela o pierdas la línea.'],
  ref:'Menos de 30 s es débil; 60 s o más está bien.'},
 bolt:{n:'Pausa de control (respiración)',u:'s',fig:'sentado',tipo:'crono',dir:1,v:25,a:15,zona:'resp',
  how:['Sentado, tranquilo, 1 minuto respirando normal por la nariz.','Después de una exhalación normal (no forzada), tápate la nariz y parte el cronómetro.','Detenlo al primer deseo claro de respirar (no aguantes al máximo). La respiración siguiente debe ser tranquila.'],
  ref:'Menos de 15 s sugiere una respiración alterada (de pecho, rápida). Más de 25 s está bien. Úsala para comparar contigo mismo.'},
 bresp:{n:'Patrón respiratorio',u:'',fig:'resp',tipo:'sel',zona:'resp',opts:['Se mueve más el abdomen y las costillas','Se mueven igual','Se mueve más el pecho (o suben los hombros)'],sc:[2,1,0],
  how:['Sentado o de pie, una mano en el pecho y otra en el abdomen.','Respira normal 5 veces sin corregir nada.','¿Qué mano se mueve más?'],
  ref:'Respirar con el pecho mantiene tensos el cuello y los hombros.'}
};
var TORDER=['wall','neck','pec','arms','thomas','bridge','plank','bresp','bolt'];
var ZONAS={cuello:'Cuello y cabeza',hombros:'Hombros y pecho',cadera:'Cadera (psoas)',gluteo:'Glúteo',core:'Abdomen',resp:'Respiración'};

/* Criterios para pasar de nivel L a L+1 */
var CRIT=[null,
 {ses:10,dias:21,neck:20,bridge:15,plank:30,bolt:15},
 {ses:12,dias:28,neck:30,bridge:30,plank:60,bolt:20,wall:2},
 {ses:15,dias:35,neck:40,bridge:45,plank:90,bolt:25,wall:0,pec:2.5,thomas:2}
];

/* Pausa activa de 2 minutos para el trabajo */
var PAUSA=[{id:'chin',txt:'5 retracciones de mentón de pie, 3 s cada una'},{id:'pared',txt:'5 retracciones de escápulas: atrás y abajo'},{id:'pect',txt:'30 s de pectoral (manos entrelazadas atrás o en un marco)'},{id:'resp',txt:'3 respiraciones lentas: 4 s inhalar, 6 s exhalar'}];

/* Qué hacer en cada momento de la animación: [inicio, mientras se mueve, posición final, al volver] */
var FASES={
 chin:['Acostado, nuca larga y relajada','Mete el mentón, como haciendo papada','Sostén: la nuca no se despega','Suelta lento'],
 chinlift:['Mentón metido','Despega la cabeza 1–2 cm sin soltar el mentón','Sostén con la mirada al techo','Baja apoyando la nuca'],
 resp:['Una mano en el pecho, otra en el abdomen','Inhala: se abren abdomen y costillas','La mano del pecho casi no se mueve','Exhala lento: todo vuelve a bajar'],
 resp90:['Pies en la pared, caderas y rodillas a 90°','Inhala hacia la espalda y los costados','Talones presionan suave la pared','Exhala largo y aprieta el abdomen bajo'],
 pared:['Espalda, cabeza y brazos pegados a la pared (W)','Desliza los brazos hacia arriba sin despegarlos','Arriba en Y, costillas abajo','Baja juntando las escápulas'],
 ytw:['Boca abajo, frente apoyada','Despega los brazos del suelo','Escápulas atrás y abajo','Baja lento'],
 serrato:['Manos en la pared, cuerpo recto como tabla','Dobla los codos y vuelve a estirarlos','Al final, empuja: separa las escápulas','Suelta el empuje y repite'],
 serratoq:['Cuatro apoyos, brazos rectos','Empuja el suelo: sube la espalda alta','Escápulas separadas, codos rectos','Deja bajar el pecho entre las escápulas'],
 remo:['Brazos estirados, banda tensa','Tira llevando los codos atrás','Junta las escápulas','Vuelve lento'],
 facepull:['Banda alta, brazos estirados','Tira hacia la cara con los codos altos','Manos junto a las orejas','Vuelve lento'],
 puente:['Pies apoyados, rodillas dobladas','Aprieta los glúteos y sube la cadera','Hombros, cadera y rodillas en línea','Baja vértebra por vértebra'],
 puente1:['Una pierna estirada al aire','Empuja con el talón de apoyo y sube','La pelvis no se cae hacia un lado','Baja controlando'],
 deadbug:['Brazos al techo, rodillas a 90°','Estira un brazo y la pierna contraria','La lumbar sigue pegada al suelo','Vuelve y cambia de lado'],
 birddog:['Cuatro apoyos, espalda neutra','Estira un brazo y la pierna contraria','Sostén sin girar la cadera','Vuelve y cambia de lado'],
 plancha:['Codos bajo los hombros, antebrazos apoyados','Cuerpo en línea, glúteos apretados','Sostén respirando','Sin hundir ni subir la cadera'],
 lateral:['De lado, codo bajo el hombro','Sube la cadera','Cuerpo en línea recta','Baja lento'],
 almeja:['De lado, rodillas dobladas, pies juntos','Abre la rodilla de arriba','Pies juntos y pelvis quieta','Cierra lento'],
 rumano:['De pie, rodillas un poco dobladas','Lleva la cadera atrás con la espalda recta','El peso baja pegado a las piernas','Sube apretando los glúteos'],
 pect:['Antebrazo en el marco, codo a la altura del hombro','Da un paso adelante; el brazo queda fijo','Siente el estiramiento en el pecho','Vuelve atrás'],
 trap:['Sentado, una mano sujeta la silla','Lleva la oreja hacia el hombro','La otra mano solo acompaña','Vuelve al centro'],
 psoas:['Una rodilla atrás apoyada, tronco recto','Aprieta el glúteo de atrás y lleva la cadera adelante','Siente el frente de la cadera','Vuelve sin arquear la espalda'],
 nino:['Cuatro apoyos','Lleva la cadera hacia los talones','Frente y brazos al suelo: respira','Vuelve a cuatro apoyos'],
 gato:['Gato: espalda redonda, mentón adentro','Pasa lento al otro extremo','Vaca: espalda arqueada, pecho adelante','Vuelve a redondear'],
 foam:['Rodillo bajo la espalda alta, manos tras la cabeza','Extiende la espalda sobre el rodillo','Sostén y respira','Vuelve sin arquear la lumbar']
};
