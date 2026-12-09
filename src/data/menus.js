// Menú en ciclo de 3 semanas, lunes a viernes.
//
// Reglas:
// - Cada comida y cena tiene carbohidrato + proteína + verdura (campo `plato`).
// - La comida la cocina Yola y es un plato completo (no solo frijoles de olla).
// - La cena de lunes a jueves NO lleva una proteína nueva: es la misma proteína de la comida
//   (Yola cocina el doble y aparta) + un cereal (quinoa, farro, cuscús, cebada, arroz integral)
//   + ensalada (jitomate y pepino en medias lunas finas, zanahoria con pelador) o una verdura
//   que Yola deja lista a la hora de la comida (`prep`).
// - Lunes a jueves la cena es rápida. Viernes en la cena: salmón en una receta más elaborada
//   que cocinamos en familia (Yola y Mari no lo comen).
// - Carne roja máximo 1 vez por semana.
// - Proteínas preferidas: frijoles negros, lentejas y pollo. Las lentejas nunca "a la vista"
//   (tortitas, albóndigas, ragù): a Adri no le gustan enteras.
// - Cuando el pollo lleva salsa, se aparta pollo sin salsa para Adri (`paraAdri`).
// - Nada de huevo como proteína principal, nada de camote, garbanzos ni plátano macho.
//
// Campos:
// proteina: 'pollo' | 'pescado' | 'res' | 'legumbres' | 'queso' — se usa para avisos y para Adri
// legumbre: 'frijoles' | 'lentejas'
// remojo: true = poner en remojo la noche anterior
// sobrante: true = la proteína ya está cocinada (no hay que descongelar)
// receta: { fuente: 'Bimby' | 'Cucina Botanica', nombre, link }
// prep (cena): lo que Yola deja listo para la cena AL HACER LA COMIDA
// paraAdri (comida): lo que Yola aparta para Adri
// franci: indicación especial para Franci (1 año)

const POLLO_SIN_SALSA = 'Apartar pollo SIN salsa para Adri (para la cena)'

const ENSALADA = 'Ensalada: jitomate y pepino en medias lunas finas, zanahoria en tiras con el pelador. En un tóper en el refri, sin aliñar'
const ENSALADA_PLATO = 'Ensalada de jitomate, pepino y zanahoria'

const COMO_COCER = {
  quinoa: 'Quinoa: enjuagar 2 tazas en un colador, cocer con 4 tazas de agua y poquita sal, tapada a fuego bajo 15 min. Dejar enfriar y guardar tapada en el refri',
  farro: 'Farro: enjuagar 2 tazas y cocer en una olla grande de agua hirviendo con poquita sal 25–30 min (que quede suave pero entero, como arroz al dente). Escurrir, un chorrito de aceite de oliva y guardar en el refri',
  'cuscús': 'Cuscús: NO se cuece ahora. En la cena: 2 tazas de cuscús + 2 tazas de agua hirviendo + 1 cucharada de aceite de oliva, tapar 5 min y separar con un tenedor',
  'cebada perla': 'Cebada perla: enjuagar 2 tazas y cocer en agua hirviendo con poquita sal 35–40 min. Escurrir, un chorrito de aceite de oliva y guardar en el refri',
  'arroz integral': 'Arroz integral: enjuagar 2 tazas, cocer con 5 tazas de agua tapado a fuego bajo 40 min. Guardar en el refri',
}
const cocer = (grano) => COMO_COCER[grano] || `Cocer ${grano} (2 tazas en seco) y guardar tapado en el refri`

// Cena "de sobras": cereal + la proteína de la comida + ensalada o verdura dejada lista
function cena({ nombre, descripcion, grano, granoPrep, proteinaTxt, verdura, proteina, legumbre, apartar, extraPrep = [], ensalada = true, franci }) {
  return {
    nombre,
    descripcion,
    plato: { carbo: grano, proteina: proteinaTxt, verdura: ensalada ? ENSALADA_PLATO : verdura },
    proteina,
    ...(legumbre ? { legumbre } : {}),
    sobrante: true,
    prep: [apartar, cocer(granoPrep || grano.toLowerCase()), ...(ensalada ? [ENSALADA] : []), ...extraPrep],
    ...(franci ? { franci } : {}),
  }
}

export const MENUS = {
  1: {
    Lunes: {
      comida: {
        nombre: 'Pollo al horno con romero, papas y zanahorias + frijoles de olla',
        descripcion: 'Piezas de pollo al horno con romero, ajo y limón, con papas y zanahorias asadas. Frijoles negros de olla con epazote. Tortillas.',
        plato: { carbo: 'Papas, tortillas', proteina: 'Pollo + frijoles negros', verdura: 'Zanahorias' },
        proteina: 'pollo',
        legumbre: 'frijoles',
        remojo: true,
      },
      cena: cena({
        nombre: 'Quinoa con pollo deshebrado, frijoles y ensalada',
        descripcion: 'Bowl: quinoa, el pollo de la comida deshebrado, frijoles negros y ensalada. Aliñar con limón y aceite de oliva.',
        grano: 'Quinoa',
        proteinaTxt: 'Pollo + frijoles (de la comida)',
        proteina: 'pollo',
        apartar: 'Hornear el doble de pollo: apartar 4 piezas y 1 taza de frijoles para la cena',
      }),
    },
    Martes: {
      comida: {
        nombre: 'Albóndigas de lentejas en salsa de jitomate con arroz y ejotes',
        descripcion: 'Albóndigas de lentejas (no se ven las lentejas) en salsa suave de jitomate. Arroz blanco y ejotes al vapor.',
        pasos: [
          'Cocer las lentejas remojadas en agua sin sal 20–25 min, hasta que estén muy suaves. Escurrir MUY bien',
          'Licuar o machacar las lentejas con ½ cebolla, 1 diente de ajo, 1 zanahoria rallada, perejil y 1 taza de pan molido, hasta tener una masa que se pueda formar (si está aguada, más pan molido)',
          'Formar bolitas del tamaño de una nuez (el doble: la mitad es para la cena)',
          'Hornear en charola con papel y un poco de aceite a 200 °C 20 min, voltear a la mitad',
          'Salsa (es salsa italiana, NO salsa mexicana): sofreír ½ cebolla picada en aceite de oliva 5 min, agregar 1 botella de passata (puré de jitomate italiano) y hojas de albahaca, cocinar 15 min a fuego bajo. Sin chile, sin comino',
          'Meter las albóndigas en la salsa y dejar 5 min a fuego bajo',
        ],
        plato: { carbo: 'Arroz', proteina: 'Lentejas', verdura: 'Ejotes, jitomate' },
        proteina: 'legumbres',
        legumbre: 'lentejas',
        remojo: true,
        receta: { fuente: 'Cucina Botanica', nombre: 'Polpette di lenticchie al sugo', link: 'https://www.cucinabotanica.com/ricette/polpette-di-lenticchie-al-sugo/' },
      },
      cena: cena({
        nombre: 'Farro con albóndigas de lentejas y calabacitas salteadas',
        descripcion: 'Farro con las albóndigas de lentejas de la comida en su salsa, y calabacitas salteadas con ajo.',
        grano: 'Farro',
        proteinaTxt: 'Albóndigas de lentejas (de la comida)',
        verdura: 'Calabacitas salteadas',
        proteina: 'legumbres',
        legumbre: 'lentejas',
        ensalada: false,
        apartar: 'Hacer el doble de albóndigas: apartar la mitad con un poco de salsa para la cena',
        extraPrep: ['Saltear 4 calabacitas en medias lunas con ajo y guardar en un tóper (se calientan en la noche)'],
      }),
    },
    Miércoles: {
      comida: {
        nombre: 'Milanesa de pollo con arroz con chícharos y ensalada',
        descripcion: 'Milanesa de pollo empanizada (al horno o con poca grasa), arroz con chícharos y ensalada de jitomate, pepino y zanahoria. Pan.',
        plato: { carbo: 'Arroz, pan', proteina: 'Pollo', verdura: 'Chícharos, jitomate, pepino, zanahoria' },
        proteina: 'pollo',
      },
      cena: cena({
        nombre: 'Cuscús con tiras de milanesa y ensalada',
        descripcion: 'Cuscús (se hace en 5 minutos con agua caliente) con la milanesa de la comida en tiras y ensalada.',
        grano: 'Cuscús',
        proteinaTxt: 'Milanesa de pollo (de la comida)',
        proteina: 'pollo',
        apartar: 'Hacer el doble de milanesas: apartar 4 para la cena',
      }),
    },
    Jueves: {
      comida: {
        nombre: 'Picadillo de res con papa, zanahoria y chícharos, arroz y tortillas',
        descripcion: 'Carne molida de res guisada con jitomate, papa, zanahoria y chícharos en cubitos. Arroz blanco y tortillas.',
        plato: { carbo: 'Arroz, papa, tortillas', proteina: 'Res', verdura: 'Zanahoria, chícharos, jitomate' },
        proteina: 'res',
      },
      cena: cena({
        nombre: 'Cebada con picadillo y ensalada',
        descripcion: 'Cebada perla con el picadillo de la comida y ensalada.',
        grano: 'Cebada perla',
        proteinaTxt: 'Picadillo de res (de la comida)',
        proteina: 'res',
        apartar: 'Hacer el doble de picadillo: apartar la mitad para la cena',
      }),
    },
    Viernes: {
      comida: {
        nombre: 'Pimientos rellenos de arroz, frijoles negros y queso, con ensalada de nopales',
        descripcion: 'Pimientos rellenos de arroz, frijoles negros machacados y queso oaxaca, gratinados al horno. Ensalada de nopales con jitomate y cebolla.',
        pasos: [
          'Cortar los pimientos a la mitad a lo largo y quitar semillas',
          'Mezclar 2 tazas de arroz cocido, 2 tazas de frijoles negros machacados y la mitad del queso oaxaca deshebrado',
          'Rellenar los pimientos y poner el resto del queso encima',
          'Hornear a 200 °C 25 min, hasta que el pimiento esté suave y el queso dorado',
        ],
        plato: { carbo: 'Arroz', proteina: 'Frijoles negros + queso', verdura: 'Pimiento, nopales, jitomate' },
        proteina: 'legumbres',
        legumbre: 'frijoles',
        remojo: true,
      },
      cena: {
        nombre: 'Viernes especial: salmón glaseado con naranja y jengibre, arroz jazmín, brócoli y almendras',
        descripcion: 'Salmón al horno glaseado con jugo de naranja, jengibre y ajo, arroz jazmín, brócoli salteado y almendras fileteadas tostadas. Lo cocinamos en familia. (Pescado de la semana)',
        pasos: [
          'Glaseado: jugo de 3 naranjas, 1 cucharadita de jengibre rallado y 1 ajo rallado en una sartén; hervir a fuego medio 8–10 min hasta que espese como jarabe (si no espesa: ½ cucharadita de maicena disuelta en agua)',
          'Salmón en charola con papel, barnizar con la mitad del glaseado, hornear a 200 °C 12–15 min; a la mitad barnizar otra vez',
          'Arroz jazmín: 2 tazas enjuagadas + 3 tazas de agua, tapado a fuego bajo 12 min, reposar 5 min',
          'Brócoli en floretes salteado 5 min con aceite de oliva y ajo',
          'Tostar en seco 2 puños de almendras fileteadas 2 min y espolvorear encima',
        ],
        plato: { carbo: 'Arroz jazmín', proteina: 'Salmón', verdura: 'Brócoli, cebollín' },
        proteina: 'pescado',
        especial: true,
        prep: [
          'Revisar que el salmón esté descongelado y sin espinas',
          'Lavar el brócoli y cortarlo en floretes',
        ],
        franci: 'Su pedacito sin glaseado y sin espinas',
      },
    },
  },

  2: {
    Lunes: {
      comida: {
        nombre: 'Hamburguesitas de lentejas y zanahoria con puré de papa y brócoli',
        descripcion: 'Hamburguesitas de lentejas con zanahoria rallada y avena (no se ven las lentejas), al horno o a la plancha. Puré de papa y brócoli al vapor.',
        pasos: [
          'Cocer las lentejas remojadas en agua sin sal 20–25 min, hasta que estén muy suaves. Escurrir MUY bien',
          'Machacar con el machacador de papas junto con 2 zanahorias ralladas, ½ cebolla picada muy fina, 1 taza de avena, una pizca de comino y perejil picado',
          'Si la masa está aguada, agregar más avena o pan molido hasta que se pueda formar con las manos',
          'Formar hamburguesitas planas del tamaño de la palma (hacer el doble: la mitad es para la cena)',
          'Cocinar en sartén con poquito aceite 4 min por lado hasta que doren, o al horno a 200 °C 20 min volteando a la mitad',
        ],
        plato: { carbo: 'Puré de papa', proteina: 'Lentejas', verdura: 'Brócoli, zanahoria' },
        proteina: 'legumbres',
        legumbre: 'lentejas',
        remojo: true,
      },
      cena: cena({
        nombre: 'Quinoa con hamburguesitas de lentejas y ensalada',
        descripcion: 'Quinoa con las hamburguesitas de la comida y ensalada.',
        grano: 'Quinoa',
        proteinaTxt: 'Hamburguesitas de lentejas (de la comida)',
        proteina: 'legumbres',
        legumbre: 'lentejas',
        apartar: 'Hacer el doble de hamburguesitas: apartar la mitad para la cena',
      }),
    },
    Martes: {
      comida: {
        nombre: 'Tacos de pollo deshebrado con frijoles de olla',
        descripcion: 'Pollo cocido y deshebrado, en tacos con lechuga, jitomate y aguacate. Frijoles negros de olla. Todo lo cocina Yola.',
        plato: { carbo: 'Tortillas', proteina: 'Pollo + frijoles negros', verdura: 'Lechuga, jitomate, aguacate' },
        proteina: 'pollo',
        legumbre: 'frijoles',
        remojo: true,
      },
      cena: cena({
        nombre: 'Arroz integral con pollo deshebrado, frijoles y ensalada',
        descripcion: 'Bowl: arroz integral, el pollo deshebrado y los frijoles de la comida, aguacate y ensalada.',
        grano: 'Arroz integral',
        proteinaTxt: 'Pollo + frijoles (de la comida)',
        proteina: 'pollo',
        apartar: 'Cocer el doble de pollo: apartar 2 tazas de pollo deshebrado SIN salsa y 1 taza de frijoles para la cena',
      }),
    },
    Miércoles: {
      comida: {
        nombre: 'Tortitas de arroz y frijoles negros con calabacitas y elote',
        descripcion: 'Tortitas (hamburguesitas) de arroz y frijoles negros al horno, con calabacitas y elote salteados. Tortillas.',
        pasos: [
          'Machacar 3 tazas de frijoles negros cocidos y MUY escurridos con 2 tazas de arroz cocido',
          'Agregar ½ cebolla picada muy fina, una pizca de comino, cilantro picado y 3 cucharadas de pan molido, hasta que se pueda formar con las manos',
          'Formar tortitas planas (el doble: la mitad es para la cena)',
          'Hornear en charola con papel y poquito aceite a 200 °C 25 min, voltear a la mitad',
          'Saltear calabacitas en cubitos y granos de elote con poquito aceite y ajo 8 min',
        ],
        plato: { carbo: 'Arroz, tortillas', proteina: 'Frijoles negros', verdura: 'Calabacitas, elote' },
        proteina: 'legumbres',
        legumbre: 'frijoles',
        remojo: true,
        receta: { fuente: 'Cucina Botanica', nombre: 'Burger di riso e fagioli neri', link: 'https://www.cucinabotanica.com/ricette/burger-di-riso-e-fagioli-neri-vegan-e-senza-glutine/' },
      },
      cena: cena({
        nombre: 'Farro con tortitas de frijol y ensalada',
        descripcion: 'Farro con las tortitas de frijol de la comida y ensalada.',
        grano: 'Farro',
        proteinaTxt: 'Tortitas de frijol (de la comida)',
        proteina: 'legumbres',
        legumbre: 'frijoles',
        apartar: 'Hacer el doble de tortitas: apartar la mitad para la cena',
      }),
    },
    Jueves: {
      comida: {
        nombre: 'Bistec en salsa de jitomate con papas y calabacitas',
        descripcion: 'Bistec de res en salsa de jitomate con papas y calabacitas. Arroz y tortillas.',
        plato: { carbo: 'Arroz, papa', proteina: 'Res', verdura: 'Calabacitas, jitomate' },
        proteina: 'res',
      },
      cena: cena({
        nombre: 'Cuscús con tiras de bistec y verduras salteadas',
        descripcion: 'Cuscús con el bistec de la comida en tiras y pimiento y calabacita salteados.',
        grano: 'Cuscús',
        proteinaTxt: 'Bistec de res (de la comida)',
        verdura: 'Pimiento, calabacita',
        proteina: 'res',
        ensalada: false,
        apartar: 'Cocinar el doble de bistec: apartar la mitad (un pedazo sin salsa para Adri)',
        extraPrep: ['Saltear 1 pimiento y 2 calabacitas en tiras y guardar en un tóper'],
      }),
    },
    Viernes: {
      comida: {
        nombre: 'Pollo en salsa verde con calabacitas y papas',
        descripcion: 'Piezas de pollo en salsa de tomate verde con calabacitas y papas. Arroz y tortillas.',
        plato: { carbo: 'Arroz, papa, tortillas', proteina: 'Pollo', verdura: 'Calabacitas, tomate verde' },
        proteina: 'pollo',
        paraAdri: POLLO_SIN_SALSA,
      },
      cena: {
        nombre: 'Viernes especial: tacos de salmón a la plancha con col morada, aguacate y salsa de yogurt',
        descripcion: 'Salmón a la plancha con limón y comino, desmenuzado en tortillas de maíz, con col morada y zanahoria en juliana, aguacate y salsa de yogurt con limón y cilantro. Lo armamos en la mesa. (Pescado de la semana)',
        pasos: [
          'Salsa: 1 taza de yogurt natural, jugo de 1 limón, cilantro picado y una pizca de sal',
          'Salmón con limón, comino y aceite de oliva; a la plancha 4 min por lado y desmenuzar con un tenedor (sin espinas)',
          'Col morada y zanahoria en juliana muy fina con limón',
          'Calentar tortillas y armar en la mesa: salmón, col, aguacate, salsa de yogurt',
        ],
        plato: { carbo: 'Tortillas', proteina: 'Salmón', verdura: 'Col morada, zanahoria, aguacate' },
        proteina: 'pescado',
        especial: true,
        prep: [
          'Revisar que el salmón esté descongelado y sin espinas',
          'Cortar la col morada y la zanahoria en juliana fina, guardar en un tóper',
        ],
        franci: 'Salmón desmenuzado sin espinas con aguacate',
      },
    },
  },

  // Semana 3 ajustada al súper del 8 de diciembre (sin jitomate: ensalada de pepino, zanahoria y lechuga)
  3: {
    Lunes: {
      comida: {
        nombre: 'Caldo de chambarete con verduras y arroz',
        descripcion: 'Caldo de chambarete de res con zanahoria, calabacita, papa y elote. Arroz y tortillas.',
        plato: { carbo: 'Arroz, papa, elote', proteina: 'Res', verdura: 'Zanahoria, calabacita' },
        proteina: 'res',
      },
      cena: cena({
        nombre: 'Farro con chambarete deshebrado y ensalada',
        descripcion: 'Farro con la carne del caldo deshebrada y ensalada.',
        grano: 'Farro',
        proteinaTxt: 'Chambarete (de la comida)',
        proteina: 'res',
        apartar: 'Apartar la mitad de la carne del caldo, deshebrada, para la cena',
      }),
    },
    Martes: {
      comida: {
        nombre: 'Tortitas de espinacas y queso con arroz y frijoles de olla',
        descripcion: 'Tortitas de espinacas con queso, en caldillo suave. Arroz blanco y frijoles negros de olla.',
        plato: { carbo: 'Arroz', proteina: 'Queso + frijoles negros', verdura: 'Espinacas' },
        proteina: 'queso',
        legumbre: 'frijoles',
      },
      cena: cena({
        nombre: 'Quinoa con tortitas de espinacas, frijoles y ensalada',
        descripcion: 'Quinoa con las tortitas de espinacas y los frijoles de la comida, y ensalada de pepino, zanahoria y lechuga.',
        grano: 'Quinoa',
        proteinaTxt: 'Tortitas + frijoles (de la comida)',
        verdura: 'Pepino, zanahoria, lechuga',
        proteina: 'legumbres',
        legumbre: 'frijoles',
        ensalada: false,
        apartar: 'Hacer el doble de tortitas: apartar la mitad y 1 taza de frijoles para la cena',
        extraPrep: ['Ensalada: pepino en medias lunas finas, zanahoria en tiras con el pelador y lechuga lavada. En un tóper en el refri, sin aliñar'],
      }),
    },
    Miércoles: {
      comida: {
        nombre: 'Hamburguesitas de lentejas y zanahoria con arroz y brócoli',
        descripcion: 'Hamburguesitas de lentejas con zanahoria rallada, cebolla y avena (no se ven las lentejas), a la plancha. Arroz blanco y brócoli al vapor.',
        pasos: [
          'Cocer las lentejas remojadas en agua sin sal 20–25 min, hasta que estén muy suaves. Escurrir MUY bien',
          'Machacar con el machacador de papas junto con 2 zanahorias ralladas, ½ cebolla picada muy fina, 1 taza de avena, una pizca de comino y perejil picado',
          'Si la masa está aguada, agregar más avena o pan molido hasta que se pueda formar con las manos',
          'Formar hamburguesitas planas del tamaño de la palma (hacer el doble: la mitad es para la cena)',
          'Cocinar en sartén con poquito aceite 4 min por lado hasta que doren, o al horno a 200 °C 20 min volteando a la mitad',
        ],
        plato: { carbo: 'Arroz', proteina: 'Lentejas', verdura: 'Brócoli, zanahoria' },
        proteina: 'legumbres',
        legumbre: 'lentejas',
        remojo: true,
      },
      cena: cena({
        nombre: 'Farro con hamburguesitas de lentejas y ensalada de pepino',
        descripcion: 'Farro con las hamburguesitas de la comida y ensalada de pepino, zanahoria y lechuga.',
        grano: 'Farro',
        proteinaTxt: 'Hamburguesitas de lentejas (de la comida)',
        verdura: 'Pepino, zanahoria, lechuga',
        proteina: 'legumbres',
        legumbre: 'lentejas',
        ensalada: false,
        apartar: 'Hacer el doble de hamburguesitas: apartar la mitad para la cena',
        extraPrep: ['Ensalada: pepino en medias lunas finas, zanahoria en tiras con el pelador y lechuga lavada. En un tóper en el refri, sin aliñar'],
      }),
    },
    Jueves: {
      comida: {
        nombre: 'Frijoles refritos con queso panela asado, nopales y arroz verde',
        descripcion: 'Frijoles negros refritos, queso panela a la plancha, nopales asados y arroz verde (licuado con espinaca). Tortillas.',
        plato: { carbo: 'Arroz, tortillas', proteina: 'Frijoles negros + panela', verdura: 'Nopales, espinaca' },
        proteina: 'legumbres',
        legumbre: 'frijoles',
        remojo: true,
      },
      cena: cena({
        nombre: 'Quinoa con frijoles, panela y verduras salteadas',
        descripcion: 'Quinoa con los frijoles y el panela de la comida, y calabacita, pimiento y berenjena salteados.',
        grano: 'Quinoa',
        proteinaTxt: 'Frijoles + panela (de la comida)',
        verdura: 'Calabacita, pimiento, berenjena',
        proteina: 'legumbres',
        legumbre: 'frijoles',
        ensalada: false,
        apartar: 'Apartar 2 tazas de frijoles y medio queso panela para la cena',
        extraPrep: ['Saltear 1 calabacita, 1 pimiento y media berenjena en cubitos y guardar en un tóper'],
      }),
    },
    Viernes: {
      comida: {
        nombre: 'Berenjena y calabacita gratinadas con ragù de lentejas y arroz',
        descripcion: 'Capas de berenjena y calabacita al horno con ragù de lentejas (lentejas con passata, zanahoria y apio, no se ven) y queso oaxaca gratinado. Arroz blanco.',
        pasos: [
          'Ragù (salsa italiana): picar MUY fino 1 cebolla, 1 zanahoria y 1 rama de apio. Sofreír en aceite de oliva 10 min a fuego bajo',
          'Agregar las lentejas cocidas y 1 botella de passata (puré de jitomate italiano). Cocinar 20 min a fuego bajo. Pasar un poco la licuadora de mano para que NO se vean las lentejas. Sin chile, sin comino',
          'Rebanar las berenjenas y calabacitas a lo largo (medio centímetro), barnizar con aceite y hornear a 200 °C 15 min',
          'En un refractario: capa de ragù, capa de verduras, queso oaxaca deshebrado. Repetir y terminar con ragù y queso',
          'Hornear a 200 °C 20 min hasta que el queso gratine. Servir con arroz blanco',
        ],
        plato: { carbo: 'Arroz', proteina: 'Lentejas + queso', verdura: 'Berenjena, calabacita, zanahoria' },
        proteina: 'legumbres',
        legumbre: 'lentejas',
        remojo: true,
      },
      cena: {
        nombre: 'Viernes especial: salmón en costra de albahaca y romero con papas al horno y calabacitas',
        descripcion: 'Salmón al horno con costra de pan molido, albahaca, romero, limón y aceite de oliva. Papas al romero y calabacitas al horno. Lo cocinamos en familia. (Pescado de la semana)',
        pasos: [
          'Papas en gajos con aceite de oliva y romero, al horno a 200 °C 35–40 min (meterlas primero)',
          'Costra: picar 1 manojo de albahaca, 1 rama de romero, ralladura de 1 limón, 1 ajo, ½ taza de pan molido y 3 cucharadas de aceite de oliva',
          'Salmón en charola, cubrir arriba con la costra apretando con los dedos',
          'Los últimos 15 min: meter el salmón y las calabacitas en rodajas con aceite al horno junto a las papas',
        ],
        plato: { carbo: 'Papas', proteina: 'Salmón', verdura: 'Calabacitas' },
        proteina: 'pescado',
        especial: true,
        prep: [
          'Revisar que el salmón esté descongelado y sin espinas',
          'Lavar y cortar en gajos 6 papas, guardar en agua en el refri',
          'Lavar la albahaca y el romero',
        ],
        franci: 'Revisar bien las espinas del salmón',
      },
    },
  },
}

export const DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes']
