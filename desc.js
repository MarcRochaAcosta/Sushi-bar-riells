// Descripción de cada plato: [castellano, catalán]. Se puede editar libremente.
const DESC={
"aperitivo:1": [
"Vainas de soja tiernas. Se abren y se comen las habas de dentro.",
"Beines de soja tendres. S'obren i es mengen les faves de dins."
],
"aperitivo:2": [
"Ensalada de algas verdes, crujiente y con sabor a sésamo.",
"Amanida d'algues verdes, cruixent i amb gust de sèsam."
],
"aperitivo:3": [
"Ensalada fresca para abrir el apetito.",
"Amanida fresca per obrir la gana."
],
"aperitivo:4": [
"Saquitos de masa fina rellenos, cocidos al vapor.",
"Farcellets de pasta fina farcits, cuits al vapor."
],
"aperitivo:5": [
"Empanadillas orientales rellenas de gamba.",
"Crestes orientals farcides de gamba."
],
"aperitivo:6": [
"Panecillos al vapor rellenos de carne de cerdo, jugosos por dentro.",
"Panets al vapor farcits de carn de porc, sucosos per dins."
],
"aperitivo:7": [
"Empanadillas orientales rellenas de pollo.",
"Crestes orientals farcides de pollastre."
],
"aperitivo:8": [
"Empanadillas orientales rellenas de verdura.",
"Crestes orientals farcides de verdura."
],
"aperitivo:9": [
"Empanadillas orientales rellenas de cerdo.",
"Crestes orientals farcides de porc."
],
"aperitivo:10": [
"Arroz glutinoso envuelto en hoja y cocido.",
"Arròs glutinós embolicat en fulla i bullit."
],
"nuevos:Pastel de arroz salteado": [
"Láminas de pasta de arroz, tiernas y elásticas, salteadas al wok.",
"Làmines de pasta d'arròs, tendres i elàstiques, saltejades al wok."
],
"nuevos:Udon con ternera": [
"Fideos japoneses gruesos con ternera.",
"Fideus japonesos gruixuts amb vedella."
],
"nuevos:Udon con pollo": [
"Fideos japoneses gruesos con pollo.",
"Fideus japonesos gruixuts amb pollastre."
],
"nuevos:Udon con gambas": [
"Fideos japoneses gruesos con gambas.",
"Fideus japonesos gruixuts amb gambes."
],
"nuevos:Wantán frito": [
"Saquitos de masa rellenos y fritos, muy crujientes.",
"Farcellets de pasta farcits i fregits, molt cruixents."
],
"nuevos:Sopa wantán": [
"Caldo caliente con saquitos de masa rellenos.",
"Brou calent amb farcellets de pasta."
],
"nuevos:Tortilla de patatas": [
"La clásica tortilla de huevo y patata.",
"La clàssica truita d'ou i patata."
],
"frito:11": [
"Rollos de masa fina rellenos y fritos.",
"Rotllets de pasta fina farcits i fregits."
],
"frito:12": [
"Bolas dulces de masa rebozadas en sésamo.",
"Boles dolces de pasta arrebossades amb sèsam."
],
"frito:13": [
"Panecillos fritos, dorados por fuera y tiernos por dentro.",
"Panets fregits, daurats per fora i tendres per dins."
],
"frito:14": [
"Langostinos con un rebozado ligero y crujiente.",
"Llagostins amb un arrebossat lleuger i cruixent."
],
"frito:15": [
"Surtido en tempura, con rebozado ligero.",
"Assortit en tempura, amb arrebossat lleuger."
],
"frito:16": [
"Patatas fritas con salsa brava.",
"Patates fregides amb salsa brava."
],
"frito:17": [
"Pollo rebozado y frito.",
"Pollastre arrebossat i fregit."
],
"frito:18": [
"Bolitas japonesas de masa con pulpo.",
"Boletes japoneses de pasta amb pop."
],
"frito:19": [
"Alitas de pollo fritas y crujientes.",
"Aletes de pollastre fregides i cruixents."
],
"frito:20": [
"Pato de piel dorada y sabor intenso.",
"Ànec de pell daurada i gust intens."
],
"frito:F21": [
"Aros de calamar rebozados y fritos.",
"Anelles de calamar arrebossades i fregides."
],
"sashimi:21": [
"Cortes de salmón crudo, sin arroz.",
"Talls de salmó cru, sense arròs."
],
"sashimi:22": [
"Cortes de atún crudo, sin arroz.",
"Talls de tonyina crua, sense arròs."
],
"sashimi:23": [
"Cortes de lubina cruda, sin arroz.",
"Talls de llobarro cru, sense arròs."
],
"sashimi:25": [
"Surtido de pescado crudo cortado, sin arroz.",
"Assortit de peix cru tallat, sense arròs."
],
"sashimi:26": [
"Láminas muy finas de salmón crudo aliñado.",
"Làmines molt fines de salmó cru amanit."
],
"sashimi:27": [
"Láminas muy finas de atún crudo aliñado.",
"Làmines molt fines de tonyina crua amanida."
],
"sashimi:28": [
"Láminas muy finas de lubina cruda aliñada.",
"Làmines molt fines de llobarro cru amanit."
],
"sashimi:29": [
"Láminas muy finas de varios pescados crudos.",
"Làmines molt fines de diversos peixos crus."
],
"tartar:31": [
"Salmón crudo picado a cuchillo y aliñado.",
"Salmó cru tallat a ganivet i amanit."
],
"tartar:32": [
"Atún crudo picado a cuchillo y aliñado.",
"Tonyina crua tallada a ganivet i amanida."
],
"tartar:33": [
"Lubina cruda picada a cuchillo y aliñada.",
"Llobarro cru tallat a ganivet i amanit."
],
"tartar:34": [
"Varios pescados crudos picados y aliñados.",
"Diversos peixos crus picats i amanits."
],
"tartar:35": [
"Tacos crujientes con salmón, piña, aguacate, trufa y queso crema.",
"Tacos cruixents amb salmó, pinya, alvocat, tòfona i formatge crema."
],
"tartar:36": [
"Tacos crujientes con pescado variado, aguacate, piña, trufa y queso crema.",
"Tacos cruixents amb peix variat, alvocat, pinya, tòfona i formatge crema."
],
"tartar:37": [
"Tacos crujientes de aguacate con aceite de trufa y queso crema.",
"Tacos cruixents d'alvocat amb oli de tòfona i formatge crema."
],
"nigiri:71": [
"Bocado de arroz con una lámina de salmón encima. 2 piezas.",
"Mos d'arròs amb una làmina de salmó a sobre. 2 peces."
],
"nigiri:72": [
"Bocado de arroz con una lámina de atún. 2 piezas.",
"Mos d'arròs amb una làmina de tonyina. 2 peces."
],
"nigiri:73": [
"Bocado de arroz con una lámina de lubina. 2 piezas.",
"Mos d'arròs amb una làmina de llobarro. 2 peces."
],
"nigiri:74": [
"Bocado de arroz con gamba. 2 piezas.",
"Mos d'arròs amb gamba. 2 peces."
],
"nigiri:75": [
"Bocado de arroz con anguila. 2 piezas.",
"Mos d'arròs amb anguila. 2 peces."
],
"nigiri:76": [
"Bocado de arroz con aguacate, sin pescado. 2 piezas.",
"Mos d'arròs amb alvocat, sense peix. 2 peces."
],
"nigiri:77": [
"Bocado de arroz con surimi. 2 piezas.",
"Mos d'arròs amb surimi. 2 peces."
],
"nigiri:78": [
"Nigiris de salmón tostados con soplete. 10 piezas.",
"Nigiris de salmó torrats amb bufador. 10 peces."
],
"nigiri:79": [
"Nigiris de pescado variado tostados con soplete. 10 piezas.",
"Nigiris de peix variat torrats amb bufador. 10 peces."
],
"nigiri:80": [
"Ración grande de nigiri de salmón. 10 piezas.",
"Ració gran de nigiri de salmó. 10 peces."
],
"maki:81": [
"Rollitos finos de alga nori y arroz rellenos de salmón.",
"Rotllets fins d'alga nori i arròs farcits de salmó."
],
"maki:82": [
"Rollitos finos de alga nori y arroz rellenos de atún.",
"Rotllets fins d'alga nori i arròs farcits de tonyina."
],
"maki:83": [
"Rollitos finos de alga nori y arroz rellenos de lubina.",
"Rotllets fins d'alga nori i arròs farcits de llobarro."
],
"maki:84": [
"Rollitos finos de alga nori y arroz rellenos de anguila.",
"Rotllets fins d'alga nori i arròs farcits de anguila."
],
"maki:85": [
"Rollitos finos de alga nori y arroz rellenos de gamba.",
"Rotllets fins d'alga nori i arròs farcits de gamba."
],
"maki:87": [
"Rollitos finos de alga nori y arroz rellenos de aguacate.",
"Rotllets fins d'alga nori i arròs farcits de alvocat."
],
"maki:88": [
"Rollitos finos de alga nori y arroz rellenos de pepino.",
"Rotllets fins d'alga nori i arròs farcits de cogombre."
],
"maki:86": [
"Rollitos finos de alga y arroz al estilo California.",
"Rotllets fins d'alga i arròs a l'estil Califòrnia."
],
"maki:89": [
"Rollitos finos de alga y arroz con el relleno Miura de la casa.",
"Rotllets fins d'alga i arròs amb el farcit Miura de la casa."
],
"futomaki:91": [
"Rollo grueso de alga y arroz con salmón.",
"Rotlle gruixut d'alga i arròs amb salmó."
],
"futomaki:92": [
"Rollo grueso de alga y arroz con atún.",
"Rotlle gruixut d'alga i arròs amb tonyina."
],
"futomaki:93": [
"Rollo grueso con langostino en tempura.",
"Rotlle gruixut amb llagostí en tempura."
],
"futomaki:94": [
"Rollo grueso con relleno variado.",
"Rotlle gruixut amb farcit variat."
],
"futomaki:95": [
"Rollo grueso con el relleno Miura de la casa.",
"Rotlle gruixut amb el farcit Miura de la casa."
],
"futomaki:96": [
"Rollo grueso rebozado y frito, crujiente por fuera.",
"Rotlle gruixut arrebossat i fregit, cruixent per fora."
],
"temaki:101": [
"Cono de alga nori para comer con la mano, con arroz y salmón.",
"Con d'alga nori per menjar amb la mà, amb arròs i salmó."
],
"temaki:102": [
"Cono de alga nori para comer con la mano, con arroz y atún.",
"Con d'alga nori per menjar amb la mà, amb arròs i tonyina."
],
"temaki:103": [
"Cono de alga nori para comer con la mano, con arroz y gambas.",
"Con d'alga nori per menjar amb la mà, amb arròs i gambes."
],
"temaki:104": [
"Cono de alga nori para comer con la mano, con arroz y langostino en tempura.",
"Con d'alga nori per menjar amb la mà, amb arròs i llagostí en tempura."
],
"temaki:105": [
"Cono de alga nori para comer con la mano, con arroz y cangrejo.",
"Con d'alga nori per menjar amb la mà, amb arròs i cranc."
],
"temaki:106": [
"Cono de alga nori para comer con la mano, con arroz y verduras.",
"Con d'alga nori per menjar amb la mà, amb arròs i verdures."
],
"temaki:107": [
"Cono de alga nori para comer con la mano, con arroz y salmón con toque picante.",
"Con d'alga nori per menjar amb la mà, amb arròs i salmó amb un toc picant."
],
"temaki:108": [
"Cono de alga nori para comer con la mano, con arroz y atún con toque picante.",
"Con d'alga nori per menjar amb la mà, amb arròs i tonyina amb un toc picant."
],
"temaki:109": [
"Cono de alga nori para comer con la mano, con arroz y pollo frito.",
"Con d'alga nori per menjar amb la mà, amb arròs i pollastre fregit."
],
"uramaki:111": [
"Rollo con el arroz por fuera, relleno de salmón.",
"Rotlle amb l'arròs per fora, farcit de salmó."
],
"uramaki:112": [
"Rollo con el arroz por fuera, relleno de atún.",
"Rotlle amb l'arròs per fora, farcit de tonyina."
],
"uramaki:113": [
"Rollo con el arroz por fuera, relleno de salmón picante.",
"Rotlle amb l'arròs per fora, farcit de salmó picant."
],
"uramaki:114": [
"Rollo con el arroz por fuera, relleno de atún picante.",
"Rotlle amb l'arròs per fora, farcit de tonyina picant."
],
"uramaki:115": [
"Rollo con el arroz por fuera, relleno de langostino en tempura.",
"Rotlle amb l'arròs per fora, farcit de llagostí en tempura."
],
"uramaki:116": [
"Rollo con el arroz por fuera, relleno de pollo.",
"Rotlle amb l'arròs per fora, farcit de pollastre."
],
"uramaki:117": [
"Rollo con el arroz por fuera, relleno de queso crema.",
"Rotlle amb l'arròs per fora, farcit de formatge crema."
],
"uramaki:118": [
"Rollo con el arroz por fuera, relleno de el relleno Miura de la casa.",
"Rotlle amb l'arròs per fora, farcit de el farcit Miura de la casa."
],
"uramaki:119": [
"Rollo con el arroz por fuera, relleno de verduras.",
"Rotlle amb l'arròs per fora, farcit de verdures."
],
"uramaki:120": [
"Rollo con el arroz por fuera, relleno de relleno estilo California.",
"Rotlle amb l'arròs per fora, farcit de farcit estil Califòrnia."
],
"rolls:130": [
"Cangrejo frito y queso crema, con huevas tobiko y salsa teriyaki.",
"Cranc fregit i formatge crema, amb ous tobiko i salsa teriyaki."
],
"rolls:131": [
"Roll de colores cubierto con distintos ingredientes. Pregunta cuáles lleva.",
"Roll de colors cobert amb diferents ingredients. Pregunta quins porta."
],
"rolls:132": [
"Uno de los rolls especiales de la casa. Pregunta sus ingredientes.",
"Un dels rolls especials de la casa. Pregunta'n els ingredients."
],
"rolls:133": [
"Salmón frito y aguacate, cubierto de salmón flameado y mayonesa.",
"Salmó fregit i alvocat, cobert de salmó flamejat i maionesa."
],
"rolls:134": [
"Atún cocido, aguacate y almendras, con mayonesa y teriyaki.",
"Tonyina cuita, alvocat i ametlles, amb maionesa i teriyaki."
],
"rolls:135": [
"Roll especial con toque crujiente de tempura.",
"Roll especial amb el toc cruixent de la tempura."
],
"rolls:136": [
"Tempura de gambas y mayonesa, cubierto de anguila y teriyaki.",
"Tempura de gambes i maionesa, cobert d'anguila i teriyaki."
],
"rolls:137": [
"Roll especial con aguacate, suave y cremoso.",
"Roll especial amb alvocat, suau i cremós."
],
"rolls:138": [
"Langostino frito y queso crema, con mango y salsa de mango.",
"Llagostí fregit i formatge crema, amb mango i salsa de mango."
],
"barcos:150": [
"Surtido de sushi de 12 piezas. Ideal para una persona.",
"Assortit de sushi de 12 peces. Ideal per a una persona."
],
"barcos:151": [
"Surtido de 27 piezas para compartir.",
"Assortit de 27 peces per compartir."
],
"barcos:152": [
"19 piezas que combinan sushi y sashimi.",
"19 peces que combinen sushi i sashimi."
],
"barcos:153": [
"Barco con 18 piezas variadas.",
"Barca amb 18 peces variades."
],
"barcos:154": [
"Barco con 34 piezas variadas para compartir.",
"Barca amb 34 peces variades per compartir."
],
"barcos:155": [
"El más grande: 76 piezas para una mesa entera.",
"La més gran: 76 peces per a tota una taula."
],
"arroz:41": [
"Arroz al vapor, sin aliñar. Perfecto para acompañar.",
"Arròs al vapor, sense amanir. Perfecte per acompanyar."
],
"arroz:42": [
"El clásico arroz salteado tres delicias.",
"El clàssic arròs saltejat tres delícies."
],
"arroz:43": [
"Arroz salteado con pollo.",
"Arròs saltejat amb pollastre."
],
"arroz:44": [
"Arroz salteado al wok con ternera.",
"Arròs saltejat al wok amb vedella."
],
"arroz:45": [
"Arroz salteado al wok con gambas.",
"Arròs saltejat al wok amb gambes."
],
"arroz:46": [
"Tallarines salteados al wok con pollo.",
"Tallarines saltejats al wok amb pollastre."
],
"arroz:47": [
"Tallarines salteados al wok con ternera.",
"Tallarines saltejats al wok amb vedella."
],
"arroz:48": [
"Tallarines salteados al wok con gambas.",
"Tallarines saltejats al wok amb gambes."
],
"arroz:49": [
"Sopa de fideos con marisco, bien caliente.",
"Sopa de fideus amb marisc, ben calenta."
],
"arroz:401": [
"Fideos de arroz salteados con pollo.",
"Fideus d'arròs saltejats amb pollastre."
],
"arroz:402": [
"Fideos de arroz salteados con ternera.",
"Fideus d'arròs saltejats amb vedella."
],
"arroz:403": [
"Fideos de arroz salteados con gambas.",
"Fideus d'arròs saltejats amb gambes."
],
"salteado:51": [
"Pollo con salsa agridulce.",
"Pollastre amb salsa agredolça."
],
"salteado:52": [
"Pollo salteado con un punto picante.",
"Pollastre saltejat amb un punt picant."
],
"salteado:53": [
"Ternera salteada con brotes de bambú.",
"Vedella saltejada amb brots de bambú."
],
"salteado:54": [
"Ternera hecha a la plancha.",
"Vedella feta a la planxa."
],
"salteado:55": [
"Gambas salteadas con sal y pimienta.",
"Gambes saltejades amb sal i pebre."
],
"salteado:56": [
"Gambas con salsa de limón.",
"Gambes amb salsa de llimona."
],
"salteado:57": [
"Gambas salteadas con verduras.",
"Gambes saltejades amb verdures."
],
"salteado:58": [
"Cerdo con salsa agridulce.",
"Porc amb salsa agredolça."
],
"salteado:59": [
"Pollo salteado con almendras.",
"Pollastre saltejat amb ametlles."
],
"salteado:60": [
"Pollo con salsa de limón.",
"Pollastre amb salsa de llimona."
],
"plancha:61": [
"Salmón hecho a la plancha al estilo japonés.",
"Salmó fet a la planxa a l'estil japonès."
],
"plancha:62": [
"Pollo hecho a la plancha al estilo japonés.",
"Pollastre fet a la planxa a l'estil japonès."
],
"plancha:63": [
"Brochetas de vieira a la plancha.",
"Broquetes de vieira a la planxa."
],
"plancha:66": [
"Lubina hecha a la plancha al estilo japonés.",
"Llobarro fet a la planxa a l'estil japonès."
],
"plancha:67": [
"Langostinos a la plancha.",
"Llagostins a la planxa."
],
"plancha:68": [
"Atún marcado por fuera y crudo por dentro.",
"Tonyina marcada per fora i crua per dins."
],
"tapas:Jamón ibérico": [
"Ración de jamón ibérico.",
"Ració de pernil ibèric."
],
"tapas:Pan con tomate": [
"Pan untado con tomate.",
"Pa amb tomàquet."
],
"tapas:Marisco rebozado": [
"Marisco rebozado y frito.",
"Marisc arrebossat i fregit."
],
"tapas:Pimientos de Padrón": [
"Pimientos verdes pequeños fritos con sal.",
"Pebrots verds petits fregits amb sal."
],
"tapas:Queso manchego": [
"Ración de queso manchego.",
"Ració de formatge manxec."
],
"tapas:Berberechos, patatas y olivas": [
"El aperitivo de siempre, para compartir.",
"El vermut de sempre, per compartir."
],
"tapas:Olivas": [
"Un plato de olivas para picar.",
"Un plat d'olives per picar."
],
"tapas:Rejos": [
"Patas de calamar fritas.",
"Potes de calamar fregides."
],
"tapas:Bocadillo de jamón ibérico": [
"Bocadillo de jamón ibérico.",
"Entrepà de pernil ibèric."
],
"tapas:Patatas fritas": [
"Ración de patatas fritas.",
"Ració de patates fregides."
],
"menu:Menú A": [
"Menú del día. Pregunta en el local qué platos incluye.",
"Menú del dia. Pregunta al local quins plats inclou."
],
"menu:Menú B": [
"Menú del día. Pregunta en el local qué platos incluye.",
"Menú del dia. Pregunta al local quins plats inclou."
],
"menu:Menú C": [
"Menú del día: 3 platos, bebida y café.",
"Menú del dia: 3 plats, beguda i cafè."
],
"menu:Menú D": [
"Menú del día. Pregunta en el local qué platos incluye.",
"Menú del dia. Pregunta al local quins plats inclou."
],
"postres:Mochi": [
"Pastelitos japoneses de arroz, tiernos y elásticos. 2 piezas.",
"Pastissets japonesos d'arròs, tendres i elàstics. 2 peces."
],
"postres:Helado": [
"Helado, 3 unidades.",
"Gelat, 3 unitats."
],
"postres:Rollito carrot cake": [
"Rollito dulce de tarta de zanahoria.",
"Rotllet dolç de pastís de pastanaga."
],
"postres:Rollito 3 chocolates": [
"Rollito dulce con tres chocolates.",
"Rotllet dolç amb tres xocolates."
],
"postres:Coulant de chocolate": [
"Bizcocho de chocolate con el centro fundente.",
"Pastís de xocolata amb el cor fos."
],
"postres:Óvalo Ferrero": [
"Postre de chocolate y avellana.",
"Postres de xocolata i avellana."
],
"postres:Mini profiteroles": [
"Bolitas de pasta choux rellenas. 2 piezas.",
"Boletes de pasta choux farcides. 2 peces."
],
"postres:Corazón de fresa": [
"Postre de fresa en forma de corazón.",
"Postres de maduixa en forma de cor."
],
"bebidas:Agua": [
"Bebida sin alcohol.",
"Beguda sense alcohol."
],
"bebidas:Agua con gas": [
"Bebida sin alcohol.",
"Beguda sense alcohol."
],
"bebidas:Coca-Cola": [
"Bebida sin alcohol.",
"Beguda sense alcohol."
],
"bebidas:Coca-Cola Zero": [
"Bebida sin alcohol.",
"Beguda sense alcohol."
],
"bebidas:Fanta naranja": [
"Bebida sin alcohol.",
"Beguda sense alcohol."
],
"bebidas:Fanta limón": [
"Bebida sin alcohol.",
"Beguda sense alcohol."
],
"bebidas:Aquarius": [
"Bebida sin alcohol.",
"Beguda sense alcohol."
],
"bebidas:Aquarius naranja": [
"Bebida sin alcohol.",
"Beguda sense alcohol."
],
"bebidas:Sprite": [
"Bebida sin alcohol.",
"Beguda sense alcohol."
],
"bebidas:Vichy Catalán": [
"Bebida sin alcohol.",
"Beguda sense alcohol."
],
"bebidas:Zumo de melocotón": [
"Bebida sin alcohol.",
"Beguda sense alcohol."
],
"bebidas:Zumo de piña": [
"Bebida sin alcohol.",
"Beguda sense alcohol."
],
"bebidas:Zumo de naranja": [
"Bebida sin alcohol.",
"Beguda sense alcohol."
],
"bebidas:Zumo natural": [
"Bebida sin alcohol.",
"Beguda sense alcohol."
],
"bebidas:Bitter Kas": [
"Bebida sin alcohol.",
"Beguda sense alcohol."
],
"bebidas:Cacaolat": [
"Bebida sin alcohol.",
"Beguda sense alcohol."
],
"bebidas:Trina naranja": [
"Bebida sin alcohol.",
"Beguda sense alcohol."
],
"bebidas:Red Bull": [
"Bebida sin alcohol.",
"Beguda sense alcohol."
],
"bebidas:Tónica": [
"Bebida sin alcohol.",
"Beguda sense alcohol."
],
"bebidas:Tónica de naranja": [
"Bebida sin alcohol.",
"Beguda sense alcohol."
],
"bebidas:Fuze Tea maracuyá": [
"Bebida sin alcohol.",
"Beguda sense alcohol."
],
"bebidas:Fuze Tea limón": [
"Bebida sin alcohol.",
"Beguda sense alcohol."
],
"bebidas:Nestea limón": [
"Bebida sin alcohol.",
"Beguda sense alcohol."
],
"bebidas:Té chino": [
"Bebida sin alcohol.",
"Beguda sense alcohol."
],
"bebidas:Té chino con limón": [
"Bebida sin alcohol.",
"Beguda sense alcohol."
],
"cervezas:Estrella": [
"Cerveza. Contiene alcohol.",
"Cervesa. Conté alcohol."
],
"cervezas:Caña": [
"Cerveza. Contiene alcohol.",
"Cervesa. Conté alcohol."
],
"cervezas:Caña pequeña": [
"Cerveza. Contiene alcohol.",
"Cervesa. Conté alcohol."
],
"cervezas:Quinto": [
"Cerveza. Contiene alcohol.",
"Cervesa. Conté alcohol."
],
"cervezas:Turia quinto": [
"Cerveza. Contiene alcohol.",
"Cervesa. Conté alcohol."
],
"cervezas:Jarra": [
"Cerveza. Contiene alcohol.",
"Cervesa. Conté alcohol."
],
"cervezas:Clara": [
"Cerveza mezclada con refresco de limón.",
"Cervesa barrejada amb refresc de llimona."
],
"cervezas:Voll-Damm": [
"Cerveza. Contiene alcohol.",
"Cervesa. Conté alcohol."
],
"cervezas:San Miguel": [
"Cerveza. Contiene alcohol.",
"Cervesa. Conté alcohol."
],
"cervezas:Heineken": [
"Cerveza. Contiene alcohol.",
"Cervesa. Conté alcohol."
],
"cervezas:Estrella Galicia": [
"Cerveza. Contiene alcohol.",
"Cervesa. Conté alcohol."
],
"cervezas:Alhambra 1925": [
"Cerveza. Contiene alcohol.",
"Cervesa. Conté alcohol."
],
"cervezas:Corona": [
"Cerveza. Contiene alcohol.",
"Cervesa. Conté alcohol."
],
"cervezas:Asahi": [
"Cerveza. Contiene alcohol.",
"Cervesa. Conté alcohol."
],
"cervezas:Kirin": [
"Cerveza. Contiene alcohol.",
"Cervesa. Conté alcohol."
],
"cervezas:Free Damm limón 0,0": [
"Cerveza con limón sin alcohol.",
"Cervesa amb llimona sense alcohol."
],
"cervezas:Tostada 0,0": [
"Cerveza sin alcohol.",
"Cervesa sense alcohol."
],
"cervezas:Cerveza sin alcohol": [
"Cerveza sin alcohol.",
"Cervesa sense alcohol."
],
"cervezas:Tinto de verano": [
"Vino tinto con gaseosa, muy fresco. Contiene alcohol.",
"Vi negre amb gasosa, molt fresc. Conté alcohol."
],
"cervezas:Vermut": [
"Vermut para el aperitivo. Contiene alcohol.",
"Vermut per a l'aperitiu. Conté alcohol."
],
"cervezas:Sangría de vino": [
"Jarra de sangría para compartir. Contiene alcohol.",
"Gerra de sangria per compartir. Conté alcohol."
],
"cervezas:Sangría de cava": [
"Jarra de sangría para compartir. Contiene alcohol.",
"Gerra de sangria per compartir. Conté alcohol."
],
"vinos:Cava Codorníu": [
"Cava en botella. Contiene alcohol.",
"Cava en ampolla. Conté alcohol."
],
"vinos:Cava Conde de Caralt": [
"Cava en botella. Contiene alcohol.",
"Cava en ampolla. Conté alcohol."
],
"vinos:Cortijano Rioja": [
"Vino. Contiene alcohol.",
"Vi. Conté alcohol."
],
"vinos:Coto blanco": [
"Vino. Contiene alcohol.",
"Vi. Conté alcohol."
],
"vinos:El Coto rosado": [
"Vino. Contiene alcohol.",
"Vi. Conté alcohol."
],
"vinos:Coto Rioja tinto": [
"Vino. Contiene alcohol.",
"Vi. Conté alcohol."
],
"vinos:Cune tinto": [
"Vino. Contiene alcohol.",
"Vi. Conté alcohol."
],
"vinos:Faustino I": [
"Vino. Contiene alcohol.",
"Vi. Conté alcohol."
],
"vinos:Faustino VII": [
"Vino. Contiene alcohol.",
"Vi. Conté alcohol."
],
"vinos:Marqués de Cáceres": [
"Vino. Contiene alcohol.",
"Vi. Conté alcohol."
],
"vinos:Pago de los Capellanes": [
"Vino. Contiene alcohol.",
"Vi. Conté alcohol."
],
"vinos:Mateus": [
"Vino. Contiene alcohol.",
"Vi. Conté alcohol."
],
"vinos:Vino de la casa tinto": [
"Vino. Contiene alcohol.",
"Vi. Conté alcohol."
],
"vinos:Vino de la casa blanco": [
"Vino. Contiene alcohol.",
"Vi. Conté alcohol."
],
"vinos:Copa de vino de la casa": [
"Vino. Contiene alcohol.",
"Vi. Conté alcohol."
],
"vinos:Casera": [
"Gaseosa.",
"Gasosa."
],
"cafes:Café solo": [
"Bebida caliente.",
"Beguda calenta."
],
"cafes:Cortado": [
"Bebida caliente.",
"Beguda calenta."
],
"cafes:Café con leche": [
"Bebida caliente.",
"Beguda calenta."
],
"cafes:Café con hielo": [
"Bebida caliente.",
"Beguda calenta."
],
"cafes:Té verde": [
"Bebida caliente.",
"Beguda calenta."
],
"cafes:Manzanilla": [
"Bebida caliente.",
"Beguda calenta."
],
"cafes:Carajillo de Baileys": [
"Café con un toque de licor. Contiene alcohol.",
"Cafè amb un toc de licor. Conté alcohol."
],
"cafes:Carajillo de whisky": [
"Café con un toque de licor. Contiene alcohol.",
"Cafè amb un toc de licor. Conté alcohol."
],
"cafes:Carajillo de coñac": [
"Café con un toque de licor. Contiene alcohol.",
"Cafè amb un toc de licor. Conté alcohol."
],
"cafes:Chupito de whisky": [
"Chupito. Contiene alcohol.",
"Xarrup. Conté alcohol."
],
"cafes:Chupito de coñac": [
"Chupito. Contiene alcohol.",
"Xarrup. Conté alcohol."
],
"cafes:Hielo": [
"Hielo aparte.",
"Gel a part."
],
"copas:Anís del Mono dulce": [
"Licor o destilado. Contiene alcohol.",
"Licor o destil·lat. Conté alcohol."
],
"copas:Anís del Mono seco": [
"Licor o destilado. Contiene alcohol.",
"Licor o destil·lat. Conté alcohol."
],
"copas:Aperol": [
"Licor o destilado. Contiene alcohol.",
"Licor o destil·lat. Conté alcohol."
],
"copas:Soberano": [
"Licor o destilado. Contiene alcohol.",
"Licor o destil·lat. Conté alcohol."
],
"copas:Veterano": [
"Licor o destilado. Contiene alcohol.",
"Licor o destil·lat. Conté alcohol."
],
"copas:103 Osborne": [
"Licor o destilado. Contiene alcohol.",
"Licor o destil·lat. Conté alcohol."
],
"copas:Brandy Torres 5": [
"Licor o destilado. Contiene alcohol.",
"Licor o destil·lat. Conté alcohol."
],
"copas:Brandy Torres 10": [
"Licor o destilado. Contiene alcohol.",
"Licor o destil·lat. Conté alcohol."
],
"copas:Brandy mango": [
"Licor o destilado. Contiene alcohol.",
"Licor o destil·lat. Conté alcohol."
],
"copas:Beefeater": [
"Licor o destilado. Contiene alcohol.",
"Licor o destil·lat. Conté alcohol."
],
"copas:Tanqueray": [
"Licor o destilado. Contiene alcohol.",
"Licor o destil·lat. Conté alcohol."
],
"copas:Puerto de Indias": [
"Licor o destilado. Contiene alcohol.",
"Licor o destil·lat. Conté alcohol."
],
"copas:Gin Mare": [
"Licor o destilado. Contiene alcohol.",
"Licor o destil·lat. Conté alcohol."
],
"copas:Larios": [
"Licor o destilado. Contiene alcohol.",
"Licor o destil·lat. Conté alcohol."
],
"copas:Dewar's White Label": [
"Licor o destilado. Contiene alcohol.",
"Licor o destil·lat. Conté alcohol."
],
"copas:J&B": [
"Licor o destilado. Contiene alcohol.",
"Licor o destil·lat. Conté alcohol."
],
"copas:Ballantine's": [
"Licor o destilado. Contiene alcohol.",
"Licor o destil·lat. Conté alcohol."
],
"copas:Cutty Sark": [
"Licor o destilado. Contiene alcohol.",
"Licor o destil·lat. Conté alcohol."
],
"copas:Red Label": [
"Licor o destilado. Contiene alcohol.",
"Licor o destil·lat. Conté alcohol."
],
"copas:Jack Daniel's": [
"Licor o destilado. Contiene alcohol.",
"Licor o destil·lat. Conté alcohol."
],
"copas:Chivas": [
"Licor o destilado. Contiene alcohol.",
"Licor o destil·lat. Conté alcohol."
],
"copas:Cardhu": [
"Licor o destilado. Contiene alcohol.",
"Licor o destil·lat. Conté alcohol."
],
"copas:Vodka": [
"Licor o destilado. Contiene alcohol.",
"Licor o destil·lat. Conté alcohol."
],
"copas:Grey Goose": [
"Licor o destilado. Contiene alcohol.",
"Licor o destil·lat. Conté alcohol."
],
"copas:Bacardí": [
"Licor o destilado. Contiene alcohol.",
"Licor o destil·lat. Conté alcohol."
],
"copas:Ron Negrita": [
"Licor o destilado. Contiene alcohol.",
"Licor o destil·lat. Conté alcohol."
],
"copas:Ron Pujol dorado": [
"Licor o destilado. Contiene alcohol.",
"Licor o destil·lat. Conté alcohol."
],
"copas:Brugal Añejo": [
"Licor o destilado. Contiene alcohol.",
"Licor o destil·lat. Conté alcohol."
],
"copas:Barceló": [
"Licor o destilado. Contiene alcohol.",
"Licor o destil·lat. Conté alcohol."
],
"copas:Malibú": [
"Licor o destilado. Contiene alcohol.",
"Licor o destil·lat. Conté alcohol."
],
"copas:Licor 43": [
"Licor o destilado. Contiene alcohol.",
"Licor o destil·lat. Conté alcohol."
],
"copas:Baileys": [
"Licor o destilado. Contiene alcohol.",
"Licor o destil·lat. Conté alcohol."
],
"copas:Cointreau": [
"Licor o destilado. Contiene alcohol.",
"Licor o destil·lat. Conté alcohol."
],
"copas:Jägermeister": [
"Licor o destilado. Contiene alcohol.",
"Licor o destil·lat. Conté alcohol."
],
"copas:Ruavieja de hierbas": [
"Licor o destilado. Contiene alcohol.",
"Licor o destil·lat. Conté alcohol."
],
"copas:Limoncello": [
"Licor o destilado. Contiene alcohol.",
"Licor o destil·lat. Conté alcohol."
],
"copas:Ratafía": [
"Licor o destilado. Contiene alcohol.",
"Licor o destil·lat. Conté alcohol."
],
"copas:Moscatel": [
"Licor o destilado. Contiene alcohol.",
"Licor o destil·lat. Conté alcohol."
],
"copas:Rancio": [
"Licor o destilado. Contiene alcohol.",
"Licor o destil·lat. Conté alcohol."
],
"copas:Martini Rosso": [
"Licor o destilado. Contiene alcohol.",
"Licor o destil·lat. Conté alcohol."
],
"copas:Martini Bianco": [
"Licor o destilado. Contiene alcohol.",
"Licor o destil·lat. Conté alcohol."
],
"copas:Copa pequeña": [
"Licor o destilado. Contiene alcohol.",
"Licor o destil·lat. Conté alcohol."
],
"copas:Copa": [
"Licor o destilado. Contiene alcohol.",
"Licor o destil·lat. Conté alcohol."
],
"copas:Copa grande": [
"Licor o destilado. Contiene alcohol.",
"Licor o destil·lat. Conté alcohol."
],
"copas:Cubata": [
"Licor o destilado. Contiene alcohol.",
"Licor o destil·lat. Conté alcohol."
]
};
