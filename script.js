// Enciclopedia Super Smash Bros. Ultimate

const charactersData = [
    {name:'Mario', archetype:'Equilibrado', description:'Icono versátil con juego equilibrado, combine proyectiles y agarres para controlar el ritmo.', moves:['Fireball (Proyectil)','Super Jump Punch (Up B)','Cape (Side B)'], stats:{weight:5,speed:6,range:5}},
    {name:'Donkey Kong', archetype:'Pesado/Agresivo', description:'Fuerte en el combate cuerpo a cuerpo; destaca por agarres potentes y golpes de gran alcance.', moves:['Giant Punch','Hand Slap','Cargo Throw'], stats:{weight:9,speed:3,range:6}},
    {name:'Link', archetype:'Espadachín/Proyectiles', description:'Combina alcance con proyectiles; muy seguro en control de escenario.', moves:['Bow (Proyectil)','Boomerang','Up Smash (Espada)'], stats:{weight:7,speed:5,range:8}},
    {name:'Samus', archetype:'Zona/Rango', description:'Fuerte en control de espacio gracias a proyectiles y herramientas de zonificación.', moves:['Charge Shot','Missile','Bomb Drop'], stats:{weight:8,speed:4,range:8}},
    {name:'Dark Samus', archetype:'Zona/Oscuro', description:'Versión más técnica de Samus, con mejores opciones de presión y recuperación.', moves:['Phazon Charge','Dark Missile','Screw Attack'], stats:{weight:8,speed:4,range:8}},
    {name:'Yoshi', archetype:'Movilidad/Recuperación', description:'Alta movilidad aérea y recuperación única; fuerte en combos a corta distancia.', moves:['Egg Lay','Egg Throw','Aerials fuertes'], stats:{weight:6,speed:7,range:4}},
    {name:'Kirby', archetype:'Parcelas/Recuperación', description:'Muy versátil con buena recuperación y jugadas sorpresivas; destaca en jugadores técnicos.', moves:['Inhale','Hammer','Final Cutter'], stats:{weight:4,speed:6,range:3}},
    {name:'Fox', archetype:'Velocidad/Ataque rápido', description:'Extremadamente móvil con combos rápidos y presión a corta distancia.', moves:['Blaster','Shine (Reflector)','Up Smash'], stats:{weight:5,speed:10,range:5}},
    {name:'Pikachu', archetype:'Agilidad/Combo', description:'Pequeño y ágil, excelente en combos y en neutral con proyectiles eléctricos.', moves:['Thunder Jolt','Thunder','Quick Attack'], stats:{weight:3,speed:9,range:4}},
    {name:'Luigi', archetype:'Trickster', description:'Movimientos impredecibles y potentes finales; excelente para sorprender al rival.', moves:['Fireball','Green Missile','Luigi Cyclone'], stats:{weight:5,speed:6,range:5}},
    {name:'Ness', archetype:'Psíquico/El paraatque', description:'Destaca por agarrar y lanzar proyectiles psíquicos; fuerte en setups.', moves:['PK Fire','PK Thunder','PK Flash'], stats:{weight:4,speed:5,range:5}},
    {name:'Captain Falcon', archetype:'Velocidad/Impacto', description:'Alta movilidad y combos explosivos; remates muy potentes.', moves:['Falcon Punch','Raptor Boost','Knee'], stats:{weight:7,speed:9,range:5}},
    {name:'Jigglypuff', archetype:'Aéreo/Combo', description:'Domina el aire con saltos y aéreos, y su resta de asistencia es letal.', moves:['Sing','Rest','Pound'], stats:{weight:2,speed:6,range:3}},
    {name:'Peach', archetype:'Técnico/Control', description:'Juego técnico con float y control del escenario; combos verticales notables.', moves:['Toad','Peach Bomber','Turnip'], stats:{weight:4,speed:6,range:4}},
    {name:'Daisy', archetype:'Clásico/Alterno', description:'Gameplay similar a Peach con pequeñas diferencias en frame data y alcance.', moves:['Toad','Daisy Bomber','Turnip'], stats:{weight:4,speed:6,range:4}},
    {name:'Bowser', archetype:'Pesado/Área', description:'Gran peso y poder de ataque; domina finales de partida y golpes de impacto.', moves:['Bowser Bomb','Flame Breath','Up Smash'], stats:{weight:10,speed:3,range:6}},
    {name:'Ice Climbers', archetype:'Dúo/Control', description:'Juego en pareja con sincronización y setups únicos; poderoso en manos expertas.', moves:['Pair Blizzard','Chain Throw','Wobbling setups'], stats:{weight:6,speed:4,range:5}},
    {name:'Sheik', archetype:'Agilidad/Combo', description:'Extremadamente rápido con cadenas y aéreos eficientes; fuerte en neutral.', moves:['Needle Storm','Vanish','Up Smash'], stats:{weight:4,speed:9,range:4}},
    {name:'Zelda', archetype:'Magia/Transformación', description:'Combina ataques mágicos con transformación estratégica para finalizar.', moves:['Din’s Fire','Phantom Slash','Thunder'], stats:{weight:6,speed:3,range:6}},
    {name:'Dr. Mario', archetype:'Power/Alterado', description:'Versión de Mario con mayor poder de impacto pero menor rapidez.', moves:['Megavitamin','Dr. Tornado','Super Jump Punch'], stats:{weight:7,speed:5,range:5}},
    {name:'Pichu', archetype:'Ligero/Alto riesgo', description:'Muy rápido y con combos efectivos, pero su autolesión complica su supervivencia.', moves:['Thunder Jolt','Quick Attack','Up Smash'], stats:{weight:2,speed:9,range:4}},
    {name:'Falco', archetype:'Proyectil/Combo', description:'Fuerte en neutral con láseres y combos aéreos; presiona a corta distancia.', moves:['Blaster (láser)','Reflector','Up Smash'], stats:{weight:5,speed:8,range:6}},
    {name:'Marth', archetype:'Espadachín/Precisión', description:'Especialista en espacio con espada, excelente control de punta de arma.', moves:['Shield Breaker','Dolphin Slash','Up Smash'], stats:{weight:5,speed:7,range:9}},
    {name:'Lucina', archetype:'Espadachín/Versátil', description:'Versión balanceada de Marth sin dependencia del borde de la espada; más constante.', moves:['Shield Breaker','Dolphin Slash','Up Smash'], stats:{weight:5,speed:7,range:8}},
    {name:'Young Link', archetype:'Proyectil/Movilidad', description:'Menor rango que Link pero más movilidad y mejores mixups.', moves:['Bow','Bomb','Boomerang'], stats:{weight:4,speed:8,range:6}},
    {name:'Ganondorf', archetype:'Pesado/Remate', description:'Gran daño y remates, aunque lento; poderoso en manos que aprovechan sus golpes.', moves:['Warlock Punch','Flame Choke','Up Smash'], stats:{weight:9,speed:3,range:6}},
    {name:'Mewtwo', archetype:'Psíquico/Alcance', description:'Buena combinación de proyectiles y movilidad aérea con recuperación única.', moves:['Shadow Ball','Teleport','Confusion'], stats:{weight:5,speed:7,range:7}},
    {name:'Roy', archetype:'Espadachín/Agresivo', description:'Espadachín de corto alcance con alto daño en golpes de finalización.', moves:['Flare Blade','Double-Edge Dance','Up Smash'], stats:{weight:6,speed:7,range:7}},
    {name:'Chrom', archetype:'Espadachín/Combo', description:'Estilo agresivo con fuerte juego en corto; combina velocidad y potencia.', moves:['Ryūjin','Flare Blade','Side Special'], stats:{weight:6,speed:7,range:7}},
    {name:'Mr. Game & Watch', archetype:'Único/Especial', description:'Movimientos peculiares y herramientas creativas que confunden al rival.', moves:['Chef','Judge','Fire'], stats:{weight:4,speed:6,range:4}},
    {name:'Meta Knight', archetype:'Aéreo/Combo', description:'Altamente móvil con poderosos saltos y combos que controlan el aire.', moves:['Mach Tornado','Drill Rush','Galaxia Sword'], stats:{weight:5,speed:9,range:6}},
    {name:'Pit', archetype:'Proyectil/Equilibrado', description:'Combina vuelo temporal con fuertes opciones a distancia y en el aire.', moves:['Sacred Arrow','Upperdash Arm','Palutena Bow'], stats:{weight:6,speed:7,range:7}},
    {name:'Dark Pit', archetype:'Equilibrado/Alterno', description:'Versión con ligeros cambios para un estilo más agresivo y directo.', moves:['Electro Shock','Power of Flight','Launcher'], stats:{weight:6,speed:7,range:7}},
    {name:'Zero Suit Samus', archetype:'Agilidad/Técnico', description:'Alta movilidad y combos de distancia corta; excelente recuperación.', moves:['Paralyzer','Boost Kick','Flip Jump'], stats:{weight:4,speed:10,range:5}},
    {name:'Wario', archetype:'Trick/Power', description:'Juego impredecible con herramientas únicas y presión constante.', moves:['Wario Bike','Chomp','Waft (ultimate)'], stats:{weight:7,speed:6,range:5}},
    {name:'Snake', archetype:'Zona/Explosivos', description:'Control de escenario con explosivos y trampas; juego estratégico.', moves:['Grenade','C4','Remote Missile'], stats:{weight:8,speed:4,range:8}},
    {name:'Ike', archetype:'Espadachín/Potente', description:'Golpes con alto poder y alcance decente; fuerte en remates.', moves:['Eruption','Quick Draw','Aether'], stats:{weight:8,speed:5,range:8}},
    {name:'Pokémon Trainer', archetype:'Versátil/Trio', description:'Controla tres pokémon (Squirtle/Ivysaur/Charizard) con estilos distintos.', moves:['Water Gun','Vine Whip','Flamethrower'], stats:{weight:7,speed:6,range:7}},
    {name:'Diddy Kong', archetype:'Movilidad/Combo', description:'Muy móvil con herramientas para presionar y castigar errores.', moves:['Banana Peel','Monkey Flip','Rocketbarrel Boost'], stats:{weight:5,speed:9,range:5}},
    {name:'Lucas', archetype:'Psíquico/Range', description:'Similar a Ness con mejores opciones de rango y setups interesantes.', moves:['PK Freeze','PK Thunder','PK Fire'], stats:{weight:4,speed:6,range:6}},
    {name:'Sonic', archetype:'Velocidad/Hit-and-run', description:'Extremadamente rápido, ideal para hostigar y escapar, con remates fuertes.', moves:['Spin Dash','Homing Attack','Spring Jump'], stats:{weight:4,speed:10,range:5}},
    {name:'King Dedede', archetype:'Pesado/Control', description:'Gran peso y fuerte presencia en escenario con proyectiles y golpes potentes.', moves:['Gordo Hammer','Jet Hammer','Dedede Tornado'], stats:{weight:9,speed:4,range:6}},
    {name:'Olimar', archetype:'Control/Minions', description:'Gestiona criaturas (pikmin) para zonificar y lanzar ataques combinados.', moves:['Pikmin Throw','Onslaught','Winged Pikmin'], stats:{weight:4,speed:5,range:6}},
    {name:'Lucario', archetype:'Escalado/Power Spike', description:'Se vuelve más peligroso conforme recibe daño; fuerte en mid/late game.', moves:['Aura Sphere','Force Palm','Extreme Speed'], stats:{weight:6,speed:7,range:6}},
    {name:'R.O.B.', archetype:'Proyectil/Único', description:'Excelente zonificación con misiles y láseres, y buenas herramientas aéreas.', moves:['Gyro','Laser','Robo Beam'], stats:{weight:7,speed:5,range:7}},
    {name:'Toon Link', archetype:'Proyectil/Movilidad', description:'Versión ágil de Link, con gran movimiento y presión a distancia.', moves:['Bow','Bomb','Boomerang'], stats:{weight:4,speed:8,range:6}},
    {name:'Wolf', archetype:'Velocidad/Atirador', description:'Combina presión y proyectiles con buenos finales; agresivo en neutral.', moves:['Blaster','Wolf Flash','Up Smash'], stats:{weight:7,speed:8,range:6}},
    {name:'Villager', archetype:'Trampa/Control', description:'Control de escenario con herramientas, trampas y movilidad segura.', moves:['Tree','Lloid Rocket','Pocket'], stats:{weight:4,speed:6,range:5}},
    {name:'Mega Man', archetype:'Proyectil/Mix', description:'Amplia variedad de proyectiles y utilidades, permite estrategias diversas.', moves:['Metal Blade','Crash Bomb','Air Man'], stats:{weight:5,speed:6,range:8}},
    {name:'Wii Fit Trainer', archetype:'Técnico/Soporte', description:'Juego técnico con movimientos de ejercicio que controlan espacio y recuperación.', moves:['Sun Salutation','Header','Deep Breath'], stats:{weight:4,speed:6,range:5}},
    {name:'Rosalina & Luma', archetype:'Dúo/Control', description:'Gestiona a Luma para hostigar mientras Rosalina aplica presión y control.', moves:['Luma Blast','Gravitational Pull','Launch Star'], stats:{weight:5,speed:5,range:7}},
    {name:'Little Mac', archetype:'Terrestre/KO', description:'Potente en el suelo con golpes que aseguran KOs, pero vulnerable en el aire.', moves:['Straight Lunge','KO Upper','Slip Counter'], stats:{weight:6,speed:8,range:5}},
    {name:'Greninja', archetype:'Agilidad/Combo', description:'Excelente movilidad y combos a corta distancia, además de herramientas únicas.', moves:['Water Shuriken','Hydro Pump','Substitute'], stats:{weight:4,speed:10,range:6}},
    {name:'Mii Brawler', archetype:'Personalizable/Cuerpo a cuerpo', description:'Mii con enfoque en golpes cuerpo a cuerpo; customizable según el jugador.', moves:['Brawler Neutral','Brawler Side','Brawler Up'], stats:{weight:5,speed:7,range:5}},
    {name:'Mii Swordfighter', archetype:'Personalizable/Espada', description:'Mii especializado en ataques con espada; flexible y técnico.', moves:['Sword Neutral','Sword Side','Sword Up'], stats:{weight:5,speed:6,range:7}},
    {name:'Mii Gunner', archetype:'Personalizable/Proyectil', description:'Mii centrado en proyectiles y zonificación a distancia.', moves:['Gunner Neutral','Gunner Side','Gunner Up'], stats:{weight:5,speed:6,range:8}},
    {name:'Palutena', archetype:'Magia/Versátil', description:'Combina proyectiles, buenas opciones aéreas y recuperación consistente.', moves:['Autoreticle','Explosive Flame','Guardian Orbitars'], stats:{weight:6,speed:7,range:7}},
    {name:'Pac-Man', archetype:'Control/Trampa', description:'Juego creativo con objetos y trampas que controlan el flujo del combate.', moves:['Pac-Munch','Power Pellet','Fire Hydrant'], stats:{weight:6,speed:5,range:6}},
    {name:'Robin', archetype:'Magia/Táctico', description:'Uso de libros y espadas con recursos limitados que requieren gestión.', moves:['Thoron','Levin Sword','Nosferatu'], stats:{weight:5,speed:6,range:6}},
    {name:'Shulk', archetype:'Temporal/Adaptable', description:'Cambia atributos con Monado Arts para adaptarse a distintas situaciones.', moves:['Monado Arts','Vision','Back Slash'], stats:{weight:5,speed:7,range:6}},
    {name:'Bowser Jr.', archetype:'Creador/Trampa', description:'Usa vehículos y herramientas para presionar y controlar espacio.', moves:['Clown Kart','Mechakoopa','Goomph'], stats:{weight:6,speed:5,range:5}},
    {name:'Duck Hunt', archetype:'Proyectil/Control', description:'Combina proyectiles desde la distancia con herramientas para zonificar.', moves:['Duck Hunt Gun','Can','Clay Shooting'], stats:{weight:6,speed:5,range:7}},
    {name:'Ryu', archetype:'Lucha/Combo', description:'Estilo de lucha con inputs y comandos que recompensan precisión y lectura.', moves:['Hadoken','Shoryuken','Tatsumaki'], stats:{weight:7,speed:6,range:6}},
    {name:'Ken', archetype:'Lucha/Combo', description:'Similar a Ryu pero más centrado en combos aéreos y presionar constante.', moves:['Shoryuken','Tatsumaki','Hadoken'], stats:{weight:7,speed:6,range:6}},
    {name:'Cloud', archetype:'Golpe/Alcance', description:'Gran daño en pocos golpes y opciones de recuperación con espada masiva.', moves:['Limit Break','Cross Slash','Omnislash'], stats:{weight:8,speed:6,range:8}},
    {name:'Corrin', archetype:'Espadachín/Rango', description:'Espada con estirada y buenas opciones de control de escenario.', moves:['Dragon Fang Shot','Counter','Tormenta'], stats:{weight:6,speed:6,range:8}},
    {name:'Bayonetta', archetype:'Combo/Recuperación', description:'Extremadamente combo-oriented con técnicas aéreas complejas y buena recuperación.', moves:['Witch Time','Bullet Arts','Heel Slide'], stats:{weight:6,speed:9,range:6}},
    {name:'Inkling', archetype:'Zona/Movilidad', description:'Usa tinta para zonificar y ganar ventaja en neutral; movilidad alta.', moves:['Ink Shot','Splat Roller','Kraken'], stats:{weight:5,speed:8,range:6}},
    {name:'Ridley', archetype:'Pesado/Aéreo', description:'Alto daño y gran alcance; fuerte en control de espacio aéreo.', moves:['Flame Breath','Wing Blitz','Sky Dive'], stats:{weight:9,speed:5,range:8}},
    {name:'Simon', archetype:'Alcance/Especialista', description:'Excelente alcance con látigo y fuertes proyectiles; domina el zoning.', moves:['Vampire Killer','Holy Water','Axe Swing'], stats:{weight:7,speed:5,range:9}},
    {name:'Richter', archetype:'Similiar/Clásico', description:'Versión alternativa de Simon con pequeñas diferencias en frame data.', moves:['Vampire Killer','Holy Water','Axe Swing'], stats:{weight:7,speed:5,range:9}},
    {name:'King K. Rool', archetype:'Pesado/Trampa', description:'Gran presencia en escenario con herramientas de zonificación y proyectiles pesados.', moves:['Crownerang','Blunderbuss','K. Rool Blast'], stats:{weight:10,speed:4,range:7}},
    {name:'Isabelle', archetype:'Control/Soporte', description:'Controla el escenario con herramientas y trampas urbanas; muy estratégico.', moves:['Fishing Rod','Pocket','Smash'], stats:{weight:4,speed:6,range:5}},
    {name:'Incineroar', archetype:'Lucha/Contraataque', description:'Juego de agarres y castigos con estilo de lucha libre y alto daño por agarre.', moves:['Cross Chop','Belly Flop','Intensity'], stats:{weight:9,speed:4,range:5}},
    {name:'Piranha Plant', archetype:'Trampa/Alcance', description:'Curioso diseño como trampas y ataques de largo alcance; excelente control.', moves:['Sweet Pea','Poison Breath','Ptooie'], stats:{weight:6,speed:4,range:7}},
    {name:'Joker', archetype:'Agilidad/DPS', description:'Alta movilidad y daño sostenido cuando su compañero (Arsene) está activo.', moves:['Gun','Trigger Happy','Rebellion Gauge'], stats:{weight:5,speed:9,range:6}},
    {name:'Hero', archetype:'Versátil/Magia', description:'Uso de comandos mágicos y variedad de técnicas que requieren adaptación.', moves:['Frizz','Zap','Heal'], stats:{weight:6,speed:6,range:6}},
    {name:'Banjo & Kazooie', archetype:'Dúo/Soporte', description:'Combina ataques de ambos personajes para crear un estilo lleno de herramientas variadas.', moves:['Breegull Blaster','Shock Spring','Wonderwing'], stats:{weight:8,speed:5,range:7}},
    {name:'Terry', archetype:'Combo/Clásico', description:'Diseño centrado en combos y finalizadores de alto impacto, con mecánicas especiales.', moves:['Power Geyser','Buster Wolf','Burning Knuckle'], stats:{weight:8,speed:6,range:6}},
    {name:'Byleth', archetype:'Alcance/Precisión', description:'Uso de múltiples armas con alcance y herramientas tácticas diversas.', moves:['Failnaught','Sword of the Creator','Flame'], stats:{weight:6,speed:5,range:8}},
    {name:'Min Min', archetype:'Alcance/Unique', description:'Brazos extensibles que permiten controlar el neutral a distancia con combos únicos.', moves:['Ramram','Dragon Leg','ARMS Punch'], stats:{weight:5,speed:6,range:9}},
    {name:'Steve', archetype:'Construcción/Control', description:'Mecánicas de construcción y herramientas únicas que generan un metajuego distinto.', moves:['Pickaxe','Block Placement','TNT Minecart'], stats:{weight:6,speed:5,range:7}},
    {name:'Sephiroth', archetype:'Alto alcance/KO', description:'Largo alcance en ataques y alta precisión para finalizar oponentes lejos del borde.', moves:['Flare','Octaslash','Shadow Flare'], stats:{weight:7,speed:7,range:10}},
    {name:'Pyra & Mythra', archetype:'Dúo/Swap', description:'Dos estilos en un luchador: Pyra (poder) y Mythra (velocidad), intercambiables en combate.', moves:['Blazing End','Photon Edge','Aegis Counter'], stats:{weight:7,speed:8,range:7}},
    {name:'Kazuya', archetype:'Lucha/Precisión', description:'Juego técnico con inputs de lucha y fuertes castigos de combo.', moves:['Electric Wind God Fist','Hell Axle','Spinning Demon'], stats:{weight:9,speed:6,range:6}},
    {name:'Sora', archetype:'Aéreo/Versátil', description:'Movilidad aérea destacada y combos que aprovechan la agilidad de sus ataques.', moves:['Keyblade Swing','Magicka','Sonic Blade'], stats:{weight:6,speed:9,range:7}}
];

const stages = [
    {name:'Final Destination',origin:'Una plataforma neutral icónica de Smash.'},
    {name:'Battlefield',origin:'Escenario de tres plataformas usado para combates competitivos.'},
    {name:'Hyrule Castle',origin:'Basado en la saga Zelda, con tornados que aparecen de forma aleatoria.'},
    {name:'Smashville',origin:'Escenario basado en Animal Crossing, con plataforma flotante.'},
    {name:'Pokemon Stadium',origin:'Escenario basado en Pokemon, con Cambios en el entorno de la cancha.'},
    {name:'DreamLand',origin:'Escenario basado en Kirby, con plataforma flotante y un arbol que te empuja con ventiscas.'},
    {name:"Peach's Castle",origin:'Escenario basado en Super Mario, Es literal el techo del castillo.'},
    {name:'Fountain of Dream',origin:'Otro escenario basado en la saga Kirby, con elementos móviles.'},
    {name:'Brinstar',origin:'Basado en la saga Metroid, La unica trampa es el acido que se eleva y baja aleatoriamente.'},
    {name:'Castillo de Dracula',origin:'Escenario de Castlevania, con elementos móviles y trampas.'},
    {name:'Montaña Espiral',origin:'Escenario de Banjo-Kazooie, Cada cierto tiempo, el escenario cambia de angulo.'},
    {name:'Kongo Jungle',origin:'Escenario de Donkey Kong Country, Por debajo del escenario hay un barril que gira aleatoriamente.'},
    {name:'Lylat Cruiser',origin:'Basado en la saga Star Fox, los combates se realizan en la parte tracera de una nave.'},
    {name:'Corneria',origin:'De la saga Star Fox, Las peleas son encima de la nave Star Fox con naves que atacan aleatoriamente.'},
    {name:'Castillo de Willy',origin:'Basado en la saga Megaman, Un escenario en las afueras de dicha estructura y con apariciones repentinas de Yellow Devil.'},
    {name:'Hyrule Castle',origin:'Basado en la saga Zelda, con elementos móviles.'},
    {name:'Mute City',origin:'Basado en la saga F-Zero, Un escenario simple que recorre toda la pista de carreras.'},
    {name:'Temple',origin:'Basado en la saga Zelda, Escenario gigante para partidas casuales.'},
    {name:'Skyworld',origin:'Basado en la saga Kid Icarus, Un escenario que puedes destruir sus plataformas con golpes bajos.'},
    {name:'Onett',origin:'proveniente de EarthBound, Las peleas son en las calles del pueblo y de vez en cuando pueden ser atropellados por un auto.'},
    {name:'Suzaku Castle',origin:'De la saga Street Fighter, Una cancha simple con plataformas.'}
];

const items = [
    {name:'SmashBall',desc:'Un objeto que permite al personaje tener un ataque Poderoso.'},
    {name:'Bumper',desc:'Un disco con pistones en los laterales que empujan al personaje.'},
    {name:'Mr.Saturn',desc:'Una criatura que sirve como objeto lanzable.'},
    {name:'Warp Star',desc:'Estrella fugaz proveniente de Kirby que sirve como objeto de ataque.'},
    {name:'Fan',desc:'Un abanico de papel que sirve como arma para generar daño constante.'},
    {name:'Bomb-Omb',desc:'objeto explosivo proveniente de la saga Mario que hace un daño excesivo.'},
    {name:'Pokeball',desc:'Proveniente de Pokemon, permite al jugador invocar un Pokemon aleatorio.'},
    {name:'Asistentes',desc:'Capsulas de cristal que permiten invocar a un personaje aleatorio para que pleee por ti.'},
    {name:'Baseball Bat',desc:'Un bate de Baseball que permite sacar al rival de manera instantanea.'},
    {name:'Green Shell',desc:'Basado en la saga Super Mario, Es un caparazon que rebota sin rumbo fijo.'},
    {name:'Red Shell',desc:'Basado en la saga Super mario, Es el mismo caparazon verde pero se dirige directo a cualquier jugador.'},
    {name:'Espada Laser',desc:'Es un arma originaria de Smash, siendo un arma adicional de largo alcance.'},
    {name:'Super Scope',desc:'Basado en un accesorio de la NES para el juego Duck Hunt, Es un arma de fuego que puede cargarse para lanzar balas de energia mas potentes.'},
    {name:'Legendary Air Ride',desc:'Basado en la saga Kirby, Recolecta 3 piezas para crear una nave que puede ser apuntado y disparado hacia el jugador que desees.'},
    {name:'Star',desc:'Proveniente de la saga Super Mario, otorga invencibilidad al jugador por unos segundos.'},
    {name:'Super Champiñon',desc:'Proveniente de la saga Super Mario, aumenta de tamaño al jugador dandole mas fuerza en sus golpes y mas velocidad.'},
    {name:'Maxi Tomatoe',desc:'Provenient de la  Saga Kirby, es un tomate que reduce un gran porcentaje de salud.'},
    {name:'Hammer',desc:'Del Arcade Donkey Kong, es un martillo gigante que al ser agarrado el personaje ataca con el de manera seguida.'},
    {name:'Metal Box',desc:'Del juego Super Mario 64, es una caja verde que al agarrarla el personaje se convierte en metal 100% dandole mas fuerza pero lo vuelve pesado.'}
];

const modos = [
    {name:'Smash Por Vidas',desc:'Combates de 1–8 jugadores con cierta cantidad de vidas, gana quien elimine mas vidas en la pelea.'},
    {name:'Smash Por equipos',desc:'Equipos de 2 o mas jugadores se enfrentan y comparten vidas.'},
    {name:'Smash Por Tiempo',desc:'Gana quien consigue más puntuación antes de que termine el temporizador.'},
    {name:'Stamina',desc:'Modo de juego donde los jugadores comienzan con la cantidad de HP que deseen. Gana quien baje toda la estamina del rival hasta 0 HP.'},
    {name:'All Stars',desc:'Modo de 1 o 2 jugadores para enfentarse en distintos niveles a diferentes persoanjes de todo el plantel de luchadores.'},
    {name:'Home-Run Contest',desc:'Modo de 1 jugador para saber que tan lejos puedes lanzar al saco de arena.'},
    {name:'Break a Targets',desc:'Rompe todos los objetivos en el menor tiempo posible.'},
    {name:'Multi-Man Smash',desc:'Modo de 1 o 2 Jugadores el cual deben eliminar la mayor cantidad de enemigos posibles.'},
    {name:'Cruel Smash',desc:'Lo mismo que Multi-man pero tienes que sobrevivir a una orda de enemigos que te atacan de forma agresiva.'},
    {name:'Level Editor',desc:'Modo de juego que permite al jugador crear un escenario a su gusto.'},
    {name:'Arcade',desc:'Modo de 1 o 2 jugadores de pasarse una serie de batallas con personajes aleatorios hasta llegar al jefe final que es Master Hand.'},
    {name:'World of Lights',desc:'Modo historia con combates, objetivos y enemigos.'}
];

const datasetCharacters = charactersData; // dataset ya contiene fichas detalladas

// DOM references
const listaPersonajes = document.getElementById('listaPersonajes');
const listaEscenarios = document.getElementById('listaEscenarios');
const listaItems = document.getElementById('listaItems');
const listaModos = document.getElementById('listaModos');
const inputPersonaje = document.getElementById('inputPersonaje');
const inputEscenario = document.getElementById('inputEscenario');
const inputItem = document.getElementById('inputItem');
const inputModo = document.getElementById('inputModo');
const btnBuscar = document.getElementById('btnBuscar');
const btnVerTodos = document.getElementById('btnVerTodos');
const btnRoster = document.getElementById('btnRoster');
const btnEscenarios = document.getElementById('btnEscenarios');
const btnItems = document.getElementById('btnItems');
const btnModos = document.getElementById('btnModos');
const grid = document.getElementById('grid');
const themeToggle = document.getElementById('themeToggle');
const brandArt = document.querySelector('.brand-art');

const commentAction = document.getElementById('commentAction');
const commentCharacter = document.getElementById('commentCharacter');
const commentUser = document.getElementById('commentUser');
const commentText = document.getElementById('commentText');
const commentId = document.getElementById('commentId');
const btnCommentSubmit = document.getElementById('btnCommentSubmit');

const dataType = document.getElementById('dataType');
const dataAction = document.getElementById('dataAction');
const dataName = document.getElementById('dataName');
const dataOrigin = document.getElementById('dataOrigin');
const dataDesc = document.getElementById('dataDesc');
const dataNewName = document.getElementById('dataNewName');
const btnDataSubmit = document.getElementById('btnDataSubmit');

function populateDatalists(){
    charactersData.forEach(c => {
        const opt = document.createElement('option'); opt.value = c.name; listaPersonajes.appendChild(opt);
    });
    stages.forEach(s => { const opt = document.createElement('option'); opt.value = s.name; listaEscenarios.appendChild(opt); });
    items.forEach(i => { const opt = document.createElement('option'); opt.value = i.name; listaItems.appendChild(opt); });
    modos.forEach(m => { const opt = document.createElement('option'); opt.value = m.name; listaModos.appendChild(opt); });
}

function getCharacterImagePath(characterName){
    // Retorna la ruta base del personaje (sin extensión)
    return `Super Smash Bros. Ultimate Renders/${characterName}`;
}

function detectImageFormat(characterName){
    // Detecta si el archivo existe en .png, si no intenta .jpg
    const basePath = getCharacterImagePath(characterName);
    const pngPath = `${basePath}.png`;
    const jpgPath = `${basePath}.jpg`;
    
    // Intentar con .png primero (la mayoría de imágenes son .png)
    return pngPath;
}

function renderCards(arr, type='character'){
    grid.innerHTML = '';
    if(!arr || arr.length === 0){ grid.innerHTML = '<p class="muted">No hay resultados.</p>'; return; }
    arr.forEach((item, i) => {
        const card = document.createElement('article'); card.className = 'card';
        card.dataset.cardType = type;
        card.dataset.name = item.name || '';
        // staggered animation delay
        card.style.setProperty('--delay', (i * 60) + 'ms');
        if(type === 'character'){
            const movesHtml = item.moves ? `<ul class="moves">${item.moves.map(m=>`<li>${m}</li>`).join('')}</ul>` : '';
            const statsHtml = item.stats ? `<div class="meta">Peso: ${item.stats.weight} · Velocidad: ${item.stats.speed} · Rango: ${item.stats.range}</div>` : '';
            const imagePath = detectImageFormat(item.name);
            const jpgFallback = imagePath.replace('.png', '.jpg');
            const imageHtml = `<img src="${imagePath}" alt="${item.name}" class="card-image" onerror="this.src='${jpgFallback}'">`;
            card.innerHTML = `${imageHtml}<div class="title">${item.name}</div><div class="subtitle">${item.archetype}</div><div class="meta">${item.description}</div>${movesHtml}${statsHtml}`;
        } else if(type === 'stage'){
            card.innerHTML = `<div class="title">${item.name}</div><div class="meta">${item.origin}</div>`;
        } else if(type === 'item'){
            card.innerHTML = `<div class="title">${item.name}</div><div class="meta">${item.desc}</div>`;
        } else if(type === 'mode'){
            card.innerHTML = `<div class="title">${item.name}</div><div class="meta">${item.desc}</div>`;
        }
        grid.appendChild(card);
    });
}

let selectedCard = null;

function toggleCardExpansion(card) {
    if (!card || card.dataset.cardType !== 'character') return;
    if (selectedCard && selectedCard !== card) {
        selectedCard.classList.remove('expanded');
    }
    const isExpanded = card.classList.toggle('expanded');
    selectedCard = isExpanded ? card : null;
}

grid.addEventListener('click', event => {
    const card = event.target.closest('.card');
    if (!card) return;
    toggleCardExpansion(card);
});

document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && selectedCard) {
        selectedCard.classList.remove('expanded');
        selectedCard = null;
    }
});

function buscar(){
    const qChar = inputPersonaje.value.trim();
    const qStage = inputEscenario.value.trim();
    const qItem = inputItem.value.trim();
    const qMode = inputModo.value.trim();

    if(qChar){
        const found = datasetCharacters.filter(c => c.name.toLowerCase().includes(qChar.toLowerCase()));
        renderCards(found,'character');
        return;
    }
    if(qStage){
        const found = stages.filter(s => s.name.toLowerCase().includes(qStage.toLowerCase()));
        renderCards(found,'stage');
        return;
    }
    if(qItem){
        const found = items.filter(i => i.name.toLowerCase().includes(qItem.toLowerCase()));
        renderCards(found,'item');
        return;
    }
    if(qMode){
        const found = modos.filter(m => m.name.toLowerCase().includes(qMode.toLowerCase()));
        renderCards(found,'mode');
        return;
    }
    // Si no hay consultas, mostrar mensaje
    grid.innerHTML = '<p class="muted">Ingresa un término o haz clic en "Ver todo" para explorar.</p>';
}

function verTodos(type='character'){
    if(type==='character') renderCards(datasetCharacters,'character');
    if(type==='stage') renderCards(stages,'stage');
    if(type==='item') renderCards(items,'item');
    if(type==='mode') renderCards(modos,'mode');
}

function updateCommentForm(){
    const action = commentAction.value;
    const idGroup = document.querySelector('.comment-id-group');
    const textGroup = document.querySelector('.comment-text-group');
    const userGroup = document.querySelector('.comment-user-group');
    if(action === 'add'){
        idGroup.classList.add('hidden');
        textGroup.classList.remove('hidden');
        userGroup.classList.remove('hidden');
    } else if(action === 'edit'){
        idGroup.classList.remove('hidden');
        textGroup.classList.remove('hidden');
        userGroup.classList.remove('hidden');
    } else {
        idGroup.classList.remove('hidden');
        textGroup.classList.add('hidden');
        userGroup.classList.add('hidden');
    }
}

function updateDataForm(){
    const action = dataAction.value;
    const type = dataType.value;
    const newNameGroup = document.querySelector('.data-newname-group');
    const originGroup = document.querySelector('.data-origin-group');
    const descGroup = document.querySelector('.data-desc-group');
    newNameGroup.classList.toggle('hidden', action === 'add');
    originGroup.classList.toggle('hidden', type !== 'stage');
    descGroup.classList.toggle('hidden', type === 'stage');
}

function showNotification(message){
    if(!message) return;
    alert(message);
}

function handleCommentSubmit(event){
    event.preventDefault();
    const action = commentAction.value;
    const character = commentCharacter.value.trim();
    const user = commentUser.value.trim();
    const text = commentText.value.trim();
    const id = commentId.value.trim();
    if(!character) return showNotification('Ingresa el nombre del personaje.');
    if(action === 'add'){
        if(!text) return showNotification('Ingresa el texto del comentario.');
        const result = manageComment('add', { character, user, text });
        if(result) showNotification('Comentario agregado.');
    } else if(action === 'edit'){
        if(!id) return showNotification('Ingresa el ID del comentario a editar.');
        if(!text) return showNotification('Ingresa el texto actualizado.');
        const success = manageComment('edit', { id, text, user });
        showNotification(success ? 'Comentario editado.' : 'No se encontró el comentario.');
    } else if(action === 'delete'){
        if(!id) return showNotification('Ingresa el ID del comentario a eliminar.');
        const success = manageComment('delete', { id });
        showNotification(success ? 'Comentario eliminado.' : 'No se encontró el comentario.');
    }
    commentId.value = '';
    commentText.value = '';
    commentUser.value = '';
}

function handleDataSubmit(event){
    event.preventDefault();
    const type = dataType.value;
    const action = dataAction.value;
    const name = dataName.value.trim();
    const origin = dataOrigin.value.trim();
    const desc = dataDesc.value.trim();
    const newName = dataNewName.value.trim();
    if(!name) return showNotification('Ingresa el nombre del dato.');
    if(action === 'add'){
        const payload = { name };
        if(type === 'stage') payload.origin = origin;
        else payload.desc = desc;
        if(type === 'stage' && !payload.origin) return showNotification('Ingresa la descripción/origen del escenario.');
        if(type !== 'stage' && !payload.desc) return showNotification('Ingresa la descripción del ítem o modo.');
        const success = manageEncyclopediaData(type, 'add', payload);
        showNotification(success ? 'Dato agregado a la enciclopedia.' : 'No se pudo agregar el dato.');
    } else {
        const newData = {};
        if(type === 'stage'){
            if(origin) newData.origin = origin;
        } else {
            if(desc) newData.desc = desc;
        }
        if(newName) newData.name = newName;
        if(Object.keys(newData).length === 0) return showNotification('Ingresa al menos un campo para editar.');
        const success = manageEncyclopediaData(type, 'edit', { name, newData });
        showNotification(success ? 'Dato editado en la enciclopedia.' : 'No se encontró el dato.');
    }
    dataName.value = '';
    dataOrigin.value = '';
    dataDesc.value = '';
    dataNewName.value = '';
}

commentAction.addEventListener('change', updateCommentForm);
btnCommentSubmit.addEventListener('click', handleCommentSubmit);

dataType.addEventListener('change', updateDataForm);
dataAction.addEventListener('change', updateDataForm);
btnDataSubmit.addEventListener('click', handleDataSubmit);

updateCommentForm();
updateDataForm();

// Comentarios con inputs para agregar, modificar y eliminar
const COMMENTS_KEY = 'ssb_comments_v1';

function loadComments(){
    try { return JSON.parse(localStorage.getItem(COMMENTS_KEY) || '[]'); }
    catch(e) { return []; }
}

function saveComments(comments){
    localStorage.setItem(COMMENTS_KEY, JSON.stringify(comments));
}

function addComment({character, user, text}){
    if(!character || !text) return null;
    const comments = loadComments();
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2,6);
    const comment = { id, character, user: user || 'Anon', text, createdAt: new Date().toISOString() };
    comments.push(comment);
    saveComments(comments);
    return comment;
}

function editComment({id, text, user}){
    if(!id || !text) return false;
    const comments = loadComments();
    const idx = comments.findIndex(c => c.id === id);
    if(idx === -1) return false;
    comments[idx].text = text;
    if(user) comments[idx].user = user;
    comments[idx].editedAt = new Date().toISOString();
    saveComments(comments);
    return true;
}

function deleteComment({id}){
    if(!id) return false;
    const comments = loadComments();
    const filtered = comments.filter(c => c.id !== id);
    if(filtered.length === comments.length) return false;
    saveComments(filtered);
    return true;
}

function getCommentsByCharacter(character){
    if(!character) return [];
    return loadComments().filter(c => c.character.toLowerCase() === character.toLowerCase());
}

function manageComment(action, payload){
    if(!action || !payload) return null;
    switch(action){
        case 'add': return addComment(payload);
        case 'edit': return editComment(payload);
        case 'delete': return deleteComment(payload);
        default: return null;
    }
}

// Gestión de enciclopedia para escenarios, items y modos
function getDataset(type){
    if(type === 'stage') return stages;
    if(type === 'item') return items;
    if(type === 'mode') return modos;
    return null;
}

function addEncyclopediaData(type, payload){
    const dataset = getDataset(type);
    if(!dataset || !payload || !payload.name) return false;
    const field = type === 'stage' ? 'origin' : 'desc';
    const value = payload[field] || payload.desc || payload.origin;
    if(!value) return false;
    const entry = { name: payload.name, [field]: value };
    dataset.push(entry);
    populateDatalists();
    return true;
}

function editEncyclopediaData(type, name, newData){
    const dataset = getDataset(type);
    if(!dataset || !name || !newData) return false;
    const item = dataset.find(entry => entry.name.toLowerCase() === name.toLowerCase());
    if(!item) return false;
    if(newData.name) item.name = newData.name;
    if(type === 'stage'){
        if(newData.origin) item.origin = newData.origin;
    } else {
        if(newData.desc) item.desc = newData.desc;
    }
    populateDatalists();
    return true;
}

function manageEncyclopediaData(type, action, payload){
    if(!type || !action || !payload) return false;
    switch(action){
        case 'add': return addEncyclopediaData(type, payload);
        case 'edit': return editEncyclopediaData(type, payload.name, payload.newData || payload);
        default: return false;
    }
}

window.manageComment = manageComment;
window.manageEncyclopediaData = manageEncyclopediaData;

// Eventos
btnBuscar.addEventListener('click', buscar);
btnVerTodos.addEventListener('click', ()=> verTodos('character'));
btnRoster.addEventListener('click', ()=> verTodos('character'));
btnEscenarios.addEventListener('click', ()=> verTodos('stage'));
btnItems.addEventListener('click', ()=> verTodos('item'));
btnModos.addEventListener('click', ()=> verTodos('mode'));

// Inicialización
populateDatalists();
grid.innerHTML = '<p class="muted">Listo. Usa los campos de búsqueda para encontrar personajes, escenarios, ítems o modos.</p>';

// Mostrar recuento del roster en consola
console.log('Roster cargado. Total personajes:', charactersData.length);

// Theme handling
function applyTheme(theme){
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('site-theme', theme);
    themeToggle.textContent = theme === 'light' ? '☀️' : '🌙';
}

function initTheme(){
    const saved = localStorage.getItem('site-theme') || 'dark';
    applyTheme(saved);
}

themeToggle.addEventListener('click', ()=>{
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    applyTheme(current === 'dark' ? 'light' : 'dark');
});

// Small SVG entrance animation
setTimeout(()=>{
    if(brandArt) brandArt.classList.add('animate');
},300);

initTheme();
