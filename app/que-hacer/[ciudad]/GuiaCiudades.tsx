import Link from "next/link";
import { Fragment } from "react";

const guias = {
"alcaniz": {
  "intro": "Descubre Alcañiz por libre entre la Plaza de España, la arquitectura del centro y la Glorieta junto al Guadalope. Combina el paseo con cocina del Bajo Aragón y organiza aparte la subida al Castillo de los Calatravos y las visitas guiadas.",
  "sections": [
    [
      "La plaza, la Lonja y el Ayuntamiento",
      "Comienza en la [Plaza de España](/lugar/plaza-espana-alcaniz). El [Ayuntamiento](/lugar/ayuntamiento-alcaniz), del siglo XVI, y la [Lonja gótica](/lugar/lonja-alcaniz), del XV, permiten comparar dos estilos en unos pocos pasos. Detente ante sus fachadas y arquerías. La propuesta recorre el espacio público; el uso administrativo y las visitas interiores tienen condiciones propias."
    ],
    [
      "Santa María y la ciudad bajo tierra",
      "Acércate a la [iglesia de Santa María la Mayor](/lugar/iglesia-santa-maria-mayor-alcaniz), de gran volumen barroco y torre medieval conservada. Turismo distingue el acceso a la iglesia de las visitas a la sacristía y la torre. Los pasadizos, la bodega y la nevera añaden otra perspectiva del centro: consulta las visitas y reservas en la oficina municipal de Turismo."
    ],
    [
      "La Glorieta y el castillo como ampliación",
      "El paseo termina ante la [Fuente de los 72 Caños](/lugar/fuente-72-canos-alcaniz), en la Glorieta de Telmo Lacasa. Para ampliar la jornada, el Castillo de los Calatravos está en la loma de Pui Pinos, fuera de los 700 metros del paseo. La subida tiene pendiente y la visita patrimonial requiere consultar y reservar con Turismo; el servicio hotelero del Parador se organiza por separado."
    ],
    [
      "Sabores del Bajo Aragón y tus eventos",
      "Busca una torta de pimiento o una torta de alma, o reserva una comida basada en la cocina local. El aceite del Bajo Aragón, el jamón de Teruel y el melocotón de Calanda forman parte de los productos que destaca Turismo municipal. Consulta la temporada y los ingredientes en cada establecimiento. Si combinas el día con un evento, revisa su recinto y horario en la ficha."
    ]
  ],
  "sources": [
    [
      "Turismo municipal · Plaza de España",
      "https://turismo.alcaniz.es/es/p/13-plaza-de-espana"
    ],
    [
      "Turismo municipal · Santa María",
      "https://turismo.alcaniz.es/es/p/14-ex-colegiata-de-santa-maria-la-mayor"
    ],
    [
      "Turismo municipal · Castillo y reservas",
      "https://turismo.alcaniz.es/es/p/10-castillo-de-la-orden-de-calatrava"
    ],
    [
      "Turismo municipal · Información y visitas",
      "https://turismo.alcaniz.es/es/p/24-oficina-de-turismo"
    ],
    [
      "Turismo municipal · Gastronomía",
      "https://turismo.alcaniz.es/es/p/18-gastronomia"
    ],
    [
      "Catálogo Cultural Bajo Aragón · Fuente de los 72 Caños",
      "https://www.catalogoculturalbajoaragon.es/artistico_monumental/la-fuente-de-los-72-canos-de-la-glorieta/"
    ]
  ]
},
"penafiel": {
  "intro": "Descubre Peñafiel por libre entre la Plaza del Coso, el patrimonio del casco histórico y la cultura de la Ribera del Duero. Combina el paseo por el centro con una pausa gastronómica y, si dispones de más tiempo, organiza por separado la subida al castillo y las visitas interiores.",
  "sections": [
    [
      "El Coso y San Pablo",
      "Comienza en la [Plaza del Coso](/lugar/plaza-coso-penafiel), reconocible por sus casas tradicionales y balcones de madera. Es un espacio ligado a las celebraciones de la villa; comprueba los accesos cuando haya eventos. Continúa hasta el [Convento de San Pablo](/lugar/convento-san-pablo-penafiel), vinculado al infante don Juan Manuel. Observa los arcos de ladrillo del exterior y consulta las modalidades de visita si quieres entrar."
    ],
    [
      "Santa María y la vida cotidiana de la Ribera",
      "La [iglesia de Santa María](/lugar/iglesia-santa-maria-museo-arte-sacro-penafiel), en la Plaza de España, alberga el Museo Comarcal de Arte Sacro. Su visita interior requiere comprobar la apertura y las entradas. Continúa hasta la Casa Museo de la Ribera, donde las visitas teatralizadas acercan la vida local de comienzos del siglo XX. Hay que reservar y el Ayuntamiento anuncia cierre desde mediados de diciembre hasta febrero; confirma la fecha de reapertura."
    ],
    [
      "La Torre del Reloj y el castillo como ampliación",
      "Termina el paseo del centro ante la [Torre del Reloj](/lugar/torre-reloj-penafiel), vestigio de la antigua iglesia de San Esteban visitable solo por fuera. El [Castillo de Peñafiel](/lugar/castillo-penafiel) y su Museo Provincial del Vino quedan en lo alto del cerro, fuera del recorrido de 1,1 km. Para añadirlos, reserva tiempo para la pendiente, el acceso y la visita."
    ],
    [
      "Lechazo, cultura del vino y eventos",
      "El lechazo asado al horno de leña es una de las especialidades que destaca ACEVIN para Peñafiel. Consulta la oferta y reserva con el establecimiento. El Museo Provincial del Vino permite completar la jornada con la cultura vitivinícola de la comarca. Si coincides con un evento, comprueba su programación, ubicación y condiciones en la ficha antes de organizar el día."
    ]
  ],
  "sources": [
    [
      "Ayuntamiento · Plaza del Coso",
      "https://www.penafiel.es/plaza-del-coso"
    ],
    [
      "Ayuntamiento · San Pablo",
      "https://www.penafiel.es/el-convento-de-san-pablo"
    ],
    [
      "Ayuntamiento · Museo de Arte Sacro",
      "https://www.penafiel.es/museo-comarcal-de-arte-sacro"
    ],
    [
      "Ayuntamiento · Casa Museo de la Ribera",
      "https://www.penafiel.es/casa-museo-de-la-ribera"
    ],
    [
      "Ayuntamiento · Torre del Reloj",
      "https://www.penafiel.es/torre-del-reloj"
    ],
    [
      "Ayuntamiento · Castillo de Peñafiel",
      "https://www.penafiel.es/castillo-de-penafiel"
    ],
    [
      "ACEVIN · Peñafiel y gastronomía",
      "https://www.acevin.es/penafiel"
    ]
  ]
},
"montblanc": {
  "intro": "Descubre Montblanc con un paseo por libre que enlaza una de las puertas de su muralla, las iglesias del centro, la Plaça Major y el Pont Vell. Combina las paradas exteriores con una pausa de pastelería o cocina local y organiza las visitas interiores según su apertura.",
  "sections": [
    [
      "La muralla y Sant Miquel",
      "Comienza junto al [Portal de Sant Jordi](/lugar/portal-sant-jordi-montblanc), donde la tradición sitúa el episodio del dragón. Observa la torre desde la calle y continúa hasta la [iglesia de Sant Miquel](/lugar/iglesia-sant-miquel-montblanc), de fachada románica e interior gótico. Para conocer su cubierta de madera policromada o subir a la muralla, consulta las visitas y entradas disponibles."
    ],
    [
      "La Plaça Major y Santa Maria",
      "Pasea por la [Plaça Major](/lugar/placa-major-montblanc) y observa las fachadas antes de acercarte a la [iglesia de Santa Maria la Major](/lugar/iglesia-santa-maria-major-montblanc). Su gran volumen gótico marca la parte alta del casco histórico. La parada propone el exterior; entrar al templo o visitar el campanario requiere comprobar tarifas, horarios y cierres especiales."
    ],
    [
      "Terminar junto al Francolí",
      "Sigue hacia el [Pont Vell](/lugar/pont-vell-montblanc), al norte del casco antiguo. El puente medieval formó parte del camino real y permite completar el paseo junto al río Francolí. Utiliza los accesos señalizados y reserva tiempo para las fotografías y el regreso. Esta propuesta no incluye una excursión por la ribera ni a las montañas de Prades."
    ],
    [
      "Una pausa y los eventos de la villa",
      "Busca merlets, montblanquins o coques en las pastelerías, o reserva una comida si dispones de más tiempo. Las calçotades tienen temporada y requieren consultar disponibilidad con el establecimiento. Si combinas el paseo con Terrània o la Setmana Medieval, revisa la ficha del evento para confirmar fechas, programación, recintos y entradas antes de organizar el día."
    ]
  ],
  "sources": [
    [
      "Turismo de Montblanc · Portal de Sant Jordi",
      "https://www.montblancmedieval.cat/que-hacer/monumentos/militares/portal-de-sant-jordi"
    ],
    [
      "Turismo de Montblanc · Sant Miquel",
      "https://www.montblancmedieval.cat/que-hacer/monumentos/religiosos/iglesia-de-sant-miquel"
    ],
    [
      "Turismo de Montblanc · Santa Maria",
      "https://www.montblancmedieval.cat/que-hacer/monumentos/religiosos/iglesia-de-santa-maria?set_language=es"
    ],
    [
      "Turismo de Montblanc · Pont Vell",
      "https://www.montblancmedieval.cat/que-hacer/monumentos/civiles/pont-vell"
    ],
    [
      "Turismo de la Conca de Barberà · Montblanc",
      "https://concadebarberaturisme.cat/pobles/montblanc/"
    ]
  ]
},
"villena": {
  "intro": "Descubre Villena con un paseo por libre que enlaza el Teatro Chapí, las plazas del centro y las iglesias del casco histórico antes de subir al Castillo de la Atalaya. Combina los exteriores con una pausa gastronómica y organiza las visitas interiores según su apertura y las reservas disponibles.",
  "sections": [
    [
      "Teatro Chapí y Plaza de Santiago",
      "Comienza ante el [Teatro Chapí](/lugar/teatro-chapi-villena), inaugurado en 1925. La parada propone contemplar su exterior; las funciones y las visitas guiadas tienen programación propia. Continúa hasta la [iglesia de Santiago](/lugar/iglesia-santiago-villena), junto a la oficina de turismo, donde puedes consultar las modalidades de visita."
    ],
    [
      "Plaza Mayor y El Rabal",
      "Desde Santiago, sigue por Teniente Hernández Menor hasta la [Plaza Mayor](/lugar/plaza-mayor-villena). Observa el espacio que fue centro del comercio local y continúa hacia la [iglesia de Santa María](/lugar/iglesia-santa-maria-villena), en El Rabal. El acceso a los templos está sujeto a su apertura y a las celebraciones religiosas."
    ],
    [
      "La subida al Castillo de la Atalaya",
      "Termina ante el [Castillo de la Atalaya](/lugar/castillo-atalaya-villena). Deja margen para la pendiente y los descansos, lleva calzado cómodo y adapta el paseo al calor. Contemplar su exterior y visitar el recinto son planes distintos: consulta las entradas y las condiciones vigentes antes de subir."
    ],
    [
      "Una pausa gastronómica",
      "Consulta la sección gastronómica para elegir una comida o una parada breve según la oferta del día. Comprueba los precios y la disponibilidad con cada establecimiento. Las consumiciones y las visitas interiores se pagan y organizan por separado. Deja margen para regresar a tu alojamiento o llegar al próximo evento."
    ]
  ],
  "sources": [
    [
      "Villena Turismo · un día en la ciudad",
      "https://turismovillena.com/portfolio/villena-en-1-dia/"
    ],
    [
      "Villena Turismo · Teatro Chapí",
      "https://turismovillena.com/portfolio/teatro-chapi/"
    ],
    [
      "Villena Turismo · Castillo de la Atalaya",
      "https://turismovillena.com/portfolio/castillo-de-atalaya/"
    ]
  ]
},
"irun": {
  "intro": "Descubre Irun con un paseo por el centro que combina la memoria romana de Oiasso, sus plazas y la arquitectura histórica. Esta propuesta por libre enlaza cinco lugares y una pausa para conocer la cocina del Bidasoa. Organiza las visitas interiores según su apertura y deja margen para llegar a tu evento.",
  "sections": [
    [
      "Santa Elena y la memoria romana",
      "Empieza junto a la [ermita de Santa Elena](/lugar/ermita-santa-elena-necropolis-irun), donde se conserva una necrópolis relacionada con Oiasso. El paseo permite contemplar el exterior. Para conocer los restos arqueológicos del interior, consulta y organiza la visita guiada con el Museo Romano Oiasso."
    ],
    [
      "La plaza y la arquitectura civil",
      "Continúa hacia el [Ayuntamiento de Irun](/lugar/ayuntamiento-plaza-san-juan-harria-irun), ante la Plaza San Juan Harria. Observa su fachada y sigue hasta el [Palacio de Arbelaiz](/lugar/palacio-arbelaiz-irun), en la calle de la Iglesia. Estas dos paradas proponen contemplar los edificios desde el espacio público."
    ],
    [
      "El Juncal y el Museo Oiasso",
      "Acércate a la [iglesia de Santa María del Juncal](/lugar/iglesia-santa-maria-juncal-irun) y termina junto al [Museo Romano Oiasso](/lugar/museo-romano-oiasso-irun). El templo mantiene actividad religiosa; el museo tiene horarios y tarifas propios. Si quieres visitar las termas, consulta las modalidades disponibles antes de organizar el día."
    ],
    [
      "Una pausa gastronómica en el Bidasoa",
      "Elige una parada de pintxos o una comida según la carta y los horarios. Las visitas, entradas y consumiciones se organizan por separado. La Ruta del Pintxo Romano tiene programación propia vinculada a Dies Oiassonis; comprueba la edición vigente. Una salida al monte San Marcial o a Plaiaundi requiere ampliar la planificación y no forma parte de estas cinco paradas."
    ]
  ],
  "sources": [
    [
      "Ayuntamiento de Irun · patrimonio histórico",
      "https://www.irun.org/es/turismo-ciudad/turismo-ven-irun/cultura/patrimonio-historico"
    ],
    [
      "Museo Oiasso · museo y colecciones",
      "https://www.oiasso.com/es/museo/el-museo"
    ],
    [
      "Museo Oiasso · Santa Elena",
      "https://www.oiasso.com/es/ciudad-romana/necropolis-santa-elena"
    ],
    [
      "Ayuntamiento · Palacio de Arbelaiz",
      "https://www.irun.org/es/entidades-servicios/25-edificios-significativos-palacio-de-arbelaiz?iden=4611"
    ],
    [
      "Turismo del Bidasoa · gastronomía",
      "https://www.bidasoaturismo.com/donde-comer-en-irun/"
    ]
  ]
},
"santa-cruz-de-tenerife": {
  "intro": "Descubre Santa Cruz de Tenerife con un paseo entre el frente marítimo, La Recova y los jardines del centro. Esta propuesta por libre enlaza cinco lugares y una pausa para conocer la cocina canaria. Organiza los interiores según su apertura y reserva tiempo para las compras, el descanso o un evento.",
  "sections": [
    [
      "Empezar junto al Auditorio",
      "Comienza ante el [Auditorio de Tenerife Adán Martín](/lugar/auditorio-tenerife-adan-martin-santa-cruz) y observa su arquitectura desde el frente marítimo. Puedes recorrer el exterior antes de entrar en el centro. Si quieres una visita guiada o asistir a un concierto, comprueba la programación y reserva por separado."
    ],
    [
      "La Recova y el casco histórico",
      "Continúa hasta el [Mercado de Nuestra Señora de África](/lugar/mercado-nuestra-senora-africa-santa-cruz), conocido como La Recova. Sus patios y puestos invitan a una pausa para descubrir el producto local. Acércate después a la [iglesia de la Concepción](/lugar/iglesia-concepcion-santa-cruz-tenerife). Elige una salida matinal si quieres encontrar actividad en el mercado y confirma la apertura del templo."
    ],
    [
      "Plazas y jardines del centro",
      "Sigue hacia la [Plaza de España](/lugar/plaza-espana-santa-cruz-tenerife) y su entorno junto a la Plaza de la Candelaria. Termina en el [Parque García Sanabria](/lugar/parque-garcia-sanabria-santa-cruz), entre vegetación y esculturas al aire libre. Deja tiempo para descansar antes de volver a las calles del centro."
    ],
    [
      "Una pausa canaria y visitas por separado",
      "Completa el paseo con papas arrugadas, mojos, gofio o pescado según la carta del día. Las comidas, compras y entradas se organizan por separado. El itinerario recorre el centro de Santa Cruz; una salida a Las Teresitas o Anaga requiere otra planificación y no está incluida en estas cinco paradas."
    ]
  ],
  "sources": [
    [
      "Auditorio de Tenerife · información y visitas",
      "https://www.auditoriodetenerife.com/es/informacion/"
    ],
    [
      "Turismo de Tenerife · La Recova",
      "https://www.webtenerife.com/que-hacer/ocio/compras/mercados/mercado-nuestra-senora-de-africa/"
    ],
    [
      "Turismo de Tenerife · centro histórico",
      "https://www.webtenerife.com/que-visitar/lugares-historicos/centros-historicos/centro-historico-de-santa-cruz/"
    ],
    [
      "Turismo de Tenerife · Parque García Sanabria",
      "https://www.webtenerife.com/que-visitar/jardines-y-parques/parque-garcia-sanabria/"
    ],
    [
      "Turismo de Tenerife · gastronomía y mercados",
      "https://www.webtenerife.com/elblog/2026/10/guia-de-gastronomia-vino-y-mercados-locales-de-tenerife"
    ]
  ]
},
"la-baneza": {
  "intro": "Descubre La Bañeza con un paseo por el centro que enlaza iglesias, capillas y la Plaza Mayor. Esta propuesta por libre combina cinco paradas y una pausa para conocer la cocina bañezana. Puedes añadir el CITBA si dispones de más tiempo, organizando las visitas interiores según su apertura.",
  "sections": [
    [
      "Empezar junto a San Salvador",
      "Comienza en la [iglesia de San Salvador](/lugar/iglesia-san-salvador-la-baneza), vinculada al origen histórico de la ciudad y a la Vía de la Plata. Contempla el ábside y la portada desde el exterior. Si quieres entrar, adapta el paseo a la apertura del templo y a sus celebraciones."
    ],
    [
      "Las capillas y la Semana Santa bañezana",
      "Continúa por la [capilla de las Angustias](/lugar/capilla-cofradia-angustias-soledad-la-baneza) y después por la [capilla de Jesús Nazareno](/lugar/capilla-cofradia-jesus-nazareno-la-baneza), sede del Museo Imaginero. Ambas permiten acercarse al patrimonio procesional de la ciudad. La ruta propone sus exteriores; consulta con sus responsables las visitas a los interiores."
    ],
    [
      "Santa María y la Plaza Mayor",
      "Sigue hacia la [iglesia de Santa María](/lugar/iglesia-santa-maria-la-baneza) y termina ante el [Ayuntamiento](/lugar/ayuntamiento-plaza-mayor-la-baneza). Recorre el entorno de la Plaza Mayor, observa sus edificios y reserva una pausa para las alubias, la cocina local o los imperiales. Las comidas y visitas se organizan por separado."
    ],
    [
      "Añadir el CITBA si tienes más tiempo",
      "Como ampliación fuera de las cinco paradas, el CITBA y la antigua fábrica de harinas La Única permiten conocer la historia de la ciudad y parte de su patrimonio industrial. Confirma la apertura con la Oficina de Turismo antes de organizar la visita. Esta extensión no está incluida en el mapa del paseo."
    ]
  ],
  "sources": [
    [
      "Ayuntamiento de La Bañeza · patrimonio",
      "https://www.aytobaneza.es/turismo-y-ocio/monumentos/"
    ],
    [
      "Ayuntamiento · CITBA",
      "https://www.aytobaneza.es/turismo-y-ocio/museos/"
    ],
    [
      "Turismo municipal · gastronomía",
      "https://www.turismolabaneza.es/gastronomia"
    ]
  ]
},
"talavera-de-la-reina": {
  "intro": "Descubre Talavera de la Reina con un paseo que combina cerámica, jardines y casco histórico. Esta propuesta por libre enlaza cinco lugares, desde la Basílica del Prado hasta la Plaza del Pan. Elige las visitas interiores según sus aperturas y deja tiempo para comer antes de un concierto o una función.",
  "sections": [
    [
      "La Basílica y los Jardines del Prado",
      "Empieza en la [Basílica de Nuestra Señora del Prado](/lugar/basilica-nuestra-senora-prado-talavera) y continúa por los [Jardines del Prado](/lugar/jardines-prado-talavera-reina). Observa la cerámica del templo, las fuentes y el mobiliario del parque. La entrada a espacios de culto debe ajustarse a las celebraciones del día."
    ],
    [
      "El tramo de muralla de Carnicerías",
      "Continúa hacia las [Murallas y Torres Albarranas](/lugar/murallas-torres-albarranas-talavera-carnicerias), en la calle Carnicerías. La parada permite contemplar el conjunto desde el paseo exterior; subir a una torre o entrar en un recinto arqueológico requiere confirmar una visita específica."
    ],
    [
      "Comprender la tradición de la cerámica",
      "El [Museo Ruiz de Luna](/lugar/museo-ceramica-ruiz-luna-talavera) ayuda a conectar los azulejos que ves en las calles con la historia de los talleres. Consulta sus horarios y condiciones antes de reservar tiempo para las salas. Las entradas y compras no están incluidas en la ruta."
    ],
    [
      "Terminar en La Colegial y elegir dónde comer",
      "Acércate a [Santa María la Mayor](/lugar/iglesia-santa-maria-mayor-colegial-talavera) y a la Plaza del Pan. Puedes terminar aquí con una pausa gastronómica. Para prolongar el paseo hacia el Tajo, comprueba los accesos del día: esta propuesta no necesita cruzar el Puente Viejo o Romano."
    ]
  ],
  "sources": [
    [
      "Turismo de Talavera · rutas",
      "https://turismotalavera.com/rutas-en-talavera-de-la-reina.htm"
    ],
    [
      "Turismo municipal · monumentos",
      "https://turismotalavera.com/que-ver-en-talavera-de-la-reina.htm"
    ],
    [
      "Turismo de Castilla-La Mancha",
      "https://www.turismocastillalamancha.es/es/destinos/encanto-rural/toledo/talavera-de-la-reina"
    ]
  ]
},
"san-cristobal-de-la-laguna": {
  "intro": "San Cristóbal de La Laguna permite unir patrimonio, cultura y cocina canaria en un paseo por el casco histórico. Esta propuesta enlaza cinco lugares entre la Concepción y la Casa Lercaro. Puedes añadir la Plaza del Adelantado antes o después del recorrido, y reservar los interiores según la apertura confirmada del día.",
  "sections": [
    [
      "Empezar en la Concepción y seguir por La Carrera",
      "Comienza junto a la [iglesia de la Concepción](/lugar/iglesia-concepcion-la-laguna). Sigue por Obispo Rey Redondo, conocida como calle de La Carrera, hasta el [Teatro Leal](/lugar/teatro-leal-la-laguna). La ruta propone sus exteriores; las visitas al templo, la torre y la sala del teatro tienen condiciones diferentes."
    ],
    [
      "La Catedral y la plaza de los Remedios",
      "Haz una pausa ante la [Catedral](/lugar/catedral-san-cristobal-la-laguna). Si quieres entrar, consulta la visita cultural y la modalidad con torre antes de organizar el resto del día. El paseo no incorpora ninguna de esas entradas."
    ],
    [
      "Las casas de la calle San Agustín",
      "Acércate a la [Casa Salazar](/lugar/casa-salazar-la-laguna) y a la [Casa Lercaro](/lugar/museo-historia-casa-lercaro-la-laguna). Observa sus portadas y elige si quieres terminar con las colecciones del Museo de Historia y Antropología de Tenerife. No confundas esta sede con la Casa de Carta, situada fuera de este paseo."
    ],
    [
      "Una pausa para comer y continuar con tu evento",
      "Busca una carta de cocina canaria o una dulcería y deja tiempo para comer sin apurar el horario de una función. El Mercado Municipal puede ser una ampliación del paseo; no es una de las cinco paradas. Consulta los eventos de esta página para confirmar la dirección y las entradas de cada plan."
    ]
  ],
  "sources": [
    [
      "Turismo de La Laguna · patrimonio",
      "https://turismo.aytolalaguna.es/la-laguna-historica/"
    ],
    [
      "Catedral · visita cultural",
      "https://lalagunacatedral.com/visita-cultural/"
    ],
    [
      "Museos de Tenerife · Casa Lercaro",
      "https://www.museosdetenerife.org/mha-museo-de-historia-y-antropologia/museo/casa-lercaro/"
    ],
    [
      "Turismo municipal · vida local y gastronomía",
      "https://turismo.aytolalaguna.es/la-laguna-urbana/"
    ]
  ]
},
"llerena": {
  "intro": "Descubre Llerena, en la Campiña Sur de Badajoz, con un paseo por sus puertas, iglesias y plazas. Esta propuesta por libre enlaza cinco lugares del casco histórico y deja margen para añadir el museo y una pausa gastronómica. Elige las visitas interiores según la apertura confirmada del día.",
  "sections": [
    [
      "Empezar en Montemolín y continuar hacia Santiago",
      "Comienza en la [Puerta de Montemolín](/lugar/puerta-montemolin-llerena), en la plaza del Peso. Continúa hacia la iglesia de Santiago, donde puedes observar sus portadas desde la calle. Lleva calzado cómodo y respeta los accesos de las viviendas."
    ],
    [
      "La Granada y la plaza de España",
      "Acércate a la [iglesia de Nuestra Señora de la Granada](/lugar/iglesia-nuestra-senora-granada-llerena) y dedica una pausa a la plaza de España y sus soportales. La ruta permite ver los exteriores; si quieres entrar en los templos, confirma antes su apertura y las condiciones de la visita."
    ],
    [
      "Añadir el Museo Histórico",
      "El Museo Histórico Ciudad de Llerena se encuentra en el antiguo Palacio Episcopal, en la calle Zapatería. Consulta la disponibilidad de sus espacios antes de ajustar el paseo a una visita interior."
    ],
    [
      "Terminar en la Fuente Pellejera y elegir dónde comer",
      "La [Fuente Pellejera](/lugar/fuente-pellejera-llerena) cierra el recorrido. Desde aquí puedes organizar el regreso y buscar una carta con cocina extremeña. Entradas, comidas y compras se organizan y pagan por separado; comprueba el precio final y las opciones para tus necesidades alimentarias."
    ]
  ],
  "sources": [
    ["Turismo de Llerena · iglesia de Santiago", "https://turismo.llerena.org/listado/llerena/visita/iglesia-de-santiago-apostol/"],
    [
      "Turismo de Llerena · plaza de España",
      "https://turismo.llerena.org/listado/llerena/visita/plaza-de-espana/"
    ],
    [
      "Turismo de Llerena · Museo Histórico",
      "https://turismo.llerena.org/listado/llerena/visita/palacio-episcopal-o-casa-prioral-museo-de-llerena/"
    ],
    [
      "Turismo de Llerena · gastronomía",
      "https://turismo.llerena.org/gastronomia/"
    ]
  ]
},
"arcos-de-la-frontera": {
  "intro": "Recorre el casco antiguo de Arcos de la Frontera combinando patrimonio y miradores. Este paseo por libre enlaza cinco lugares y termina junto a la Puerta de Matrera. Elige las visitas interiores según sus aperturas y deja margen para las cuestas, las paradas y el regreso.",
  "sections": [
    [
      "Comenzar en Santa María y el Cabildo",
      "Sitúate junto a la [basílica de Santa María](/lugar/basilica-santa-maria-asuncion-arcos-frontera). Antes de salir, decide si quieres añadir una visita interior y organiza el paseo alrededor de la apertura confirmada."
    ],
    [
      "El Mayorazgo y San Pedro",
      "Continúa hacia el [Palacio del Mayorazgo](/lugar/palacio-mayorazgo-arcos-frontera) y la [iglesia de San Pedro](/lugar/iglesia-san-pedro-arcos-frontera). Puedes hacer las paradas exteriores o reservar más tiempo para patios, exposiciones y templos, según lo que esté disponible."
    ],
    [
      "Una pausa en Abades",
      "El [mirador de Abades](/lugar/mirador-abades-arcos-frontera) permite detenerse antes del último tramo. Lleva calzado adecuado para el empedrado y evita bloquear las calles más estrechas al hacer fotografías."
    ],
    [
      "Terminar en Matrera y organizar el regreso",
      "La [Puerta de Matrera](/lugar/puerta-matrera-arcos-frontera) cierra el recorrido. La ruta no es circular: calcula la subida de vuelta antes de fijar la hora de una comida o de otra visita. Las entradas, consumiciones y compras se organizan por separado."
    ]
  ],
  "sources": [
    [
      "Turismo de Arcos · paseo monumental",
      "https://www.turismoarcos.es/arcos-en-2-dias/"
    ],
    [
      "Turismo de Arcos · miradores",
      "https://www.turismoarcos.es/rincones-y-miradores/"
    ],
    [
      "Turismo de Arcos · gastronomía",
      "https://www.turismoarcos.es/gastronomia/"
    ]
  ]
},
"guadix": {
  "intro": "Combina el casco histórico de Guadix con sus miradores y el barrio de las cuevas. Esta propuesta por libre enlaza cinco lugares y permite elegir las visitas interiores según sus aperturas. Reserva tiempo para las cuestas, las paradas y una comida sin prisas.",
  "sections": [
    [
      "Organizar la salida desde la Catedral",
      "Comienza en la [Catedral de la Encarnación](/lugar/catedral-encarnacion-guadix). Decide si quieres ver solo el exterior o añadir la visita y la torre; comprueba el último acceso antes de organizar el resto de la jornada."
    ],
    [
      "Ver la ciudad desde la Magdalena",
      "El [mirador de la Magdalena](/lugar/mirador-magdalena-guadix) permite situar el casco histórico y parte de las cuevas. Adapta la subida a tu movilidad y lleva calzado cómodo para las pendientes."
    ],
    [
      "La Alcazaba y Santiago",
      "Continúa hacia la [Alcazaba](/lugar/alcazaba-guadix) y la [iglesia de Santiago](/lugar/iglesia-santiago-guadix). El paseo exterior no incluye entradas; si reservas una visita, deja margen para llegar al punto y a la hora indicados."
    ],
    [
      "Terminar en las cuevas",
      "La [Cueva Museo](/lugar/cueva-museo-centro-interpretacion-guadix) permite añadir una visita antes o después del paseo por el barrio. Respeta las viviendas habitadas y pregunta antes de fotografiar a sus vecinos. La comida y las compras se organizan por separado."
    ]
  ],
  "sources": [
    [
      "Ayuntamiento de Guadix · mirador de la Magdalena",
      "https://guadix.es/turismo/que-ver-guadix/miradores/mirador-de-la-magdalena/"
    ],
    [
      "Ayuntamiento de Guadix · barrio de cuevas",
      "https://guadix.es/turismo/barrio-de-cuevas/"
    ],
    [
      "Catedral de Guadix · visitas",
      "https://catedraldeguadix.es/horarios-y-precios-de-la-visita-turistica/"
    ]
  ]
},
"hondarribia": {
  "intro": "Descubre Hondarribia combinando el casco amurallado con La Marina. Esta propuesta reúne cinco lugares con su ficha y un paseo por libre. Elige las visitas interiores según la apertura del día y deja tiempo para comer sin prisas.",
  "sections": [
    [
      "Entrar al casco antiguo",
      "Comienza en la [Puerta de Santa María](/lugar/puerta-santa-maria-hondarribia) y continúa por Nagusi Kalea. Lleva calzado adecuado para el empedrado y evita detenerte en los accesos más estrechos."
    ],
    [
      "La iglesia y la Plaza de Armas",
      "Acércate a la [iglesia de la Asunción y del Manzano](/lugar/iglesia-asuncion-manzano-hondarribia). Puedes prolongar la parada por la Plaza de Armas y ver el exterior del antiguo castillo de Carlos V, hoy Parador; la ruta no incluye acceso al hotel."
    ],
    [
      "Puertas y plazas",
      "Continúa hacia la [Puerta de San Nicolás](/lugar/puerta-san-nicolas-hondarribia) y la [Plaza de Gipuzkoa](/lugar/plaza-gipuzkoa-hondarribia). Consulta el trazado a pie antes de bajar a La Marina y elige los accesos que mejor encajen contigo."
    ],
    [
      "Terminar en La Marina",
      "La [iglesia de Santa María Magdalena](/lugar/iglesia-santa-maria-magdalena-hondarribia) cierra el recorrido. Reserva tiempo para pasear y elegir dónde comer; las visitas y consumiciones se organizan por separado."
    ]
  ],
  "sources": [
    [
      "Turismo de Hondarribia · casco antiguo",
      "https://hondarribiaturismo.com/el-casco-antiguo-de-hondarribia/"
    ],
    [
      "Turismo de Hondarribia · Santa María Magdalena",
      "https://hondarribiaturismo.com/santa-maria-magdalena/"
    ],
    [
      "Bidasoa Turismo · dónde comer",
      "https://www.bidasoaturismo.com/donde-comer-hondarribia/"
    ]
  ]
},
"haro": {
  "intro": "Haro permite combinar un paseo desde la Vega con las plazas y las calles del casco histórico. Esta propuesta enlaza cuatro lugares y deja espacio para una pausa gastronómica por libre. Elige las visitas interiores según la apertura del día y adapta la subida final a tu movilidad.",
  "sections": [
    [
      "Comenzar junto a la Vega",
      "Acércate a la [Basílica de Nuestra Señora de la Vega](/lugar/basilica-nuestra-senora-vega-haro) y continúa por la calle de la Vega hacia el centro. Puedes hacer la parada exterior y decidir si añades una visita al templo."
    ],
    [
      "La Plaza de la Paz y La Herradura",
      "Recorre la Plaza de la Paz para orientarte y continúa hacia las calles de La Herradura. Turismo municipal propone esta zona y la plaza de San Martín para descubrir la oferta de bares y restaurantes; consulta sus cartas antes de elegir."
    ],
    [
      "Dos portadas en la plaza de la Iglesia",
      "Observa el [Palacio de los Condes de Haro](/lugar/palacio-condes-haro) y la [iglesia de Santo Tomás](/lugar/iglesia-santo-tomas-haro). La parada del palacio se plantea desde fuera; para visitar Santo Tomás conviene confirmar sus condiciones."
    ],
    [
      "Terminar con vistas y preparar la comida",
      "El [mirador de la Atalaya](/lugar/mirador-atalaya-haro) completa el paseo. La elección de escaleras o cuesta depende de tus necesidades y del estado del acceso. Para comer, explora los apartados de gastronomía y los directorios municipales; comidas, compras y visitas se organizan por separado."
    ]
  ],
  "sources": [
    [
      "Turismo de Haro · paseo monumental",
      "https://www.haroturismo.org/es/experiencias/visita-autoguiada/entorno"
    ],
    [
      "Turismo de Haro · patrimonio",
      "https://www.haroturismo.org/es/patrimonio"
    ],
    [
      "Turismo de Haro · rutas gastronómicas",
      "https://www.haroturismo.org/es/gastronomia/rutas-gastronomicas"
    ]
  ]
},
"almagro": {
  "intro": "Almagro a pie: una propuesta para enlazar patrimonio teatral, la Plaza Mayor y una casa señorial del casco histórico. Elige qué interiores visitar según el calendario y deja una pausa para descubrir la cocina manchega por libre.",
  "sections": [
    [
      "El museo y la Plaza Mayor",
      "Comienza en el [Museo Nacional de Artes Escénicas](/lugar/museo-nacional-artes-escenicas-almagro) y continúa hacia la Plaza Mayor. Detente bajo los soportales para observar sus galerías acristaladas y orientarte antes de seguir."
    ],
    [
      "El Corral y San Agustín",
      "Localiza el [Corral de Comedias](/lugar/corral-comedias-almagro), abierto a visitas y representaciones con modalidades diferentes. Después acércate a [San Agustín](/lugar/iglesia-san-agustin-almagro), donde puedes añadir una visita al interior barroco."
    ],
    [
      "Dos formas de entender el teatro",
      "Sigue por la calle San Agustín hasta el [Teatro Municipal](/lugar/teatro-municipal-almagro). Comparar su fachada con el entorno del Corral permite completar el paseo sin dar por incluido un espectáculo ni una visita guiada."
    ],
    [
      "La Casa de Juan Jédler y la mesa manchega",
      "Termina en la [Casa-Palacio de Juan Jédler](/lugar/casa-palacio-juan-jedler-almagro), también conocida como Palacio Fúcares. Para comer, explora la carta de los establecimientos y reserva si vas con el día ajustado. Comidas y compras se organizan por separado."
    ]
  ],
  "sources": [
    [
      "Ayuntamiento · Plaza Mayor",
      "https://www.almagro.es/turismo/lugar/que-visitar/almagro/plaza-mayor"
    ],
    [
      "Ayuntamiento · Corral de Comedias",
      "https://www.almagro.es/turismo/lugar/que-visitar/almagro/corral-de-comedias"
    ],
    [
      "Ayuntamiento · San Agustín",
      "https://www.almagro.es/turismo/lugar/que-visitar/almagro/iglesia-de-san-agustin"
    ],
    [
      "Ayuntamiento · Teatro Municipal",
      "https://www.almagro.es/turismo/lugar/que-visitar/almagro/teatro-municipal"
    ],
    [
      "Ayuntamiento · Casa de Juan Jédler",
      "https://www.almagro.es/cultura/noticia/la-concejalia-de-cultura-y-turismo-actualiza-los-contenidos-interpretativos-de-la-casa-palacio-juan-jedler"
    ],
    [
      "INAEM · museo",
      "https://museodeartesescenicas.inaem.gob.es/visita/"
    ],
    [
      "Turismo municipal · horarios y tarifas",
      "https://www.almagro.es/turismo/lugar/que-visitar/almagro/horario-de-visita-a-monumentos-2026"
    ]
  ]
},
"lerma": {
  "intro": "Lerma a pie: una propuesta para conocer la villa desde su puerta medieval hasta la Plaza Mayor, el Palacio Ducal y el entorno de la Colegiata. Enlaza cinco paradas y deja margen para añadir interiores, vistas sobre el Arlanza y una comida por libre.",
  "sections": [
    [
      "La puerta medieval y la calle Mayor",
      "Comienza en el [Arco de la Cárcel](/lugar/arco-carcel-lerma) y continúa por la calle Mayor hacia el conjunto ducal. El paso por el espacio público permite observar el edificio sin incluir acceso a sus dependencias."
    ],
    [
      "La Plaza Mayor y el Palacio Ducal",
      "Recorre la [Plaza Mayor](/lugar/plaza-mayor-lerma) y contempla el Palacio Ducal, hoy Parador. La nota de la ficha enlazada pertenece a la plaza que Google identifica como Plaza Garci de Lerma. Después acércate al [Convento de San Blas](/lugar/convento-san-blas-lerma) para observar su fachada y el entorno."
    ],
    [
      "Santa Clara, los Arcos y el Pasadizo",
      "Continúa hasta el [Mirador de los Arcos](/lugar/mirador-arcos-lerma), junto a Santa Clara, para mirar hacia la vega del Arlanza. Si quieres añadir el Pasadizo Ducal, consulta Turismo: la tarifa publicada es de 2 €, o 3 € con el Centro de Interpretación, con calendario y condiciones propios."
    ],
    [
      "La Colegiata y una pausa gastronómica",
      "Termina ante la [Colegiata de San Pedro](/lugar/colegiata-san-pedro-lerma). Entrar requiere confirmar la apertura o las visitas disponibles. Para comer, explora los asadores, la morcilla y la oferta local; reserva si llevas el día ajustado. Comidas, compras, bodegas y catas son independientes del paseo."
    ]
  ],
  "sources": [
    [
      "CIT Lerma · villa ducal",
      "https://www.citlerma.com/villa-ducal/"
    ],
    [
      "Destino Burgos · Plaza Mayor",
      "https://destinoburgos.com/pois/172/visita-la-plaza-mayor-de-lerma-en-burgos"
    ],
    [
      "CIT Lerma · San Blas",
      "https://www.citlerma.com/monasterio-de-san-blas/"
    ],
    [
      "CIT Lerma · visitas y Colegiata",
      "https://www.citlerma.com/visitas-guiadas/"
    ],
    [
      "CIT Lerma · Pasadizo y Centro",
      "https://www.citlerma.com/visitas-sin-guia/"
    ],
    [
      "CIT Lerma · dónde comer",
      "https://www.citlerma.com/donde-comer/"
    ]
  ]
},
"olite": {
  "intro": "Olite a pie: un paseo desde San Pedro por la Rúa Mayor hasta las plazas, la Torre del Chapitel y el conjunto del Palacio Real. Combina cinco paradas con una visita cultural o una comida por libre, según las aperturas y el tiempo del que dispongas.",
  "sections": [
    [
      "San Pedro y la Rúa Mayor",
      "Comienza en la plaza del Fosal ante la [Iglesia de San Pedro](/lugar/iglesia-san-pedro-olite). Observa la portada y la torre antes de caminar por la Rúa Mayor hacia el centro. Entrar en la iglesia depende de la apertura y de la actividad religiosa."
    ],
    [
      "El Chapitel y la plaza",
      "Detente ante la [Torre del Chapitel](/lugar/torre-chapitel-olite), junto a la plaza de Carlos III el Noble. La parada permite reconocer uno de los pasos del antiguo recinto y continuar hacia los Teobaldos. No se incluye subida a la torre."
    ],
    [
      "La cultura del vino y Santa María",
      "Acércate a [Enozentrum](/lugar/enozentrum-olite) en la plaza de los Teobaldos. Comprueba antes su calendario, especialmente en invierno, y la tarifa del centro. Después observa la portada de [Santa María la Real](/lugar/iglesia-santa-maria-real-olite); el acceso al atrio o al templo se organiza por separado."
    ],
    [
      "El palacio y una pausa para comer",
      "Termina ante el [Palacio Real](/lugar/palacio-real-olite) y añade la visita interior si tienes entrada y margen. El gestor publica cierres el 25 de diciembre y el 1 y 6 de enero; revisa la información del día. Para comer, explora las verduras, guisos y dulces que recoge la gastronomía municipal. Las comidas, bodegas y catas son planes independientes."
    ]
  ],
  "sources": [
    [
      "Visit Navarra · Olite",
      "https://www.visitnavarra.es/es/olite"
    ],
    [
      "Ayuntamiento · San Pedro",
      "https://www.olite.es/iglesia-de-san-pedro/"
    ],
    [
      "Ayuntamiento · Torre del Chapitel",
      "https://www.olite.es/la-torre-del-chapitel/"
    ],
    [
      "Ruta del Vino de Navarra · Enozentrum",
      "https://www.rutadelvinodenavarra.com/lugares/museo-de-la-vina-y-el-vino-de-navarra/"
    ],
    [
      "Ayuntamiento · Santa María la Real",
      "https://www.olite.es/iglesia-de-santa-maria-la-real-de-olite/"
    ],
    [
      "Palacio Real · web oficial",
      "https://palaciorealolite.com/es/lugar/castillo-de-olite-palacio-real-de-olite"
    ],
    [
      "Ayuntamiento · gastronomía",
      "https://www.olite.es/turismo/gastronomia/"
    ]
  ]
},
"requena": {
  "intro": "Requena en un día: un paseo por el barrio histórico de La Villa, desde la fortaleza hasta las cuevas, las portadas monumentales y el Museo del Vino. Combina los exteriores con las visitas interiores que estén disponibles y una comida por libre.",
  "sections": [
    [
      "La torre y el inicio del paseo",
      "Empieza junto a la [Torre del Homenaje](/lugar/torre-homenaje-requena), en el entorno de la fortaleza. Puedes contemplarla desde fuera o añadir el centro de interpretación cuando esté abierto. La tarifa general publicada es de 2 €; confirma condiciones y horario."
    ],
    [
      "La plaza y las cuevas",
      "Continúa hacia la plaza de Albornoz y las [Cuevas de la Villa](/lugar/cuevas-villa-requena). El recorrido subterráneo requiere entrada y tiempo propio; Valencia Turismo publica una tarifa general de 4 €. Consulta escalones y acceso si tienes movilidad reducida."
    ],
    [
      "Santa María y San Nicolás",
      "Observa la portada de [Santa María](/lugar/iglesia-santa-maria-requena) desde la calle: Google Maps indica cierre temporal en la consulta del 16/12/2026. Después acércate a [San Nicolás](/lugar/iglesia-san-nicolas-requena) y a su entorno. No se garantiza apertura de los interiores."
    ],
    [
      "El vino y los sabores de Requena",
      "Termina ante el [Palacio del Cid · Museo del Vino](/lugar/palacio-cid-museo-vino-requena). Confirma calendario y último acceso si quieres entrar. Para comer, busca embutido local, ajoarriero o morteruelo según la carta. Las comidas, compras y posibles catas se pagan y organizan por separado."
    ]
  ],
  "sources": [
    [
      "Turisme Comunitat Valenciana · Requena",
      "https://www.comunitatvalenciana.com/es/valencia/requena"
    ],
    [
      "Turisme Comunitat Valenciana · itinerario",
      "https://www.comunitatvalenciana.com/es/itinerarios/que-ver-en-requena-y-alrededores"
    ],
    [
      "Ayuntamiento · Cuevas de la Villa",
      "https://www.requena.es/pagina/cuevas-villa"
    ],
    [
      "Valencia Turismo · tarifa de las cuevas",
      "https://turisme.dival.es/lugar_interes/las-cuevas-de-la-villa/"
    ],
    [
      "Tierra Bobal · San Nicolás",
      "https://tierrabobal.es/museos-y-patrimonio/iglesia-de-san-nicolas/"
    ],
    [
      "Ayuntamiento · Museo del Vino",
      "https://www.requena.es/palacio-del-cid-museo-del-vino"
    ],
    [
      "Ayuntamiento · Tourist Info",
      "https://www.requena.es/oficina-turismo-tourist-info"
    ]
  ]
},
"allariz": {
  "intro": "Allariz reúne un casco histórico para recorrer a pie, patrimonio románico y paseos junto al Arnoia. La propuesta enlaza cinco lugares cercanos y permite añadir una visita al Museo do Coiro y una pausa para conocer los sabores locales.",
  "sections": [
    [
      "Santiago y el casco histórico",
      "Empieza en la [Iglesia de Santiago](/lugar/iglesia-santiago-allariz) y recorre las calles del centro. Observa el ábside y los detalles de piedra desde el exterior antes de continuar hacia Vilanova."
    ],
    [
      "Vilanova: iglesia y puente",
      "La [Iglesia de Santa María de Vilanova](/lugar/santa-maria-vilanova-allariz) permite enlazar el patrimonio románico con el [Puente de Vilanova](/lugar/puente-vilanova-allariz). El acceso interior al templo depende de su apertura; sigue la señalización al cruzar el puente."
    ],
    [
      "El Arnoia y los oficios",
      "Sigue un tramo del [Paseo fluvial del Arnoia](/lugar/paseo-fluvial-arnoia-allariz) y termina ante el [Museo do Coiro](/lugar/museo-coiro-allariz), instalado en una antigua fábrica de curtidos. La entrada individual publicada es de 2 €; confirma horarios y recuerda el cierre municipal anunciado para enero y febrero."
    ],
    [
      "Una pausa con sabor local",
      "Los amendoados o almendrados, la torta real y los melindres son referencias de la repostería local. Puedes buscar también Queixo do Rexo y productos de temporada. Consulta carta, ingredientes y horarios; la compra o la comida se paga por separado. O Rexo no forma parte de este paseo urbano."
    ]
  ],
  "sources": [
    [
      "Turismo de Allariz · casco histórico",
      "https://www.allariz.gal/turismo/visita-allariz/casco-historico/"
    ],
    [
      "Concello de Allariz · patrimonio",
      "https://www.allariz.gal/wp-content/uploads/Patrimonio-Allariz-Folleto.pdf"
    ],
    [
      "Turismo de Allariz · río Arnoia",
      "https://www.allariz.gal/turismo/visita-allariz/rio-arnoia/"
    ],
    [
      "Turismo de Allariz · museos",
      "https://www.allariz.gal/turismo/visita-allariz/museos/"
    ],
    [
      "Turismo de Allariz · Allariz Sabe",
      "https://www.allariz.gal/turismo/vive-allariz/allariz-sabe/"
    ]
  ]
},
"mondonedo": {
  "intro": "Mondoñedo en un día: cinco paradas desde los Remedios hasta el barrio de Os Muíños, pasando por el hospital histórico, la catedral y Fonte Vella. Un paseo por su memoria episcopal, sus calles y su tradición de hornos y repostería.",
  "sections": [
    [
      "Los Remedios y el hospital histórico",
      "Comienza por el [Santuario de los Remedios](/lugar/santuario-remedios-mondonedo) y continúa hacia el [Hospital de San Pablo](/lugar/hospital-san-pablo-mondonedo). La propuesta permite contemplar sus exteriores y el entorno de la alameda. El hospital mantiene una función asistencial: el paseo no da acceso a sus dependencias."
    ],
    [
      "La catedral y su plaza",
      "Dedica una pausa a la [Catedral de la Asunción](/lugar/catedral-asuncion-mondonedo). El gestor publica una tarifa cultural general de 7 euros con audioguía, pero el calendario de invierno debe confirmarse. La apertura por culto o para el belén no garantiza la disponibilidad de todo el recorrido turístico. Consulta fecha, modalidad y espacios incluidos antes de ir."
    ],
    [
      "Fonte Vella y el barrio de Os Muíños",
      "Acércate a [Fonte Vella](/lugar/fonte-vella-mondonedo) y continúa hasta el [Puente del Pasatiempo](/lugar/puente-pasatiempo-mondonedo). Este final del paseo enlaza el centro histórico con el entorno de los antiguos molinos y talleres. Lleva calzado cómodo para pendientes y piedra; la historia del mariscal Pardo de Cela asociada al puente se presenta como leyenda."
    ],
    [
      "Tarta de Mondoñedo, pan y empanadas",
      "La guía de Turismo de Galicia destaca la tradición de los hornos, el pan, las empanadas y la tarta de Mondoñedo. Organiza una pausa entre las visitas y pregunta por las elaboraciones disponibles. Las comidas y las compras se pagan por separado, con precios y horarios propios de cada establecimiento."
    ]
  ],
  "sources": [
    [
      "Turismo de Galicia · paseo por Mondoñedo",
      "https://www.turismo.gal/osdam/filestore/1/6/4/6/7_85d01a10d18b8f3/16467_af9c25ddde661a8.pdf"
    ],
    [
      "Diputación de Lugo · Mondoñedo",
      "https://turismo.deputacionlugo.gal/es/conece/cidades/mondonedo"
    ],
    [
      "Diócesis · propuesta navideña de la catedral",
      "https://mondonedoferrol.org/la-catedral-de-mondonedo-inaugurara-el-5-de-diciembre-su-propuesta-navidena/"
    ],
    [
      "Catedral · visita cultural y tarifas",
      "https://xn--catedralmondoedo-jub.com/visita-cultural/"
    ]
  ]
},
"viveiro": {
  "intro": "Viveiro en un día: cinco paradas entre la ría y el casco histórico, desde el puente de la Misericordia hasta la Gruta de Lourdes. Recorre la Puerta de Carlos V, San Francisco y Santa María do Campo con tiempo para sus calles y su gastronomía.",
  "sections": [
    [
      "El puente y la entrada a la ciudad",
      "Empieza junto al [Puente de la Misericordia](/lugar/puente-misericordia-viveiro) y continúa por la [Puerta de Carlos V](/lugar/puerta-carlos-v-viveiro). Son dos referencias para entender la relación entre la ría y el antiguo recinto amurallado. La ruta propone sus espacios exteriores; una prolongación hacia la otra orilla añade distancia."
    ],
    [
      "San Francisco y la Semana Santa",
      "Acércate a la [Iglesia de San Francisco](/lugar/iglesia-san-francisco-viveiro). El conjunto alberga en los claustros una exposición de pasos de Semana Santa. Consulta por separado la apertura del templo y las condiciones de la exposición, sin dar por hecho que ambos espacios pueden visitarse a la vez."
    ],
    [
      "Santa María y la Gruta de Lourdes",
      "Continúa hacia [Santa María do Campo](/lugar/iglesia-santa-maria-do-campo-viveiro) y la [Gruta de Lourdes](/lugar/gruta-lourdes-viveiro), junto a las Concepcionistas. Hay pendientes y empedrado en el casco antiguo. Respeta el culto y la clausura; el paseo no implica acceso libre al convento."
    ],
    [
      "Sabores de la ría y repostería local",
      "La guía municipal destaca pescados, mariscos, empanadas y pastelones, además de su tradición repostera. Pregunta por la merluza del pincho, las tartas y los dulces disponibles. El pan de los Apóstoles está ligado a la Semana Santa; no se presupone su venta durante todo el año. Las comidas y compras se organizan por libre."
    ]
  ],
  "sources": [
    [
      "Concello · guía turística en español",
      "https://viveiro.gal/storage/GUIA-GENERICA-CASTELLANO.pdf"
    ],
    [
      "Diputación de Lugo · Viveiro",
      "https://turismo.deputacionlugo.gal/es/conece/cidades/viveiro"
    ],
    [
      "A Mariña · Puente de la Misericordia",
      "https://amarinalucense.gal/es/el-puente-mayor-o-de-la-misericordia?wca=1"
    ],
    [
      "A Mariña · Concepcionistas y Gruta de Lourdes",
      "https://amarinalucense.gal/es/convento-de-las-concepcionistas-y-gruta-de-lourdes"
    ]
  ]
},
"monforte-de-lemos": {
  "intro": "Monforte de Lemos en un día: cinco paradas desde la Torre del Homenaje hasta los Escolapios, pasando por Santa María da Régoa, el Puente Viejo y las Clarisas. Un paseo entre San Vicente y el río Cabe, con tiempo para sus museos y su cocina.",
  "sections": [
    [
      "San Vicente y la Torre del Homenaje",
      "Empieza por el exterior de la [Torre del Homenaje](/lugar/torre-homenaje-monforte-de-lemos). Turismo Ribeira Sacra publica un cierre temporal del interior: el paseo no promete subir ni entrar. Confirma las condiciones del entorno el día de la visita y contempla con calma el conjunto antes de comenzar la bajada."
    ],
    [
      "Santa María da Régoa y el Puente Viejo",
      "Baja por [Santa María da Régoa](/lugar/iglesia-santa-maria-regoa-monforte-de-lemos) y continúa hasta el [Puente Viejo](/lugar/puente-viejo-monforte-de-lemos), sobre el Cabe. Lleva calzado cómodo para las pendientes y los tramos de piedra. La iglesia se incluye como parada exterior; el interior depende de su apertura."
    ],
    [
      "Las Clarisas y los Escolapios",
      "El [Museo de Arte Sacro de las Clarisas](/lugar/convento-clarisas-museo-arte-sacro-monforte-de-lemos) y el [Colegio de Nuestra Señora de la Antigua](/lugar/colegio-nuestra-senora-antigua-monforte-de-lemos) tienen visitas con entrada. El museo cierra los lunes y los Escolapios ofrecen pases limitados en invierno. Consulta ambos horarios para decidir si puedes combinar los interiores el mismo día."
    ],
    [
      "Empanadas, pulpo y larpeira",
      "La gastronomía municipal destaca las empanadas, el pan, el pulpo á feira y la larpeira. Organiza una pausa entre las visitas, compara cartas y pregunta por las elaboraciones disponibles. La comida y las compras se pagan por separado, con precios y horarios propios de cada establecimiento."
    ]
  ],
  "sources": [
    [
      "Turismo municipal · patrimonio",
      "https://www.monfortedelemos.es/turismo/?q=es/node/6"
    ],
    [
      "Turismo municipal · recorrido monumental",
      "https://www.monfortedelemos.es/turismo/?q=es/node/423"
    ],
    [
      "Turismo Ribeira Sacra · aviso de cierre de la torre",
      "https://turismo.ribeirasacra.org/museo-torre-del-homenaje"
    ],
    [
      "Clarisas · horarios oficiales",
      "https://clarisasmonforte.es/es/contacto"
    ],
    [
      "Xunta · Museo de Arte Sacro",
      "https://museos.xunta.gal/es/museos/museo-arte-sacro-clarisas-monforte"
    ],
    [
      "Escolapios · visitas oficiales",
      "https://www.fundacioncolegionsdelaantigua.org/visita-a-la-zona-monumental/"
    ],
    [
      "Turismo municipal · gastronomía",
      "https://www.monfortedelemos.es/turismo/?q=es/gastronomia"
    ]
  ]
},
"tui": {
  "intro": "Tui en un día: cinco paradas desde Santo Domingo hasta el Miño, pasando por las Clarisas, la catedral y San Telmo. Recorre las calles del casco histórico con tiempo para las visitas y una pausa gastronómica.",
  "sections": [
    [
      "Santo Domingo y las Clarisas",
      "Empieza junto a [Santo Domingo](/lugar/iglesia-santo-domingo-tui) y la alameda próxima, y continúa hacia el [Convento de las Clarisas](/lugar/convento-clarisas-tui). El recorrido propone contemplar los exteriores; cualquier acceso al templo o consulta a la comunidad debe organizarse según sus condiciones. La clausura no forma parte de una visita libre."
    ],
    [
      "La catedral y la plaza de San Fernando",
      "Dedica una pausa a la [Catedral de Santa María](/lugar/catedral-santa-maria-tui). Su web oficial anuncia entrada cultural individual de 5 euros y modalidades con condiciones propias. En invierno, el cierre habitual de tarde es a las 19 y el último acceso turístico se hace media hora antes. Revisa horarios y posibles cambios por culto antes de ir."
    ],
    [
      "San Telmo y la bajada al Miño",
      "Continúa por la [Capilla de San Telmo](/lugar/capilla-san-telmo-tui) y termina en el [Paseo Fluvial](/lugar/paseo-fluvial-tui). Lleva calzado cómodo para las pendientes y el empedrado. Si quieres prolongar la caminata hacia el viejo puente internacional, añade tiempo y distancia al recorrido urbano de cinco paradas."
    ],
    [
      "Pececitos de almendra y una mesa en Tui",
      "La guía de la ruta judía destaca los pececitos de almendra de las Encerradas y la tradición del bacalao. Pregunta por las especialidades disponibles y consulta el directorio municipal para elegir dónde comer. Las compras y comidas se organizan por libre, con precios y horarios propios de cada establecimiento."
    ]
  ],
  "sources": [
    [
      "Catedral · horarios oficiales",
      "https://www.catedraldetui.com/horarios-visita-turistica/"
    ],
    [
      "Catedral · tarifas oficiales",
      "https://www.catedraldetui.com/precios-de-entrada-visitia-turistica/"
    ],
    [
      "Concello · conjunto histórico",
      "https://tui.gal/es/node/7926"
    ],
    [
      "Concello · Clarisas",
      "https://tui.gal/gl/lugares/convento-das-clarisas-convento-de-la-clarisas-convent-order-saint-clare"
    ],
    [
      "Concello · San Telmo",
      "https://tui.gal/gl/lugares/capela-de-san-telmo-capilla-de-san-telmo-saint-telmos-chapel"
    ],
    [
      "Concello · paseo fluvial",
      "https://tui.gal/gl/lugares/paseo-fluvial-river-promenade"
    ],
    [
      "Concello · dónde comer",
      "https://tui.gal/es/turismo/comer"
    ],
    [
      "Ruta judía de Tui · gastronomía",
      "https://www.turismo.gal/osdam/filestore/6/9/0/0/1_265a76658d38a01/69001_7d47dd6c2d53f43.pdf"
    ]
  ]
},
"ribadavia": {
  "intro": "Ribadavia en un día: un paseo de cinco paradas que combina plazas, arquitectura románica, la antigua judería y el entorno del castillo. Deja una pausa para la repostería sefardí y los sabores de O Ribeiro, organizando los interiores según sus condiciones de visita.",
  "sections": [
    [
      "La Plaza Mayor como punto de partida",
      "Empieza en la [Plaza Mayor](/lugar/plaza-mayor-ribadavia), junto a los soportales, la torre del ayuntamiento y el Pazo de los Condes. Aprovecha la oficina de turismo para confirmar las aperturas del día antes de recorrer el casco histórico. La visita a la plaza es exterior y se organiza por libre."
    ],
    [
      "Románico y calles de la judería",
      "Continúa hacia [Santiago](/lugar/iglesia-santiago-ribadavia) y [San Juan Bautista](/lugar/iglesia-san-juan-bautista-ribadavia), dos paradas para observar el románico local. Después recorre con calma el entorno de la plaza de la Magdalena y las calles del barrio judío. Las cinco fichas sitúan referencias concretas del paseo; el barrio se conoce también durante los trayectos entre ellas."
    ],
    [
      "Del castillo a Santo Domingo",
      "Acércate al [Castillo de los Condes de Sarmiento](/lugar/castillo-condes-sarmiento-ribadavia) y termina junto a [Santo Domingo](/lugar/iglesia-santo-domingo-ribadavia). La entrada al castillo tiene horario y tarifa propios; la apertura de los templos debe confirmarse. El mapa permite seguir las cinco paradas y consultar el recorrido a pie en Google Maps."
    ],
    [
      "Repostería y una mesa en O Ribeiro",
      "Reserva un rato para conocer la repostería de tradición hebrea y la cocina de la comarca. Pulpo á feira, empanadas o quesos artesanos pueden servir como punto de partida según la carta disponible. Las bodegas y el Museo do Viño de Galicia se organizan aparte: no forman parte del recorrido urbano de cinco paradas."
    ]
  ],
  "sources": [
    [
      "Turismo municipal · paseo",
      "https://turismoribadavia.gal/es/un-paseo-sugerente/"
    ],
    [
      "Turismo municipal · entradas y visitas",
      "https://turismoribadavia.gal/es/visitas-para-todos-los-gustos/"
    ],
    [
      "Turismo de Galicia · patrimonio de Ribadavia",
      "https://blog.turismo.gal/la-ruta-de-a-esmorga/"
    ],
    [
      "Turismo de Galicia · gastronomía de O Ribeiro",
      "https://blog.turismo.gal/ruta-de-o-ribeiro-vino-junto-al-rio-mino/"
    ],
    [
      "Turismo municipal · tradición y visitas sefardíes",
      "https://turismoribadavia.gal/es/visitas-para-todos-los-gustos/"
    ]
  ]
},
"betanzos": {
  "intro": "Betanzos en un día: cinco paradas por el casco histórico, desde el Museo das Mariñas hasta las iglesias góticas. Combina el paseo con una pausa gastronómica y organiza las visitas interiores según las aperturas del día.",
  "sections": [
    [
      "El museo y el legado de los García Naveira",
      "Empieza en el [Museo das Mariñas](/lugar/museo-das-marinas-betanzos) y continúa hasta el [monumento a los hermanos García Naveira](/lugar/monumento-hermanos-garcia-naveira-betanzos). El primero ayuda a situar la historia y los oficios de la comarca; la escultura recuerda el legado social de Juan y Jesús. Si vienes en fin de semana, solicita previamente la visita al museo."
    ],
    [
      "Santiago y la plaza de la Constitución",
      "Sube hacia la [Iglesia de Santiago](/lugar/iglesia-santiago-betanzos) y recorre las calles que rodean la plaza de la Constitución. El exterior del templo y la Torre del Reloj permiten detenerse en este tramo aunque el interior no esté abierto. Lleva calzado cómodo para las pendientes y el empedrado."
    ],
    [
      "Santa María y San Francisco",
      "Continúa por [Santa María do Azougue](/lugar/iglesia-santa-maria-azougue-betanzos) y termina en [San Francisco](/lugar/iglesia-san-francisco-betanzos). Las dos paradas están próximas, pero cada iglesia tiene su horario. Comprueba las aperturas publicadas por la Unidad Pastoral y respeta las celebraciones; no des por hecho que podrás entrar en todas el mismo día."
    ],
    [
      "Tortilla y una pausa con tiempo",
      "Reserva un rato para conocer la tortilla de Betanzos y los productos de temporada. Consulta carta y disponibilidad con el establecimiento que elijas. El Pasatiempo no forma parte del recorrido: Turismo municipal lo anuncia cerrado por restauración, sin visitas al interior."
    ]
  ],
  "sources": [
    [
      "Museo das Mariñas · visitas",
      "https://bam.betanzos.gal/es/museo-2/"
    ],
    [
      "Museos de Galicia · tarifa",
      "https://museos.xunta.gal/es/museos/museo-marinas"
    ],
    [
      "Unidad Pastoral · aperturas",
      "https://untia.com/horarios-apertura-iglesias/"
    ],
    [
      "Turismo municipal · patrimonio",
      "https://turismo.betanzos.es/betanzos/patrimonio/"
    ],
    [
      "Turismo municipal · rutas autoguiadas",
      "https://turismo.betanzos.es/betanzos/rutas-autoguiadas/"
    ],
    [
      "Turismo municipal · gastronomía",
      "https://turismo.betanzos.es/betanzos/cultura-tradicion-y-gastronomia/"
    ],
    [
      "Turismo municipal · cierre del Pasatiempo",
      "https://turismo.betanzos.es/betanzos/parque-del-pasatiempo/"
    ]
  ]
},
"montilla": {
  "intro": "Montilla en un día: un paseo desde la parte alta hasta las calles del centro que reúne memoria del Gran Capitán, literatura, patrimonio religioso y pintura. Cinco fichas y una pausa gastronómica ayudan a organizar la escapada.",
  "sections": [
    [
      "El castillo y la memoria del Gran Capitán",
      "Empieza en el [Castillo de Montilla](/lugar/castillo-montilla) para situar la parte alta de la ciudad. El recinto conserva vestigios y un alhorí con una sala dedicada al Gran Capitán. Confirma por separado sus aperturas: la exposición no comparte necesariamente el horario de acceso al conjunto."
    ],
    [
      "La Casa del Inca y Santa Clara",
      "Continúa hacia la [Casa-Museo del Inca Garcilaso](/lugar/casa-museo-inca-garcilaso-montilla) y el [Monasterio de Santa Clara](/lugar/monasterio-santa-clara-montilla). En el Llano de Palacio puedes contemplar el exterior del palacio y el arco próximo. La visita patrimonial al monasterio se concierta con antelación; la compra de dulces tiene condiciones propias."
    ],
    [
      "De San Juan de Ávila a José Garnelo",
      "Acércate a la [Basílica de San Juan de Ávila](/lugar/basilica-san-juan-avila-montilla) y termina en el [Museo Garnelo](/lugar/museo-garnelo-montilla). Respeta el culto en el templo y deja tiempo para la colección del museo. Los lunes, el Garnelo permanece cerrado según su web; la Casa del Inca cierra también los martes en el horario invernal consultado."
    ],
    [
      "Una pausa para conocer la cocina montillana",
      "Busca alcachofas a la montillana, crispín, mazamorra o rabo de toro al oloroso según temporada y carta. El pastelón y la tradición de Montilla-Moriles completan la propuesta gastronómica. Las visitas a bodegas y lagares se reservan aparte y pueden requerir otro desplazamiento."
    ]
  ],
  "sources": [
    [
      "Turismo municipal · horarios de 2026",
      "https://montillaturismo.es/horario-de-museos-y-monumentos"
    ],
    [
      "Turismo municipal · Castillo",
      "https://montillaturismo.es/castillo-de-montilla"
    ],
    [
      "Turismo municipal · Casa del Inca",
      "https://montillaturismo.es/casa-museo-del-inca-garcilaso"
    ],
    [
      "Museo Garnelo · horario oficial",
      "https://www.museogarnelo.org/informacion/horario/"
    ],
    [
      "Turismo municipal · gastronomía",
      "https://montillaturismo.es/comerse-montilla-en-10-bocados"
    ]
  ]
},
"estepa": {
  "intro": "Estepa en un día: patrimonio del centro, una subida al Cerro de San Cristóbal y una pausa para conocer los dulces y el aceite local. Esta propuesta reúne cinco fichas, un recorrido a pie y consejos para organizar las visitas interiores.",
  "sections": [
    [
      "La Torre de la Victoria y el centro",
      "Empieza junto a la [Torre de la Victoria](/lugar/torre-victoria-estepa) y busca su perspectiva desde la calle Torralba. Antes de subir al cerro, comprueba los horarios de las visitas que quieras hacer por dentro. El paseo por calles y plazas se puede disfrutar por libre."
    ],
    [
      "Subir hacia San Francisco y la Alcazaba",
      "Continúa hacia el [Convento de San Francisco](/lugar/convento-san-francisco-estepa). Hay desnivel desde el centro: lleva calzado cómodo y deja margen para las pausas. Después acércate a la [Alcazaba](/lugar/alcazaba-estepa); la Torre Ochavada ofrece información sobre los accesos y las modalidades de visita."
    ],
    [
      "Santa María y Santa Clara",
      "Recorre el entorno de [Santa María la Mayor](/lugar/iglesia-santa-maria-mayor-estepa) y termina en el [Convento de Santa Clara](/lugar/convento-santa-clara-estepa). Comprueba la apertura estacional y qué espacios incluye cada entrada o visita. El acceso al torno de dulces no equivale a una visita completa al convento."
    ],
    [
      "Una pausa para probar Estepa",
      "La tradición del mantecado y del polvorón, los dulces conventuales y el aceite de oliva permiten completar la escapada. Consulta la sección gastronómica para elegir. Los talleres, museos del chocolate y visitas a productores requieren su propia reserva y desplazamiento; se proponen como ampliaciones del paseo."
    ]
  ],
  "sources": [
    [
      "Ayuntamiento · monumentos",
      "https://www.estepa.es/es/turismo/que-ver/monumentos/"
    ],
    [
      "Ayuntamiento · oferta y horarios",
      "https://www.estepa.es/export/sites/estepa/.galleries/DOCUMENTOS-general/Turismoplanos/Oferta-turistica-Estepa.pdf"
    ],
    [
      "Turismo de la Provincia de Sevilla · Estepa",
      "https://www.turismosevilla.org/es/la-provincia-de-sevilla/nuestros-pueblos/estepa"
    ],
    [
      "Ayuntamiento · fábricas y museos",
      "https://www.estepa.es/es/turismo/que-ver/oferta-complementaria-fabricas-bodegas-museos/"
    ]
  ]
},
"antequera": {
  "intro": "Antequera en un día: un paseo con subida a la parte alta, una fortaleza, patrimonio religioso y un museo junto a las plazas del centro. Esta propuesta reúne cinco fichas y una pausa para conocer la cocina local.",
  "sections": [
    [
      "El Carmen, para empezar la mañana",
      "Acércate a la [iglesia del Carmen](/lugar/iglesia-carmen-antequera) y confirma la apertura antes de entrar. El artesonado y los retablos permiten acercarse al patrimonio del templo. Los lunes, el horario turístico consultado no anuncia visita interior: organiza el recorrido con esa parada exterior si eliges ese día."
    ],
    [
      "La Real Colegiata y la Alcazaba",
      "Continúa hacia la [Real Colegiata de Santa María](/lugar/real-colegiata-santa-maria-antequera) y la [Alcazaba](/lugar/alcazaba-antequera). Hay desnivel y conviene reservar tiempo para ambas visitas. Comprueba la modalidad combinada antes de comprar entradas por separado y consulta los horarios especiales del día."
    ],
    [
      "Coso Viejo y San Sebastián",
      "Baja al [Museo de la Ciudad, en el Palacio de Nájera](/lugar/museo-ciudad-antequera), y contempla la Plaza del Coso Viejo. Después continúa hacia la [iglesia de San Sebastián](/lugar/iglesia-san-sebastian-antequera) y su plaza. Las notas publicadas corresponden al museo y a la parroquia; las plazas forman parte del paseo."
    ],
    [
      "La pausa gastronómica y otras visitas",
      "Busca mollete, porra antequerana, pío o bienmesabe según la carta. La sección gastronómica ofrece fuentes y consejos para elegir. Los Dólmenes y El Torcal merecen su propio tiempo y planificación de desplazamientos; este recorrido de cinco paradas se centra en el casco urbano."
    ]
  ],
  "sources": [
    [
      "Turismo municipal · horarios actualizados",
      "https://turismo.antequera.es/informacion-practica/antes-de-viajar/horarios-de-monumentos-de-antequera-informacion-actualizada/"
    ],
    [
      "Turismo municipal · Alcazaba",
      "https://turismo.antequera.es/puntos-de-interes/alcazaba/"
    ],
    [
      "Turismo municipal · Real Colegiata",
      "https://turismo.antequera.es/puntos-de-interes/real-colegiata-de-santa-maria-la-mayor/"
    ],
    [
      "Turismo municipal · Museo de la Ciudad",
      "https://turismo.antequera.es/puntos-de-interes/museo-de-la-ciudad-de-antequera/"
    ],
    [
      "Turismo municipal · gastronomía",
      "https://turismo.antequera.es/gastronomia/"
    ]
  ]
},
"lucena": {
  "intro": "Lucena en un día: prepara la reserva de la necrópolis judía y continúa por palacios, iglesias y un castillo que alberga el museo de la ciudad. Esta propuesta enlaza cinco lugares con una pausa para conocer la cocina lucentina.",
  "sections": [
    [
      "La necrópolis, con reserva antes de salir",
      "La [necrópolis judía](/lugar/necropolis-judia-lucena) permite acercarse al pasado de Eliossana. Reserva con al menos 24 horas y confirma el pase con el gestor. Si no tienes visita concertada, organiza el paseo por el centro desde el Palacio de Santa Ana y deja este enclave para una próxima ocasión."
    ],
    [
      "El Palacio de Santa Ana y San Mateo",
      "Acércate al [Palacio de los Condes de Santa Ana](/lugar/palacio-condes-santa-ana-lucena), donde están el Centro de Interpretación y la Oficina de Turismo. El acceso anunciado es gratuito, con audioguía opcional. Continúa hacia [San Mateo](/lugar/iglesia-san-mateo-lucena): la visita al Sagrario tiene horario y tarifa propios."
    ],
    [
      "El castillo y Santiago",
      "El [Castillo del Moral](/lugar/castillo-moral-lucena) alberga el Museo Arqueológico y Etnológico. Comprueba su apertura antes de organizar la mañana: el horario oficial consultado retrasa el inicio los sábados y domingos. Después sigue hacia [Santiago Apóstol](/lugar/iglesia-santiago-lucena), cuya apertura interior depende del culto."
    ],
    [
      "Una pausa para probar la cocina lucentina",
      "Busca bolos lucentinos, roña de habicholones, naranjas con bacalao u otras propuestas según la carta. El aceite DOP Lucena y los dulces locales permiten completar la escapada. La sección gastronómica ofrece referencias documentadas para elegir, y las visitas a productores se reservan aparte."
    ]
  ],
  "sources": [
    [
      "Turismo Subbética · horarios de los monumentos",
      "https://www.turismodelasubbetica.es/lucena/item/horarios-monumentos-de-lucena"
    ],
    [
      "Ciudades Medias · reserva de la necrópolis",
      "https://ciudadesmedias.org/experiencia/visita-guiada-a-la-necropolis-judia"
    ],
    [
      "Ciudades Medias · Castillo del Moral",
      "https://ciudadesmedias.org/experiencia/visita-con-audioguia-al-castillo-del-moral"
    ],
    [
      "Turismo Subbética · monumentos",
      "https://www.turismodelasubbetica.es/lucena/que-visitar/patrimonio/monumentos"
    ],
    [
      "Turismo Subbética · recetario",
      "https://www.turismodelasubbetica.es/lucena/gastronomia/recetario"
    ]
  ]
},
"priego-de-cordoba": {
  "intro": "Priego de Córdoba en un día: una fuente monumental, arquitectura civil, un castillo y las calles de la Villa permiten preparar una escapada a pie. Esta propuesta enlaza cinco lugares y una pausa para descubrir el aceite y la cocina de la Subbética.",
  "sections": [
    [
      "La Fuente del Rey, al comienzo del paseo",
      "Empieza en la [Fuente del Rey](/lugar/fuente-rey-priego-de-cordoba). Observa sus estanques y esculturas, y acércate también a la Fuente de la Salud, situada en el mismo recinto. Deja tiempo para rodear el conjunto antes de seguir hacia el centro."
    ],
    [
      "Las Carnicerías y el castillo",
      "Las [Carnicerías Reales](/lugar/carnicerias-reales-priego-de-cordoba) muestran la historia del antiguo mercado y matadero. Continúa al [castillo](/lugar/castillo-priego-de-cordoba), pero organiza las visitas interiores según la apertura del día. Comprueba la tarifa y si existe un bono que encaje con las visitas que quieras hacer."
    ],
    [
      "La Asunción y las calles de la Villa",
      "Acércate a la [Asunción](/lugar/iglesia-asuncion-priego-de-cordoba) y consulta la visita al Sagrario. Después recorre el [Barrio de la Villa](/lugar/barrio-villa-priego-de-cordoba), con una pausa en la plaza de San Antonio. Puedes seguir por sus calles hacia el Balcón del Adarve; el mapa de cinco paradas sitúa el punto del barrio, y ese pequeño paseo se añade al trazado calculado."
    ],
    [
      "Una pausa para comer y conocer el aceite",
      "Busca salmorejo, remojón o alguna de las propuestas de carne y pescado recogidas en el recetario municipal. El aceite DOP Priego de Córdoba y el turrolate permiten completar la escapada con productos locales. Consulta la carta y reserva con el establecimiento cuando sea necesario; las catas y visitas a productores se organizan por separado."
    ]
  ],
  "sources": [
    [
      "Turismo municipal · Fuente del Rey",
      "https://turismodepriego.com/lugares/fuente-del-rey/"
    ],
    [
      "Turismo municipal · Castillo y Carnicerías",
      "https://turismodepriego.com/wp-content/uploads/2026/05/folleto-castillo-sp.pdf"
    ],
    [
      "Turismo municipal · Asunción",
      "https://turismodepriego.com/lugares/iglesia-de-nuestra-senora-de-la-asuncion/"
    ],
    [
      "Turismo municipal · Barrio de la Villa y Adarve",
      "https://turismodepriego.com/lugares/barrio-de-la-villa-y-balcon-del-adarve/"
    ],
    [
      "Turismo municipal · recetas tradicionales",
      "https://turismodepriego.com/recetas-tradicionales/"
    ]
  ]
},
"alcala-la-real": {
  "intro": "Alcalá la Real en un día: empieza en la Fortaleza de la Mota y dedica el resto del paseo al centro, sus edificios históricos y la cocina local. Estas cinco paradas permiten preparar una escapada con visitas culturales y tiempo para sentarse a comer.",
  "sections": [
    [
      "La Mota, con tiempo para recorrerla",
      "Empieza en la [Fortaleza de la Mota](/lugar/fortaleza-mota-alcala-la-real). Recorre el recinto antes de bajar al centro y comprueba las condiciones de la entrada: el gestor señala que incluye el Museo del Palacio Abacial. En invierno se anuncia apertura de 10 a 18 horas, con cierres y horarios especiales en Navidad; confirma el día elegido en la fuente oficial."
    ],
    [
      "Del Compás al Palacio Abacial",
      "Continúa hacia [Consolación · Santa María la Mayor](/lugar/iglesia-consolacion-alcala-la-real) y después al [Palacio Abacial](/lugar/palacio-abacial-alcala-la-real). Decide el orden de las visitas interiores según las aperturas y deja margen para detenerte. La Oficina de Turismo está en el Palacio y puede ayudarte a ajustar el paseo."
    ],
    [
      "El Pilar y el Paseo de los Álamos",
      "El [Pilar de los Álamos](/lugar/pilar-alamos-alcala-la-real) y [San Antón](/lugar/iglesia-san-anton-alcala-la-real) completan el recorrido. Son dos paradas cercanas que puedes contemplar desde fuera. Para entrar en San Antón, confirma el horario de misa que indica Turismo municipal."
    ],
    [
      "Una pausa para probar la cocina local",
      "Busca en la carta secretaria, jarretes o arroz caldoso, y pregunta por los quesos de cabra y el lomo en aceite. La sección gastronómica reúne ideas para elegir sin dar por hecho que todos los establecimientos sirven los mismos platos. Consulta la carta y reserva con el local si organizas la visita en fin de semana."
    ]
  ],
  "sources": [
    [
      "Turismo municipal · Fortaleza de la Mota",
      "https://turismo.alcalalareal.es/fortaleza-de-la-mota/"
    ],
    [
      "Turismo municipal · conjunto histórico",
      "https://turismo.alcalalareal.es/conjunto-historico/"
    ],
    [
      "Ciudades Medias · entrada al Museo",
      "https://ciudadesmedias.org/experiencia/visita-palacio-abacial"
    ],
    [
      "Turismo municipal · dónde comer",
      "https://turismo.alcalalareal.es/donde-comer/"
    ]
  ]
},
"medinaceli": {
  "intro": "Medinaceli en un día: un arco romano, calles de piedra y la Plaza Mayor permiten organizar un paseo por la villa alta. La propuesta enlaza cinco lugares con una pausa para conocer la cocina castellana de sus establecimientos.",
  "sections": [
    [
      "El arco y la llegada a la villa",
      "Empieza en el [Arco Romano](/lugar/arco-romano-medinaceli), observa sus tres vanos y mira hacia el valle del Arbujuelo. Este recorrido se desarrolla en el casco histórico alto. Si llegas al barrio de la Estación, prepara por separado el desplazamiento hasta el inicio del paseo."
    ],
    [
      "La Colegiata, con apertura por confirmar",
      "Continúa hacia la [Colegiata de la Asunción](/lugar/colegiata-asuncion-medinaceli). El pórtico y la plaza se pueden contemplar desde fuera. En la revisión del 13/12/2026, Google Maps y la información municipal no coinciden sobre la apertura: consulta con Turismo antes de contar con la visita interior."
    ],
    [
      "La Plaza Mayor y el Palacio Ducal",
      "Recorre la [Plaza Mayor, en el conjunto histórico](/lugar/conjunto-historico-medinaceli), y fíjate en los soportales y la Alhóndiga antes de entrar al [Palacio Ducal · DEARTE](/lugar/palacio-ducal-medinaceli). Consulta la exposición y las condiciones de la entrada. La ficha valorada de la plaza corresponde al conjunto histórico completo."
    ],
    [
      "El Aula y la pausa para comer",
      "El [Aula Arqueológica](/lugar/aula-arqueologica-medinaceli) tiene un sistema de acceso de Museos Vivos: reserva previamente la franja y conserva tu PIN. Después puedes buscar torreznos, judías con morro, escabechados u otras propuestas de cocina castellana. La sección gastronómica ofrece ejemplos documentados en la oferta local; confirma la carta del día."
    ]
  ],
  "sources": [
    [
      "Diputación de Soria · Medinaceli",
      "https://www.sorianitelaimaginas.com/localidades/medinaceli/"
    ],
    [
      "Fundación DEARTE · visita al Palacio",
      "https://www.dearte.info/donacion/"
    ],
    [
      "Museos Vivos · Aula Arqueológica",
      "https://museosvivos.com/museo/aula-arqueologica-en-medinaceli/"
    ],
    [
      "Ayuntamiento · paseo por la villa",
      "https://medinaceli.es/callejeando-por-la-villa/"
    ]
  ]
},
"osuna": {
  "intro": "Osuna en un día: casas señoriales, museos y el conjunto monumental de la parte alta permiten organizar una escapada a pie por la campiña sevillana. Este paseo enlaza cinco lugares y una pausa para descubrir la cocina local.",
  "sections": [
    [
      "San Pedro y las casas señoriales",
      "Empieza por la calle San Pedro ante el [Palacio del Marqués de la Gomera](/lugar/palacio-marques-gomera-osuna). Observa la portada y los balcones desde la calle. El edificio es un hotel: cualquier visita a sus espacios interiores debe consultarse con recepción. Su nota de Google corresponde al establecimiento hotelero."
    ],
    [
      "El museo y la Plaza Mayor",
      "Continúa hacia el [Museo de Osuna](/lugar/museo-osuna), en la calle Sevilla, 37, para conocer la historia local y preguntar en Turismo por las aperturas. Sigue hacia la [Plaza Mayor](/lugar/plaza-mayor-osuna) y haz una pausa antes de subir. El Museo Arqueológico de la Torre del Agua es otro recurso y no está incluido en esta ficha del museo municipal."
    ],
    [
      "La Encarnación y la Colegiata",
      "Sube al [Monasterio de la Encarnación](/lugar/monasterio-encarnacion-osuna) y la [Colegiata de la Asunción](/lugar/colegiata-asuncion-osuna). Organiza las entradas alrededor de las horas de las visitas guiadas. La Antigua Universidad queda cerca y se puede contemplar por fuera desde los espacios públicos habilitados; el horario municipal consultado el 13/12/2026 indica cerrada la visita turística."
    ],
    [
      "Una pausa para la cocina de Osuna",
      "Busca ardoria, cocido ursaonés, repapalillas de bacalao o guiso de tagarninas según la carta del día. Los dulces conventuales pueden completar el paseo. En la sección gastronómica tienes las fuentes municipales y el directorio donde elegir un lugar para comer."
    ]
  ],
  "sources": [
    [
      "Turismo municipal · horarios y precios",
      "https://turismodeosuna.es/wp-content/uploads/2026/09/01-Horario-invierno-monumentos.pdf"
    ],
    [
      "Palacios y calle San Pedro",
      "https://turismodeosuna.es/palacios-de-osuna/"
    ],
    [
      "Museo y Antigua Universidad",
      "https://turismodeosuna.es/edificios-publicos/"
    ],
    [
      "Gastronomía local",
      "https://turismodeosuna.es/osuna-artesana-y-gastronomica/"
    ]
  ]
},
"ciudad-rodrigo": {
  "intro": "Ciudad Rodrigo en un día: un casco histórico amurallado, una catedral y casas nobiliarias permiten organizar una escapada a pie junto al Águeda. Esta propuesta enlaza cinco lugares y una pausa para conocer la cocina mirobrigense.",
  "sections": [
    [
      "La catedral y la Plaza Mayor",
      "Empieza en la [catedral de Santa María](/lugar/catedral-santa-maria-ciudad-rodrigo), en Herrasti. Elige la modalidad de visita según quieras ver el templo, el museo o espacios con acceso específico. Continúa por el centro hasta la [Plaza Mayor](/lugar/plaza-mayor-ciudad-rodrigo), donde puedes observar el Ayuntamiento y hacer una pausa."
    ],
    [
      "Palacios, con atención a las aperturas",
      "Acércate por las calles públicas a la fachada del [Palacio de los Águila](/lugar/palacio-aguila-ciudad-rodrigo). Google Maps lo señala cerrado temporalmente en la revisión del 13/12/2026. No cuentes con entrar en el patio ni con una exposición: confirma primero la reapertura en la Oficina de Turismo."
    ],
    [
      "El castillo y la ciudad fortificada",
      "La plaza del [castillo de Enrique II](/lugar/castillo-enrique-ii-ciudad-rodrigo) permite contemplar la fortaleza desde fuera. El edificio es un Parador y cualquier acceso interior debe consultarse con su recepción. Termina junto a las [murallas](/lugar/murallas-ciudad-rodrigo), utilizando los tramos y accesos públicos habilitados. El mapa no presupone que todo el adarve esté abierto."
    ],
    [
      "Una comida antes de seguir",
      "La sección gastronómica reúne ideas para probar farinato, hornazo y platos de la comarca. Consulta el directorio municipal para elegir dónde comer, confirma los ingredientes y deja margen si después tienes una entrada con hora fija. Los alrededores y Siega Verde requieren una planificación independiente del paseo urbano."
    ]
  ],
  "sources": [
    [
      "Turismo municipal · plano y horarios",
      "https://turismo.ciudadrodrigo.es/folletos-y-descargas/"
    ],
    [
      "Arquitectura civil",
      "https://turismo.ciudadrodrigo.es/arquitectura-civil/"
    ],
    [
      "Parador de Ciudad Rodrigo",
      "https://paradores.es/es/parador-de-ciudad-rodrigo"
    ],
    [
      "CIT · gastronomía",
      "https://gastronomiaciudadrodrigo.com/gastronomia-de-la-comarca-de-ciudad-rodrigo/"
    ]
  ]
},
"ecija": {
  "intro": "Écija en un día: descubre la ciudad de las torres a través de dos palacios y tres templos del casco histórico. Combina el museo con un paseo exterior y elige qué interiores visitar según el tiempo disponible.",
  "sections": [
    [
      "Benamejí y la huella de Astigi",
      "Empieza en el [Palacio de Benamejí y Museo Histórico Municipal](/lugar/palacio-benameji-museo-ecija). El edificio y las colecciones permiten acercarse a la historia de Écija. Consulta las condiciones de acceso al museo y al palacio, que pueden ser diferentes."
    ],
    [
      "El Salón, Santa María y Santa Cruz",
      "Pasa por la Plaza de España, conocida como El Salón, y continúa hacia [Santa María](/lugar/iglesia-santa-maria-ecija). Su claustro alberga una colección arqueológica. Sigue después hacia la [iglesia Mayor de Santa Cruz](/lugar/iglesia-mayor-santa-cruz-ecija), en la plaza de Nuestra Señora del Valle. Respeta las celebraciones y comprueba las aperturas del día."
    ],
    [
      "San Juan y los balcones largos",
      "La [iglesia de San Juan](/lugar/iglesia-san-juan-bautista-ecija) destaca por su torre y la historia de su reconstrucción inacabada. Termina ante la fachada del [Palacio de Peñaflor](/lugar/palacio-penaflor-ecija), con su balconada y pinturas. Consulta qué espacios restaurados incluye la entrada y no des por disponible una subida a las torres."
    ],
    [
      "Cómo organizar la jornada",
      "Alterna interiores y paseo, reserva una pausa para comer y consulta la sección de gastronomía para descubrir platos y dulces locales. En verano planifica los desplazamientos a primera o última hora y evita el calor central del día. El mapa general permite localizar las cinco fichas."
    ]
  ],
  "sources": [
    [
      "Turismo de Écija",
      "https://turismoecija.com/"
    ],
    [
      "Patrimonio de Écija · Turismo de Sevilla",
      "https://turismosevilla.org/es/la-provincia-de-sevilla/nuestros-pueblos/ecija"
    ],
    [
      "Gastronomía municipal",
      "https://turismoecija.com/cicerone-categories/gastronomia/"
    ]
  ]
},
"carmona": {
  "intro": "Carmona en un día: dos puertas monumentales, plazas y casas palacio permiten descubrir el casco histórico a pie. Elige los interiores según sus aperturas y deja una pausa para probar la cocina de la campiña sevillana.",
  "sections": [
    [
      "Del alcázar al centro histórico",
      "Empieza en el [Alcázar de la Puerta de Sevilla](/lugar/alcazar-puerta-sevilla-carmona), donde está la Oficina de Turismo. Continúa por el casco histórico hasta la [plaza de San Fernando](/lugar/plaza-san-fernando-carmona) para observar las fachadas y tomar el pulso a la ciudad."
    ],
    [
      "Museo y Santa María",
      "El [Museo de la Ciudad](/lugar/museo-ciudad-carmona), en la Casa Palacio del Marqués de las Torres, ayuda a entender las etapas de Carmona. A pocos pasos, la [Prioral de Santa María](/lugar/iglesia-santa-maria-carmona) permite acercarse al patrimonio religioso. Consulta las aperturas y reserva margen para cada interior."
    ],
    [
      "La salida hacia Córdoba",
      "Termina en la [Puerta de Córdoba](/lugar/puerta-cordoba-carmona), al nordeste del recinto histórico. El paseo enlaza lugares por las calles públicas: los marcadores indican el orden de visita, mientras Google Maps calcula las indicaciones a pie. Hay pendientes y tramos de pavimento irregular."
    ],
    [
      "Una pausa para comer",
      "Consulta el apartado de gastronomía para descubrir la alboronía, las espinacas especiadas y la ardoria. El directorio municipal permite elegir dónde comer por libre. Comprueba carta y apertura directamente con el establecimiento y organiza las consumiciones aparte."
    ]
  ],
  "sources": [
    [
      "Turismo de Carmona · monumentos",
      "https://turismo.carmona.org/monumentos/"
    ],
    [
      "Museo de la Ciudad",
      "https://museociudad.carmona.org/"
    ],
    [
      "Turismo de Carmona · gastronomía",
      "https://turismo.carmona.org/gastronomia/"
    ]
  ]
},
"manresa": {
  "intro": "Manresa en un día: empieza junto al Cardener, conoce la Cova y el Museu del Barroc y continúa hacia la Seu y el centro histórico. Termina en el Passeig Pere III, ante el Casino modernista, con una pausa para descubrir la cocina del Bages. Puedes elegir los interiores que más te interesen y adaptar el orden a sus aperturas.",
  "sections": [
    [
      "El paisaje de llegada: Pont Vell y la Cova",
      "Comienza en el [Pont Vell](/lugar/pont-vell-manresa), junto al Cardener, para observar la relación entre el puente, la silueta de la Seu y el santuario. Continúa hacia la [Cova de Sant Ignasi](/lugar/cova-sant-ignasi-manresa), vinculada a la estancia de Ignacio de Loyola en la ciudad. Organiza el interior según su horario estacional y respeta las celebraciones religiosas."
    ],
    [
      "Un museo de arte y una basílica gótica",
      "El [Museu del Barroc de Catalunya](/lugar/museu-del-barroc-catalunya-manresa), en el antiguo colegio de Sant Ignasi, permite elegir una visita interior dedicada a las artes de este periodo. Reserva margen antes de continuar hacia la [basílica de la Seu](/lugar/basilica-seu-manresa). Comprueba qué incluye la modalidad de entrada de cada espacio. Si dispones de pocas horas, prioriza uno de los interiores y contempla el otro desde fuera."
    ],
    [
      "La Plaça Major y las calles medievales",
      "Después de la Seu, continúa por el casco antiguo hasta la [Plaça Major](/lugar/placa-major-manresa), junto al Ayuntamiento y la Oficina de Turismo. El Carrer del Balç ayuda a explicar la ciudad medieval, pero su centro de interpretación figura cerrado por obras de adecuación y accesibilidad hasta nuevo aviso. No cuentes con atravesarlo: utiliza las calles públicas y consulta la reapertura oficial."
    ],
    [
      "Del casco antiguo al Casino modernista",
      "Reserva una pausa para probar la cocina del Bages y continúa hacia el Passeig Pere III. El paseo cambia el patrimonio medieval y religioso por la ciudad comercial y modernista. Detente ante [el Casino](/lugar/casino-manresa); consulta las exposiciones y los espacios interiores según su programación. Puedes terminar aquí o prolongar el paseo por el Passeig."
    ],
    [
      "Organiza las visitas según tus necesidades",
      "La ruta enlaza la zona del río con lugares situados en cotas más altas: no es un recorrido completamente llano. Lleva calzado cómodo y revisa pendientes y posibles escalones. Turismo dispone de información de accesibilidad; confirma el acceso concreto y la disponibilidad de los servicios que necesites. Si asistes a un evento, localiza su recinto y calcula el trayecto desde la última parada."
    ]
  ],
  "sources": [
    [
      "Pont Vell",
      "https://www.manresaturisme.cat/activitats/pont-vell-cat"
    ],
    [
      "La Cova de Sant Ignasi",
      "https://www.manresaturisme.cat/activitats/la-cova-de-sant-ignasi"
    ],
    [
      "Museu del Barroc de Catalunya",
      "https://www.manresaturisme.cat/activitats/museu-del-barroc-de-catalunya"
    ],
    [
      "La Seu: visitas y servicios",
      "https://seudemanresa.cat/horaris-i-serveis/"
    ],
    [
      "Carrer del Balç: estado de apertura",
      "https://www.manresaturisme.cat/activitats/carrer-del-balc"
    ],
    [
      "Casino",
      "https://www.manresaturisme.cat/activitats/casino-manresa"
    ],
    [
      "Turismo accesible",
      "https://www.manresaturisme.cat/pagines/turisme-accessible"
    ]
  ]
},
"daroca": {
  "intro": "Daroca, en la provincia de Zaragoza, invita a caminar entre puertas monumentales, calles históricas y plazas. Esta propuesta une tres paradas cercanas y una pausa para descubrir la cocina del Jiloca. Puedes adaptarla a las aperturas del día sin recorrer todo el recinto amurallado.",
  "sections": [
    [
      "Un paseo desde la entrada monumental",
      "Empieza en la [Fuente de los Veinte Caños](/lugar/fuente-veinte-canos-daroca), contempla la [Puerta Baja](/lugar/puerta-baja-daroca) y continúa por la calle Mayor hasta la [basílica de los Corporales](/lugar/basilica-santa-maria-corporales-daroca). El mapa de esta página sitúa las paradas y abre las indicaciones a pie en Google Maps."
    ],
    [
      "Interiores y visitas guiadas",
      "Consulta con Turismo de Daroca las visitas disponibles y sus condiciones. La entrada a un templo durante el culto no equivale a una visita cultural al museo o las capillas. Organiza los interiores antes de reservar mesa y deja margen para posibles cambios."
    ],
    [
      "Caminar a tu ritmo",
      "El paseo propuesto se concentra en el casco urbano. Lleva calzado cómodo y revisa pendientes, pavimentos y posibles escalones según tus necesidades. La ruta no certifica accesibilidad; si quieres ampliarla hacia las murallas, consulta el trazado y su estado por separado."
    ],
    [
      "Completar la visita con gastronomía",
      "El apartado gastronómico de esta página propone huerta del Jiloca, ternasco, bacalao de feria y dulces locales. Consulta el directorio de Turismo para elegir dónde comer y confirma la carta y los platos por encargo con el establecimiento."
    ]
  ],
  "sources": [
    [
      "Fuente de los Veinte Caños de Daroca",
      "https://darocaturismo.es/que-ver/daroca-monumental/fuente-de-los-20-canos/"
    ],
    [
      "Puerta Baja de Daroca",
      "https://darocaturismo.es/que-ver/daroca-monumental/puerta-baja/"
    ],
    [
      "Basílica de Santa María de los Sagrados Corporales de Daroca",
      "https://darocaturismo.es/que-ver/daroca-monumental/basilica-parroquial-de-santa-maria-de-los-corporales/"
    ],
    [
      "Visitas guiadas",
      "https://darocaturismo.es/que-hacer/visitas-guiadas/"
    ],
    [
      "Turismo · dónde comer",
      "https://darocaturismo.es/organiza-tu-viaje/donde-comer/"
    ]
  ]
},
"almazan": {
  "intro": "Almazán reúne patrimonio medieval y vida de plaza junto al Duero, en la provincia de Soria. Esta propuesta conecta tres lugares del casco histórico con una pausa para probar la cocina local. Ajusta el orden a las aperturas si quieres visitar los interiores.",
  "sections": [
    [
      "Tres paradas para empezar",
      "La [Puerta del Mercado](/lugar/puerta-del-mercado-almazan) introduce el pasado amurallado de la villa. Continúa hasta [San Miguel](/lugar/iglesia-san-miguel-almazan), en la Plaza Mayor, y termina en la [Ermita de Jesús](/lugar/ermita-jesus-almazan). La ruta de esta página sitúa las tres paradas y enlaza con las indicaciones a pie de Google Maps."
    ],
    [
      "Planifica los interiores",
      "Consulta con la Oficina de Turismo qué monumentos abren el día de tu visita. El programa de verano de San Miguel no garantiza apertura en invierno y el acceso a las torres de la Puerta del Mercado requiere comprobar su convocatoria. Puedes organizar el paseo exterior sin depender de esas visitas."
    ],
    [
      "Calles, cuestas y tiempo para parar",
      "El recorrido propuesto enlaza lugares, pero no certifica un itinerario accesible. Revisa las indicaciones de navegación, las pendientes y los posibles escalones según tus necesidades. Respeta las zonas cerradas o señalizadas y deja margen para las visitas y una parada en la plaza."
    ],
    [
      "Una pausa con sabor local",
      "El apartado de gastronomía de esta página reúne torreznos, somarro, platos de cuchara y dulces como yemas y paciencias. Consulta la carta y reserva los platos por encargo. El directorio municipal permite localizar restaurantes y contactar directamente con ellos."
    ]
  ],
  "sources": [
    [
      "Puerta del Mercado de Almazán",
      "https://almazan.es/turismo-almazan/murallas-de-almazan/"
    ],
    [
      "Iglesia de San Miguel de Almazán",
      "https://almazan.es/turismo-almazan/iglesia-de-san-miguel/"
    ],
    [
      "Ermita de Jesús de Almazán",
      "https://almazan.es/turismo-almazan/ermita-de-jesus/"
    ],
    [
      "Oficina de Turismo",
      "https://almazan.es/turismo/oficina-de-turismo-de-almazan/"
    ],
    [
      "Gastronomía municipal",
      "https://almazan.es/turismo/gastronomia-de-almazan/"
    ]
  ]
},
"estella-lizarra": {
  "intro": "Estella-Lizarra invita a caminar entre las dos orillas del Ega, fachadas románicas y calles del Camino de Santiago. Esta propuesta reúne tres paradas del casco histórico y una pausa para descubrir su cocina. Revisa las aperturas y cuenta con las pendientes antes de salir.",
  "sections": [
    [
      "Un paseo por tres joyas del casco histórico",
      "Empieza en el [Palacio de los Reyes de Navarra](/lugar/palacio-reyes-navarra-estella-lizarra), continúa por [San Pedro de la Rúa](/lugar/iglesia-san-pedro-rua-estella-lizarra) y termina en [San Miguel](/lugar/iglesia-san-miguel-estella-lizarra). El mapa de esta página sitúa las paradas y abre el itinerario a pie en Google Maps."
    ],
    [
      "Museo, claustro y portadas",
      "El Palacio alberga el Museo Gustavo de Maeztu, cuya entrada es gratuita según su web oficial. Comprueba los horarios antes de ir. Para San Pedro y San Miguel, confirma las condiciones de acceso a los interiores y distingue una visita guiada de la apertura ordinaria."
    ],
    [
      "Escaleras y ritmo del recorrido",
      "La escalinata de San Pedro y el entorno elevado de San Miguel requieren atención al planificar el paseo. Consulta con la Oficina de Turismo las alternativas de acceso si viajas con carrito o necesitas evitar escalones. El mapa no certifica que todo el recorrido sea accesible."
    ],
    [
      "Dónde hacer una pausa",
      "La gastronomía de esta página propone verduras, pochas, asados y dulces locales para completar la jornada. Pregunta por la temporada y reserva los platos que requieran preparación. Las bodegas de Tierra Estella y otras excursiones se organizan por separado del paseo urbano."
    ]
  ],
  "sources": [
    [
      "Turismo municipal · San Pedro",
      "https://estellalizarraturismo.com/patrimonio/san-pedro-de-la-rua/"
    ],
    [
      "Turismo municipal · San Miguel",
      "https://estellalizarraturismo.com/patrimonio/iglesia-de-san-miguel/"
    ],
    [
      "Turismo municipal · Palacio",
      "https://estellalizarraturismo.com/patrimonio/palacio-de-los-reyes-de-navarra/"
    ],
    [
      "Museo Gustavo de Maeztu · información práctica",
      "https://www.museogustavodemaeztu.com/informacion-general/"
    ],
    [
      "Visit Navarra · Estella-Lizarra",
      "https://www.visitnavarra.es/es/estella-lizarra"
    ]
  ]
},
"calatayud": {
  "intro": "Calatayud combina patrimonio mudéjar, pintura de Goya y una cocina con personalidad propia. Este paseo enlaza tres templos del centro histórico y permite completar la visita con una comida por libre. Revisa primero las aperturas si quieres conocer los interiores.",
  "sections": [
    [
      "Tres paradas por el casco histórico",
      "Empieza en [San Juan el Real](/lugar/iglesia-san-juan-real-calatayud), continúa hacia la [Colegiata de Santa María la Mayor](/lugar/colegiata-santa-maria-mayor-calatayud) y termina en la [Basílica del Santo Sepulcro](/lugar/basilica-santo-sepulcro-calatayud). La ruta a pie de esta página permite localizar cada parada y abrir el itinerario en Google Maps."
    ],
    [
      "Cómo organizar las visitas",
      "La apertura al culto y la visita cultural pueden tener condiciones distintas. Comprueba las entradas y los espacios incluidos, especialmente la torre y el museo de Santa María, el museo parroquial de San Juan y el claustro del Santo Sepulcro. No hemos fijado horarios generales porque las celebraciones pueden modificarlos."
    ],
    [
      "Una pausa para probar Calatayud",
      "Busca garbanzos con congrio o ternasco al estilo bilbilitano y pregunta por los platos disponibles ese día. El apartado de gastronomía de esta página incluye ideas para elegir y fuentes oficiales. Reserva con el restaurante y deja margen entre la mesa y las entradas culturales."
    ],
    [
      "Amplía la escapada sin prisas",
      "La Oficina de Turismo ofrece información sobre otros recorridos y visitas. Bílbilis, el Monasterio de Piedra o las bodegas del entorno requieren planificación y desplazamientos propios: no forman parte de este paseo urbano de tres paradas. Consulta accesos antes de añadirlos a tu jornada."
    ]
  ],
  "sources": [
    [
      "Colegiata de Santa María · visitas",
      "https://colegiatadesantamaria.es/visitas/"
    ],
    [
      "Ayuntamiento · San Juan el Real",
      "https://www.calatayud.es/turismo/ficha_visitar/iglesia-de-san-juan-el-real"
    ],
    [
      "Basílica del Santo Sepulcro",
      "https://www.basilicasantosepulcro.org/"
    ],
    [
      "Turismo municipal · organiza tu visita",
      "https://www.descubrecalatayud.es/organiza-tu-visita-calatayud/"
    ],
    [
      "Ayuntamiento · gastronomía",
      "https://www.calatayud.es/turismo/ver/turismo-gastronomico"
    ]
  ]
},
"tarazona": {
  "intro": "Tarazona permite enlazar la catedral de Santa María de la Huerta con el patrimonio del barrio alto y una comida de sabores del Queiles y el Moncayo. Organiza primero los interiores que te interesan y deja margen para caminar: la subida hacia el Cinto forma parte del recorrido.",
  "sections": [
    [
      "Tres paradas entre la Seo y el Cinto",
      "Empieza en la [Catedral de Santa María de la Huerta](/lugar/catedral-santa-maria-huerta-tarazona), continúa hacia el [Palacio Episcopal](/lugar/palacio-episcopal-tarazona) y termina junto a la [Iglesia de Santa María Magdalena](/lugar/iglesia-santa-maria-magdalena-tarazona). El mapa sitúa las paradas y permite abrir el paseo en Google Maps."
    ],
    [
      "Entradas, horarios y desnivel",
      "La catedral ofrece distintas modalidades; subir al cimborrio no está incluido en todas. En el palacio, revisa qué áreas cubre tu entrada. Para la Magdalena, confirma el mínimo de participantes y si se incluye la torre. Lleva calzado cómodo y consulta con Turismo el itinerario más adecuado si necesitas evitar escalones."
    ],
    [
      "Una pausa para probar la cocina local",
      "Puedes completar el paseo con verduras de la huerta, un plato de migas o una propuesta de temporada. En el apartado gastronómico encontrarás ideas y el directorio municipal de restaurantes. Confirma horarios, carta y reserva directamente con el establecimiento."
    ],
    [
      "Amplía la visita con tiempo",
      "El directorio de Tarazona Monumental permite elegir otros edificios y rutas si dispones de más tiempo. No añadas todas las visitas a una sola mañana: reserva margen para los desplazamientos y para disfrutar de las calles del casco histórico. Las excursiones por el Moncayo se planifican aparte del paseo urbano."
    ]
  ],
  "sources": [
    [
      "Turismo de Aragón · catedral",
      "https://www.turismodearagon.com/ficha/catedral-de-santa-maria-de-la-huerta-tarazona/"
    ],
    [
      "Tarazona Monumental · Palacio Episcopal",
      "https://tarazonamonumental.es/patrimonio/monumentos/palacio-episcopal/"
    ],
    [
      "Tarazona Monumental · Magdalena",
      "https://tarazonamonumental.es/patrimonio/monumentos/iglesia-de-santa-maria-magdalena/"
    ],
    [
      "Entradas oficiales y modalidades",
      "https://tienda.tarazonamonumental.es/entradas"
    ],
    [
      "Ayuntamiento · gastronomía",
      "https://www.tarazona.es/tu-ciudad/conoce-tarazona/gastronomia"
    ]
  ]
},
"tudela": {
  "intro": "Tudela invita a combinar patrimonio y cocina de la huerta en una misma escapada. Este recorrido enlaza la catedral, un palacio renacentista y la iglesia de la Magdalena. Decide primero qué interiores quieres visitar y deja margen para comer: los horarios de los monumentos y las reservas de restaurante se gestionan por separado.",
  "sections": [
    [
      "Tres paradas por el casco histórico",
      "Empieza en la [Catedral de Santa María](/lugar/catedral-santa-maria-tudela), continúa hacia el [Palacio del Marqués de San Adrián](/lugar/palacio-marques-san-adrian-tudela) y termina ante la [Iglesia de Santa María Magdalena](/lugar/iglesia-santa-maria-magdalena-tudela). El mapa permite localizar las tres paradas y abrir el recorrido a pie en Google Maps."
    ],
    [
      "Cómo organizar las visitas",
      "La visita cultural a la catedral se realiza a través del Museo de Tudela y se interrumpe durante el culto. Comprueba el horario de temporada antes de ir. El palacio alberga la UNED: consulta sus espacios visitables. Para la Magdalena, pregunta por la apertura o las visitas guiadas. El paseo exterior no incluye entradas ni garantiza acceso a interiores."
    ],
    [
      "Una pausa en la Plaza de los Fueros",
      "Puedes completar el recorrido acercándote a la Plaza de los Fueros, con su quiosco y la Casa del Reloj. Es una extensión del paseo propuesto y un punto de referencia para orientarte. La oficina de turismo se encuentra en el número 5 de la plaza."
    ],
    [
      "Qué comer después del paseo",
      "Consulta el apartado de gastronomía para descubrir la menestra, la alcachofa y otros productos de la Ribera. Pregunta por las verduras de temporada y confirma ingredientes y precio con el establecimiento. Si añades una excursión a las Bardenas, planifica el desplazamiento aparte: no forma parte de esta ruta urbana."
    ]
  ],
  "sources": [
    [
      "Turismo de Tudela · catedral",
      "https://www.turismotudela.com/edificios-religiosos/catedral-de-santa-maria/"
    ],
    [
      "Museo de Tudela · visitas y horarios",
      "https://museodetudela.com/visitar-el-museo-de-tudela/"
    ],
    [
      "Turismo de Tudela · palacio",
      "https://www.turismotudela.com/espacio-urbanos/palacio-marques-de-san-adriain/"
    ],
    [
      "Turismo de Tudela · Magdalena",
      "https://www.turismotudela.com/edificios-religiosos/iglesia-de-santa-maria-magdalena/"
    ],
    [
      "Visit Navarra · Tudela",
      "https://www.visitnavarra.es/es/tudela"
    ]
  ]
},
"siguenza": {
  "intro": "Sigüenza permite combinar una visita monumental con un paseo por el casco histórico y una comida por libre. Elige primero los interiores que quieras visitar y adapta el recorrido a sus horarios. La subida por la calle Mayor tiene pendiente y pavimento de piedra: lleva calzado cómodo y consulta las alternativas de acceso si las necesitas.",
  "sections": [
    [
      "De la catedral a las calles medievales",
      "Empieza en la [Catedral de Santa María](/lugar/catedral-santa-maria-siguenza), pasa por la Plaza Mayor y sube hasta la [Iglesia de Santiago](/lugar/iglesia-santiago-siguenza). Termina junto a la [Casa del Doncel](/lugar/casa-del-doncel-siguenza). La ruta de esta página enlaza las tres fichas y permite localizar cada parada en el mapa."
    ],
    [
      "Planifica los interiores por separado",
      "La catedral tiene su propia visita cultural. La Casa del Doncel y Santiago pueden tener horarios y modalidades diferentes: confirma las condiciones con Turismo antes de empezar. El paseo exterior no exige comprar entradas. El sepulcro del Doncel está en la catedral, no en la casa."
    ],
    [
      "Una pausa para comer",
      "En el apartado de gastronomía puedes consultar las ideas gastronómicas y el enlace a la guía de sabores de España. Reserva tiempo para comer sin encadenar la sobremesa con una entrada de hora fija. Consulta cartas y alérgenos directamente con cada establecimiento."
    ],
    [
      "Amplía el paseo según tu tiempo",
      "El plano municipal ayuda a situar el castillo, las puertas históricas y la Alameda si quieres ampliar la visita. Son extensiones del recorrido propuesto. Si vienes por un evento, comprueba el recinto, el horario de acceso y el transporte de regreso antes de organizar el día."
    ]
  ],
  "sources": [
    [
      "Plano turístico municipal",
      "https://www.visitasiguenza.es/wp-content/uploads/2022/03/Mapa-turistico-Siguenza-.pdf"
    ],
    [
      "Catedral de Sigüenza",
      "https://catedralsiguenza.es/"
    ],
    [
      "Casa del Doncel",
      "https://www.turismocastillalamancha.es/es/cultura-y-patrimonio/monumentos/guadalajara/casa-del-doncel-(palacio-de-los-marqueses-de-bedmar)"
    ],
    [
      "Iglesia de Santiago",
      "https://www.turismocastillalamancha.es/es/cultura-y-patrimonio/iglesias/guadalajara/iglesia-de-santiago-de-siguenza"
    ]
  ]
},
"miranda-de-ebro": {
  "intro": "Miranda de Ebro permite enlazar patrimonio, un paseo junto al río y una pausa gastronómica antes de un evento. Aquende y Allende son las dos orillas que conecta el Puente de Carlos III. Organiza primero la visita al castillo, porque su acceso depende de CIMA, y deja el paseo exterior para el resto del día.",
  "sections": [
    [
      "Qué ver entre el castillo y el río",
      "Empieza en el [Castillo de Miranda de Ebro](/lugar/castillo-miranda-de-ebro), baja al casco histórico y cruza el [Puente de Carlos III](/lugar/puente-carlos-iii-miranda-de-ebro). En Allende te espera la [Iglesia del Espíritu Santo](/lugar/iglesia-espiritu-santo-miranda-de-ebro). El mapa de esta página sitúa las tres paradas."
    ],
    [
      "Cómo organizar el paseo",
      "Consulta los horarios de CIMA antes de ir al castillo y cuenta con el desnivel de la subida. La iglesia mantiene su actividad religiosa y Turismo municipal limita la apertura interior a las horas de culto. Puedes disfrutar de la portada, el ábside y el puente sin programar una visita interior."
    ],
    [
      "Dónde encajar una comida",
      "La sección de gastronomía reúne ideas para probar la delgadilla, los productos de huerta o los pinchos. Consulta el directorio municipal de restaurantes y comprueba la dirección y los horarios antes de reservar. El recorrido monumental y las consumiciones se organizan por separado."
    ],
    [
      "Si vienes por un evento",
      "Comprueba la ubicación exacta del recinto y la hora de acceso en la ficha del evento. Deja margen para desplazarte desde el centro y revisa el transporte de regreso. El plano municipal y la oficina de turismo ayudan a ampliar el paseo según el tiempo disponible."
    ]
  ],
  "sources": [
    [
      "Turismo municipal · patrimonio",
      "https://www.mirandadeebro.es/vivir-miranda/turismo/una-miranda-de-patrimonio/"
    ],
    [
      "Castillo y acceso por CIMA",
      "https://www.mirandadeebro.es/vivir-miranda/turismo/castillodemiranda/"
    ],
    [
      "Plano oficial de la ciudad",
      "https://www.mirandadeebro.es/wp-content/uploads/2025/06/Plano-Ciudad.-Miranda-de-Ebro.pdf"
    ],
    [
      "Gastronomía municipal",
      "https://www.mirandadeebro.es/vivir-miranda/turismo/una-miranda-gastronomica/"
    ]
  ]
},
"el-puerto-de-santa-maria": {
  "intro": "El Puerto de Santa María permite combinar patrimonio, vida comercial y gastronomía en el centro histórico. Esta propuesta enlaza tres edificios y deja espacio para una comida o una visita a una bodega. Si vienes por un evento, localiza primero su recinto: no toda la programación se celebra en el casco histórico.",
  "sections": [
    [
      "Tres paradas para conocer el centro",
      "Empieza en el [Castillo de San Marcos](/lugar/castillo-san-marcos-el-puerto-de-santa-maria) y continúa hacia la Plaza de España para ver la [Iglesia Mayor Prioral](/lugar/iglesia-mayor-prioral-el-puerto-de-santa-maria). Termina en la [Casa de los Leones](/lugar/casa-leones-el-puerto-de-santa-maria), en La Placilla. El mapa de esta página permite localizar cada parada y abrir el recorrido a pie."
    ],
    [
      "Una mañana de patrimonio, sin prisas",
      "Elige los interiores que te interesan antes de salir. El castillo ofrece distintas modalidades y la Prioral mantiene su actividad religiosa. La Casa de los Leones es también un alojamiento: consulta el acceso al patio y respeta las zonas privadas. No necesitas reservar los tres interiores para disfrutar del paseo exterior."
    ],
    [
      "Dónde encajar la gastronomía",
      "Después del paseo, consulta el apartado de gastronomía para organizar una comida por libre. Puedes buscar un cocedero de marisco, elegir tapas o reservar una visita a bodega. Comprueba la dirección de cada establecimiento y qué incluye la actividad: comer y recorrer los monumentos son planes independientes."
    ],
    [
      "Si después tienes un evento",
      "Consulta en la ficha de tu evento la ubicación exacta y la hora de entrada. Deja margen para el desplazamiento desde el centro y organiza el regreso. Para ampliar la visita, el directorio municipal reúne monumentos, museos y bodegas con sus contactos; confirma horarios y disponibilidad antes de ir."
    ]
  ],
  "sources": [
    [
      "Turismo municipal · monumentos",
      "https://www.turismoelpuerto.com/descubrelo/historia-y-monumentos/monumentos"
    ],
    [
      "Horarios y contactos oficiales",
      "https://www.turismoelpuerto.com/horario-de-visitas"
    ],
    [
      "Gastronomía y vinos",
      "https://www.turismoelpuerto.com/descubrelo/gastronomia-y-vinos/"
    ]
  ]
},
"lorca": {
  "intro": "Lorca reúne palacios, plazas y vestigios de su muralla en un casco histórico que se puede descubrir por etapas. Esta guía conecta tres lugares del centro y propone una pausa gastronómica. Elige primero qué interiores quieres visitar y deja tiempo para disfrutar del paseo; si vienes por un evento, comprueba la dirección de su recinto antes de organizar los desplazamientos.",
  "sections": [
    [
      "Qué ver en el centro de Lorca",
      "Empieza en el [Palacio de Guevara](/lugar/palacio-guevara-lorca), en Lope Gisbert. Continúa hacia la Plaza de España para contemplar [San Patricio](/lugar/colegiata-san-patricio-lorca) y el entorno del Ayuntamiento. El tramo final llega al [Porche de San Antonio](/lugar/porche-san-antonio-lorca), donde el paseo cambia del barroco al paisaje de la muralla medieval."
    ],
    [
      "Organiza un día a tu medida",
      "Puedes dedicar la mañana a este recorrido y reservar otro tramo del día para los museos de bordados o el castillo. Son visitas adicionales, con sus propias entradas y horarios. El itinerario municipal Lorca Monumental permite ampliar el paseo por Santo Domingo, los museos y el Teatro Guerra; consulta la oferta oficial antes de reservar."
    ],
    [
      "Dónde encajar la pausa gastronómica",
      "Consulta el apartado de gastronomía de esta página para conocer especialidades locales y preparar una comida por libre. Pregunta por los platos disponibles ese día y deja margen si después tienes una entrada con hora fija."
    ],
    [
      "Consejos para el paseo",
      "Lleva calzado cómodo, agua y protección solar según el tiempo. El casco histórico presenta desniveles y algunos accesos tienen escaleras; no presupongas que todos los interiores son accesibles. Comprueba horarios y tarifas en las fuentes oficiales. La ruta exterior, los museos y los eventos se organizan por separado."
    ]
  ],
  "sources": [
    [
      "Lorca Monumental · Turismo municipal",
      "https://lorcaturismo.es/infomones/lorca-monumental.asp?lang=es"
    ],
    [
      "Palacio de Guevara",
      "https://www.turismoregiondemurcia.es/es/monumento/palacio-de-guevara-333/"
    ],
    [
      "Antigua Colegiata de San Patricio",
      "https://www.turismoregiondemurcia.es/es/monumento/colegiata-de-san-patricio-331/"
    ],
    [
      "Porche de San Antonio",
      "https://www.turismoregiondemurcia.es/es/monumento/porche-de-san-antonio-281/"
    ]
  ]
},
"donostia-san-sebastian": {
  "intro": "Donostia-San Sebastián permite enlazar el centro y la Parte Vieja en un mismo paseo. Esta guía conecta tres templos y termina cerca de las calles de pintxos. Puedes recorrer los exteriores sin reservar una visita guiada; las entradas y horarios de cada interior se consultan por separado.",
  "sections": [
    [
      "Comienza en el Buen Pastor",
      "La [Catedral del Buen Pastor](/lugar/catedral-buen-pastor-san-sebastian) es el punto de partida. Observa el edificio y su entorno antes de continuar hacia el Boulevard. Comprueba los avisos de obras y los accesos vigentes."
    ],
    [
      "Entra en la Parte Vieja",
      "Desde la calle Mayor llega a [Santa María del Coro](/lugar/basilica-santa-maria-coro-san-sebastian). Continúa hacia la [Iglesia de San Vicente](/lugar/iglesia-san-vicente-san-sebastian), situada en el mismo barrio. El paseo exterior no incluye entradas ni garantiza que los templos estén abiertos."
    ],
    [
      "Una pausa de pintxos",
      "Al terminar, consulta nuestra [gastronomía de San Sebastián](/que-hacer/turismo-gastronomico-espana#donostia-san-sebastian). Puedes elegir bares por libre o reservar la experiencia descrita; el tour gastronómico y esta ruta monumental son planes independientes."
    ],
    [
      "Prepara el recorrido",
      "Lleva calzado cómodo y protección para la lluvia. Deja margen si tienes entradas o un evento con hora fija. Las valoraciones de Google se consultaron el 21 de noviembre de 2026 y pueden cambiar. Consulta las fichas oficiales para confirmar accesibilidad y visitas."
    ]
  ],
  "sources": [
    [
      "Catedral del Buen Pastor",
      "https://accessibility.sansebastianturismoa.eus/es/que-hacer/lugares-de-interes/catedral-del-buen-pastor/"
    ],
    [
      "Basílica de Santa María del Coro",
      "https://accessibility.sansebastianturismoa.eus/es/que-hacer/lugares-de-interes/basilica-de-santa-maria-del-coro/"
    ],
    [
      "Iglesia de San Vicente",
      "https://accessibility.sansebastianturismoa.eus/es/que-hacer/lugares-de-interes/iglesia-de-san-vicente/"
    ]
  ]
},
"ubeda": {
  "intro": "Úbeda invita a recorrer a pie sus plazas y calles históricas. Esta propuesta une tres templos y dos plazas: comienza en San Pablo, continúa hasta la Capilla del Salvador y termina en Santa María de los Reales Alcázares. Puedes disfrutar del paseo exterior o añadir visitas interiores según sus horarios y tus intereses.",
  "sections": [
    [
      "Comienza en la plaza Primero de Mayo",
      "La [Iglesia de San Pablo](/lugar/iglesia-san-pablo-ubeda) abre el recorrido. Observa su portada y el ambiente de la plaza antes de continuar hacia el conjunto de Vázquez de Molina."
    ],
    [
      "El conjunto de Vázquez de Molina",
      "La [Capilla del Salvador](/lugar/sacra-capilla-salvador-ubeda) y [Santa María de los Reales Alcázares](/lugar/basilica-santa-maria-reales-alcazares-ubeda) permiten conocer dos caras del patrimonio de Úbeda. Dedica tiempo a contemplar los edificios y las perspectivas de la plaza."
    ],
    [
      "Prepara las visitas",
      "Las entradas a los monumentos se gestionan aparte del paseo. Confirma horarios, tarifas y accesos antes de salir. Ten en cuenta el empedrado, los desniveles y las celebraciones religiosas. Las valoraciones de Google se consultaron el 20 de noviembre de 2026 y pueden cambiar."
    ],
    [
      "Completa el plan",
      "Si vas a un evento, revisa la dirección y deja margen para llegar al recinto. La agenda de esta página reúne los próximos planes publicados; no todos se celebran junto al recorrido."
    ]
  ],
  "sources": [
    [
      "Iglesia de San Pablo",
      "https://www.turismodeubeda.com/poi/iglesia-de-san-pablo/"
    ],
    [
      "Sacra Capilla del Salvador",
      "https://www.turismodeubeda.com/poi/sacra-capilla-del-salvador/"
    ],
    [
      "Basílica de Santa María de los Reales Alcázares",
      "https://www.turismodeubeda.com/poi/basilica-de-santa-maria-de-los-reales-alcazares/"
    ]
  ]
},
"elche": {
  "intro": "Elche permite combinar el paisaje del Palmeral con el patrimonio del centro histórico. Esta guía propone comenzar en el Parque Municipal y continuar por el Palacio de Altamira y la Basílica de Santa María. El paseo exterior y las visitas al museo o al campanario son planes distintos: elige los interiores que te interesen y consulta sus condiciones antes de salir.",
  "sections": [
    [
      "Palmeras junto al centro",
      "El [Parque Municipal](/lugar/parque-municipal-elche) reúne antiguos huertos convertidos en jardín público. Recorre sus caminos y observa las palmeras, fuentes y el entorno del Molí del Real. Consulta el horario estacional; el paseo puede adaptarse al tiempo que tengas."
    ],
    [
      "Del alcázar a la basílica",
      "El [Palacio de Altamira](/lugar/palacio-altamira-elche) forma parte del MAHE y permite acercarse al pasado defensivo de la ciudad. Continúa hacia la [Basílica de Santa María](/lugar/basilica-santa-maria-elche), ligada al Misteri d’Elx. La visita al templo no incluye una representación ni el acceso a la torre."
    ],
    [
      "Organiza las visitas",
      "Reserva tiempo adicional si vas a entrar al museo o subir al campanario. Confirma horarios, tarifas y accesos con cada gestor. El itinerario no presupone accesibilidad completa; utiliza las entradas habilitadas y sigue los avisos de obras o restricciones."
    ],
    [
      "Combina el paseo con un evento",
      "Consulta la agenda de Elche y verifica la dirección del recinto: no todos los espectáculos se celebran junto al casco histórico. Deja margen para el desplazamiento y comprueba la hora de apertura de puertas. Las valoraciones de Google de estas fichas se consultaron el 19 de noviembre de 2026 y pueden variar."
    ]
  ],
  "sources": [
    [
      "Parque Municipal de Elche",
      "https://www.visitelche.com/va/patrimonios-de-la-humanidad/palmeral-de-elche/parque-municipal/"
    ],
    [
      "Palacio de Altamira",
      "https://www.elche.es/museos/mahe/palacio-de-altamira/"
    ],
    [
      "Basílica de Santa María de Elche",
      "https://basilicasantamariaelche.es/conoce-la-basilica/"
    ]
  ]
},
"barakaldo": {
  "intro": "Barakaldo se puede descubrir combinando el patrimonio de Munoa, la vegetación del Jardín Botánico Ramón Rubial y la programación del Teatro Barakaldo. Esta propuesta enlaza tres puntos separados por calles urbanas: deja margen para los desplazamientos y adapta el paseo a tu tiempo. Comprueba primero la apertura de los jardines y reserva aparte cualquier visita guiada o espectáculo. Si vienes por un evento, revisa su recinto: no todos se celebran en el teatro.",
  "sections": [],
  "sources": [
    [
      "Palacio Munoa",
      "https://visitbarakaldo.eus/finca-munoa/"
    ],
    [
      "Jardín Botánico Ramón Rubial",
      "https://visitbarakaldo.eus/jardin-botanico/"
    ],
    [
      "Teatro Barakaldo Antzokia",
      "https://www.teatrobarakaldo.com/"
    ]
  ]
},
"palma": {
  "intro": "Para conocer Palma a pie, combina el gótico de la Lonja y la Catedral con la historia de la Almudaina y los Baños Árabes. La ruta reúne cuatro paradas del casco histórico. Decide primero qué interiores quieres visitar, comprueba sus horarios y deja tiempo para caminar entre ellos. Si después tienes un evento, revisa la dirección de su recinto: puede estar fuera de esta zona.",
  "sections": [],
  "sources": [
    [
      "La Lonja de Palma (Sa Llotja)",
      "https://visitpalma.com/es/dir/la-lonja/"
    ],
    [
      "Palacio Real de la Almudaina",
      "https://www.patrimonionacional.es/visita/palacio-real-de-la-almudaina"
    ],
    [
      "Catedral de Mallorca (La Seu)",
      "https://catedraldemallorca.org/"
    ],
    [
      "Baños Árabes de Palma",
      "https://visitpalma.com/es/dir/banos-arabes/"
    ]
  ]
},
"bocairent": {
  "intro": "Bocairent combina un barrio medieval de calles escalonadas con cuevas excavadas en roca y un antiguo depósito de nieve. Esta propuesta enlaza cuatro paradas desde la plaza del Ayuntamiento hasta las Covetes dels Moros. Organiza las entradas por separado y lleva calzado adecuado para las cuestas. La visita interior a las Covetes exige gatear y tiene restricciones específicas; puedes limitar el paseo a los exteriores.",
  "sections": [
    [
      "Barrio medieval de Bocairent",
      "Comienza en la plaza del Ayuntamiento y adéntrate en el barrio medieval de Bocairent. Las casas se adaptan al relieve y las calles estrechas enlazan fuentes, pequeñas plazas y tramos de escaleras. Pasea sin prisa hacia las Covetes del Colomer, observando los portales y las fachadas. El punto del mapa indica el inicio del paseo, no el conjunto completo del barrio. Lleva calzado cómodo: hay cuestas y escalones. [Ver ficha](/lugar/barrio-medieval-bocairent)."
    ],
    [
      "Covetes del Colomer",
      "Este conjunto de cuevas-ventana alberga un centro de interpretación dedicado a las cavidades de la cabecera del río Clariano. Sus salas ayudan a entender los distintos usos del lugar, desde almacén hasta palomar, y la transformación de las cámaras excavadas en la roca. La visita también permite acercarse al Pouet de Sant Vicent. Consulta el horario y la entrada antes de organizar el paseo. [Ver ficha](/lugar/covetes-del-colomer-bocairent)."
    ],
    [
      "Cava de Sant Blai",
      "Continúa hasta la Cava de Sant Blai, junto al camino de las Covetes dels Moros. Este antiguo depósito de nieve conserva una cámara circular y una galería excavada que permiten comprender cómo se almacenaba el frío antes de la refrigeración moderna. En el interior se explica el comercio del hielo. Es una visita breve con entrada; comprueba horarios y condiciones en Turismo Bocairent. [Ver ficha](/lugar/cava-sant-blai-bocairent)."
    ],
    [
      "Covetes dels Moros",
      "Termina ante las cuevas-ventana excavadas en la pared del Barranc de la Fos, vinculadas al almacenamiento de productos en época andalusí. Puedes contemplar el conjunto desde el exterior o reservar la visita guiada interior. Esta última dura aproximadamente una hora y exige gatear y superar pasos estrechos: no equivale a un paseo convencional. El organizador exige calzado cerrado y atado y establece restricciones de acceso; revisa las normas oficiales antes de reservar. [Ver ficha](/lugar/covetes-dels-moros-bocairent)."
    ]
  ],
  "sources": [
    [
      "Barrio medieval de Bocairent",
      "https://www.bocairent.org/tours/por-el-casco-antiguo/"
    ],
    [
      "Covetes del Colomer",
      "https://www.bocairent.org/tours/covetes-colomer/"
    ],
    [
      "Cava de Sant Blai",
      "https://www.bocairent.org/tours/las-cavas-o-neveros/"
    ],
    [
      "Covetes dels Moros",
      "https://www.bocairent.org/tours/covetes-dels-moros/"
    ],
    [
      "Entradas y normas oficiales",
      "https://entradas.bocairent.org/list/otherProducts?lang=es"
    ]
  ]
},
"jaca": {
  "intro": "Descubre Jaca caminando desde la Ciudadela hasta el barrio de Santiago. La ruta enlaza la fortificación, la catedral románica y la Torre del Reloj, con cuatro fichas para preparar las visitas. Puedes hacer el paseo exterior y añadir los interiores según sus horarios. Consulta por separado las entradas de la Ciudadela y del Museo Diocesano.",
  "sections": [
    [
      "Ciudadela de Jaca y Museo de Miniaturas Militares",
      "Empieza junto a la Ciudadela, también llamada castillo de San Pedro. Su planta pentagonal, los baluartes y el foso permiten reconocer cómo se adaptó la defensa al uso de la artillería. La construcción comenzó en 1592. Si entras al recinto, reserva tiempo para el patio de armas y el Museo de Miniaturas Militares; consulta las modalidades de entrada y los horarios en la web de la Ciudadela. [Ver ficha](/lugar/ciudadela-jaca-museo-miniaturas)."
    ],
    [
      "Catedral de San Pedro de Jaca",
      "Continúa hacia la catedral de San Pedro, vinculada al nacimiento de Jaca como capital del reino y al paso de peregrinos por el Camino de Santiago. Observa sus portadas y la lonja de la fachada sur antes de entrar. El edificio conserva la estructura románica de tres naves, con reformas posteriores. Consulta los horarios de visita y distingue el acceso al templo de las visitas al Museo Diocesano. [Ver ficha](/lugar/catedral-san-pedro-jaca)."
    ],
    [
      "Torre del Reloj de Jaca",
      "Camina por el casco antiguo hasta esta torre gótica de piedra, conocida también como Torre de la Cárcel o del Merino. Sus distintos nombres recuerdan sus usos como residencia, prisión y soporte del reloj municipal. Contempla el volumen de la torre y sus ventanas desde la calle. La parada se plantea como visita exterior; no presupone acceso al interior. [Ver ficha](/lugar/torre-del-reloj-jaca)."
    ],
    [
      "Iglesia de Santiago de Jaca",
      "Termina en la iglesia de Santiago, en el barrio que atendía a los peregrinos medievales. El templo de origen románico fue transformado por los dominicos, que cambiaron su orientación. Si está abierto y no hay culto, el interior permite descubrir retablos, una pila bautismal de tradición hispanoárabe y un capitel románico. Comprueba las condiciones de visita y respeta el uso religioso del edificio. [Ver ficha](/lugar/iglesia-santiago-jaca)."
    ]
  ],
  "sources": [
    [
      "Ciudadela de Jaca y Museo de Miniaturas Militares",
      "https://www.jaca.es/turismo/monumentosymuseos/la-ciudadela-de-jaca.html"
    ],
    [
      "Catedral de San Pedro de Jaca",
      "https://www.diocesisdejaca.org/catedral/"
    ],
    [
      "Torre del Reloj de Jaca",
      "https://www.jaca.es/turismo/monumentosymuseos/torre-del-reloj.html"
    ],
    [
      "Iglesia de Santiago de Jaca",
      "https://www.jaca.es/turismo/monumentosymuseos/iglesia-de-santiago.html"
    ]
  ]
},
"aranda-de-duero": {
  "intro": "Un paseo por el casco histórico de Aranda de Duero, desde la Plaza Mayor hasta el río Bañuelos. Combina la portada de Santa María, dos museos vecinos y el puente de las Tenerías. Si quieres entrar a los museos, comprueba sus horarios; para completar el día con una bodega subterránea, consulta las visitas oficiales y reserva cuando corresponda.",
  "sections": [
    [
      "Plaza Mayor de Aranda de Duero",
      "Empieza en la Plaza Mayor, espacio histórico de reunión y celebraciones de Aranda. Observa las fachadas que rodean la plaza antes de caminar hacia Santa María. Es una primera parada al aire libre para orientarte en el casco antiguo. [Ver ficha](/lugar/plaza-mayor-aranda-de-duero)."
    ],
    [
      "Iglesia de Santa María la Real",
      "Acércate a la portada sur de Santa María la Real: su decoración gótica se organiza como un retablo de piedra, con escenas religiosas y escudos. El templo actual se comenzó en la segunda mitad del siglo XV. Dedica tiempo a la fachada y consulta en Turismo los horarios para visitar el interior. [Ver ficha](/lugar/iglesia-santa-maria-la-real-aranda-de-duero)."
    ],
    [
      "Museo Casa de las Bolas",
      "En la plaza de San Juan, busca las bolas de piedra que decoran la cornisa de esta casa histórica. Dentro se expone la colección de pintura donada por Félix Cañada, con retratos, paisajes y bodegones de distintas épocas. Consulta la apertura antes de organizar la visita al museo. [Ver ficha](/lugar/museo-casa-de-las-bolas-aranda-de-duero)."
    ],
    [
      "Iglesia de San Juan y Museo de Arte Sacro",
      "Continúa junto a la iglesia de San Juan Bautista. Observa su portada de arcos apuntados y la torre, vinculada a la antigua defensa de la villa. El interior alberga el Museo de Arte Sacro, con pintura, escultura y orfebrería. La visita al museo requiere comprobar sus horarios y entradas. [Ver ficha](/lugar/iglesia-san-juan-museo-arte-sacro-aranda-de-duero)."
    ],
    [
      "Puente medieval de las Tenerías",
      "Termina junto al puente de las Tenerías, sobre el río Bañuelos. Su arco de piedra y su perfil alomado recuerdan el antiguo paso hacia la villa; el nombre procede de los talleres de curtidos de este barrio. Observa el puente desde la ribera y respeta las condiciones del paseo si el terreno está húmedo. [Ver ficha](/lugar/puente-medieval-tenerias-aranda-de-duero)."
    ]
  ],
  "sources": [
    [
      "Turismo de Aranda de Duero",
      "https://turismo.arandadeduero.es/que-ver/"
    ],
    [
      "Museo de Arte Sacro",
      "https://turismo.arandadeduero.es/puntos-de-interes/museo-de-arte-sacro-de-la-iglesia-de-san-juan/"
    ],
    [
      "Casa de las Bolas",
      "https://turismo.arandadeduero.es/puntos-de-interes/museo-de-pintura-casa-de-las-bolas-coleccion-de-arte-felix-canada/"
    ],
    [
      "Patrimonio de Aranda de Duero",
      "https://www.turismocastillayleon.com/en/heritage-culture/aranda-duero"
    ]
  ]
},
"astorga": {
  "intro": "Del conjunto del Palacio de Gaudí y la catedral al pasado romano de la ciudad. Pasa por la muralla, contempla el Ayuntamiento en la Plaza Mayor y termina en el Museo Romano, donde puedes consultar la Ruta Romana guiada.",
  "sections": [
    [
      "Palacio de Gaudí",
      "Empieza ante el Palacio Episcopal de Gaudí y observa sus torres, arcos y volúmenes de piedra. Si quieres entrar en el Museo de los Caminos, consulta las modalidades de visita del palacio. [Ver ficha](/lugar/palacio-gaudi-astorga)."
    ],
    [
      "Catedral de Santa María de Astorga",
      "Continúa hacia la fachada de la catedral. La visita interior incluye el museo catedralicio; reserva tiempo para observar el retablo mayor y las distintas capillas. [Ver ficha](/lugar/catedral-santa-maria-astorga)."
    ],
    [
      "Muralla de Astorga",
      "Recorre el entorno de la muralla junto al palacio para reconocer sus lienzos y cubos. El recinto actual conserva la huella de las defensas de la ciudad romana, con reformas de otras épocas. [Ver ficha](/lugar/muralla-romana-astorga)."
    ],
    [
      "Plaza Mayor y Ayuntamiento de Astorga",
      "Acércate a la Plaza Mayor para contemplar la fachada barroca del Ayuntamiento. Mira el reloj y las figuras de los maragatos que lo acompañan. [Ver ficha](/lugar/plaza-mayor-ayuntamiento-astorga)."
    ],
    [
      "Museo Romano de Astorga",
      "El museo ocupa el entorno de la Ergástula, un pórtico abovedado del antiguo foro. Sus piezas ayudan a entender la vida de Asturica Augusta. Consulta por separado la reserva de la Ruta Romana si también quieres visitar los yacimientos. [Ver ficha](/lugar/museo-romano-astorga)."
    ]
  ],
  "sources": [
    [
      "Turismo de Astorga",
      "https://turismoastorga.es/"
    ],
    [
      "Palacio de Gaudí",
      "https://www.palaciodegaudi.es/visitas/informacion/"
    ],
    [
      "Catedral de Astorga",
      "https://catedralastorga.com/visita-turistica/"
    ],
    [
      "Museo Romano",
      "https://turismoastorga.es/museo-romano/"
    ]
  ]
},
"toro": {
  "intro": "Desde el Arco del Reloj, sigue por la calle Mayor y la plaza hasta la colegiata. El paseo del Espolón conecta esta zona con el Alcázar y ofrece vistas de la vega del Duero. Reserva tiempo para la colegiata si quieres entrar.",
  "sections": [
    [
      "Arco del Reloj",
      "Empieza junto a la Torre del Reloj, levantada sobre la antigua puerta del Mercado. Cruza el arco y sigue por la calle Mayor hacia la plaza. [Ver ficha](/lugar/arco-del-reloj-toro)."
    ],
    [
      "Plaza Mayor de Toro",
      "Recorre los soportales de la plaza y observa las casas de entramado y la fachada del Ayuntamiento antes de continuar hacia la colegiata. [Ver ficha](/lugar/plaza-mayor-toro)."
    ],
    [
      "Colegiata de Santa María la Mayor",
      "Acércate a la colegiata románica y fíjate en su cimborrio. Si visitas el interior, reserva tiempo para el Pórtico de la Majestad y consulta las entradas en Toro Sacro. [Ver ficha](/lugar/colegiata-santa-maria-la-mayor-toro)."
    ],
    [
      "Paseo del Espolón y mirador del Duero",
      "Sal al paseo junto a la colegiata para contemplar la vega del Duero y su puente de piedra. Sigue por el paseo hacia el Alcázar, deteniéndote en los puntos de vista del recorrido. [Ver ficha](/lugar/paseo-espolon-mirador-duero-toro)."
    ],
    [
      "Alcázar de Toro",
      "Termina ante los muros y torreones del Alcázar. Consulta con Turismo la apertura del recinto y las exposiciones que puedan celebrarse durante tu visita. [Ver ficha](/lugar/alcazar-toro)."
    ]
  ],
  "sources": [
    [
      "Turismo de Toro · Rutas de interés",
      "https://www.turismotoro.com/toro/rutas-de-interes/"
    ],
    [
      "Toro Sacro · Visita turística",
      "https://torosacro.com/visita-turistica/"
    ]
  ]
},
"tordesillas": {
  "intro": "Un paseo por el casco histórico y la ribera del Duero. Empieza en la Plaza Mayor, pasa por las Casas del Tratado y el museo de San Antolín, y reserva tiempo para la visita al Real Monasterio de Santa Clara antes de bajar al puente.",
  "sections": [
    [
      "Plaza Mayor de Tordesillas",
      "Empieza bajo los soportales de la plaza y fíjate en las fachadas que rodean el Ayuntamiento. Desde aquí puedes bajar por la calle de San Antolín hacia el Duero. [Ver ficha](/lugar/plaza-mayor-tordesillas)."
    ],
    [
      "Casas del Tratado",
      "Acércate a las fachadas de las Casas del Tratado, vinculadas a las negociaciones del acuerdo de 1494. Consulta con la Oficina de Turismo qué exposiciones están abiertas durante tu visita. [Ver ficha](/lugar/casas-del-tratado-tordesillas)."
    ],
    [
      "Iglesia-Museo de San Antolín",
      "La antigua iglesia alberga un museo de arte sacro. Si está abierto, reserva tiempo para ver la capilla de los Alderete y consultar el acceso al mirador. [Ver ficha](/lugar/museo-san-antolin-tordesillas)."
    ],
    [
      "Real Monasterio de Santa Clara",
      "Continúa hacia el monasterio, instalado en un antiguo palacio real. La visita permite conocer espacios mudéjares y la iglesia. Comprueba las condiciones de entrada y los pases en Patrimonio Nacional. [Ver ficha](/lugar/monasterio-santa-clara-tordesillas)."
    ],
    [
      "Puente medieval de Tordesillas",
      "Baja hacia la ribera para contemplar el puente de piedra y la silueta de la villa sobre el Duero. Utiliza los pasos y las aceras del entorno para completar el paseo. [Ver ficha](/lugar/puente-medieval-tordesillas)."
    ]
  ],
  "sources": [
    [
      "Turismo de Tordesillas",
      "https://tordesillas.net/"
    ],
    [
      "Casas del Tratado",
      "https://tordesillas.net/casas-y-palacios/"
    ],
    [
      "Patrimonio Nacional · Santa Clara",
      "https://www.patrimonionacional.es/visita/real-monasterio-de-santa-clara-de-tordesillas"
    ]
  ]
},
"medina-del-campo": {
  "intro": "Un paseo desde la Plaza Mayor hasta el Castillo de la Mota, con paradas en la colegiata, el Palacio Real Testamentario y las Reales Carnicerías. Organiza la salida alrededor de las visitas interiores que quieras reservar.",
  "sections": [
    [
      "Plaza Mayor de la Hispanidad",
      "Empieza en la plaza porticada. Busca las fachadas de la colegiata, el Ayuntamiento y el Palacio Real Testamentario para situar el centro histórico. [Ver ficha](/lugar/plaza-mayor-hispanidad-medina-del-campo)."
    ],
    [
      "Colegiata de San Antolín",
      "Acércate a la colegiata y observa la torre con su reloj. Si quieres subir a la torre o entrar en el templo, consulta antes los horarios y las condiciones de cada visita. [Ver ficha](/lugar/colegiata-san-antolin-medina-del-campo)."
    ],
    [
      "Palacio Real Testamentario",
      "La visita al centro de interpretación explica la relación de Isabel la Católica con Medina del Campo. El edificio actual es una recreación didáctica del antiguo palacio donde murió la reina. [Ver ficha](/lugar/palacio-real-testamentario-medina-del-campo)."
    ],
    [
      "Reales Carnicerías",
      "Sigue hacia el Zapardiel para ver el edificio renacentista de las Reales Carnicerías. Observa sus portadas de piedra y consulta los horarios del mercado si quieres entrar. [Ver ficha](/lugar/reales-carnicerias-medina-del-campo)."
    ],
    [
      "Castillo de la Mota",
      "Termina en el cerro del castillo. Recorre el exterior para apreciar el foso y los muros de ladrillo. Las visitas guiadas y el acceso a la torre tienen condiciones y reservas propias. [Ver ficha](/lugar/castillo-de-la-mota-medina-del-campo)."
    ]
  ],
  "sources": [
    [
      "Turespaña · Medina del Campo",
      "https://www.spain.info/es/destino/medina-del-campo/"
    ],
    [
      "Castillo de la Mota · Visitas",
      "https://www.castillodelamota.es/ven-a-visitarnos/descubre-el-castillo/"
    ],
    [
      "Palacio Real Testamentario · Horarios",
      "https://www.palaciorealtestamentario.es/horarios-y-tarifas/"
    ]
  ]
},
"zafra": {
  "intro": "Empieza en la Colegiata de la Candelaria, recorre las plazas porticadas del casco antiguo y termina ante el palacio que hoy alberga el Parador.",
  "sections": [
    [
      "Colegiata de la Candelaria",
      "Empieza en la colegiata. Si está abierta, fíjate en el retablo mayor y busca el retablo con pinturas de Zurbarán. [Ver ficha](/lugar/colegiata-candelaria-zafra)."
    ],
    [
      "Plaza Grande de Zafra",
      "Recorre los soportales de la plaza y busca el Arquillo del Pan, que comunica con la Plaza Chica. [Ver ficha](/lugar/plaza-grande-zafra)."
    ],
    [
      "Plaza Chica de Zafra",
      "Mira la columna junto al Arquillo del Pan. En ella se conserva la vara con la que medían los comerciantes. [Ver ficha](/lugar/plaza-chica-zafra)."
    ],
    [
      "Palacio de los Duques de Feria",
      "Termina ante el antiguo alcázar de los Duques de Feria, hoy Parador. Desde la plaza puedes ver la fachada y sus torres. [Ver ficha](/lugar/palacio-duques-de-feria-zafra)."
    ]
  ],
  "sources": [
    [
      "Turismo de Zafra",
      "https://turismo.zafra.es/"
    ],
    [
      "Parador de Zafra",
      "https://paradores.es/es/parador-de-zafra"
    ]
  ]
},
"olivenza": {
  "intro": "Este paseo reúne dos iglesias, dos puertas de la muralla y el alcázar. Empieza en la Magdalena para descubrir el estilo manuelino y termina en la Puerta del Calvario, junto a las defensas abaluartadas.",
  "sections": [
    [
      "Iglesia de Santa María Magdalena",
      "Empieza en la plaza de la Magdalena. Si la iglesia está abierta, fíjate en las columnas retorcidas de la nave, un detalle del estilo manuelino. [Ver ficha](/lugar/iglesia-magdalena-olivenza)."
    ],
    [
      "Puerta de Alconchel",
      "Cruza el arco entre las dos torres redondas para entrar en el recinto medieval. [Ver ficha](/lugar/puerta-de-alconchel-olivenza)."
    ],
    [
      "Iglesia de Santa María del Castillo",
      "Entra en la plaza de Santa María. Si puedes visitar el templo, busca el retablo del Árbol de Jesé en la capilla del Evangelio. [Ver ficha](/lugar/santa-maria-del-castillo-olivenza)."
    ],
    [
      "Alcázar y Torre del Homenaje",
      "Acércate a la torre y reserva tiempo para el Museo Etnográfico González Santana, que ocupa parte del conjunto y la antigua Panadería del Rey. [Ver ficha](/lugar/alcazar-torre-del-homenaje-olivenza)."
    ],
    [
      "Puerta del Calvario",
      "Termina en el paseo de Pizarro. Mira los bloques de mármol de la puerta para reconocer cómo cambian las defensas respecto a la entrada medieval. [Ver ficha](/lugar/puerta-del-calvario-olivenza)."
    ]
  ],
  "sources": [
    [
      "Turespaña · Olivenza",
      "https://www.spain.info/es/destino/olivenza/"
    ],
    [
      "Portal oficial de Turismo de Olivenza",
      "https://turismodeolivenza.com/"
    ]
  ]
},
"trujillo": {
  "intro": "Empieza en la Plaza Mayor y sube por el casco histórico hasta el castillo. Puedes hacer el paseo por libre y reservar tiempo para entrar en Santa María la Mayor o recorrer la fortaleza.",
  "sections": [
    [
      "Plaza Mayor de Trujillo",
      "Empieza en la plaza porticada. Desde el centro se ven la iglesia de San Martín, la estatua ecuestre y las fachadas de los palacios. [Ver ficha](/lugar/plaza-mayor-trujillo)."
    ],
    [
      "Palacio de la Conquista",
      "Acércate al lado sur de la plaza y levanta la vista hacia el balcón de esquina y el escudo que lo remata. [Ver ficha](/lugar/palacio-de-la-conquista-trujillo)."
    ],
    [
      "Iglesia de Santa María la Mayor",
      "Sube al casco antiguo para visitar el templo. Si entras, dedica unos minutos al retablo y pregunta por el acceso a las torres. [Ver ficha](/lugar/santa-maria-la-mayor-trujillo)."
    ],
    [
      "Castillo de Trujillo",
      "Termina en la fortaleza del cerro. Desde arriba se distingue el trazado del casco antiguo y la llanura que rodea Trujillo. [Ver ficha](/lugar/castillo-trujillo)."
    ]
  ],
  "sources": [
    [
      "Turespaña · Trujillo",
      "https://www.spain.info/es/destino/trujillo/"
    ],
    [
      "Oficina de Turismo · Horarios y tarifas",
      "https://trujilloteespera.com/planificar/horarios-tarifas/"
    ]
  ]
},
"cardona": {
  "intro": "Cardona se recorre a pie entre soportales, plazas y calles que conservan el trazado medieval. Empieza junto al mercado y termina en la fortaleza. Si quieres visitar la colegiata de Sant Vicenç, organiza la subida alrededor del pase del castillo.",
  "sections": [
    [
      "Plaça del Mercat",
      "La plaza porticada del mercado conserva la huella del comercio medieval de Cardona. Recorre sus soportales y fíjate en los distintos perfiles de los arcos. El mercado semanal suele ocupar esta plaza y otras del centro los domingos por la mañana. [Ver ficha](/lugar/placa-mercat-cardona)."
    ],
    [
      "Iglesia de Sant Miquel",
      "Sant Miquel es la iglesia parroquial de la villa. Su nave gótica se alza junto a las antiguas plazas comerciales. Acércate desde la Plaça de la Fira y consulta con Turismo si quieres visitar el interior. [Ver ficha](/lugar/iglesia-sant-miquel-cardona)."
    ],
    [
      "Capilla de Santa Eulàlia",
      "La pequeña capilla gótica recuerda el antiguo hospital medieval de Cardona. Desde la plaza puedes observar su fachada y situar el pasadizo que comunicaba el hospital con la calle del Mercat. La propuesta es contemplar el conjunto desde el exterior. [Ver ficha](/lugar/capilla-santa-eulalia-cardona)."
    ],
    [
      "Portal de Graells",
      "El Portal de Graells se encuentra al final de la calle del mismo nombre. Era la entrada oriental de la villa amurallada y permite reconocer el paso de la calle medieval al exterior del recinto. Obsérvalo desde ambos lados antes de seguir hacia la subida al castillo. [Ver ficha](/lugar/portal-graells-cardona)."
    ],
    [
      "Castell de Cardona",
      "La fortaleza domina la villa desde lo alto del cerro. La visita guiada recorre partes del conjunto, entre ellas la colegiata románica de Sant Vicenç. La subida desde el casco histórico tiene pendiente y el acceso a la Torre de la Minyona se hace por escaleras. Consulta los pases y las condiciones antes de salir. [Ver ficha](/lugar/castell-cardona)."
    ]
  ],
  "sources": [
    [
      "Ajuntament de Cardona · Centro histórico",
      "https://www.cardona.cat/cardona/historia/centre-historic"
    ],
    [
      "Cardona Turisme · Visita guiada al castillo",
      "https://cardonaturisme.cat/es/activitats/visita-guiada-al-castillo-de-cardona/"
    ],
    [
      "Ajuntament de Cardona · Mercado semanal",
      "https://www.cardona.cat/cardona/el-municipi/mercat-setmanal"
    ]
  ]
},
"cazorla": {
  "intro": "Este paseo une el centro de Cazorla con el río y la fortaleza. La bóveda y las ruinas de Santa María forman un mismo conjunto a dos niveles. Puedes hacer el paseo exterior y encajar aparte la visita guiada y el museo del castillo.",
  "sections": [
    [
      "Plaza de la Corredera",
      "La plaza de la Corredera, conocida como plaza del Huevo por su forma, es un punto de encuentro en el casco urbano. Recorre su perímetro para ver el Ayuntamiento y la iglesia de San José. Desde aquí, las calles del casco antiguo bajan hacia Santa María. [Ver ficha](/lugar/plaza-corredera-cazorla)."
    ],
    [
      "Ruinas de Santa María",
      "La antigua iglesia de Santa María se levantó sobre el cauce cubierto del Cerezuelo. Desde la plaza se aprecia la relación entre las ruinas, las calles que rodean el templo y el río que pasa por debajo. Consulta en la Oficina de Turismo el acceso y las visitas. [Ver ficha](/lugar/ruinas-santa-maria-cazorla)."
    ],
    [
      "Bóveda del Río Cerezuelo",
      "La bóveda de piedra cubre el cauce y permitió construir la iglesia de Santa María por encima. La visita permite entender la obra desde el nivel del río. Consulta los pases y las condiciones de acceso con Turismo antes de bajar. [Ver ficha](/lugar/boveda-rio-cerezuelo-cazorla)."
    ],
    [
      "Paseo Fluvial del Río Cerezuelo",
      "El paseo fluvial recorre un tramo del Cerezuelo cerca del casco urbano y permite alternar las calles del centro con un recorrido junto al agua. El marcador sitúa el paseo urbano, que puedes enlazar desde Santa María. Para prolongar la caminata por el sendero circular, consulta el trazado y el estado de los pasos. [Ver ficha](/lugar/paseo-fluvial-rio-cerezuelo-cazorla)."
    ],
    [
      "Castillo de la Yedra",
      "La fortaleza se alza sobre el Cerezuelo, en la ladera del cerro de Salvatierra. La subida desde el casco histórico permite ver cómo el castillo domina el valle. Dentro se distinguen la sección histórica de la torre y la colección de artes y costumbres. Comprueba las condiciones de visita y el último acceso. [Ver ficha](/lugar/castillo-yedra-cazorla)."
    ]
  ],
  "sources": [
    [
      "Turismo de Cazorla · Monumentos",
      "https://cazorla.es/turismo/monumentos/"
    ],
    [
      "Turismo de Cazorla · Rutas y miradores accesibles",
      "https://cazorla.es/turismo/rutas-accesibles/"
    ]
  ]
},
"aracena": {
  "intro": "Empieza en la Gran Vía, baja a la Gruta de las Maravillas y sube hacia el castillo por la Plaza Alta. La hora de entrada a la gruta marca el ritmo del paseo. Consulta la entrada combinada si vas a visitar también el museo y el recinto fortificado.",
  "sections": [
    [
      "Museo del Jamón",
      "El museo de la Gran Vía explica el papel de la dehesa en la cría del cerdo ibérico y las distintas etapas de elaboración del jamón. Antes de entrar, compara la entrada individual con la combinada si tienes previsto visitar también la gruta y el castillo. [Ver ficha](/lugar/museo-del-jamon-aracena)."
    ],
    [
      "Gruta de las Maravillas",
      "La entrada turística está en la calle Pozo de la Nieve. La visita guiada recorre galerías con lagos y formaciones calcáreas. Reserva la sesión y organiza las demás paradas a su alrededor. Si necesitas evitar escaleras o tienes movilidad reducida, consulta las condiciones del recorrido antes de comprar. [Ver ficha](/lugar/gruta-de-las-maravillas-aracena)."
    ],
    [
      "Plaza Alta",
      "La antigua plaza de la Corredera ocupa un rellano en la subida al castillo. Haz una pausa para ver la fuente, el Cabildo Viejo y la parroquia de Nuestra Señora de la Asunción. La plaza se puede recorrer libremente y ayuda a orientarse antes del tramo de subida. [Ver ficha](/lugar/plaza-alta-aracena)."
    ],
    [
      "Cabildo Viejo",
      "El Cabildo Viejo recuerda el papel de la Plaza Alta como centro de gobierno de Aracena. El edificio alberga un centro de interpretación del parque natural. Puedes ver la fachada desde el exterior y consultar la apertura si quieres conocer la exposición. [Ver ficha](/lugar/cabildo-viejo-aracena)."
    ],
    [
      "Castillo de Aracena",
      "La fortaleza ocupa el cerro que domina Aracena. El recinto permite reconocer el trazado defensivo y ver el caserío desde arriba. Distingue la visita al recinto fortificado de la iglesia prioral cercana y comprueba el último acceso. La subida tiene pendiente. [Ver ficha](/lugar/castillo-aracena)."
    ]
  ],
  "sources": [
    [
      "Ayuntamiento de Aracena · Gruta y recursos turísticos",
      "https://www.aracena.es/es/municipio/gruta/"
    ],
    [
      "Ayuntamiento de Aracena · Ruta por las plazas",
      "https://www.aracena.es/es/municipio/puntos-de-interes/ruta-plazas.html"
    ],
    [
      "Turismo de Aracena · Cabildo Viejo",
      "https://descubrearacena.es/monumentos/cabildo-viejo/"
    ]
  ]
},
"algeciras": {
  "intro": "Este paseo por el centro de Algeciras enlaza el mercado de abastos, dos plazas del casco histórico, las murallas medievales y el parque María Cristina. Puedes recorrer los exteriores y elegir aparte las visitas interiores.",
  "sections": [
    [
      "Mercado Ingeniero Torroja",
      "La cubierta de hormigón del mercado es el detalle que distingue este edificio de abastos. Se alza sobre un espacio de venta que puedes recorrer si los puestos están abiertos. Dedica unos minutos al exterior para apreciar su forma y consulta los horarios si quieres hacer compras. [Ver ficha](/lugar/mercado-ingeniero-torroja-algeciras)."
    ],
    [
      "Plaza Alta",
      "La Plaza Alta reúne la fuente, los bancos de cerámica y dos referencias del centro histórico, la iglesia de la Palma y la capilla de Europa. Es un buen sitio para detenerse antes de seguir hacia San Isidro. Puedes recorrer la plaza libremente y consultar aparte la apertura de los templos. [Ver ficha](/lugar/plaza-alta-algeciras)."
    ],
    [
      "Plaza de San Isidro",
      "La plaza es una referencia para recorrer San Isidro y sus calles de casas bajas. Busca la capilla y detente a mirar las fachadas antes de continuar hacia la avenida Blas Infante. Hay cuestas en el entorno, así que conviene mirar el recorrido si necesitas evitar pendientes. [Ver ficha](/lugar/barrio-de-san-isidro-algeciras)."
    ],
    [
      "Murallas medievales",
      "El conjunto de la avenida Blas Infante permite situar la antigua ciudad medieval de Algeciras. Observa desde el entorno público el trazado de las defensas y consulta con Turismo si quieres acceder al recinto o al centro de interpretación. [Ver ficha](/lugar/complejo-arqueologico-de-las-murallas-medievales-algeciras)."
    ],
    [
      "Parque María Cristina",
      "El Parque María Cristina ofrece un descanso entre arbolado y senderos cerca de las murallas. Recorre su paseo central y busca un banco si quieres alargar la parada. Consulta la apertura de las puertas si vas a primera o última hora. [Ver ficha](/lugar/parque-maria-cristina-algeciras)."
    ]
  ],
  "sources": [
    [
      "Ayuntamiento de Algeciras · Qué ver",
      "https://www.algeciras.es/es/ciudad/interesante/"
    ],
    [
      "Ayuntamiento de Algeciras · Ruta Paco de Lucía",
      "https://www.algeciras.es/pacodelucia/"
    ]
  ]
},
"alcoy": {
  "intro": "El centro de Alcoy permite seguir las huellas de su pasado industrial entre edificios modernistas, calles comerciales y jardines. Este paseo enlaza cinco paradas desde Gonçal Barrachina hasta Joan Cantó.",
  "sections": [
    [
      "Antiguo Parque de Bomberos",
      "El antiguo Parque de Bomberos ocupa el número 8 de Gonçal Barrachina. El edificio modernista de Vicente Pascual Pastor muestra cómo se aplicó ese lenguaje a una instalación de servicio público. Detente ante el arco del acceso y fíjate en los remates de piedra de la fachada. Desde aquí puedes acercarte a la Plaça d’Espanya y seguir hacia Sant Nicolau. [Ver ficha](/lugar/antiguo-parque-bomberos-alcoy)."
    ],
    [
      "Casa del Pavo",
      "En Sant Nicolau, 15–17, la Casa del Pavo reúne balcones de forja, mosaicos y la figura que da nombre a la vivienda. Mira primero el conjunto desde la calle y acércate después a los portales para distinguir sus detalles. La visita interior es guiada y requiere reserva. Consulta las plazas y condiciones con la Tourist Info o el operador de la visita. [Ver ficha](/lugar/casa-del-pavo-alcoy)."
    ],
    [
      "Círculo Industrial",
      "A pocos pasos de la Casa del Pavo, el Círculo Industrial recuerda la vida asociativa de la ciudad industrial. En Sant Nicolau, 19, puedes observar el tratamiento ornamental de la fachada y compararlo con el de la casa vecina. Para ver los salones o el jardín, consulta al Círculo las condiciones de acceso y las visitas disponibles. [Ver ficha](/lugar/circulo-industrial-alcoy)."
    ],
    [
      "Parque de la Glorieta",
      "La Glorieta ofrece una pausa verde al final del tramo de Sant Nicolau. Recorre sus caminos para descubrir el templete y el palomar, o para descansar antes de seguir hacia Joan Cantó. Si vas a primera o última hora, consulta la apertura de las puertas. [Ver ficha](/lugar/parque-glorieta-alcoy)."
    ],
    [
      "Casa de Escaló",
      "La Casa de Escaló, en Joan Cantó, 2, acoge el Conservatorio Municipal de Música y Danza. Desde la calle puedes observar la composición de la fachada y sus detalles decorativos. Como el inmueble tiene actividad docente, consulta aparte si hay alguna jornada de visita o actividad abierta al público. [Ver ficha](/lugar/casa-escalo-alcoy)."
    ]
  ],
  "sources": [
    [
      "Ayuntamiento de Alcoy · Ruta modernista",
      "https://opendata.alcoi.org/data/dataset/ruta-modernista"
    ],
    [
      "Turisme Comunitat Valenciana · Modernismo en Alcoy",
      "https://www.comunitatvalenciana.com/es/mediterraneo-en-accion/modernismo-alcoy"
    ],
    [
      "Ayuntamiento de Alcoy · Visitas a la Casa del Pavo",
      "https://www.alcoi.org/es/portal/noticias2026/noticia_0398.html"
    ]
  ]
},
"aviles": {
  "intro": "Avilés se recorre bien a pie. Empieza entre los árboles de Ferrera, baja por Galiana y pasa por las dos plazas del centro antes de llegar al antiguo barrio marinero de Sabugo.",
  "sections": [
    [
      "Parque de Ferrera",
      "[Ver ficha](/lugar/parque-ferrera-aviles). El antiguo jardín de los marqueses de Ferrera es hoy un parque público en el centro de Avilés. Sus senderos permiten combinar una vuelta junto al estanque con un descanso antes de entrar en el casco histórico. Tiene accesos desde varias calles. Para enlazar el paseo con los soportales, busca la salida de Galiana. Si vas a última hora, comprueba el horario de las puertas."
    ],
    [
      "Calle Galiana",
      "[Ver ficha](/lugar/calle-galiana-aviles). Los soportales de Galiana acompañan el paseo entre el Carbayedo y la calle San Francisco. Fíjate en el pavimento bajo los arcos, con una franja de losas para caminar y otra de cantos. Es una parada cómoda para hacer una pausa si llueve. Para continuar hacia el Ayuntamiento, baja por San Francisco hasta la plaza de España."
    ],
    [
      "Plaza de España · El Parche",
      "[Ver ficha](/lugar/plaza-espana-aviles). La plaza de España, conocida como El Parche, es un cruce peatonal en el que desembocan calles de distintas épocas. Desde el espacio público se ven el Ayuntamiento, el Palacio de Ferrera y el de Llano Ponte. Puedes tomarla como punto de encuentro antes de seguir por el casco antiguo o hacer una pausa en una terraza. El paseo por la plaza es libre."
    ],
    [
      "Mercado de Abastos · Hermanos Orbón",
      "[Ver ficha](/lugar/mercado-abastos-aviles). El mercado de Abastos ocupa el centro de la plaza de los Hermanos Orbón, rodeada de soportales. Merece la pena bordear la plaza para ver cómo se organiza el conjunto y acercarse a los puestos si están abiertos. Turismo de Avilés sitúa aquí el mercado tradicional de los lunes. Si vas por las compras, comprueba las aperturas, especialmente en festivos."
    ],
    [
      "Plaza del Carbayo · Sabugo",
      "[Ver ficha](/lugar/plaza-carbayo-aviles). La plaza del Carbayo conserva la iglesia vieja de Sabugo en el corazón del antiguo barrio marinero de Avilés. Acércate por las calles que llegan desde Abastos y date una vuelta alrededor del templo para observar su exterior. La plaza sirve de última parada del paseo y queda cerca de la estación. Si quieres visitar el interior de la iglesia, confirma su apertura."
    ]
  ],
  "sources": [
    [
      "Turismo Avilés · Parques",
      "https://turismoaviles.com/pasear/parques/"
    ],
    [
      "Turismo Avilés · Calles",
      "https://turismoaviles.com/pasear/calles/"
    ],
    [
      "Turismo Avilés · Plazas",
      "https://turismoaviles.com/pasear/plazas/"
    ]
  ]
},
"baeza": {
  "intro": "Baeza en un día: enlaza las plazas del Pópulo y Santa María pasando por la Antigua Universidad, Jabalquinto y Santa Cruz. Escoge las visitas interiores según sus aperturas y deja margen para las pendientes, una pausa y el trayecto al recinto de tu evento.",
  "sections": [
    [
      "Empieza en la plaza del Pópulo",
      "La [plaza del Pópulo](/lugar/plaza-populo-baeza) reúne la Fuente de los Leones, la Casa del Pópulo y las antiguas puertas. Es un comienzo práctico: la Oficina de Turismo permite confirmar las aperturas antes de subir hacia las siguientes paradas. Contempla las fachadas desde el espacio público."
    ],
    [
      "La Antigua Universidad y la huella de Machado",
      "Acércate a la [Antigua Universidad](/lugar/antigua-universidad-baeza), donde se recuerda la etapa docente de Antonio Machado. Consulta la visita al Aula y al Paraninfo; no presupongas acceso a todas las dependencias educativas. La UNIA actual ocupa otros edificios, entre ellos Jabalquinto."
    ],
    [
      "Dos fachadas frente a frente",
      "El [Palacio de Jabalquinto](/lugar/palacio-jabalquinto-baeza) y la [iglesia de Santa Cruz](/lugar/iglesia-santa-cruz-baeza) permiten comparar el gótico isabelino y el románico desde una misma plaza. El palacio sigue siendo una sede universitaria: confirma disponibilidad y reserva para entrar. Para el templo, consulta la apertura y respeta el culto."
    ],
    [
      "La plaza de Santa María y la Catedral",
      "Termina junto a la [Catedral](/lugar/catedral-baeza). La plaza permite detenerse sin comprar entrada; el claustro y la torre forman parte de modalidades de visita. El gestor publica último acceso 45 minutos antes del cierre y cambios por necesidades litúrgicas. Comprueba qué incluye tu entrada y las condiciones de la torre."
    ],
    [
      "Combina patrimonio y agenda sin prisas",
      "Consulta los eventos de esta página para comprobar fecha, dirección y entradas. El mapa propone un paseo exterior: entrar en los monumentos añade tiempo. El empedrado y las pendientes aconsejan calzado cómodo y pausas. Úbeda y la Hacienda La Laguna requieren otros desplazamientos y quedan fuera de este recorrido."
    ]
  ],
  "sources": [
    [
      "Turismo de Baeza: monumentos",
      "https://turismo.baeza.net/baeza-monumentos/"
    ],
    [
      "Antigua Universidad: visita",
      "https://www.juntadeandalucia.es/cultura/agendaculturaldeandalucia/espacios/antigua-universidad-de-baeza"
    ],
    [
      "UNIA: sede de Baeza",
      "https://www.unia.es/la-unia/sedes/sede-de-baeza/sede-de-baeza"
    ],
    [
      "Catedral: horarios y entradas",
      "https://catedraldebaeza.es/visita-cultural/"
    ],
    [
      "Turismo de Baeza: accesibilidad",
      "https://turismo.baeza.net/baeza-accesible/"
    ]
  ]
},
"ponferrada": {
  "intro": "Ponferrada en un día: combina el entorno del Castillo con la plaza de la Encina, la calle del Reloj y la plaza del Ayuntamiento. Puedes añadir el Museo del Bierzo en el mismo casco antiguo, reservando tiempo para sus salas. Elige los interiores según su calendario y deja margen para llegar al recinto de tu evento.",
  "sections": [
    [
      "El Castillo merece su propio tiempo",
      "Empieza junto al [Castillo de los Templarios](/lugar/castillo-templarios-ponferrada). Puedes contemplar el exterior o reservar una visita interior para recorrer sus espacios y exposiciones. El gestor publica cierre los lunes y estima unos 90 minutos para la visita; comprueba las excepciones del calendario y el último acceso. No sumes todos los interiores de la ciudad sin dejar margen entre ellos."
    ],
    [
      "La Encina: distingue paseo y visita cultural",
      "Continúa hacia la [Basílica de la Encina](/lugar/basilica-encina-ponferrada). El gestor del Tesoro ofrece modalidades que reúnen el templo, el museo de arte sacro y la torre. Su horario de invierno se concentra de jueves a domingo: comprueba el día y el último acceso antes de organizar una subida al mirador. El uso religioso y la visita cultural no tienen por qué compartir condiciones."
    ],
    [
      "La calle del Reloj y el Museo del Bierzo",
      "Recorre la calle hasta la [Torre del Reloj](/lugar/torre-reloj-ponferrada), sobre la puerta conservada de la antigua muralla. Junto a ella está el [Museo del Bierzo](/lugar/museo-bierzo-ponferrada), instalado en la Real Cárcel. El mapa los agrupa en una parada para que elijas si entrar al museo. La información municipal publica cierre los lunes y las tardes de domingo; consulta las excepciones festivas."
    ],
    [
      "Una pausa en la plaza del Ayuntamiento",
      "Termina en la [plaza del Ayuntamiento](/lugar/plaza-ayuntamiento-ponferrada) y observa las torres y la balconada de la Casa Consistorial. La propuesta es contemplar el exterior desde el espacio público; no presupone acceso a las dependencias municipales. Puedes descansar antes de volver hacia el Castillo o preparar el trayecto a tu evento."
    ],
    [
      "Cómo completar el día",
      "Consulta la agenda de esta página para comprobar fecha, recinto y entradas. El paseo no incluye Las Médulas, Peñalba de Santiago ni la Herrería de Compludo: requieren planificar otros desplazamientos. Lleva calzado cómodo para el casco antiguo y consulta los accesos si necesitas evitar escalones, especialmente en las torres y los recorridos elevados."
    ]
  ],
  "sources": [
    [
      "Castillo: horarios y tarifas",
      "https://castillodelostemplarios.com/consultas/horarios-y-tarifas/"
    ],
    [
      "La Encina: visita cultural",
      "https://laencinaponferrada.com/"
    ],
    [
      "Ayuntamiento: Museo del Bierzo",
      "https://www.ponferrada.org/turismo/es/museos/museo-bierzo"
    ],
    [
      "Ayuntamiento: Torre del Reloj",
      "https://www.ponferrada.org/turismo/es/monumentos/torre-reloj"
    ],
    [
      "Ayuntamiento: Casa Consistorial",
      "https://www.ponferrada.org/turismo/es/monumentos/casa-consistorial"
    ]
  ]
},
"ciudad-real": {
  "intro": "Ciudad Real en un día: empieza en la Puerta de Toledo, recorre el entorno del Prado y continúa hacia la Plaza Mayor y San Pedro. Puedes añadir una visita al Museo López-Villaseñor sin cambiar de zona. Organiza los interiores según su apertura y deja margen para llegar al recinto de tu evento.",
  "sections": [
    [
      "De la Puerta de Toledo al centro",
      "Comienza junto a la [Puerta de Toledo](/lugar/puerta-toledo-ciudad-real), testimonio del recinto amurallado medieval. Está junto a una ronda: utiliza los pasos señalizados y contempla sus arcos desde las zonas permitidas. Desde aquí puedes continuar a pie hacia el centro; no está en la misma plaza que el resto de las paradas."
    ],
    [
      "Catedral y Museo López-Villaseñor",
      "En el entorno del Prado encontrarás la [Catedral de Santa María del Prado](/lugar/catedral-prado-ciudad-real) y el [Museo Municipal López-Villaseñor](/lugar/museo-lopez-villasenor-ciudad-real), en Reyes, 11. El mapa agrupa esta zona en una parada para que elijas las visitas interiores. El museo tiene entrada gratuita y cierra los lunes; confirma los festivos y el horario específico de su ficha municipal. Para el templo, respeta las celebraciones religiosas."
    ],
    [
      "Una pausa en la Plaza Mayor",
      "Continúa hacia la [Plaza Mayor y el Ayuntamiento](/lugar/plaza-mayor-ciudad-real). Observa la singular fachada de Fernando de Higueras y aprovecha para descansar antes de seguir. El paseo exterior no implica acceso a las dependencias municipales. Las consumiciones y las compras se pagan aparte."
    ],
    [
      "Termina junto a San Pedro",
      "La [iglesia de San Pedro](/lugar/iglesia-san-pedro-ciudad-real) permite cerrar el paseo con sus portadas góticas. Si quieres conocer la capilla de los Coca, comprueba la apertura para entrar y deja tiempo para contemplarla. Los horarios publicados cambian según la temporada y el uso del templo; no organices una visita interior sin confirmarlos."
    ],
    [
      "Cómo combinar patrimonio y agenda",
      "Consulta los eventos de esta página y abre cada ficha para comprobar fecha, recinto y entradas. Alarcos y los espacios naturales de la provincia requieren otros desplazamientos y no están incluidos en este paseo urbano. Lleva agua y protección solar, adapta las pausas al calor y consulta los accesos si necesitas evitar escalones."
    ]
  ],
  "sources": [
    [
      "Oficina de Turismo: Puerta de Toledo",
      "https://turismo.ciudadreal.es/project/puerta-de-toledo/"
    ],
    [
      "Oficina de Turismo: Catedral",
      "https://turismo.ciudadreal.es/project/s-i-p-b-catedral-de-santa-maria-del-prado/"
    ],
    [
      "Ayuntamiento: Museo López-Villaseñor",
      "https://www.ciudadreal.es/servicios-municipales/cultura/museos/museo-lopez-villasenor.html"
    ],
    [
      "Oficina de Turismo: Ayuntamiento",
      "https://turismo.ciudadreal.es/project/ayuntamiento/"
    ],
    [
      "Oficina de Turismo: San Pedro",
      "https://turismo.ciudadreal.es/project/iglesia-de-san-pedro/"
    ]
  ]
},
"plasencia": {
  "intro": "Plasencia en un día: recorre el entorno de Mirabel y las Catedrales, haz una pausa en la Plaza Mayor y continúa hacia la muralla y el Acueducto de San Antón. Organiza los interiores según su apertura y calcula el regreso desde la última parada antes de añadir un evento a la jornada.",
  "sections": [
    [
      "Mirabel y el entorno de San Nicolás",
      "Empieza junto al [Palacio del Marqués de Mirabel](/lugar/palacio-mirabel-plasencia), en el entorno de San Nicolás y San Vicente Ferrer. El paseo exterior permite acercarse al conjunto monumental sin reservar todas las visitas interiores. Para entrar al palacio, confirma la apertura: la tabla municipal indica que habitualmente se puede visitar, pero no ofrece un horario fijo."
    ],
    [
      "Dos catedrales y un acceso que debes comprobar",
      "Acércate a las [catedrales Vieja y Nueva](/lugar/catedrales-plasencia) y observa sus portadas antes de decidir si entrar. La información municipal anuncia cerrado temporalmente el patio del Enlosado, por lo que el mapa no utiliza ese paso. Consulta el calendario, el último acceso y los espacios incluidos en la visita cultural; el culto puede condicionar el recorrido."
    ],
    [
      "Una pausa en la Plaza Mayor",
      "La [Plaza Mayor](/lugar/plaza-mayor-plasencia) reúne el Ayuntamiento, los soportales y la actividad cotidiana del centro. Busca el Abuelo Mayorga junto al reloj y deja tiempo para descansar. El mercado tradicional de los martes puede cambiar el ambiente y la ocupación del espacio. Las consumiciones y compras se organizan aparte del paseo."
    ],
    [
      "De la muralla a San Antón",
      "Continúa hacia [Torre Lucía](/lugar/torre-lucia-plasencia). Puedes observarla desde fuera o consultar la visita al centro y a los recorridos habilitados por la muralla. Después prolonga el paseo hasta el [Acueducto de San Antón](/lugar/acueducto-san-anton-plasencia), en el entorno de la avenida de Salamanca. Este tramo sale del núcleo histórico: usa los cruces señalizados y deja margen para volver."
    ],
    [
      "Cómo encajar un evento y otras visitas",
      "Abre los eventos de esta página para comprobar fecha, dirección del recinto y entradas. El paseo no incluye el santuario de la Virgen del Puerto ni excursiones a los valles próximos: requieren organizar sus propios desplazamientos. Lleva calzado cómodo, agua y protección solar; si necesitas evitar escalones, consulta los accesos de cada edificio y las subidas a la muralla antes de salir."
    ]
  ],
  "sources": [
    [
      "Destino Plasencia: imprescindibles",
      "https://contenidos.plasencia.es/los-7-imprescindibles/"
    ],
    [
      "Oficina Municipal de Turismo: horarios y avisos",
      "https://www.plasencia.es/web/images/documentos/doc-turismo/Horario-actualizado.jpg"
    ],
    [
      "Ayuntamiento: ciudad monumental",
      "https://www.plasencia.es/web/modificar-articulos-de-turismo/332-plasencia-ciudad-monumental"
    ],
    [
      "Destino Plasencia: organiza tu visita",
      "https://contenidos.plasencia.es/plasencia-en-3-dias/"
    ]
  ]
},
"jerez-de-la-frontera": {
  "intro": "Jerez de la Frontera en un día: combina la Catedral, el entorno del Alcázar y las plazas del centro con un paseo por San Miguel. Elige qué interiores quieres visitar y adapta el orden a sus aperturas. Deja margen para una pausa y para llegar al recinto de tu evento.",
  "sections": [
    [
      "La Catedral y el aviso de la torre",
      "Empieza junto a la [Catedral de San Salvador](/lugar/catedral-san-salvador-jerez), en la plaza de la Encarnación. Puedes contemplar el exterior antes de decidir si entrar. La web del gestor anuncia suspendidas temporalmente las visitas a la torre; comprueba ese aviso antes de comprar una modalidad que la incluya. La visita cultural y el culto tienen condiciones distintas."
    ],
    [
      "El Alcázar: organiza primero la visita interior",
      "Continúa hacia la Alameda Vieja y el [Alcázar de Jerez](/lugar/alcazar-de-jerez). Si quieres recorrer la mezquita, los baños y los jardines, prioriza su apertura: la página municipal publica horario de mañana fuera del verano. La Cámara Oscura tiene modalidad propia. Consulta horarios y avisos del Ayuntamiento, porque algunas guías generales ofrecen información diferente."
    ],
    [
      "San Miguel y una pausa en el Arenal",
      "Acércate a la [iglesia de San Miguel](/lugar/iglesia-san-miguel-jerez) y observa su exterior desde la plaza. Si entras, reserva tiempo para el retablo y respeta las celebraciones religiosas. Después puedes parar en la [Plaza del Arenal](/lugar/plaza-arenal-jerez), enlazando el barrio con las calles del centro. El paseo exterior es libre; las entradas y consumiciones se pagan aparte."
    ],
    [
      "La Asunción y el Cabildo Antiguo",
      "Desde el Arenal, continúa por Consistorio hacia el [Cabildo Antiguo](/lugar/cabildo-antiguo-jerez), en la plaza de la Asunción. La propuesta es observar su fachada desde el espacio público. Puedes prolongar el paseo hacia la Yerba y Plateros antes de volver; no presupongas que todos los edificios de las plazas admiten visita interior."
    ],
    [
      "Completa el día con la agenda",
      "Consulta los eventos de esta página y abre la ficha para comprobar la dirección del recinto, la hora y las entradas. Las visitas a bodegas, los espectáculos y otros museos requieren su propia planificación: el mapa no los incluye automáticamente. Lleva agua, busca sombra cuando haga calor y consulta los accesos si necesitas evitar escalones."
    ]
  ],
  "sources": [
    [
      "Turismo de Jerez: plazas del centro",
      "https://www.turismojerez.com/plaza-en-plaza"
    ],
    [
      "Alcázar: horarios municipales",
      "https://www.jerez.es/webs-municipales/conjunto-monumental-del-alcazar/informacion/horarios"
    ],
    [
      "Catedral: visita y avisos",
      "https://catedraldejerez.es/visita/"
    ],
    [
      "Iglesia de San Miguel",
      "https://iglesiadesanmiguel.com/"
    ],
    [
      "Cabildo Antiguo",
      "https://www.turismojerez.com/detalle-fichas/cabildo-antiguo"
    ]
  ]
},
"las-palmas-de-gran-canaria": {
  "intro": "Las Palmas de Gran Canaria en uno o dos días: dedica una primera parte a Vegueta y Triana y reserva otra franja para Las Canteras. El casco histórico y el frente de playa están en zonas distintas; organiza los desplazamientos y elige los interiores según sus horarios, dejando margen para tu evento.",
  "sections": [
    [
      "Vegueta: Santa Ana y la Catedral",
      "Empieza en la [Plaza de Santa Ana](/lugar/plaza-santa-ana-las-palmas), observa los perros de bronce y sitúa la [Catedral de Santa Ana](/lugar/catedral-santa-ana-las-palmas) frente al conjunto de edificios de la plaza. Puedes disfrutar del exterior sin comprar una entrada. Si quieres entrar, distingue la visita cultural, el Museo Diocesano y la torre: consulta qué incluye cada modalidad. La información turística publica una apertura diferente los domingos, centrada en la torre. Respeta las celebraciones religiosas."
    ],
    [
      "Dos museos para elegir con calma",
      "La [Casa de Colón](/lugar/casa-colon-las-palmas), en Colón, 1, combina arquitectura histórica y contenidos sobre Canarias y América. [El Museo Canario](/lugar/museo-canario-las-palmas), en Doctor Verneau, 2, se centra en la población prehispánica y la arqueología. Puedes enlazar sus exteriores con Santa Ana o reservar tiempo para las salas. Para horarios y tarifas, prioriza la información de cada gestor. El Museo Canario avisa de que la adaptación para movilidad reducida depende de finalizar las obras de ampliación; contacta antes si necesitas apoyos."
    ],
    [
      "Continúa por la calle Mayor de Triana",
      "Desde Vegueta puedes prolongar el paseo hacia la [calle Mayor de Triana](/lugar/calle-triana-las-palmas). Recorre un tramo de esta vía peatonal y mira las fachadas modernistas, además de los escaparates. Si tienes tiempo, continúa hacia San Telmo; si después asistes a un espectáculo, termina donde mejor te venga para el trayecto al recinto. El paseo es gratuito; compras, consumiciones y entradas se pagan por separado."
    ],
    [
      "Las Canteras merece su propio tramo del día",
      "Dedica otra franja a la [playa de Las Canteras](/lugar/playa-las-canteras-las-palmas) y su paseo marítimo. Elige entre el entorno de La Puntilla, los tramos centrales o el sector del Auditorio Alfredo Kraus según tu tiempo. No la incluyas como una parada inmediata del paseo por Vegueta: calcula el desplazamiento en guagua, taxi u otro medio y comprueba también la vuelta. Para bañarte, atiende las banderas y las indicaciones del socorrismo; para pasear, lleva agua y protección solar."
    ],
    [
      "Un paseo flexible antes del evento",
      "Para una primera visita por el casco histórico, enlaza El Museo Canario → Santa Ana y Catedral → Casa de Colón → Triana. El orden es una propuesta para caminar y puedes modificarlo según la apertura de los museos. Las visitas interiores requieren tiempo adicional. Consulta en la agenda de esta página la dirección y la hora de tu evento, y prepara el último trayecto desde donde termines el paseo."
    ]
  ],
  "sources": [
    [
      "Turismo de Las Palmas: Catedral y modalidades de visita",
      "https://lpavisit.com/atractivo/catedral-de-santa-ana/"
    ],
    [
      "Casa de Colón: información del Ayuntamiento",
      "https://www.laspalmasgc.es/es/areas-tematicas/cultura/museos-salas-de-exposiciones-y-teatros/casa-de-colon/"
    ],
    [
      "El Museo Canario: horarios, tarifas y accesibilidad",
      "https://elmuseocanario.com/informacion-general/"
    ],
    [
      "calle Triana en LPA Visit",
      "https://lpavisit.com/atractivo/calle-triana/"
    ],
    [
      "Las Canteras en Ciudad de Mar",
      "https://lpamar.laspalmasgc.es/las-playas/las-canteras/"
    ]
  ]
},
"castellon-de-la-plana": {
  "intro": "Castellón de la Plana en uno o dos días: dedica la primera jornada al centro, con la Plaza Mayor, el mercado, el Parque Ribalta y el Museo de Bellas Artes. Reserva otra franja para el Grao y el Planetari, junto al mar. Organiza primero los interiores con horario y deja los paseos al aire libre entre las visitas.",
  "sections": [
    [
      "La Plaza Mayor y El Fadrí",
      "Empieza por la [Concatedral de Santa María](/lugar/concatedral-santa-maria-castellon) y el exterior de [El Fadrí](/lugar/el-fadri-castellon). La torre está separada del templo y es una buena referencia para orientarte por el centro. Antes de subir, confirma la apertura con el MUCC en el 964 735 217: su ficha anuncia visitas de martes a sábado, pero Turismo mantiene un aviso de cierre temporal. La subida tiene unos 200 escalones y no dispone de ascensor. Para la concatedral, adapta la visita a las celebraciones religiosas."
    ],
    [
      "Mercado Central y una pausa en Ribalta",
      "Incluye el [Mercado Central](/lugar/mercado-central-castellon) por la mañana, de lunes a sábado, para ver los puestos en actividad antes de su cierre publicado a las 15:00. Después puedes continuar a pie hacia el [Parque Ribalta](/lugar/parque-ribalta-castellon), con arbolado y estanque. No hace falta convertir el paseo en una ruta rígida: deja margen para comer o descansar. Si llegas en domingo, sustituye el interior del mercado por el recorrido exterior del centro."
    ],
    [
      "Una visita al Museo de Bellas Artes",
      "El [Museo de Bellas Artes de Castellón](/lugar/museo-bellas-artes-castellon) es gratuito y permite conocer colecciones de arqueología, cerámica, etnología y arte. Abre de martes a sábado de 10:00 a 14:00 y de 16:00 a 20:00; los domingos, de 10:00 a 14:00. Elige las salas que más te interesen en vez de intentar verlo todo con prisa. Consulta el calendario de festivos y actividades. En lunes, organiza el día alrededor de los paseos exteriores y deja el museo para otra jornada."
    ],
    [
      "El Grao, el Planetari y el paseo junto al mar",
      "Dedica una franja independiente al [Planetari de Castelló](/lugar/planetari-castello), en el distrito marítimo del Grao: requiere desplazarse desde el centro. Las exposiciones son gratuitas y las proyecciones tienen tarifa general publicada de 4 euros, con reducida de 3 euros para quienes cumplan las condiciones. Reserva la sesión según su idioma y edad recomendada; no se permite entrar una vez iniciada. Cierra los lunes y las tardes de domingos y festivos. Completa el plan con un paseo junto al mar y consulta los horarios de temporada."
    ]
  ],
  "sources": [
    [
      "El Fadrí: visita y accesibilidad del MUCC",
      "https://mucc.castello.es/es/sedes/el-fadri/"
    ],
    [
      "Turismo de Castellón: monumentos y avisos de apertura",
      "https://castellonturismo.org/monumentos/"
    ],
    [
      "Mercado Central: información de visita",
      "https://mercatcentralcastello.es/"
    ],
    [
      "Museo de Bellas Artes: horarios y entrada",
      "https://mbacas.ivc.gva.es/es/el-museo/presentacion"
    ],
    [
      "Planetari: horarios y tarifas",
      "https://www.castello.es/va/planetari-informacio-general"
    ],
    [
      "Planetari: programación de proyecciones",
      "https://www.castello.es/es/proyecciones-astronomia"
    ]
  ]
},
"huelva": {
  "intro": "Huelva en uno o dos días: combina las plazas del centro con el legado británico, el Museo de Huelva y un paseo junto al Odiel. Reserva la subida al santuario de la Cinta para otra franja o para el segundo día. Organiza primero los interiores con horario y deja margen para disfrutar del muelle al atardecer.",
  "sections": [
    [
      "La Merced y San Pedro, antes de recorrer el centro",
      "Empieza por la [Catedral de la Merced](/lugar/catedral-merced-huelva), cuya entrada es gratuita, y continúa hacia la [Parroquia Mayor de San Pedro](/lugar/iglesia-san-pedro-huelva). Para entrar en ambos templos por la mañana, de martes a viernes puedes aprovechar la coincidencia de horarios entre las 11:00 y las 12:00; confirma siempre las celebraciones previstas. Después baja hacia la Plaza de las Monjas y recorre las calles del centro con calma. Hay desniveles en el entorno de San Pedro."
    ],
    [
      "Museo y Barrio Reina Victoria",
      "El [Museo de Huelva](/lugar/museo-de-huelva), en Alameda Sundheim, permite conocer la arqueología y el arte del territorio con entrada gratuita. Cierra habitualmente los lunes y conviene comprobar su calendario, especialmente en verano y festivos. Continúa por el [Barrio Reina Victoria](/lugar/barrio-reina-victoria-huelva): es un conjunto residencial ligado a la compañía minera, con casas y jardines de inspiración británica. Pasea por las calles públicas respetando las viviendas y los espacios privados. Si viajas en lunes, da prioridad al paseo exterior."
    ],
    [
      "El muelle y el atardecer junto al Odiel",
      "Deja el [Muelle de la Compañía de Riotinto](/lugar/muelle-riotinto-huelva) para la última parte del día si encaja con la hora de puesta de sol. Su estructura permite apreciar el pasado industrial de la ciudad y contemplar el río Odiel. Puedes combinarlo con el Paseo de la Ría, sin necesidad de reservar una visita interior. Lleva agua y protección solar, y algo de abrigo para el viento junto al agua. Respeta la señalización y las restricciones puntuales que pudiera haber."
    ],
    [
      "La Cinta y una segunda jornada",
      "Dedica una franja independiente al [Santuario de Nuestra Señora de la Cinta](/lugar/santuario-cinta-huelva), en el Conquero. El patio y el entorno con vistas a las marismas completan la visita religiosa. Está fuera del recorrido compacto del centro y hay pendientes: organiza el desplazamiento según tu movilidad. Confirma los horarios de mañana y tarde y consulta por separado las condiciones del Tesoro de la Cinta. Con dos días puedes repartir museo, iglesias y santuario, y añadir una actividad de la agenda de Huelva."
    ]
  ],
  "sources": [
    [
      "Muelle de la Compañía de Riotinto: información de visita",
      "https://turismo.huelva.es/rutas-y-monumentos/ruta-legado-britanico/muelle-de-la-compania-de-rio-tinto/"
    ],
    [
      "Barrio Reina Victoria (Barrio Obrero): información de visita",
      "https://turismo.huelva.es/rutas-y-monumentos/ruta-legado-britanico/barrio-reina-victoria/"
    ],
    [
      "Catedral de la Merced de Huelva: información de visita",
      "https://turismo.huelva.es/rutas-y-monumentos/ruta-tradicion-original/santa-iglesia-catedral-de-la-merced-de-huelva/"
    ],
    [
      "Santuario de Nuestra Señora de la Cinta: información de visita",
      "https://turismo.huelva.es/rutas-y-monumentos/ruta-tradicion-original/santuario-diocesano-de-nuestra-senora-de-la-cinta/"
    ],
    [
      "Parroquia Mayor de San Pedro de Huelva: información de visita",
      "https://turismo.huelva.es/rutas-y-monumentos/ruta-tradicion-original/parroquia-mayor-de-san-pedro-de-huelva/"
    ],
    [
      "Museo de Huelva: información de visita",
      "https://www.museosdeandalucia.es/web/museodehuelva/informacion-general"
    ]
  ]
},
  "guadalajara": {
  "intro": "Guadalajara en uno o dos días: empieza por el Palacio del Infantado y el torreón de Álvar Fáñez, continúa por la Cotilla y el entorno de Santa María y reserva una franja para el panteón de la condesa de la Vega del Pozo. Para entrar en los monumentos municipales, organiza preferentemente la visita en viernes, fin de semana o festivo y confirma el calendario antes de salir.",
  "sections": [
    [
      "El Infantado y el torreón de Álvar Fáñez",
      "Comienza por el [Palacio del Infantado](/lugar/palacio-infantado-guadalajara), su fachada y el Patio de los Leones. El patio y el claustro superior son gratuitos; el Museo de Guadalajara anuncia entrada temporalmente gratuita, aunque conserva una tarifa ordinaria publicada de 3 euros. Consulta las condiciones vigentes y recuerda que cierra los lunes. Cerca está el [Torreón de Álvar Fáñez](/lugar/torreon-alvar-fanez-guadalajara), con una entrada publicada de 1 euro y apertura turística concentrada en viernes, fines de semana y festivos."
    ],
    [
      "La Cotilla y la capilla de Luis de Lucena",
      "El [Palacio de la Cotilla y su Salón Chino](/lugar/palacio-cotilla-guadalajara) y la [Capilla de Luis de Lucena](/lugar/capilla-luis-lucena-guadalajara) aportan dos interiores muy diferentes: decoración sobre papel de arroz y pinturas en las bóvedas de una capilla del siglo XVI. Cada entrada publicada cuesta 1 euro. Ambos anuncian visitas los viernes y sábados por la mañana y por la tarde, y los domingos y festivos por la mañana. El horario de tarde cambia con la temporada: reserva y confirma la apertura antes de organizar el recorrido."
    ],
    [
      "Santa María y el paseo por el centro",
      "La [Concatedral de Santa María](/lugar/concatedral-santa-maria-guadalajara) permite completar el paseo junto a la capilla de Lucena. La entrada es libre y la disponibilidad depende de las celebraciones religiosas. Deja margen para recorrer las calles del centro y descansar entre visitas. Si viajas de lunes a jueves, no cuentes con entrar en todos los monumentos municipales: combina los exteriores con los espacios cuya apertura hayas confirmado."
    ],
    [
      "El panteón y un segundo día",
      "Dedica otra franja al [Panteón de la condesa de la Vega del Pozo](/lugar/panteon-vega-pozo-guadalajara), también conocido como Panteón de la Duquesa de Sevillano, junto al entorno de San Roque. Su tarifa individual publicada es de 3 euros y los miércoles es gratuito. La reserva gratuita en línea no equivale a entrada gratuita el resto de días: el pago se realiza en el monumento. Consulta los horarios estacionales y las condiciones de acceso, que incluyen escaleras. Con dos días puedes repartir las visitas interiores y añadir un evento de la agenda."
    ]
  ],
  "sources": [
    [
      "Palacio del Infantado: información práctica",
      "https://turismo.guadalajara.es/es/organiza-tu-viaje/monumentos/palacio-del-infantado/"
    ],
    [
      "Palacio de la Cotilla y Salón Chino: información práctica",
      "https://turismo.guadalajara.es/es/organiza-tu-viaje/monumentos/palacio-de-la-cotilla-y-salon-chino/"
    ],
    [
      "Capilla de Luis de Lucena: información práctica",
      "https://turismo.guadalajara.es/es/organiza-tu-viaje/monumentos/capilla-de-luis-de-lucena/"
    ],
    [
      "Concatedral de Santa María de Guadalajara: información práctica",
      "https://turismo.guadalajara.es/es/organiza-tu-viaje/monumentos/concatedral-de-santa-maria/"
    ],
    [
      "Torreón de Álvar Fáñez: información práctica",
      "https://turismo.guadalajara.es/es/organiza-tu-viaje/monumentos/torreon-de-alvar-fanez/"
    ],
    [
      "Panteón de la condesa de la Vega del Pozo: información práctica",
      "https://turismo.guadalajara.es/es/organiza-tu-viaje/monumentos/panteon-de-la-condesa-de-la-vega-del-pozo/"
    ],
    [
      "Museo de Guadalajara: horarios y tarifas",
      "https://cultura.castillalamancha.es/index.php/museos/nuestros-museos/museo-de-guadalajara"
    ]
  ]
},
  "lleida": {
  "intro": "Lleida en uno o dos días: empieza por la Seu Vella, recorre el centro entre la Paeria y la Catedral Nueva y elige un museo según tus intereses. Reserva una franja aparte para Gardeny, situado en otra colina. Organiza las visitas con horario antes de completar el paseo y comprueba los cierres estacionales.",
  "sections": [
    [
      "La Seu Vella y las vistas de la ciudad",
      "Dedica la primera parte del día a la [Seu Vella](/lugar/seu-vella-lleida), la antigua catedral sobre el cerro. El claustro y las vistas merecen una visita sin prisas. Lleva calzado cómodo para los desniveles y consulta las condiciones del campanario antes de incluirlo. La entrada general anunciada es de 7 euros y los horarios varían por temporada. Comprueba la apertura si viajas en lunes."
    ],
    [
      "Del Palacio de la Paeria a la Catedral Nueva",
      "Baja al centro para enlazar el [Palacio de la Paeria](/lugar/palacio-paeria-lleida), sede municipal, con la [Catedral Nueva](/lugar/catedral-nueva-lleida). Ambas visitas tienen entrada gratuita. La disponibilidad de las salas del palacio depende de su uso y la catedral mantiene celebraciones religiosas. Aprovecha el recorrido por el eje comercial para hacer una pausa; la catedral del centro y la Seu Vella son dos edificios diferentes."
    ],
    [
      "Dos museos para elegir",
      "El [Museo de Lleida](/lugar/museo-de-lleida), en Sant Crist, 1, ofrece arqueología y arte para entender el territorio. El [MORERA](/lugar/museo-morera-lleida), en Rambla de Ferran, 13, se centra en arte moderno y contemporáneo. La entrada general anunciada es de 5 euros en cada museo. El MORERA ofrece acceso gratuito el primer martes del mes. Consulta la programación y los horarios de cada uno; si solo tienes un día, elige el que mejor encaje con tus intereses."
    ],
    [
      "Gardeny y un segundo día",
      "El [Castillo templario de Gardeny](/lugar/castillo-templario-gardeny) está en una colina distinta a la Seu Vella. Deja margen para desplazarte y conocer su pasado templario. La entrada general es de 3 euros y suele abrir de miércoles a domingo y festivos. Atención al calendario: Turismo de Lleida anuncia cierre del 14 de diciembre de 2026 al 12 de enero de 2027, con condiciones aparte para las visitas guiadas de fin de semana. Confirma la disponibilidad antes de ir. Con dos días puedes repartir las colinas y los museos y añadir algún evento de la agenda."
    ]
  ],
  "sources": [
    [
      "Seu Vella de Lleida: información práctica",
      "https://www.lleidaturisme.cat/ca/visitar/patrimoni/conjunt-monumental-de-la-seu-vella-i-castell-del-rei-suda"
    ],
    [
      "Castillo templario de Gardeny: información práctica",
      "https://www.lleidaturisme.cat/ca/visitar/patrimoni/castell-templer-de-gardeny"
    ],
    [
      "Catedral Nueva de Lleida: información práctica",
      "https://www.lleidaturisme.cat/ca/visitar/patrimoni/la-catedral-nova"
    ],
    [
      "Palacio de la Paeria: información práctica",
      "https://www.lleidaturisme.cat/ca/visitar/patrimoni/el-palau-de-la-paeria"
    ],
    [
      "Museo de Lleida: información práctica",
      "https://www.lleidaturisme.cat/ca/visitar/museus/museu-de-lleida"
    ],
    [
      "MORERA. Museo de Arte Moderno y Contemporáneo de Lleida: información práctica",
      "https://www.lleidaturisme.cat/ca/visitar/museus/museu-dart-jaume-morera"
    ]
  ]
},
  "almeria": {
  "intro": "Almería en uno o dos días: combina la Alcazaba y la Catedral con el Museo de la Guitarra y un paseo por el Cable Inglés. Deja la Casa del Cine para una franja con tiempo para desplazarte. Los Refugios de la Guerra Civil están cerrados temporalmente: su ficha sirve para conocer el lugar y consultar avisos, pero no los incluyas como visita interior hasta que se anuncie su reapertura.",
  "sections": [
    [
      "La Alcazaba y el casco histórico",
      "Empieza por la [Alcazaba de Almería](/lugar/alcazaba-de-almeria), situada sobre un cerro con vistas a la ciudad y al puerto. Recorre sus jardines y recintos con calzado cómodo y agua, especialmente cuando haga calor. La visita individual no necesita reserva; las visitas guiadas sí. La entrada es gratuita para ciudadanos de la Unión Europea acreditados y cuesta 1,50 euros para visitantes de otros países. El horario cambia por temporada y los lunes suele cerrar, con excepciones festivas. Baja después hacia las calles del centro para continuar el paseo."
    ],
    [
      "Catedral y Museo de la Guitarra",
      "Dedica otra franja a la [Catedral de Almería](/lugar/catedral-de-almeria), una catedral-fortaleza cuya entrada turística está en la calle Velázquez. La entrada general es de 8 euros; comprueba qué incluye cada modalidad y los horarios especiales por culto. Muy cerca está el [Museo de la Guitarra Antonio de Torres](/lugar/museo-guitarra-almeria), que anuncia entrada gratuita. Cierra los lunes y los domingos abre por la mañana. Es una combinación cómoda de arquitectura y música sin grandes desplazamientos entre ambas visitas."
    ],
    [
      "Cable Inglés y aviso sobre los Refugios",
      "Acércate al [Cable Inglés](/lugar/cable-ingles-almeria) para conocer el antiguo cargadero de mineral y disfrutar del mirador junto al mar. El recorrido elevado es gratuito, sujeto a horario y aforo; accede desde el entorno del Parque de la Estación. Los [Refugios de la Guerra Civil](/lugar/refugios-guerra-civil-almeria), en cambio, permanecen cerrados temporalmente. El Ayuntamiento ha anunciado nuevas obras de mejora y no hay una reapertura confirmada en las fuentes consultadas. No reserves tiempo para entrar ni te guíes por horarios antiguos: revisa el aviso oficial antes de organizar una visita futura."
    ],
    [
      "Casa del Cine y un segundo día",
      "La [Casa del Cine](/lugar/casa-del-cine-almeria) está en Camino Romero, fuera del recorrido inmediato por el casco histórico. Reserva tiempo para ir y volver, en lugar de tratarla como una parada contigua a la Catedral. La entrada general es de 3 euros y el museo recuerda los rodajes en Almería y la estancia de John Lennon. Cierra los lunes; consulta los horarios y la reserva de visitas guiadas. Si solo tienes un día, elige los interiores que más te interesen. Con dos días podrás repartirlos con calma y completar la estancia con los eventos de esta página."
    ]
  ],
  "sources": [
    [
      "Alcazaba de Almería: información práctica",
      "https://www.museosdeandalucia.es/web/conjuntomonumentallaalcazabaalmeria/informacion-general"
    ],
    [
      "Catedral de Almería: información práctica",
      "https://catedralalmeria.com/horarios-y-tarifas-de-la-visita/"
    ],
    [
      "Refugios de la Guerra Civil de Almería: información práctica",
      "https://almeriaciudad.es/actualidad/el-ayuntamiento-reactiva-las-obras-de-mejora-de-los-refugios-de-la-guerra-civil-mediante"
    ],
    [
      "Cable Inglés de Almería: información práctica",
      "https://www.turismodealmeria.org/lugar/el-cable-ingles/"
    ],
    [
      "Museo de la Guitarra Antonio de Torres: información práctica",
      "https://www.museosalmeria.com/museo/museo-de-la-guitarra-antonio/"
    ],
    [
      "Casa del Cine de Almería: información práctica",
      "https://www.museosalmeria.com/museo/la-casa-del-cine/"
    ]
  ]
},
  "cadiz": {
  "intro": "Cádiz en uno o dos días: combina el barrio del Pópulo y la Catedral con las vistas de Torre Tavira, los castillos de La Caleta y un paseo por el Parque Genovés. Reserva primero la sesión de la Cámara Oscura y organiza los interiores según sus horarios. El centro histórico se presta a recorrerlo a pie, dejando tiempo para descansar junto al mar.",
  "sections": [
    [
      "Catedral y pasado romano en el Pópulo",
      "Empieza en la plaza de la [Catedral de Cádiz](/lugar/catedral-de-cadiz) y recorre las calles del Pópulo. La entrada cultural general a la Catedral cuesta 12 euros; consulta las condiciones y los horarios propios de la Torre del Reloj y de la Casa de la Contaduría. Los domingos la visita turística al templo empieza a las 13:30. Muy cerca está el [Teatro Romano y su centro de interpretación](/lugar/teatro-romano-cadiz). Actualmente, las obras restringen el acceso al yacimiento, mientras el centro de interpretación permanece abierto en la calle Mesón, 11–13. Confirma la situación antes de ir; la entrada es libre y el aforo limitado."
    ],
    [
      "Torre Tavira con reserva previa",
      "Continúa hacia la [Torre Tavira](/lugar/torre-tavira-cadiz), cerca del Mercado Central y la plaza de las Flores. La visita combina salas, mirador y una sesión guiada de Cámara Oscura que muestra imágenes de la ciudad en tiempo real. La tarifa general es de 8 euros y la visita dura unos 45 minutos. Es imprescindible reservar con antelación: elige el horario y el idioma de la sesión antes de organizar el resto del día. Ten en cuenta que el acceso no está adaptado; consulta las condiciones si alguien del grupo tiene movilidad reducida."
    ],
    [
      "La Caleta y sus dos castillos",
      "Acércate a La Caleta y visita el [Castillo de Santa Catalina](/lugar/castillo-santa-catalina-cadiz), una fortificación que hoy acoge exposiciones y actividades culturales. La entrada habitual es libre, salvo actos anunciados con condiciones propias. El [Castillo de San Sebastián](/lugar/castillo-san-sebastian-cadiz) está en el otro extremo, al final del paseo Fernando Quiñones. Calcula tiempo para caminar hasta él y regresar. Su entrada es gratuita, pero los horarios y el acceso pueden cambiar por la meteorología. Consulta los avisos del día y respeta cualquier cierre del paseo."
    ],
    [
      "Parque Genovés y una pausa junto al mar",
      "Reserva otro tramo para el [Parque Genovés](/lugar/parque-genoves-cadiz), con sus paseos ajardinados, árboles recortados y el entorno del estanque y la cascada. Es una buena pausa entre visitas y permite continuar por el borde marítimo. Su horario cambia en verano y puede modificarse por el tiempo. Si dispones de dos días, reparte las visitas interiores y los paseos para recorrerlos con calma. Consulta la agenda de esta página para completar la escapada con conciertos, teatro u otros planes de Cádiz."
    ]
  ],
  "sources": [
    [
      "Catedral: horarios y tarifas",
      "https://catedraldecadiz.com/horarios-visita-turistica/"
    ],
    [
      "Torre Tavira: reservas y tarifas",
      "https://torretavira.com/horarios-tarifas-y-localizacion"
    ],
    [
      "Teatro Romano: aviso de obras y visita",
      "https://www.juntadeandalucia.es/aaiicc/enclaves/enclave-arqueologico-teatro-romano-de-cadiz"
    ],
    [
      "Castillo de Santa Catalina",
      "https://turismo.cadiz.es/es/rutas-y-visitas-en-cadiz/castillo-de-santa-catalina"
    ],
    [
      "Castillo de San Sebastián",
      "https://turismo.cadiz.es/es/rutas-y-visitas-en-cadiz/castillo-de-san-sebastian"
    ],
    [
      "Parque Genovés",
      "https://turismo.cadiz.es/es/rutas-y-visitas-en-cadiz/parque-genoves"
    ]
  ]
},
  "girona": {
  "intro": "Girona en uno o dos días: descubre el Barri Vell entre la Catedral, el Call y las murallas, y reserva tiempo para los pequeños interiores históricos. Puedes enlazar estas visitas a pie, pero encontrarás escaleras y desniveles. Organiza primero los recintos con horario y deja margen para pasear junto al Onyar.",
  "sections": [
    [
      "Catedral y Sant Feliu con entrada conjunta",
      "Empieza por la [Catedral de Girona](/lugar/catedral-de-girona), con su gran nave gótica, el claustro y el tesoro. La visita cultural tiene horarios estacionales y puede adaptarse a celebraciones religiosas; los domingos comienza más tarde. Continúa hacia la [Basílica de Sant Feliu](/lugar/basilica-sant-feliu-girona), reconocible por su campanario. Antes de comprar, consulta la entrada Girona Monumental, que reúne ambos templos, o Girona Episcopal si también quieres visitar el Museu d’Art. Comprueba qué incluye cada modalidad y evita comprar dos entradas por separado sin comparar."
    ],
    [
      "El Call: calles para recorrer sin prisas",
      "Dedica un tramo del paseo a [El Call, el barrio judío](/lugar/barrio-judio-el-call-girona), en el entorno de la calle de la Força. Sus callejones y escaleras invitan a recorrer el casco antiguo despacio. Pasear por las calles públicas es gratuito; el Museu d’Història dels Jueus es una visita independiente, con su propia entrada y horario. Respeta los accesos privados y no cuentes con entrar en todos los patios. Alterna las calles más estrechas con una pausa en las plazas del centro."
    ],
    [
      "Baños Árabes y Sant Pere de Galligants",
      "Acércate a los [Baños Árabes](/lugar/banos-arabes-girona), un edificio histórico que se visita como monumento: no es un balneario en funcionamiento. La entrada general es de 3 euros; los domingos y festivos el cierre es a las 14:00. Muy cerca está el [Monasterio de Sant Pere de Galligants](/lugar/monasterio-sant-pere-galligants-girona), sede del MAC Girona. El museo anuncia el cierre de su exposición permanente para 2025–2026. Consulta qué espacios del monasterio están abiertos, la tarifa y las actividades antes de organizar esta visita; el aviso no implica por sí solo el cierre de todo el conjunto."
    ],
    [
      "Murallas y vistas sobre Girona",
      "Reserva una franja para recorrer las [Murallas de Girona](/lugar/murallas-de-girona) y observar los tejados y campanarios desde el paseo elevado. Hay escaleras y tramos irregulares, por lo que conviene llevar calzado cómodo y adaptar el recorrido a la movilidad del grupo. Consulta los accesos y horarios municipales del día. Completa la escapada con un paseo junto al Onyar y revisa la agenda de esta página. Si solo tienes un día, prioriza los interiores que más te interesen para disfrutar del recorrido sin prisas."
    ]
  ],
  "sources": [
    [
      "Catedral: visita cultural y entradas",
      "https://catedraldegirona.cat/es/catedral-de-girona-visita-cultural/"
    ],
    [
      "Baños Árabes: horarios y precios",
      "https://www.banysarabs.cat/es/horarios-y-precios/"
    ],
    [
      "Girona Turisme: El Call",
      "https://www.girona.cat/turisme/esp/monuments_call.php"
    ],
    [
      "Girona Turisme: murallas",
      "https://www.girona.cat/turisme/esp/monuments_muralla.php"
    ],
    [
      "MAC Girona: avisos y visita",
      "https://www.macgirona.cat/"
    ]
  ]
},
  "tarragona": {
  "intro": "Tarragona en uno o dos días: combina los restos de Tarraco con la Catedral, las calles de la Part Alta y un paseo junto al Mediterráneo. Organiza primero los recintos con entrada y deja el acueducto de les Ferreres como una salida aparte. Si viajas en lunes, consulta las aperturas antes de cerrar tu recorrido: varios monumentos municipales cierran habitualmente ese día.",
  "sections": [
    [
      "Del anfiteatro al Circo y el Pretorio",
      "Empieza por el [Anfiteatro romano](/lugar/anfiteatro-romano-tarragona), situado junto al mar, y continúa hacia el [Circo romano y el Pretorio](/lugar/circo-romano-pretorio-tarragona). Son visitas distintas que permiten conocer los espacios de espectáculos y el entorno monumental de Tarraco. Las entradas individuales cuestan 5 euros; si vas a recorrer varios recintos, compara la entrada conjunta de 15 euros del Museu d’Història. Consulta qué incluye y las condiciones vigentes antes de comprar."
    ],
    [
      "Catedral y murallas en la Part Alta",
      "Recorre las calles de la Part Alta y acércate a la [Catedral de Tarragona](/lugar/catedral-de-tarragona). Su entrada cultural es independiente de la conjunta municipal; elige la modalidad según los espacios que quieras conocer. Los domingos la visita turística comienza por la tarde. Reserva también tiempo para las [Murallas y el Paseo Arqueológico](/lugar/murallas-paseo-arqueologico-tarragona), un recorrido de pago entre jardines y vestigios de la ciudad romana. Comprueba los horarios estacionales y llega con margen respecto al último acceso."
    ],
    [
      "Una pausa en el Balcón del Mediterráneo",
      "Baja hacia la Rambla Nova y termina el paseo en el [Balcón del Mediterráneo](/lugar/balcon-mediterraneo-tarragona). Este mirador gratuito permite descansar con vistas al mar y acercarse a la barandilla de la tradición de tocar ferro. Puedes continuar por el paseo de les Palmeres. Es una parada flexible para alternar con los interiores y disfrutar de la ciudad sin llenar cada hora de visitas."
    ],
    [
      "Les Ferreres: una salida fuera del centro",
      "El [Acueducto de les Ferreres o Pont del Diable](/lugar/acueducto-ferreres-tarragona) está aproximadamente a cuatro kilómetros de la ciudad, junto al entorno de la N-240. Organiza la ida y la vuelta como un desplazamiento propio: no queda dentro del paseo por la Part Alta. El acceso es libre y gratuito. Lleva agua y calzado cómodo, respeta los caminos señalizados y consulta los avisos locales. Si solo dispones de un día, elige entre esta extensión y más tiempo en los recintos del centro. Consulta la agenda de esta página para completar la escapada."
    ]
  ],
  "sources": [
    [
      "Museu d’Història: horarios",
      "https://www.tarragona.cat/patrimoni/museu-historia/visites/horaris"
    ],
    [
      "Entradas municipales",
      "https://www.tarragona.cat/patrimoni/museu-historia/visites/preus-i-venda-dentrades"
    ],
    [
      "Catedral: planifica la visita",
      "https://catedraldetarragona.com/visita/"
    ],
    [
      "Balcón del Mediterráneo",
      "https://www.tarragonaturisme.cat/es/monumento/balcon-del-mediterraneo"
    ],
    [
      "Acueducto de les Ferreres",
      "https://www.tarragona.cat/patrimoni/museu-historia/monuments/laqueducte-del-francoli"
    ]
  ]
},
  "cuenca": {
  "intro": "Cuenca en uno o dos días: recorre el casco histórico entre miradores, Casas Colgadas y la Catedral, y elige los museos según sus horarios. El Museo Paleontológico queda fuera de este paseo y merece un desplazamiento propio. Lleva calzado cómodo para las cuestas y reserva margen para disfrutar de las vistas sin encadenar visitas con prisas.",
  "sections": [
    [
      "Plaza Mayor y Catedral",
      "Empieza en la Plaza Mayor y visita la [Catedral de Cuenca](/lugar/catedral-de-cuenca) si te interesa conocer su interior gótico. Comprueba qué incluye cada entrada: el triforio y otros espacios tienen modalidades específicas. Consulta el horario del día, porque cambia por temporada y puede adaptarse a celebraciones religiosas. Antes de continuar, dedica un rato a observar la plaza y la fachada del Ayuntamiento."
    ],
    [
      "Casas Colgadas, arte y puente de San Pablo",
      "Acércate a las [Casas Colgadas](/lugar/casas-colgadas-cuenca) y cruza el [Puente de San Pablo](/lugar/puente-san-pablo-cuenca) para contemplar el conjunto sobre la hoz del Huécar. Ver el exterior es gratuito. Dentro de parte de las casas está el [Museo de Arte Abstracto Español](/lugar/museo-arte-abstracto-espanol-cuenca), también gratuito, con obras de la colección de la Fundación Juan March. Organiza esta parada según su apertura: cierra habitualmente los lunes y el domingo abre por la mañana."
    ],
    [
      "Un paseo hasta Mangana",
      "Continúa hacia la [Plaza y Torre de Mangana](/lugar/plaza-torre-mangana-cuenca), donde puedes disfrutar del reloj, los restos históricos y los miradores. La propuesta es recorrer la plaza y contemplar la torre desde fuera; no cuentes con subir a su interior sin una confirmación de apertura. Es una buena pausa entre visitas culturales. Ajusta el recorrido a tu ritmo y ten en cuenta los desniveles del casco antiguo."
    ],
    [
      "Dinosaurios en el MUPA y tiempo para la agenda",
      "Reserva otra franja para el [Museo Paleontológico de Castilla-La Mancha](/lugar/museo-paleontologico-cuenca), en la calle Río Gritos. Calcula la ida y la vuelta: no está junto a la Catedral. Cierra los lunes y los domingos abre solo por la mañana. La entrada general es de 5 euros, con gratuidades sujetas a condiciones; algunas actividades y exposiciones se pagan aparte. Si solo tienes un día, elige los interiores que más te interesen. Consulta la agenda de esta página para completar la escapada con un evento."
    ]
  ],
  "sources": [
    [
      "Catedral: entradas y modalidades",
      "https://www.catedralcuenca.es/es/visitas-turisticas/tarifas"
    ],
    [
      "Casas Colgadas",
      "https://www.turismocastillalamancha.es/es/cultura-y-patrimonio/monumentos/cuenca/casas-colgadas-de-cuenca"
    ],
    [
      "Puente de San Pablo",
      "https://descubrecuenca.es/es/enclaves-y-poblaciones/la-capital/cuenca-puente-de-san-pablo-y-hoz-del-rio-huecar-112"
    ],
    [
      "Museo de Arte Abstracto Español",
      "https://www.turismocastillalamancha.es/es/cultura-y-patrimonio/museos/cuenca/museo-de-arte-abstracto-espanol"
    ],
    [
      "Torre de Mangana",
      "https://www.turismocastillalamancha.es/es/cultura-y-patrimonio/monumentos/cuenca/torre-de-mangana"
    ],
    [
      "MUPA: horarios y tarifas",
      "https://mupaclm.es/horarios/"
    ]
  ]
},
  "huesca": {
  "intro": "Huesca en un día: combina el casco histórico, una visita cultural y un descanso en el parque Miguel Servet. Elige los interiores según sus horarios y deja el CDAN como una extensión con desplazamiento propio. El Museo Pedagógico permanece cerrado por reformas según el aviso oficial consultado el 25 de octubre de 2026; no cuentes con visitar su interior hasta que anuncie la reapertura.",
  "sections": [
    [
      "Catedral y Museo de Huesca",
      "Empieza por la [Catedral de Huesca](/lugar/catedral-de-huesca), en la parte alta del casco histórico, y comprueba qué incluye la entrada cultural antes de elegir museo o torre. Después puedes acercarte al [Museo de Huesca](/lugar/museo-de-huesca), en la plaza de la Universidad: su entrada es gratuita y reúne arqueología y bellas artes. Revisa las salas disponibles y recuerda que habitualmente cierra los lunes no festivos."
    ],
    [
      "San Pedro el Viejo y las plazas del centro",
      "Continúa hacia el [Monasterio de San Pedro el Viejo](/lugar/monasterio-san-pedro-el-viejo-huesca) para conocer su iglesia, claustro y panteón real. Consulta los horarios y la modalidad conjunta con la Catedral si quieres visitar ambos. Cerca está la plaza Luis López Allué y el [Museo Pedagógico de Aragón](/lugar/museo-pedagogico-aragon-huesca), actualmente cerrado por reformas. Puedes disfrutar del paseo por la plaza, pero deja la visita al museo para cuando confirme su reapertura."
    ],
    [
      "Una pausa en el parque Miguel Servet",
      "El [Parque Miguel Servet](/lugar/parque-miguel-servet-huesca) permite alternar monumentos con un paseo entre árboles. Busca Las Pajaritas de Ramón Acín y el entorno de la casita de Blancanieves. Pasear es gratuito; no presupongas que los servicios o actividades infantiles estén abiertos. Respeta las zonas señalizadas por obras y consulta los avisos municipales si hay meteorología adversa."
    ],
    [
      "CDAN: una extensión fuera del casco histórico",
      "Si te interesa el arte contemporáneo, añade el [CDAN – Centro de Arte y Naturaleza](/lugar/cdan-huesca), en la avenida del Doctor Artero. Organiza la ida y la vuelta como un trayecto aparte. El centro anuncia entrada gratuita y apertura de jueves a domingo: jueves y domingo hasta las 15:00, viernes y sábado hasta las 18:00. No lo reserves automáticamente para el final de la tarde. Comprueba excepciones y actividades, y consulta la agenda de esta página para completar el día."
    ]
  ],
  "sources": [
    [
      "Catedral y San Pedro: visitas",
      "https://www.museodiocesanohuesca.com/inicio"
    ],
    [
      "Museo de Huesca",
      "https://museodehuesca.es/horario/"
    ],
    [
      "Aviso del Museo Pedagógico",
      "https://museopedagogicodearagon.com/"
    ],
    [
      "Parque Miguel Servet",
      "https://turismo.hoyadehuesca.es/la-hoya-de-huesca/con-ninos/10-ideas-para-descubrir-con-ninos/8-los-secretos-del-parque-miguel-servet"
    ],
    [
      "CDAN: horarios",
      "https://www.cdan.es/horario/"
    ]
  ]
},
  "burgos": {
    "intro": "Burgos en uno o dos días: combina la Catedral y el casco histórico con el paseo junto al Arlanzón y el Museo de la Evolución Humana. Si quieres visitar también Las Huelgas y Miraflores, reserva tiempo para sus desplazamientos y organiza primero las entradas con horario. Esta propuesta permite elegir interiores sin renunciar a disfrutar del paseo por la ciudad.",
    "sections": [
        [
            "Catedral y Arco de Santa María",
            "Empieza por la [Catedral de Burgos](/lugar/catedral-de-burgos-burgos) y decide si quieres dedicar la mañana a su visita cultural. Consulta los avisos del día: el culto puede modificar el acceso y la visita nocturna tiene una modalidad distinta. Continúa hacia el [Arco de Santa María](/lugar/arco-santa-maria-burgos), donde la fachada reúne personajes de la historia local. El paseo exterior es libre; comprueba la apertura de sus espacios culturales si quieres entrar."
        ],
        [
            "Del Espolón al Museo de la Evolución",
            "Recorre el [Paseo del Espolón](/lugar/paseo-espolon-burgos), junto al río, y deja tiempo para descansar bajo sus árboles. Después cruza hacia el [Museo de la Evolución Humana](/lugar/museo-evolucion-humana-burgos). El MEH está en la ciudad: la visita a los yacimientos de Atapuerca y al CAREX es diferente y requiere reserva. Revisa el horario y las franjas gratuitas del museo antes de decidir cuándo entrar."
        ],
        [
            "Las Huelgas: reserva tu visita guiada",
            "El [Monasterio de Las Huelgas](/lugar/monasterio-las-huelgas-burgos) merece una parada propia fuera del centro histórico. La visita es guiada y el aforo limitado: elige un pase y calcula el desplazamiento antes de reservar otra actividad. Cierra habitualmente los lunes y el último acceso es anterior a la hora de cierre. Consulta las excepciones del calendario y las condiciones de gratuidad en Patrimonio Nacional."
        ],
        [
            "Miraflores y tiempo para la agenda",
            "La [Cartuja de Miraflores](/lugar/cartuja-miraflores-burgos), hacia Fuentes Blancas, completa la ruta con su retablo y escultura funeraria. Organiza la ida y la vuelta y comprueba los horarios de iglesia y exposiciones; no la plantees como una parada inmediata junto a la Catedral. Si solo dispones de un día, puedes elegir entre Miraflores y Las Huelgas. Para terminar con un concierto u otro plan, consulta los eventos de esta página y deja margen para llegar al recinto."
        ]
    ],
    "sources": [
        [
            "visitas de la Catedral",
            "https://catedraldeburgos.es/visitas"
        ],
        [
            "Arco de Santa María",
            "https://www.vueltaburgos.com/es/project/arco-de-santa-maria-2/"
        ],
        [
            "Paseo del Espolón",
            "https://www.vueltaburgos.com/es/project/paseo-del-espolon/"
        ],
        [
            "visitas al MEH y Atapuerca",
            "https://museoevolucionhumana.com/es/informacion-y-reservas"
        ],
        [
            "Patrimonio Nacional: Las Huelgas",
            "https://www.patrimonionacional.es/visita/monasterio-de-santa-maria-la-real-de-las-huelgas"
        ],
        [
            "Cartuja de Miraflores",
            "https://www.cartuja.org/iglesia-y-exposiciones/"
        ]
    ]
},
  "avila": {
    intro: "Ávila en un día: combina la muralla, el centro histórico y una panorámica desde los Cuatro Postes. Elige primero los interiores que quieres visitar y deja margen para los desplazamientos fuera del recinto amurallado. Puedes disfrutar de las plazas y los paseos exteriores sin comprar entradas para todos los monumentos.",
    sections: [
      [
        "San Vicente y la muralla",
        "Empieza por la [Basílica de San Vicente](/lugar/basilica-san-vicente-avila), con su portada y galería porticada, y acércate a la [Muralla de Ávila](/lugar/muralla-de-avila). Pasear por fuera es distinto de subir al adarve, que tiene entrada y accesos concretos. Comprueba el horario de temporada y el último acceso: en invierno se reduce la apertura y hay cierres los lunes con excepciones. Consulta el tramo adaptado si necesitas evitar escaleras."
      ],
      [
        "Catedral y Mercado Chico",
        "Continúa hacia la [Catedral de Ávila](/lugar/catedral-de-avila): su cabecera forma parte del recinto defensivo. Si quieres entrar, encaja primero el horario de la visita cultural y las posibles celebraciones. Después recorre las calles del centro hasta la [Plaza del Mercado Chico](/lugar/plaza-mercado-chico-avila), donde puedes detenerte bajo los soportales y contemplar la fachada del Ayuntamiento. El paseo por la plaza es gratuito; las consumiciones se pagan aparte."
      ],
      [
        "Una visita con tiempo a Santo Tomás",
        "El [Real Monasterio de Santo Tomás](/lugar/real-monasterio-santo-tomas-avila) amplía la ruta fuera de la muralla con su iglesia y tres claustros. Reserva margen para llegar desde el casco histórico y confirma qué espacios y colecciones incluye la entrada. Si dispones de pocas horas, elige entre esta visita y otros interiores para no convertir el día en una carrera."
      ],
      [
        "Cuatro Postes y un plan para terminar",
        "Acércate al [Mirador de los Cuatro Postes](/lugar/mirador-cuatro-postes-avila), al otro lado del Adaja, para observar la ciudad amurallada. Calcula el desnivel y el regreso si vas andando, especialmente al final del día. Para completar la jornada, consulta los eventos de esta página y comprueba fecha, recinto y entradas en cada ficha; deja tiempo para el trayecto y revisa el transporte de vuelta."
      ]
    ],
    sources: [
      ["Muralla de Ávila: visitas", "https://www.avilaturismo.com/que-ver/la-muralla-de-avila"],
      ["Catedral de Ávila", "https://www.avilaturismo.com/que-ver/catedral-de-avila"],
      ["Basílica de San Vicente", "https://www.avilaturismo.com/que-ver/basilica-de-san-vicente"],
      ["Real Monasterio de Santo Tomás", "https://www.avilaturismo.com/que-ver/real-monaterio-de-santo-tomas"],
      ["Cuatro Postes", "https://www.avilaturismo.com/que-ver/los-cuatro-postes"],
      ["Mercado Chico", "https://www.avilaturismo.com/que-ver/ayuntamiento-y-plaza-del-mercado-chico"]
    ]
  },
  "toledo": {
    intro: "Toledo en un día: enlaza el entorno del Cristo de la Luz, la Catedral y la judería, eligiendo qué interiores quieres visitar. El casco histórico tiene pendientes y calles empedradas: lleva calzado cómodo y deja tiempo entre paradas. Esta ruta es una propuesta flexible para combinar patrimonio y los eventos de la agenda.",
    sections: [
      [
        "Del Cristo de la Luz al centro histórico",
        "Empieza por la [Mezquita del Cristo de la Luz](/lugar/mezquita-cristo-de-la-luz-toledo), donde merece la pena detenerse en sus bóvedas, y continúa hacia Zocodover. Desde allí puedes acercarte a la [Catedral Primada](/lugar/catedral-primada-de-toledo). Si quieres entrar, consulta primero sus horarios y modalidades de visita: el culto puede condicionar el acceso. Ajusta el orden del paseo a las entradas que hayas reservado."
      ],
      [
        "El Greco y la memoria sefardí",
        "Continúa hacia [Santo Tomé](/lugar/iglesia-santo-tome-toledo) para contemplar El entierro del Señor de Orgaz. Después puedes acercarte a la [Sinagoga del Tránsito y Museo Sefardí](/lugar/sinagoga-transito-museo-sefardi-toledo). El museo cierra habitualmente los lunes y publica avisos de cierres parciales: revísalos antes de organizar la jornada. Las entradas individuales se adquieren en taquilla; consulta también las franjas gratuitas y las condiciones de acceso."
      ],
      [
        "Santa María la Blanca y San Juan de los Reyes",
        "Enlaza la visita a [Santa María la Blanca](/lugar/sinagoga-santa-maria-la-blanca-toledo) con el [Monasterio de San Juan de los Reyes](/lugar/monasterio-san-juan-de-los-reyes-toledo). Compara los arcos y la decoración de la antigua sinagoga con las galerías del claustro. Son visitas próximas, pero cada recinto tiene su acceso y último horario de entrada. Si necesitas un recorrido sin escalones, consulta las condiciones de cada espacio y del trayecto antes de salir."
      ],
      [
        "Entradas y tiempo para un evento",
        "Santo Tomé, Cristo de la Luz, Santa María la Blanca y San Juan de los Reyes forman parte de la pulsera de siete monumentos de Toledo Monumental. La Catedral y el Museo Sefardí tienen entradas independientes. Compara el precio de la pulsera con las visitas que realmente quieres hacer y comprueba su validez y qué servicios incluye. Para terminar con un concierto u otro plan, consulta la agenda de esta página y calcula el trayecto al recinto y el transporte de regreso."
      ]
    ],
    sources: [
      ["Turismo de Toledo", "https://turismo.toledo.es/recursos/list5-los-10-imprescindibles-de-toledo.html"],
      ["Toledo Monumental", "https://toledomonumental.com/pulsera-turistica/"],
      ["Museo Sefardí", "https://www.cultura.gob.es/msefardi/visita/"],
      ["Catedral Primada", "https://www.catedralprimada.es/"]
    ]
  },
  "salamanca": {
    intro: "Salamanca en un día: empieza en la Plaza Mayor, recorre el centro universitario y termina junto al Tormes. Elige primero qué interiores quieres visitar y encaja sus horarios antes de añadir un concierto o un plan de la agenda. Puedes disfrutar del paseo exterior sin convertir cada parada en una visita de pago.",
    sections: [
      [
        "De la Plaza Mayor a la Casa de las Conchas",
        "Empieza bajo los soportales de la [Plaza Mayor](/lugar/plaza-mayor-salamanca) y continúa hacia la [Casa de las Conchas](/lugar/casa-de-las-conchas-salamanca). El patio se visita gratuitamente durante su apertura, pero el edificio también funciona como biblioteca: respeta las zonas de lectura. Comprueba el horario del fin de semana y consulta el acceso si necesitas evitar escalones."
      ],
      [
        "Universidad y catedrales: elige tus interiores",
        "Dedica tiempo a la fachada del [Edificio Histórico de la Universidad](/lugar/universidad-salamanca-edificio-historico) antes de decidir si entras. El Cielo de Salamanca es otra visita, gratuita y con horario propio. Continúa hacia las [catedrales Vieja y Nueva](/lugar/catedrales-vieja-nueva-salamanca): la visita cultural reúne ambos templos, mientras que las torres de Ieronimus tienen un recorrido diferente. Revisa qué incluye cada entrada y deja margen para el último acceso."
      ],
      [
        "Casa Lis y el paseo hacia el Tormes",
        "La [Casa Lis](/lugar/casa-lis-museo-salamanca) propone una parada de artes decorativas y vidrieras antes de bajar hacia el [Puente Romano](/lugar/puente-romano-salamanca). El museo tiene horarios estacionales y una franja gratuita los jueves; comprueba la web oficial y sus normas sobre fotografías. Desde el puente puedes continuar por la ribera y observar el perfil monumental de la ciudad. Calcula también el tiempo de regreso al centro."
      ],
      [
        "Cómo combinar la ruta con un evento",
        "Consulta los próximos eventos de Salamanca en esta página y abre la ficha para comprobar fecha, recinto y entradas. Usa «Cómo llegar» para organizar el trayecto desde tu última parada y distingue la apertura de puertas del inicio del espectáculo. Si llegas en transporte público, revisa el horario de vuelta antes de reservar una visita de tarde."
      ]
    ],
    sources: [
      ["Turismo de Salamanca", "https://salamanca.es/que-ver/monumentos"],
      ["visitas a la Universidad", "https://museo.usal.es/estaticas/precios/"],
      ["visita cultural de las catedrales", "https://catedralsalamanca.org/visita-cultural/"],
      ["horarios y normas de Casa Lis", "https://www.museocasalis.org/informacion-general/"]
    ]
  },
  "cordoba": {
    intro: "Córdoba en un día: combina la Mezquita, las calles de la Judería y las plazas de la Axerquía, reservando primero las visitas con horario. Si quieres conocer también los patios de Viana, elige qué interiores te interesan y deja margen para caminar entre zonas. Aquí tienes un recorrido flexible para enlazar patrimonio y los eventos de la agenda.",
    sections: [
      [
        "Mañana entre la Judería y la Mezquita",
        "Empieza por la [Judería de Córdoba](/lugar/juderia-de-cordoba), entre la Puerta de Almodóvar y el entorno de la [Mezquita-Catedral](/lugar/mezquita-catedral-de-cordoba-cordoba). Si quieres entrar en la Sinagoga de la calle Judíos, organiza primero esa parada: su horario ordinario publicado es de martes a domingo de 9:00 a 15:00, con excepciones festivas. Para la Mezquita, consulta el calendario del día y reserva la modalidad de visita que prefieras; la torre y la visita nocturna tienen entradas distintas."
      ],
      [
        "Del Guadalquivir a las plazas",
        "Acércate al [Puente Romano](/lugar/puente-romano-de-cordoba-cordoba) para ver el conjunto del río y la Mezquita. La Junta anunció obras de adecuación en septiembre de 2026: comprueba los avisos y la señalización antes de cruzar. Continúa hacia la [Plaza del Potro](/lugar/plaza-del-potro-cordoba) y la [Corredera](/lugar/plaza-de-la-corredera-cordoba). El paseo por estas plazas es gratuito; los museos y las consumiciones se pagan aparte cuando corresponda."
      ],
      [
        "Una tarde de patios en Viana",
        "El [Palacio de Viana](/lugar/palacio-de-viana-cordoba), en la plaza de Don Gome, permite elegir entre patios, interior o visita combinada. De septiembre a diciembre anuncia apertura de martes a sábado hasta las 19:00 y domingos y festivos hasta las 15:00, con excepciones. Reserva el interior si te interesa y consulta el recorrido adaptado. Sus patios son una visita distinta del Festival de los Patios de mayo."
      ],
      [
        "Completa el día con un concierto o un plan",
        "Consulta los eventos de Córdoba que aparecen en esta página y entra en la ficha para comprobar fecha, sala y entradas. Usa «Cómo llegar» para preparar el trayecto desde tu última visita: deja margen entre una entrada con horario y el comienzo del espectáculo. Antes de reservar, revisa también el transporte de vuelta."
      ]
    ],
    sources: [
      ["visitas de la Mezquita-Catedral", "https://mezquita-catedraldecordoba.es/organiza-la-visita/entradas-y-horarios/"],
      ["Sinagoga de Córdoba", "https://www.juntadeandalucia.es/aaiicc/enclaves/enclave-monumental-sinagoga-de-cordoba"],
      ["visitas al Palacio de Viana", "https://www.palaciodeviana.com/visitas/"],
      ["Turismo de Córdoba", "https://www.turismodecordoba.org/que-visitar"],
      ["aviso de obras del Puente Romano", "https://www.juntadeandalucia.es/organismos/fomentoymovilidad/servicios/actualidad/noticias/detalle/684199.html"]
    ]
  },
  "teruel": {
  "intro": "En Teruel puedes enlazar el mudéjar, la historia de los Amantes y un paseo por el Óvalo sin salir del centro. Organiza primero las entradas con pase horario y deja tiempo entre visitas para disfrutar de la plaza del Torico. Si llegas en tren, ten en cuenta el desnivel entre la estación y el casco histórico.",
  "sections": [
    [
      "Del Óvalo a la Torre de El Salvador",
      "La [Escalinata del Óvalo](/lugar/escalinata-ovalo-teruel) permite entrar al casco histórico disfrutando de su arquitectura neomudéjar. Desde el paseo puedes continuar hacia la [Torre de El Salvador](/lugar/torre-salvador-teruel). La visita a la torre incluye escaleras y requiere tiempo: su web recomienda un mínimo de 45 minutos."
    ],
    [
      "Los Amantes y San Pedro, con la entrada adecuada",
      "Reserva tu visita al [Mausoleo de los Amantes y conjunto de San Pedro](/lugar/mausoleo-amantes-teruel) según el pase disponible. Comprueba qué espacios incluye la modalidad elegida: la torre y el ándito forman parte de la visita completa. Consulta el recorrido accesible con la Fundación si necesitas evitar escalones."
    ],
    [
      "La plaza del Torico por encima y por debajo",
      "Dedica un rato a la plaza del Torico y sus fachadas antes de entrar en los [Aljibes medievales](/lugar/aljibes-medievales-teruel), cuyo acceso está en Ramón y Cajal. La taquilla cierra media hora antes que el recinto; no ajustes la llegada al final del horario. Consulta las excepciones de apertura durante las fiestas."
    ],
    [
      "Cómo llegar a tu evento",
      "Usa «Cómo llegar» en la ficha del evento y comprueba la dirección exacta de la sala: no todos los recintos están dentro del casco histórico. Calcula el trayecto desde tu última visita y distingue apertura de puertas de comienzo del espectáculo. Si dependes de tren o autobús, revisa el regreso y deja margen para los desniveles."
    ]
  ],
  "sources": [
    [
      "visitas a la Torre de El Salvador",
      "https://www.teruelmudejar.com/"
    ],
    [
      "entradas de los Amantes",
      "https://amantesdeteruel.es/entradas/"
    ],
    [
      "horarios de los Aljibes",
      "https://www.aljibemedieval.com/"
    ]
  ]
},
  "zamora": {
  "intro": "Zamora permite combinar la catedral, la fortaleza y la escultura de Baltasar Lobo en una misma zona del casco histórico. Si quieres bajar hacia el Duero, reserva margen para los desniveles y para volver al centro antes de tu evento. Organiza primero las visitas con horario y deja el paseo entre plazas para los huecos del día.",
  "sections": [
    [
      "La catedral y las calles del casco histórico",
      "Empieza por la [Catedral del Salvador](/lugar/catedral-salvador-zamora) y continúa por el [casco histórico](/lugar/casco-historico-zamora-zamora). Comprueba el calendario de la visita cultural y las celebraciones religiosas. La entrada conjunta anunciada incluye el Museo Diocesano, pero está en Santo Tomé y tiene su propio horario; no lo confundas con el Museo Catedralicio."
    ],
    [
      "Castillo y Museo Baltasar Lobo",
      "El [Castillo de Zamora](/lugar/castillo-zamora) y el [Museo Baltasar Lobo](/lugar/museo-baltasar-lobo-zamora) permiten combinar patrimonio y escultura sin cambiar de zona. Puedes añadir un paseo por los jardines. El acceso al recinto y a la Casa de los Gigantes depende del horario: no presupongas que están abiertos porque puedas pasear por el exterior."
    ],
    [
      "El Duero y las Aceñas de Olivares",
      "Las [Aceñas de Olivares](/lugar/acenas-olivares-zamora) muestran la relación de Zamora con los molinos del río. Google Maps indica cierre temporal en la consulta del 19/10/2026: confirma la reapertura antes de planear la visita interior. Para pasear por la ribera, respeta los avisos por el nivel del agua y cuenta con el desnivel de regreso al casco histórico."
    ],
    [
      "Del paseo a tu concierto o espectáculo",
      "Comprueba la dirección exacta del recinto y usa «Cómo llegar» en la ficha del evento. Deja margen entre la última visita y la apertura de puertas, especialmente si bajas al río. Si regresas en transporte público, revisa el último servicio antes de organizar el día; las estaciones y las salas no tienen por qué quedar junto a las visitas del casco histórico."
    ]
  ],
  "sources": [
    [
      "visita a la catedral",
      "https://catedralzamora.com/visita/"
    ],
    [
      "horarios municipales actualizados",
      "https://www.turismo-zamora.com/horarios-y-entradas-a-museos-y-monumentos.html"
    ],
    [
      "Museo Baltasar Lobo",
      "https://museobaltasarlobo.es/visita/"
    ]
  ]
},
  "lugo": {
  "intro": "En Lugo puedes combinar un paseo por la muralla con la catedral y la arqueología del casco histórico antes de un evento. Organiza primero las visitas de interior según su apertura y deja margen para recorrer las plazas y llegar a la sala. La cercanía entre estos lugares permite elegir pocas paradas y disfrutarlas con calma.",
  "sections": [
    [
      "Un tramo de la muralla y la catedral",
      "Empieza por la [Muralla romana](/lugar/muralla-romana-lugo) y escoge un tramo del adarve. Respeta los avisos de conservación y comprueba dónde subir y bajar. Continúa hacia la [Catedral de Santa María](/lugar/catedral-santa-maria-lugo): la visita cultural tiene entrada y calendario propios, y puede variar por las celebraciones religiosas."
    ],
    [
      "La ciudad romana bajo tus pies",
      "La [Domus del Mitreo](/lugar/domus-mitreo-lugo), junto a la catedral, permite conocer restos de una vivienda y un espacio de culto romano. Comprueba el horario y reserva si buscas una visita guiada. Los lunes cierra y los domingos la apertura ordinaria es solo de mañana."
    ],
    [
      "Casa de los Mosaicos: confirma la apertura",
      "La [Casa de los Mosaicos](/lugar/casa-mosaicos-lugo) conserva restos de otra vivienda romana en Rúa Doutor Castro. Google Maps indica cierre temporal en la consulta del 19/10/2026, aunque la web municipal mantiene horarios habituales. Confirma la reapertura antes de incluir la visita interior en tu plan; mientras tanto, puedes pasear por las calles y plazas del casco histórico."
    ],
    [
      "Del casco histórico al evento",
      "Comprueba la dirección exacta del recinto: no todos los eventos se celebran dentro de la muralla. Usa «Cómo llegar» en la ficha para calcular el trayecto desde tu última parada y distingue la apertura de puertas del comienzo del espectáculo. Revisa también el regreso si dependes del autobús, el tren o un taxi."
    ]
  ],
  "sources": [
    [
      "visita cultural a la catedral",
      "https://catedraldelugo.es/horarios-y-precios-de-la-visita/"
    ],
    [
      "horarios de la Domus del Mitreo",
      "https://adomusdomitreo.com/horarios-y-tarifas-2/"
    ],
    [
      "Casa de los Mosaicos en el Concello",
      "https://concellodelugo.gal/es/localizaciones/casa-de-los-mosaicos"
    ]
  ]
},
  "palencia": {
  "intro": "Palencia permite combinar la catedral, las calles del centro y un descanso entre los árboles de Huerta de Guadián antes de un evento. Organiza primero las visitas con horario y reserva margen para pasear entre las distintas zonas, sin ajustar la última entrada a la apertura de puertas de tu concierto o espectáculo.",
  "sections": [
    [
      "Catedral y paseo por el centro",
      "Empieza por la [Catedral de San Antolín](/lugar/catedral-san-antolin-palencia) y su entorno. Para visitar el interior, comprueba el calendario y el último acceso; la visita guiada y la subida al triforio tienen condiciones propias. Continúa después hacia la Calle Mayor y la Plaza Mayor."
    ],
    [
      "San Miguel y la Casa del Cordón",
      "La [Iglesia de San Miguel](/lugar/iglesia-san-miguel-palencia) y el [Museo de Palencia](/lugar/museo-palencia-casa-del-cordon) permiten combinar arquitectura y arqueología. Respeta las celebraciones del templo y organiza el museo según su horario: los domingos la apertura publicada es solo de mañana."
    ],
    [
      "Huerta de Guadián: una pausa entre árboles",
      "El [Parque Huerta de Guadián](/lugar/parque-huerta-guadian-palencia) es una opción para descansar o pasear. En su interior encontrarás la iglesia de San Juan Bautista y el Punto de Información del Románico. Consulta por separado la apertura de ese espacio; el jardín y la visita interior no comparten necesariamente horario."
    ],
    [
      "De la visita al evento",
      "Comprueba la dirección de la sala y usa «Cómo llegar» en la ficha del evento para calcular el trayecto desde tu última parada. Distingue la apertura de puertas del inicio del espectáculo. Si dependes del tren o del autobús, revisa la hora de regreso antes de organizar el recorrido."
    ]
  ],
  "sources": [
    [
      "visitas a la catedral",
      "https://catedraldepalencia.org/"
    ],
    [
      "horarios del Museo de Palencia",
      "https://turismo.aytopalencia.es/es/poi/museo-de-palencia-casa-del-cordon"
    ],
    [
      "Punto de Información del Románico",
      "https://turismo.aytopalencia.es/es/node/punto-de-informacion-del-romanico-en-palencia"
    ]
  ]
},
  "ourense": {
  "intro": "Ourense permite combinar las fuentes de As Burgas, el casco histórico y un paseo junto al Miño antes de un evento. Organiza primero las visitas con horario y deja las paradas al aire libre para completar el recorrido. El baño termal requiere comprobar por separado qué instalaciones están disponibles.",
  "sections": [
    [
      "As Burgas y el casco histórico",
      "Empieza en [As Burgas](/lugar/as-burgas-ourense) y continúa hacia la Praza Maior. Las fuentes y su entorno permiten conocer la ciudad termal; visitar esta zona no garantiza que la piscina esté abierta. Confirma el estado del recinto si tu plan incluye bañarte."
    ],
    [
      "Catedral: reservar tiempo para el interior",
      "La [Catedral de San Martiño](/lugar/catedral-san-martino-ourense) reúne el Pórtico del Paraíso y la Capilla del Santo Cristo. Consulta la visita cultural y accede por el Patín de Juan de Austria. Comprueba el último acceso y distingue la entrada general de las visitas especiales a las cubiertas."
    ],
    [
      "San Francisco y el paseo hasta el Miño",
      "El [Claustro de San Francisco](/lugar/claustro-san-francisco-ourense) merece una parada para observar sus capiteles; verifica el horario antes de subir. Si te queda tiempo, organiza otro tramo hacia [Ponte Vella](/lugar/ponte-vella-ourense) y las orillas del Miño. Calcula los desplazamientos entre ambas zonas."
    ],
    [
      "Llegar al evento con margen",
      "Comprueba la dirección exacta del recinto y la apertura de puertas. Usa «Cómo llegar» en la ficha del evento para calcular el trayecto desde tu última visita. Si llegas a Ourense en tren o autobús, incluye el desplazamiento desde la estación y revisa también las opciones de regreso."
    ]
  ],
  "sources": [
    [
      "visita cultural de la catedral",
      "https://catedralourense.com/tarifas-y-horarios-de-la-visita/"
    ],
    [
      "As Burgas en Turismo de Galicia",
      "https://www.turismo.gal/recurso/-/detalle/17641/as-burgas?langId=es_ES"
    ],
    [
      "Ponte Vella en Turismo de Galicia",
      "https://www.turismo.gal/recurso/-/detalle/7387/ponte-vella?langId=es_ES"
    ]
  ]
},
  "cartagena": {
  "intro": "Cartagena permite combinar arqueología y vistas del puerto antes de un evento. Escoge dos o tres visitas según el tiempo disponible y organiza las entradas por separado: el teatro, el foro, la muralla y el castillo tienen recorridos y condiciones propios.",
  "sections": [
    [
      "Del museo al Teatro Romano",
      "Empieza en el [Museo del Teatro Romano](/lugar/museo-teatro-romano-cartagena), con entrada por la plaza del Ayuntamiento. El recorrido conduce hasta el teatro; reserva tiempo para las salas y comprueba el horario del domingo, que es más corto que el de otros días."
    ],
    [
      "Foro Romano y Muralla Púnica",
      "El [Museo Foro Romano Molinete](/lugar/museo-foro-romano-molinete-cartagena) y la [Muralla Púnica](/lugar/muralla-punica-cartagena) permiten acercarte a dos etapas de la ciudad. Elige el orden según la apertura y tu punto de llegada. Revisa los abonos oficiales si quieres visitar varios centros."
    ],
    [
      "Castillo de la Concepción: prever la subida",
      "El [Castillo de la Concepción](/lugar/castillo-de-la-concepcion-cartagena) añade vistas del puerto y una visita histórica. Distingue la entrada al castillo de la modalidad con ascensor y consulta los avisos del día: el tiempo o una actividad especial pueden modificar el servicio y el cierre."
    ],
    [
      "Del casco histórico al evento",
      "Deja margen entre la última visita y la apertura de puertas. Comprueba la dirección exacta de la sala y usa «Cómo llegar» en la ficha del evento; no todos los recintos están junto al casco histórico. Si dependes de transporte público, revisa también el servicio de regreso."
    ]
  ],
  "sources": [
    [
      "horarios, tarifas y abonos oficiales",
      "https://puertodeculturas.cartagena.es/horarios_tarifas.asp"
    ],
    [
      "visita al Teatro Romano",
      "https://puertodeculturas.cartagena.es/ficha_teatro_romano.asp"
    ],
    [
      "acceso al Castillo de la Concepción",
      "https://puertodeculturas.cartagena.es/ficha_castillo.asp"
    ]
  ]
},
  "barcelona": {
  "intro": "En Barcelona puedes combinar arquitectura de Gaudí, jardines y miradores, pero conviene elegir una zona y reservar las visitas con hora antes de organizar el día. Montjuïc y el Turó de la Rovira son salidas distintas: calcula sus desplazamientos y deja margen para llegar a tu evento.",
  "sections": [
    [
      "Sagrada Família y Park Güell: organizar las reservas",
      "La [Sagrada Família](/lugar/sagrada-familia-barcelona) y el [Park Güell](/lugar/park-guell-barcelona) tienen entradas y condiciones de acceso propias. Reserva en sus webs oficiales y comprueba el día, la franja y la modalidad elegida. No están uno junto al otro: deja tiempo para el traslado y evita encadenar dos reservas demasiado ajustadas."
    ],
    [
      "Montjuïc: jardines de cactus y vistas al mar",
      "Los [jardines de Mossèn Costa i Llobera](/lugar/jardines-de-mossen-costa-i-llobera-el-desierto-con-vistas-al-mar-barcelona) son una opción para dedicar el paseo a la ladera de Montjuïc. Observa la colección de cactus y otras plantas suculentas y el paisaje del puerto. Consulta los accesos y el horario del jardín; lleva agua y adapta el recorrido al calor y a las pendientes."
    ],
    [
      "Turó de la Rovira: historia y vistas con horario",
      "El [Turó de la Rovira](/lugar/bunkers-del-carmel-turo-de-la-rovira-barcelona), conocido por sus antiguas baterías antiaéreas, combina memoria histórica y vistas de la ciudad. Consulta el horario vigente del recinto del MUHBA antes de subir: no es un mirador abierto toda la noche. Respeta las indicaciones y el descanso del vecindario; el atardecer no garantiza que el acceso siga abierto."
    ],
    [
      "Llegar a la sala sin prisas",
      "Comprueba dónde está el recinto y calcula el trayecto desde la última visita, especialmente si estás en una de las colinas. Revisa las conexiones de metro y autobús y el servicio de regreso para el día del evento. Usa «Cómo llegar» en su ficha y distingue la apertura de puertas del inicio del espectáculo."
    ]
  ],
  "sources": [
    [
      "entradas oficiales de la Sagrada Família",
      "https://sagradafamilia.org/es/tickets"
    ],
    [
      "acceso y reservas del Park Güell",
      "https://parkguell.barcelona/index.php/es/planifica-la-visita/faqs"
    ],
    [
      "Turó de la Rovira en el Ayuntamiento",
      "https://ajuntament.barcelona.cat/gracia/es/guia-del-distrito/equipamientos-por-temas/listado/muhba-museu-dhistoria-de-barcelona-turo-de-la-rovira-99400267435"
    ],
    [
      "jardines de Mossèn Costa i Llobera",
      "https://guia.barcelona.cat/ca/detall/jardins-de-mossen-costa-i-llobera_99400181025.html"
    ]
  ]
},
  "madrid": {
  "intro": "Madrid se disfruta mejor escogiendo una zona para cada tramo del día. Puedes combinar jardines, patrimonio y una visita interior antes del concierto, dejando tiempo para llegar al recinto: las distancias entre barrios hacen poco práctico intentar verlo todo en un solo paseo.",
  "sections": [
    [
      "La Latina y los jardines junto al Palacio Real",
      "Haz una parada en el [Jardín del Príncipe de Anglona](/lugar/jardin-del-principe-de-angola-madrid), junto a la plaza de la Paja. Si continúas hacia los [Jardines del Campo del Moro](/lugar/jardines-del-campo-del-moro-madrid), consulta los accesos abiertos y el horario: estar junto al Palacio Real no significa que puedas entrar al jardín por cualquier lado."
    ],
    [
      "La Florida: Goya y un paseo junto al río",
      "La [Ermita de San Antonio de la Florida](/lugar/ermita-de-san-antonio-de-la-florida-madrid) permite acercarte a los frescos de Goya y enlazar la visita con el entorno de Príncipe Pío y el Manzanares. Comprueba la apertura del museo antes de salir y reserva después un tramo para pasear, sin ajustar la visita al comienzo de tu evento."
    ],
    [
      "Debod y Parque del Oeste",
      "El [Templo de Debod](/lugar/templo-de-debod-madrid) y la [Rosaleda del Parque del Oeste](/lugar/rosaleda-del-parque-del-oeste-madrid) ofrecen dos paradas distintas en esta zona. Separa el paseo exterior de la visita al templo, cuyo aforo es limitado y requiere consultar la reserva. La floración de la rosaleda depende de la época; no planifiques la visita esperando encontrarla siempre en flor."
    ],
    [
      "Cómo llegar al concierto y volver",
      "Consulta la dirección exacta de la sala, la apertura de puertas y la hora del espectáculo. Elige el último lugar del paseo en función de ese trayecto y comprueba Metro, Cercanías o autobús para tu fecha, también a la vuelta. Usa «Cómo llegar» en la ficha del evento; los recintos del área de Madrid pueden estar lejos del centro."
    ]
  ],
  "sources": [
    [
      "accesos del Campo del Moro en Turismo de Madrid",
      "https://www.esmadrid.com/informacion-turistica/campo-del-moro"
    ],
    [
      "visita al Templo de Debod",
      "https://citycard.esmadrid.com/business/view/templo-de-debod"
    ],
    [
      "Ermita de San Antonio de la Florida",
      "https://citycard.esmadrid.com/negocio/ver/san-antonio-de-la-florida"
    ]
  ]
},
  "caceres": {
  "intro": "Cáceres en un día: empieza en la Plaza Mayor, atraviesa el recinto monumental y reserva la tarde para el arte contemporáneo. Esta propuesta une siete paradas con una pausa para descubrir la cocina extremeña. El paseo exterior se adapta al tiempo disponible; si quieres entrar en los monumentos, organiza primero sus horarios y reservas.",
  "sections": [
    [
      "La mañana: de la Plaza Mayor a Santa María",
      "Empieza en la [Plaza Mayor](/lugar/plaza-mayor-caceres) para observar el frente de la muralla y los soportales antes de cruzar el [Arco de la Estrella](/lugar/arco-de-la-estrella-caceres). La puerta enlaza la plaza con el recinto histórico y permite introducir el paseo sin depender de una visita interior. Continúa hacia la [Concatedral de Santa María](/lugar/concatedral-santa-maria-caceres); si decides entrar, comprueba el horario turístico y las modalidades de visita, respetando las celebraciones religiosas."
    ],
    [
      "Palacios y plazas: elige una visita interior",
      "El [Palacio de los Golfines de Abajo](/lugar/palacio-golfines-de-abajo-caceres) añade una visita guiada al recorrido. Reserva el pase que encaje con tu mañana y llega con margen: no lo plantees como un interior al que entrar libremente a cualquier hora. Sigue hacia la [plaza de San Jorge](/lugar/plaza-san-jorge-caceres) y detente para observar las fachadas y la perspectiva de sus escaleras. El acceso a los edificios de la plaza se consulta por separado del paseo exterior."
    ],
    [
      "La Judería Vieja, sin prisas",
      "Continúa hacia la [Judería Vieja](/lugar/juderia-vieja-caceres) para cambiar las plazas abiertas por calles y rincones del barrio de San Antonio. Dedica tiempo a pasear y orientarte antes de seguir: la propuesta enlaza lugares, pero no obliga a completar todos los desvíos. Lleva calzado cómodo para el pavimento del casco histórico y revisa pendientes y posibles escalones según tus necesidades."
    ],
    [
      "Una pausa para comer y una tarde de museo",
      "El apartado gastronómico de esta página reúne productos y platos locales, además de restaurantes con información directa para consultar sus cartas. Reserva tiempo para sentarte a la mesa antes de terminar en el [Museo Helga de Alvear](/lugar/museo-helga-de-alvear-caceres), que permite cambiar el patrimonio histórico por arte contemporáneo. La visita por libre es gratuita; comprueba el horario estacional y las condiciones de las visitas comentadas si prefieres acompañamiento."
    ],
    [
      "Cómo adaptar el día",
      "Puedes hacer el paseo exterior sin comprar entradas para todas las paradas. Si añades la [Torre de Bujaco](/lugar/torre-de-bujaco-caceres) o el [Museo de Cáceres y su aljibe](/lugar/museo-de-caceres), consulta antes qué espacios están abiertos y sus condiciones actuales. Para combinar la escapada con un evento, localiza el recinto y calcula el desplazamiento desde tu última visita. La comida y los interiores se organizan por separado; evita encadenarlos sin margen."
    ]
  ],
  "sources": [
    [
      "ruta histórica de Turismo de Cáceres",
      "https://turismo.caceres.es/sites/default/files/multimedia/54.%20F_ES.%20RUTA%20UN%20PASEO%20POR%20LA%20HISTORIA_WEB.pdf"
    ],
    [
      "visitas a la concatedral",
      "https://concatedralcaceres.com/horarios-y-precios-de-la-visita/"
    ],
    [
      "visitas a los Golfines de Abajo",
      "https://palaciogolfinesdeabajo.com/horarios-tarifas/"
    ],
    [
      "Museo Helga de Alvear",
      "https://www.museohelgadealvear.com/es/planea-tu-visita/"
    ]
  ]
},
  "benavente": {
    "intro": "Benavente permite enlazar patrimonio religioso y arquitectura civil por el centro antes de un evento. Organiza las visitas interiores según su apertura y deja el paseo por las plazas para el resto del recorrido.",
    "sections": [
        [
            "Santa María del Azogue: empezar por la plaza",
            "La [iglesia de Santa María del Azogue](/lugar/iglesia-santa-maria-del-azogue-benavente) es una primera parada para observar el exterior y decidir si entrar. Comprueba el horario turístico de tu día; las celebraciones religiosas pueden alterar el acceso."
        ],
        [
            "San Juan del Mercado: otra mirada al románico",
            "Continúa hacia [San Juan del Mercado](/lugar/iglesia-san-juan-del-mercado-benavente) y fíjate en su portada de la Epifanía. Consulta la entrada conjunta de las dos iglesias y confirma las condiciones antes de organizar las visitas."
        ],
        [
            "Casa del Cervato y plaza del Grano",
            "La [Casa del Cervato](/lugar/casa-del-cervato-benavente) aporta una parada de arquitectura civil: balcones, miradores y una veleta singular. Esta propuesta se centra en la fachada; el acceso al interior requiere confirmación."
        ],
        [
            "Llegar al evento con margen",
            "Comprueba la dirección del recinto y la apertura de puertas en la ficha del evento. Si viajas en coche, organiza el aparcamiento por separado: no se ha confirmado una plaza de estacionamiento asociada a estos monumentos. Para dudas sobre visitas y festivos, contacta con Turismo de Benavente, 980 634 211."
        ]
    ],
    "sources": [
        [
            "horarios de Turismo de Benavente",
            "https://turismobenavente.es/prepara-tu-visita/horarios/"
        ],
        [
            "visita a San Juan del Mercado en Turismo de Castilla y León",
            "https://www.turismocastillayleon.com/es/patrimonio-cultura/iglesias-ermitas/iglesia-san-juan-mercado"
        ]
    ]
},
  "valladolid": {
    "intro": "En Valladolid puedes combinar el centro histórico, una visita de museo y una pausa en el Campo Grande antes de tu evento. Escoge el recorrido según el tiempo disponible y comprueba dónde está el recinto para organizar el final del día.",
    "sections": [
      [
        "Plaza Mayor, Catedral y La Antigua",
        "Empieza en la [Plaza Mayor](/lugar/plaza-mayor-valladolid) y continúa hacia la [Catedral](/lugar/catedral-valladolid) y [La Antigua](/lugar/iglesia-de-santa-maria-la-antigua-valladolid). Puedes disfrutar de sus exteriores en un paseo por el centro. Si quieres entrar, comprueba los horarios de cada templo y distingue la visita al museo o a la torre."
      ],
      [
        "Una visita al Museo Nacional de Escultura",
        "Reserva un tramo del día para el [Museo Nacional de Escultura](/lugar/museo-nacional-de-escultura-valladolid), en el Colegio de San Gregorio. La fachada y la colección de madera policromada ofrecen dos formas de acercarse al edificio. Revisa qué sedes incluye la entrada y el horario de cierre antes de enlazarlo con otro plan."
      ],
      [
        "Campo Grande: una pausa entre visitas",
        "El [Campo Grande](/lugar/campo-grande-valladolid) permite cambiar las calles por senderos arbolados, fuentes y el entorno del estanque. Elige un paseo corto si después tienes una función; no hace falta recorrer todo el parque para disfrutarlo. Adapta la salida a la meteorología y a los accesos abiertos."
      ],
      [
        "Cómo organizar la llegada al evento",
        "Comprueba la dirección exacta del teatro o sala y calcula el trayecto desde tu última parada. Si necesitas autobús, consulta el servicio del día y la vuelta después del espectáculo. Distingue la apertura de puertas de la hora de inicio y utiliza «Cómo llegar» en la ficha del evento."
      ]
    ],
    "sources": [
      [
        "patrimonio en Turismo de Valladolid",
        "https://info.valladolid.es/disfruta/patrimonio"
      ]
    ]
  },
  "alicante": {
    "intro": "Alicante permite combinar patrimonio y un paseo junto al mar. Puedes dedicar una parte del día al Benacantil y otra al frente marítimo; deja margen para bajar del castillo y desplazarte al recinto de tu evento.",
    "sections": [
      [
        "El Castillo de Santa Bárbara, con tiempo",
        "El [Castillo de Santa Bárbara](/lugar/castillo-de-santa-barbara-alicante) reúne recintos históricos y vistas de la ciudad y el puerto. Comprueba los accesos habilitados y las condiciones del ascensor antes de subir. Lleva agua y protección solar, y evita ajustar la visita al último minuto antes de un concierto."
      ],
      [
        "La Explanada y el puerto",
        "Recorre la [Explanada de España](/lugar/explanada-de-espana-alicante) entre palmeras y su mosaico de ondas. Puedes detenerte a observar la Casa Carbonell y continuar por el frente portuario. La Concha acoge programación cultural, pero conviene consultar la agenda: visitar el paseo no implica encontrar una actuación ese día."
      ],
      [
        "Postiguet y paseo de Gómiz",
        "La [playa del Postiguet](/lugar/playa-del-postiguet-alicante) permite hacer una pausa cerca del centro y al pie del Benacantil. Puedes elegir el arenal o caminar por el paseo de Gómiz. Para bañarte, consulta el estado del mar; los servicios de temporada y las condiciones para mascotas requieren revisar la información municipal."
      ],
      [
        "Cómo moverte y llegar al concierto",
        "Combina el recorrido a pie con autobús o TRAM según la ubicación del recinto. Comprueba la parada más útil y el último servicio de regreso para la fecha del evento. Usa «Cómo llegar» en su ficha y deja margen entre el paseo, la apertura de puertas y el comienzo de la actuación."
      ]
    ],
    "sources": [
      [
        "Explanada y accesos en Alicante City & Beach",
        "https://alicanteturismo.com/jardines/la-explanada-de-espana/"
      ],
      [
        "Castillo en el Ayuntamiento",
        "https://www.alicante.es/es/patrimonio-cultural/castillo-santa-barbara"
      ]
    ]
  },
  "gijon": {
    "intro": "En Gijón puedes alternar el frente marítimo, el cerro de Santa Catalina y una visita al Jardín Botánico. El centro y el Botánico son planes de zonas diferentes: decide cuál encaja mejor con la ubicación y el horario de tu evento.",
    "sections": [
      [
        "Cimavilla y Elogio del Horizonte",
        "Sube hacia el [Elogio del Horizonte](/lugar/elogio-del-horizonte-gijon), la escultura de Chillida en el cerro de Santa Catalina. El paseo combina arte público y vistas del Cantábrico. Ten en cuenta la subida y la exposición al viento para elegir calzado y abrigo; después puedes continuar por las calles de Cimavilla."
      ],
      [
        "San Lorenzo, también para pasear",
        "La [playa de San Lorenzo](/lugar/playa-de-san-lorenzo-gijon) se disfruta desde la arena o desde el paseo marítimo. Escoge un tramo según el tiempo disponible y recuerda que las mareas cambian el espacio de playa. Si vas a bañarte, consulta las banderas y el estado del mar."
      ],
      [
        "El Botánico merece su propio recorrido",
        "El [Jardín Botánico Atlántico](/lugar/jardin-botanico-atlantico-gijon) combina colecciones vegetales, el jardín histórico de La Isla y espacios de bosque. Reserva tiempo para el desplazamiento desde el centro y para caminar por el recinto. Comprueba entradas, cierre y disponibilidad de visitas guiadas antes de acudir."
      ],
      [
        "De la visita al espectáculo",
        "Localiza el recinto antes de cerrar tu ruta: no des por hecho que está junto al paseo marítimo. Comprueba el transporte de ida y vuelta y la apertura de puertas. Si eliges el Botánico ese día, calcula el regreso con margen; el enlace «Cómo llegar» de cada ficha te ayuda a preparar el trayecto."
      ]
    ],
    "sources": [
      [
        "Turismo Asturias: Gijón",
        "https://www.turismoasturias.es/organiza-tu-viaje/donde-ir/comarcas/gijon"
      ],
      [
        "Jardín Botánico municipal",
        "https://drupal.gijon.es/es/jardin-botanico-atlantico-de-gijon"
      ]
    ]
  },
  "vitoria-gasteiz": {
    "intro": "Vitoria-Gasteiz permite enlazar la Plaza de la Virgen Blanca, el casco medieval y una pausa en La Florida. Si quieres visitar la Catedral de Santa María, organiza primero la reserva y ajusta el resto del paseo a esa hora.",
    "sections": [
      [
        "Virgen Blanca: punto de partida",
        "La [Plaza de la Virgen Blanca](/lugar/plaza-de-la-virgen-blanca-vitoria-gasteiz) es un buen lugar para empezar y observar el conjunto urbano y el monumento a la batalla de Vitoria. Desde su entorno puedes continuar hacia las calles del casco histórico. Elige el recorrido según tu ritmo y deja tiempo para las pendientes de la zona medieval."
      ],
      [
        "Santa María y Abierto por Obras",
        "La [Catedral de Santa María](/lugar/catedral-de-santa-maria-vitoria-gasteiz) permite conocer el templo y su recuperación mediante visitas organizadas. Consulta la modalidad, las condiciones de acceso y si incluye torre o pórtico. Reserva con la Fundación y sigue las indicaciones del recorrido, en lugar de contar con entrar libremente a cualquier hora."
      ],
      [
        "Un descanso en La Florida",
        "El [Parque de La Florida](/lugar/parque-de-la-florida-vitoria-gasteiz) ofrece senderos, árboles y rincones de jardín romántico para cambiar de ambiente sin alejarte del centro. Puedes dedicarle un paseo breve o detenerte a observar sus especies. Es una pausa entre visitas que conviene adaptar al tiempo disponible y a la meteorología."
      ],
      [
        "Cómo llegar al evento y volver",
        "Comprueba la ubicación de la sala y decide si el último tramo encaja a pie o requiere transporte público. Revisa el servicio de vuelta y distingue el inicio del espectáculo de la apertura de puertas. Usa «Cómo llegar» en la ficha y evita encadenar una visita guiada con un evento sin margen entre ambos."
      ]
    ],
    "sources": [
      [
        "visitas a Santa María en Turismo de Vitoria-Gasteiz",
        "https://www.vitoria-gasteiz.org/wb021/was/contenidoAction.do?idioma=es&uid=a810c37_125fceffe0c__7ff0"
      ],
      [
        "Parque de La Florida",
        "https://www.vitoria-gasteiz.org/wb021/was/contenidoAction.do?idioma=es&uid=entuo_6_1_18"
      ]
    ]
  },
  "leon": {
    "intro": "En León puedes organizar una ruta por la Catedral, San Isidoro y Casa Botines, y dejar después tiempo para tu evento. Elige qué interiores quieres visitar y comprueba sus horarios antes de decidir el orden del paseo.",
    "sections": [
      [
        "La Catedral y su entorno",
        "Empieza junto a la [Catedral de León](/lugar/catedral-leon), en la plaza de Regla, para contemplar las portadas y continuar por las calles del casco histórico. Si quieres ver las vidrieras desde dentro, consulta la entrada cultural y su horario. El museo y otros espacios pueden tener condiciones diferentes."
      ],
      [
        "San Isidoro: templo y museo",
        "La [Basílica de San Isidoro](/lugar/basilica-de-san-isidoro-leon) permite acercarse al románico y a la historia leonesa. Distingue la visita al templo de la del museo y el Panteón Real: no tienen por qué compartir acceso ni horario. Revisa la modalidad que te interesa y reserva tiempo para disfrutarla sin prisas."
      ],
      [
        "Gaudí en Casa Botines",
        "La [Casa Botines](/lugar/casa-botines-leon) es una parada para observar las torres de esquina, las ventanas y la figura de San Jorge sobre la entrada. Puedes incluir el exterior en el paseo y, si quieres conocer el museo, consultar sus entradas y recorridos. No necesitas sumar todos los interiores en una sola jornada."
      ],
      [
        "Del casco histórico al concierto",
        "Localiza la sala o teatro antes de terminar el paseo y calcula el desplazamiento desde tu última visita. Consulta transporte y regreso si el recinto queda fuera de tu ruta a pie. Comprueba la apertura de puertas, guarda la entrada y utiliza «Cómo llegar» en la ficha del evento."
      ]
    ],
    "sources": [
      [
        "monumentos en Turismo de León",
        "https://leon.es/que-ver/monumentos-de-leon/"
      ]
    ]
  },
  "oviedo": {
    "intro": "En Oviedo puedes combinar el casco antiguo y el Campo de San Francisco en un paseo por el centro. El Naranco merece un plan aparte: calcula el desplazamiento y la vuelta antes de enlazarlo con un concierto o una función.",
    "sections": [
      [
        "La Catedral y las calles del casco antiguo",
        "Empieza junto a la [Catedral de San Salvador](/lugar/catedral-de-san-salvador-oviedo) y recorre las calles de su entorno. La plaza permite disfrutar del exterior; si quieres entrar al templo o conocer la Cámara Santa, revisa las modalidades de visita y reserva tiempo para el recorrido. Respeta los horarios de culto."
      ],
      [
        "Una pausa en el Campo de San Francisco",
        "El [Campo de San Francisco](/lugar/campo-de-san-francisco-oviedo) permite cambiar las calles por paseos arbolados sin salir del centro. Puedes buscar la escultura de Mafalda o elegir un recorrido corto entre sus jardines. Es una parada cómoda para descansar antes de continuar con la agenda cultural."
      ],
      [
        "Santa María del Naranco, con margen",
        "La visita a [Santa María del Naranco](/lugar/santa-maria-del-naranco-oviedo) lleva a la ladera del monte y al patrimonio prerrománico asturiano. Comprueba cómo llegar y las condiciones para visitar el interior. Evita ajustar el regreso a la hora de apertura de puertas de tu evento; el desplazamiento forma parte del plan."
      ],
      [
        "Del paseo a tu evento",
        "Comprueba si el recinto está en el centro o necesita un desplazamiento adicional. Para moverte en autobús, consulta el servicio del día y la última salida de vuelta. Usa «Cómo llegar» en la ficha del evento y deja tiempo para recoger entradas, acceder al recinto y encontrar tu localidad."
      ]
    ],
    "sources": [
      [
        "Oviedo en Turismo Asturias",
        "https://www.turismoasturias.es/organiza-tu-viaje/donde-ir/comarcas/oviedo"
      ],
      [
        "visita a Santa María del Naranco",
        "https://www.turismoasturias.es/descubre/cultura/prerromanico/santa-maria-del-naranco"
      ]
    ]
  },
  "badajoz": {
    "intro": "Badajoz permite enlazar el patrimonio de su zona alta con un paseo hacia el Guadiana. Organiza la Alcazaba y la Plaza Alta juntas, y reserva otro tramo para Puerta de Palmas antes de dirigirte al recinto de tu evento.",
    "sections": [
      [
        "La Alcazaba y sus accesos",
        "Recorre el entorno de la [Alcazaba de Badajoz](/lugar/alcazaba-de-badajoz) para descubrir puertas, torres y vistas sobre la ciudad. Lleva calzado cómodo para las pendientes y consulta los espacios abiertos al público. En días calurosos, elige las horas más suaves y lleva agua."
      ],
      [
        "Una parada en Plaza Alta",
        "La [Plaza Alta](/lugar/plaza-alta-badajoz) es una continuación natural del paseo por el entorno de la Alcazaba. Detente bajo sus soportales y observa las fachadas decoradas. Puedes disfrutar del espacio exterior y seguir por las calles del casco histórico; si hay una actividad en la plaza, comprueba su programación y accesos."
      ],
      [
        "Puerta de Palmas y el Guadiana",
        "Acércate a la [Puerta de Palmas](/lugar/puerta-de-palmas-badajoz), frente al puente del mismo nombre, para cambiar el paisaje del casco antiguo por el entorno del río. La parada propuesta es exterior. Utiliza las zonas peatonales y los pasos habilitados, y calcula el trayecto de vuelta antes de alargar el paseo."
      ],
      [
        "Cómo organizar la llegada al concierto",
        "La ubicación de cada sala puede cambiar por completo el final de la ruta. Comprueba la dirección exacta, el acceso y la apertura de puertas; si necesitas transporte, revisa también la vuelta. Usa el enlace «Cómo llegar» del evento y deja margen para bajar desde la zona alta de la ciudad."
      ]
    ],
    "sources": [
      [
        "Alcazaba y murallas en Turismo de Badajoz",
        "https://turismo.aytobadajoz.es/alcazaba-y-murallas/"
      ],
      [
        "Puerta de Palmas en el Ayuntamiento",
        "https://www.aytobadajoz.es/es/ayto/monumentos/puerta-de-palmas"
      ]
    ]
  },
  "logrono": {
    "intro": "En Logroño puedes combinar la Concatedral, la historia del vino en Ruavieja y un paseo junto al Ebro. El centro permite enlazar estas paradas, pero conviene consultar primero los horarios de las visitas interiores y la ubicación de tu evento.",
    "sections": [
      [
        "La Redonda y la plaza del Mercado",
        "La [Concatedral de Santa María de la Redonda](/lugar/concatedral-de-santa-maria-de-la-redonda-logrono) es una buena referencia para empezar por el casco antiguo. Contempla sus torres desde la plaza y continúa por las calles cercanas. Para visitar el interior, comprueba el horario del templo y las celebraciones religiosas."
      ],
      [
        "El vino bajo la calle Ruavieja",
        "El [Calado de San Gregorio](/lugar/calado-de-san-gregorio-logrono) acerca al pasado vitivinícola de la ciudad desde una bodega histórica. Consulta las condiciones de acceso y su relación con la visita al Espacio Lagares. No presupongas que cualquier hora del paseo sirve para entrar: los horarios cambian según la temporada."
      ],
      [
        "Una pausa junto al Ebro",
        "El [Parque del Ebro](/lugar/parque-del-ebro-logrono) ofrece un tramo verde cerca del casco antiguo. Elige un recorrido junto al río según el tiempo que tengas, sin necesidad de prolongarlo por toda la ribera. Atiende a la meteorología y a las indicaciones municipales antes de bajar a los paseos."
      ],
      [
        "De la ruta al recinto",
        "Sitúa la sala o el teatro en el mapa antes de decidir dónde terminar el paseo. Comprueba la hora de apertura de puertas y el transporte de regreso, especialmente si el evento acaba tarde. El enlace «Cómo llegar» de cada ficha permite calcular el desplazamiento desde tu última parada."
      ]
    ],
    "sources": [
      [
        "patrimonio en Visit Logroño",
        "https://visitalogrono.com/-/concatedral-de-santa-maria-de-la-redonda"
      ],
      [
        "Calado de San Gregorio en el Ayuntamiento",
        "https://logrono.es/-/calado-de-san-gregorio"
      ]
    ]
  },
  "soria": {
    "intro": "Soria ofrece dos ritmos: el paseo céntrico por La Dehesa y las visitas junto al Duero. Reserva tiempo para desplazarte entre el centro y la ribera, y ajusta la ruta a los horarios de los monumentos y de tu evento.",
    "sections": [
      [
        "San Juan de Duero: mirar sus arcos",
        "El [Monasterio de San Juan de Duero](/lugar/monasterio-de-san-juan-de-duero-soria) conserva una iglesia y un claustro con arcos de formas muy distintas. Recorre sus lados con calma y comprueba el horario de temporada antes de ir. La visita al recinto y el paseo exterior por el río tienen condiciones diferentes."
      ],
      [
        "El paseo hasta San Saturio",
        "La [ermita de San Saturio](/lugar/ermita-de-san-saturio-soria) combina el paisaje del Duero con un recorrido interior entre grutas y salas. Ten en cuenta los desniveles y escaleras, y consulta el último acceso. Calcula tanto la ida como el regreso al centro antes de combinarla con una función."
      ],
      [
        "La Dehesa, sin salir del centro",
        "La [Alameda de Cervantes](/lugar/alameda-de-cervantes-soria), conocida como La Dehesa, permite hacer una pausa cerca de la plaza de Mariano Granados. Sus paseos, fuentes y zonas arboladas encajan en una ruta corta. Elige un recorrido acorde con la estación y el tiempo disponible."
      ],
      [
        "Cómo llegar a tiempo al evento",
        "No calcules el trayecto desde la ribera como si estuvieras ya en el centro. Comprueba la dirección del recinto, la apertura de puertas y el medio de transporte de vuelta. Usa «Cómo llegar» en la ficha y reserva margen para el regreso, especialmente al anochecer o con mal tiempo."
      ]
    ],
    "sources": [
      [
        "San Saturio en Turismo Soria",
        "https://www.turismosoria.es/que-ver/monumentos/ermita-de-san-saturio/"
      ],
      [
        "San Juan de Duero en Turismo de Castilla y León",
        "https://www.turismocastillayleon.com/es/patrimonio-cultura/monasterio-san-juan-duero"
      ]
    ]
  },
  "albacete": {
    "intro": "En Albacete puedes combinar arquitectura del centro, la tradición cuchillera y un paseo por el Parque Abelardo Sánchez. Organiza primero la visita al museo y deja las paradas exteriores para completar el recorrido antes de tu evento.",
    "sections": [
      [
        "Lodares: mirar hacia arriba",
        "El [Pasaje de Lodares](/lugar/pasaje-de-lodares-albacete) invita a detenerse bajo su cubierta de cristal y observar balcones, columnas y detalles decorativos. Es una galería comercial con espacios privados: respeta los accesos y distingue el horario del pasaje del de sus establecimientos."
      ],
      [
        "El oficio que identifica a Albacete",
        "El [Museo de la Cuchillería](/lugar/museo-de-la-cuchilleria-albacete), en la Casa de Hortelano junto a la Catedral, permite conocer herramientas, piezas y técnicas de este oficio. Comprueba las tarifas y los horarios antes de ir. La fachada del edificio también merece una parada en el paseo por el centro."
      ],
      [
        "Descansar en Abelardo Sánchez",
        "El [Parque Abelardo Sánchez](/lugar/parque-abelardo-sanchez-albacete) ofrece senderos arbolados y espacios para hacer una pausa. Puedes elegir un paseo breve o ampliarlo según el tiempo disponible. Si quieres entrar al Museo de Albacete, situado dentro del parque, consulta su horario por separado."
      ],
      [
        "Del centro a la sala",
        "Confirma la dirección exacta del teatro o sala: tener un evento en Albacete no significa que esté junto a estas visitas. Usa «Cómo llegar» en la ficha, comprueba la apertura de puertas y calcula el regreso si dependes del transporte público. Deja margen para terminar el paseo y acceder al recinto."
      ]
    ],
    "sources": [
      [
        "Museo de la Cuchillería",
        "https://www.museocuchilleria.es/"
      ],
      [
        "Pasaje de Lodares en Turismo de Castilla-La Mancha",
        "https://www.turismocastillalamancha.es/es/cultura-y-patrimonio/monumentos/albacete/pasaje-de-lodares"
      ]
    ]
  }
} as const;

export function tieneGuiaCiudad(ciudad: string): ciudad is keyof typeof guias {
  return Object.hasOwn(guias, ciudad);
}

function TextoConEnlaces({ texto }: { texto: string }) {
  return texto.split(/(\[[^\]]+\]\(\/lugar\/[^)]+\))/g).map((parte, index) => {
    const enlace = parte.match(/^\[([^\]]+)\]\((\/lugar\/[^)]+)\)$/);
    return enlace ? <Link key={index} className="text-orange-700 underline" href={enlace[2]}>{enlace[1]}</Link> : <Fragment key={index}>{parte}</Fragment>;
  });
}

export default function GuiaCiudades({ ciudad }: { ciudad: keyof typeof guias }) {
  const guia = guias[ciudad];
  return (
    <div className="mt-5 space-y-6 text-base leading-8 text-slate-600">
      <p>{guia.intro}</p>
      <div className="grid gap-6 md:grid-cols-2">
        {guia.sections.map(([titulo, texto]) => (
          <div key={titulo}>
            <h3 className="font-bold text-slate-900">{titulo}</h3>
            <p><TextoConEnlaces texto={texto} /></p>
          </div>
        ))}
      </div>
      <p className="text-sm">Información práctica: {guia.sources.map(([nombre, url], index) => (
        <Fragment key={url}>{index > 0 ? " y " : ""}<a className="text-orange-700 underline" href={url} target="_blank" rel="noopener noreferrer">{nombre}</a></Fragment>
      ))}. Horarios y condiciones pueden cambiar; compruébalos antes de salir.</p>
    </div>
  );
}
