## Qart Hadasht

Interpretación de la península de Cartagena y de su barrio portuario púnico a escala peatonal. La planta de los talleres, el frente portuario y las embarcaciones son escenografía.

Los materiales fotográficos CC0 de Poly Haven se sirven como WebP locales de hasta 2048 px. [Suelo](https://polyhaven.com/a/dirt_floor), [revoco](https://polyhaven.com/a/clay_plaster), [encalado](https://polyhaven.com/a/white_plaster_rough_01), [sillería](https://polyhaven.com/a/large_sandstone_blocks), [madera](https://polyhaven.com/a/weathered_planks).

El pavimento del mercado utiliza [Stone Floor](https://polyhaven.com/a/stone_floor) de Dimitrios Savva. La muralla utiliza [Sandstone Blocks 05](https://polyhaven.com/a/sandstone_blocks_05) de Rob Tuytel. La trama de los tejidos procede de [Rough Linen](https://polyhaven.com/a/rough_linen) de colormass y Rico Cilliers. Se sirven copias locales de Poly Haven con licencia CC0.

## Relieve y trazado urbano (propuesta vigente desde 2026-12)
- Relieve: MDT05 del IGN (CC BY 4.0, IGN). Lo genera `scripts/gen-mundo.py` a partir de `docs/research/`.
- **Hipótesis**: la orilla de 209 a. C. estaba a 7,5 m sobre el suelo actual (8 m en el istmo) y el suelo de la península se repone como tierra. Los nueve controles arqueológicos se cumplen, pero el interior del recinto y la calle Serreta son tierra por imposición, así que no confirman nada.
- La loma alargada al este del istmo se conserva aunque puede ser un montón industrial moderno. Lejos de la ciudad solo se borran las lenguas de tierra estrechas (diques); quedan otras obras actuales.
- Muralla en alto solo en las vaguadas entre colinas; en las cumbres queda un murete sin torres, porque el cerro ya defiende. Es criterio del usuario y coherente con los textos, no un hallazgo arqueológico.
- **Costa (hipótesis, decidida por el usuario)**: sigue el esquema de la batalla de Wikimedia Commons (`Cartagena 209 aC.svg`, P4K1T0, CC BY-SA 4.0, sin fuentes): laguna cerrada al norte y noroeste (222 ha; la UPCT da 202 ha al Almarjal sin precisar época), cabo al oeste, canal de unos 36 m con puente y sin islotes. El cabo es lo menos apoyado. `scripts/gen-mundo.py --costa-actual` devuelve la costa anterior. No se explica en el juego.
- El mundo va girado: el muelle mira a -Z, que corresponde al rumbo 243°.
- Muralla (`muralla.json`), calles, casas, aljibes y pozos (`ciudad_75/ciudad.json`): interpretación. El barrio del muelle sigue construido a mano y sustituye a lo que la propuesta ponía en ese sitio.

## Asedio
- Salida de Magón con 2.000 ciudadanos por la puerta del istmo y espera romana junto al campamento para alejarlos (Polibio X,12). Posiciones y formación: interpretación.
- Ataque de distracción por el puente del canal (extremo opuesto): **hipótesis decidida por el usuario; Polibio y Livio no lo recogen**. Sin rótulos en el juego.
- Posiciones en `docs/research/despliegue/despliegue.json` (Polibio X, 8-17; Livio XXVI, 42-47). Las figuras son una muestra representativa, no las cifras completas.
- El rodeo de los 500 hasta la orilla norte es una propuesta del usuario: **los textos no mencionan ningún rodeo**. No se explica en el juego.
- Las tropas púnicas reutilizan la figura de baja resolución del legionario, teñida: es provisional.

## Recursos y personajes

La columna del Almarjal usa una variante local sin escudos de `roman_legionary.glb`, generada con `scripts/marsh-model.py`. Las figuras de fondo comparten ocho poses generadas con `../game-assets/tools/blender/bake_crowd_poses.py`. La indumentaria adicional de la guardia púnica se genera en Three.js y es una interpretación artística.

El recurso anterior `cartagena-terrain-crop.bin` procede de Mapzen Terrain Tiles, teselas Terrarium de nivel 12. Malla de 161 × 161 muestras a 50 m, centrada en 37.596 N, 0.985 O y comprimida al 18 % para el horizonte. El primer plano y la orilla son interpretativos. [Origen y créditos](https://github.com/tilezen/joerd/blob/master/docs/attribution.md).

Los niños (`punic_child.glb`, niña de ~7 años, y `punic_boy.glb`, niño de ~10) se generan con `../game-assets/tools/blender/punic_characters.py` (MPFB2 + Quaternius UAL, CC0), con túnica y sandalias como los adultos; en el juego se escalan entre ~4 y ~12 años. El tono de piel varía por persona (aleatorio con semilla fija, de oliváceo a claro). La indumentaria infantil es una interpretación, no una fuente.

Los seis arquetipos de personajes púnicos (`public/qart/characters/punic_*.glb`: guardia cartaginés, mercader, alfarera, estibador, ciudadana y anciano) se han generado con el pipeline compartido `../game-assets/tools/blender/punic_characters.py` sobre MPFB2 (MakeHuman, CC0), ojos comunitarios MakeHuman (CC0) y animaciones retargeteadas de Quaternius Universal Animation Library (CC0).

## Verificación de hechos históricos

Criterio del proyecto: solo se usa lo que se puede comprobar en una fuente. Un vídeo divulgativo y su transcripción se consultaron para contrastar y **no se usan como fuente**. Se emplea sí el documento «Casas en la Cartagena Púnica» (`docs/cartagena 209ac/`), en el que confía el autor del proyecto; sus citas arqueológicas no se han podido comprobar: tres de los cuatro PDF que cita son escaneos sin texto y el cuarto supera el límite de descarga.

Leído en el texto de Polibio, X (traducción Loeb, Paton; LacusCurtius), hasta 10, 19:
- Península con mar al este y al sur y laguna al oeste; istmo de no más de dos estadios (10, 4). Canal artificial entre la laguna y el mar, con un puente (10, 12-13).
- Cinco colinas: dos altas, con el templo de Asclepio y un palacio atribuido a Asdrúbal, y tres bajas al norte (Vulcano, Aletes, Saturno) (10, 10-11). **Discrepancia:** Polibio coloca la colina del templo de Asclepio al este y la del palacio al oeste; `mapa_rico` coloca el Esculapio (Concepción) y el Molinete en el lado oeste. El plano es una reconstrucción moderna y manda en el trazado, pero la diferencia queda anotada.
- Perímetro de la muralla: no más de 20 estadios (11, 4). La muralla del proyecto mide unos 3.270 m (17,7 estadios de 185 m).
- Magón: regimiento de 1.000 hombres, mitad en la ciudadela y mitad en la colina del este; 2.000 ciudadanos armados contra el campamento (12, 2-3).
- Vadeo: 500 hombres con escalas; pescadores informaron de que la laguna era poco profunda y vadeable (8, 6; 14, 2). Las almenas del lado de la laguna estaban desiertas (14, 13).
- Prisioneros: algo menos de 10.000; unos 2.000 artesanos (16, 6-10); barcos capturados: 18 (16, 13); rehenes: más de 300 (18, 3). Mandonio es hermano de Andobales (Indíbil) y su esposa habla a Escipión (18, 7).

No verificado (no se usa como dato): mediodía, viento del norte y agua «hasta el ombligo» en el vadeo; cifras de catapultas, ballestas, escorpiones y estandartes; todo lo de Livio (XXVI).

## Árboles
- Hojas propias (`scripts/gen-arboles.py`); corteza `corteza.jpg` de Poly Haven (CC0), copiada del proyecto `shooter`.

## Animales
- Modelos propios (`scripts/gen-animales.py`, Blender).
- Gallinas, perros, burros y cabras dentro de la ciudad: reconstrucción plausible a partir del mundo fenicio y púnico. No hay comprobación de restos de fauna de la Cartagena púnica.

## Aljibes y opus africanum (documento «Casas en la Cartagena Púnica»)

- **Aljibes.** La palabra «aljibe» es árabe, pero las cisternas no lo son: el documento recoge cisternas «a bagnarola» (de tradición púnico-helenística) y cisternas de finales del dominio cartaginés junto a la Muralla Púnica. En el juego se ve solo la boca de una cisterna con brocal de piedra, losa a medio correr y canal de entrada de agua de lluvia (`src/render/qart-street-props.ts`), repartida por las calles y con dos junto a la ciudadela del Molinete. La cámara subterránea no se modela. Los pozos que había antes se han quitado: el documento no los cita.
- **Opus africanum.** Pilares de sillar de 50 × 50 × 100 cm cada metro con paños de mampostería entre ellos, en el primer metro del muro (San Cristóbal la Larga n.º 36). Se aplican a la mitad de las casas (las variantes impares), en la fachada y sin tapar la puerta; el resto de las casas conserva el zócalo liso. Es una interpretación de dónde se usó, no un dato por casa.
- Las medidas del documento no se han podido comprobar en sus fuentes (escaneos sin texto).

## Indumentaria e imagen: qué es interpretación

- Las túnicas, mantos, tocados, cinturones y colores de los habitantes son una interpretación verosímil: no hay en este proyecto ninguna fuente sobre la indumentaria de Qart Hadasht. No presentarlos en clase como dato.
- El equipo de los soldados (casco, escudo, coraza, cota de malla romana) es igualmente una reconstrucción de la época, no contrastada pieza a pieza.
- El posprocesado (resplandor, etalonado, viñeta; `src/render/qart-post.ts`) es solo estética y no representa nada histórico.

## Vegetación

- Esparto: es la planta dominante porque las fuentes grecolatinas asocian la zona con él (Plinio; *campus spartarius*). Lo consultado es un resumen de buscador de trabajos de la Universidad de Murcia; el pasaje de Estrabón (III, 4, 9) no se ha leído.
- Pino, lentisco y carrizo: interpretación del paisaje mediterráneo, sin fuente arqueobotánica consultada.
- No hay chumberas ni pitas: proceden de América.
- La densidad y la posición de cada planta son aleatorias (semilla fija).


## Imágenes y culto: decisión de diseño (no mostrar explicaciones en el juego)

- Ni Polibio (X, 10-19) ni Livio (XXVI, 42-51) mencionan estatuas ni imágenes de culto en Qart Hadasht; Polibio solo nombra el templo de Asclepio. Que falten no prueba que no existieran.
- Al pasar la ciudad al 3D: imagen de culto pequeña dentro del templo de Asclepio (Eshmún); betilo o estela con altar en otros lugares de culto; pebeteros de Tanit en algunas casas; ninguna estatua en calles ni plazas.
- Es una hipótesis. Por decisión del usuario, el juego no la explica ni la presenta como dato.

## Vida en la ciudad, calles y orilla

- **Gente en las puertas y concentraciones de soldados** (`src/render/qart-life.ts`): hipótesis de ambientación. Las fuentes dicen que Magón armó a 2.000 vecinos (Polibio X, 12; Livio XXVI, 43-44), pero no dónde ni cómo. No se explica en el juego.
- **Animaciones**: Universal Animation Library de Quaternius (CC0), adaptadas a los personajes púnicos con `scripts/gen-acciones.py`.
- **Calles**: el trazado es el de la propuesta; el firme (tierra, bordillo de piedra, roderas) es supuesto.
- **Columna romana en el cabo**: fuera de la misión se sitúa en el arranque del cabo oeste, mirando al puente, por decisión del usuario; en la misión sigue vadeando la laguna.
- **Falso río**: la costa rellena una lengua de mar estrecha al oeste de la bahía que venía del puerto actual.
- **Puerto** (hipótesis): muelle de piedra a lo largo de todo el frente de la muralla del mar, con embarcaderos, por petición del usuario; el relieve se draga delante.
- **Calles curvas** (hipótesis): `gen-mundo.py` ondula a la vez calles, casas y aljibes.

## Galeras (`src/render/qart-galeras.ts`): reconstrucción, no presentar como dato

- Quinquerreme: unos 40-45 m de eslora y 5 m de manga en la flotación (otros proponen 6-7 m), tres órdenes de remos con 2+2+1 remeros (unos 270-300; hay reconstrucciones distintas), cubierta corrida. No se ha identificado ningún pecio de quinquerreme. https://en.wikipedia.org/wiki/Hellenistic-era_warships
- Espolón de bronce de tres aletas, como los de las islas Egadas (241 a. C.). https://honorfrostfoundation.org/wp-content/uploads/2024/10/Reassessing-Polybius-account-of-the-Battle-of-Aegates-241-BCE-using-the-underwater-material-culture-found-at-the-Egadi-Islands.pdf
- Cartago: mismo tipo de casco (según Polibio, Roma copió una quinquerreme cartaginesa capturada). El pecio púnico de Marsala (s. III a. C., marcas de carpintero en letras púnicas, construcción prefabricada; su tipo se discute) no es una quinquerreme. https://en.wikipedia.org/wiki/Marsala_Punic_shipwreck
- Mercantes púnicos: *gaulos* (panzudo, extremos altos, vela cuadra, timones de espadilla) e *hippos* (menor, con cabeza de caballo en la proa). https://www.worldhistory.org/article/911/carthaginian-trade/ . Livio (XXVI, 47) cuenta 63 cargueros tomados en el puerto; se muestran nueve (cinco en baja calidad). Medidas, carga de ánforas y posición: hipótesis.
- Sin *corvus*: Polibio (I, 22) lo describe en la primera guerra púnica y no consta que se usara después.
- Hipótesis de librea y ornamento: colores, ojos, escudos en la borda solo en las romanas, toldo de popa; en las púnicas, roda recta y popa en cuello de cisne con disco y creciente.
- Las fuentes en línea las reunió el agente coordinador en una búsqueda; lo de Athlit, Morrison y Coates o la iconografía del ojo y el aphlaston es conocimiento general no contrastado.
- **Cascos del Almarjal**: Montefortino sin penacho, como interpretación para el vadeo nocturno; la línea en combate llevaría tres plumas moradas o negras (Polibio VI, 23).
- **Perro y burro**: modelos de Quaternius (ShibaInu y Donkey, pack de animales animados, CC0), en `../game-assets/src/downloaded/quaternius-animals`; congelados en reposo y en grises para teñirlos (`scripts/gen-animales.py`).
- **Arbustos**: `arbusto.glb`, derivado de `shooter/public/models/bush_alpine.glb` (generado allí con texturas CC0) por `scripts/gen-arbusto.py`.

## Tropas del asedio (`src/render/qart-ejercitos.ts`, `qart-tropa-horneada.ts`): reconstrucción

- Romanos según Polibio VI, 19-23: Montefortino con tres plumas moradas o negras, pectoral (hastati) o malla, scutum oval curvo, pilum (hasta los triarii), gladius, greba izquierda, vélites con piel de lobo y parma, enseña por manípulo.
- Púnicos de la salida (Polibio X, 12; Livio XXVI, 44): ciudadanos armados. Túnicas, corazas de lino, cascos, escudos y armas mezclados son hipótesis; no hay uniforme documentado.
- Las figuras cercanas se derivan en el navegador de `punic_guard.glb` (con su atuendo) y `roman_legionary.glb`; las lejanas se dibujan por código. Ningún modelo descargado nuevo.

## Campamento de Escipión (`src/render/qart-campamento.ts`)

- Fuentes y medidas: `docs/research/campamento-romano-209ac.md`. Atestiguado: empalizada y doble foso solo por fuera, abierto a la ciudad (Polibio X, 9; Livio XXVI, 42), estacas ramosas entrelazadas (Polibio XVIII, 18) y los elementos del campamento tipo (Polibio VI).
- Reconstrucción, no presentar como dato: medidas del foso y del terraplén, número y posición del paso (donde lo cruza la marcha), disposición interior, tiendas de 3 m, mulas, hogueras, impedimenta y puestos de guardia. No es el plano polibiano.

## Cascos y tocados púnicos de la tropa (`src/render/qart-cascos.ts`): reconstrucción

- Geometría propia hecha por código sobre la cabeza de `punic_guard.glb`; ningún modelo ni textura descargados.
- Pilos, Montefortino, casco frigio con cresta, casco de hierro de ala corta, gorro de cuero, gorro de fieltro y cabeza descubierta (pelo corto o rizado). Son tipos mediterráneos de la época; qué llevaban los vecinos armados (Polibio X, 12) no está documentado: la mezcla es hipótesis y el juego no la explica.
