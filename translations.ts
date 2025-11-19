import { Language } from './types';

export const translations = {
  eu: {
    nav: {
      home: 'Hasiera',
      intro: 'Sarrera',
      layers: 'Geruzak (3D)',
      composition: 'Konposizioa',
      experiments: 'Esperimentuak',
      pollution: 'Kutsadura',
      eval: 'Ebaluazioa',
      project: 'Atmosfera 3D Proiektua ©'
    },
    home: {
      badge: '1. DBH - Natur Zientziak',
      title_line1: 'LURRAREN',
      title_line2: 'ATMOSFERA',
      subtitle: 'Ongi etorri zure laborategi birtualera. Ikertu zerua, egin esperimentuak eta ulertu nola funtzionatzen duen gure planetako ezkutu ikusezinak.',
      start_btn: '3D Simulazioa Hasi',
      cards: {
        intro: 'Sarrera',
        comp: 'Konposizioa',
        lab: 'Laborategia',
        pol: 'Kutsadura'
      }
    },
    intro: {
      title: 'Zer da Atmosfera?',
      subtitle: 'Gizakiek betidanik begiratu diote zeruari. Metereologia da hori ikertzen duen zientzia.',
      cards: {
        atmos: {
          title: 'Atmosfera',
          text: 'Lurra (eta beste argizagi batzuk) inguratzen duen <strong>gas-geruza</strong> da. Grabitatearen indarrak mantentzen du Lurraren inguruan.'
        },
        air: {
          title: 'Airea',
          text: 'Atmosfera osatzen duten <strong>gasen nahastea</strong> da. Ez da gas bakarra, askoren batuketa baizik (Nitrogenoa, Oxigenoa...).'
        }
      },
      history: {
        title: 'Lurraren Historia eta Atmosfera',
        items: [
          { title: 'Atmosfera Primitiboa', time: 'Duela 4.500 milioi urte', desc: 'Hasieran, atmosfera oso ezberdina zen. Sumendiek botatako gasez osatuta zegoen: Ur-lurruna, CO₂, Nitrogenoa eta Sufrea. EZ zegoen Oxigenorik!' },
          { title: 'Aldaketa Handia', time: 'Duela 2.500 milioi urte', desc: 'Ozeanoetan lehenengo bakterio eta algak agertu ziren. Fotosintesia egiten hasi ziren: CO₂ hartu eta Oxigenoa (O₂) askatu zuten.' },
          { title: 'Gaur Egungo Atmosfera', time: 'Gaur Egun', desc: 'Milioika urtetan zehar, oxigenoa pilatu egin zen. Horrek Ozono geruza sortu zuen eta bizitza uretatik lur lehorrera pasatzea ahalbidetu zuen.' }
        ]
      },
      functions: {
        title: 'Atmosferaren Funtzioak',
        items: [
          { title: 'Babesa', desc: 'Eguzkiaren izpi ultramore kaltegarriak iragazten ditu (Ozono geruza) eta meteoritoetatik babesten gaitu.' },
          { title: 'Tenperatura', desc: 'Berotegi-efektu naturalari esker, Lurraren tenperatura egokia mantentzen du bizitzarako (15ºC batez beste).' },
          { title: 'Gasak', desc: 'Bizidunok behar ditugun gasak ditu: O₂ arnasketarako eta CO₂ fotosintesia egiteko.' }
        ]
      }
    },
    layers: {
      page_title: 'Atmosferaren Geruzak',
      page_desc: 'Erabili sagua edo behatza Lurrari bira emateko. Klikatu beheko botoietan geruza bakoitza aztertzeko.',
      simulation: 'SIMULAZIOA',
      controls: 'Arrastatu biratzeko • Gurpila zooma egiteko',
      data: {
        lurra: { title: "Lurra", height: "Azalera", desc: "Gure etxea. Atmosferarik gabe, hemen tenperatura -18ºC-koa izango litzateke batez beste. Atmosferak manta baten moduan funtzionatzen du.", fact: "Lurraren %70 ura da, horregatik ikusten dugu urdin espaziotik.", camDist: 16 },
        troposfera: { title: "Troposfera", height: "0 - 12 km", desc: "Hemen gertatzen da gure bizitza. Eguraldia (euria, elurra), hodeiak eta mendiak geruza honetan daude.", fact: "Everest mendia (8.848m) ia geruza honen amaieraraino iristen da! Hegazkin komertzialek hemen egiten dute hegan.", camDist: 18 },
        estratosfera: { title: "Estratosfera", height: "12 - 50 km", desc: "Oso geruza egonkorra da. Hemen dago **Ozono Geruza** famatua, Eguzkiaren izpi arriskutsuetatik babesten gaituena.", fact: "Hemen ez dago ia hodeirik. Globo meteorologikoak altuera honetaraino iristen dira datuak biltzeko.", camDist: 22 },
        mesosfera: { title: "Mesosfera", height: "50 - 80 km", desc: "Geruzarik hotzena da (-90ºC). Espaziotik datozen harriak hemen sutan jartzen dira.", fact: "Gauean ikusten dituzun 'izar iheskorrak' ez dira izarrak! Harri txikiak dira geruza honetan desegiten.", camDist: 28 },
        termosfera: { title: "Termosfera", height: "80 - 700 km", desc: "Tenperatura oso altua da hemen. Espazio-ontziak eta satelite batzuk hemen orbitatzen dute.", fact: "Aurora Boreal zoragarriak geruza honetan sortzen dira eguzki-haizearen eraginez.", camDist: 35 },
        exosfera: { title: "Exosfera", height: "> 700 km", desc: "Atmosferaren azken muga. Hemen aire-partikulak oso gutxi dira eta espaziora ihes egiten dute.", fact: "Satelite artifizial gehienak hemen daude, Lurraren inguruan biraka etengabe.", camDist: 50 }
      }
    },
    comp: {
      title: 'Airearen Konposizioa',
      subtitle: 'Zer arnasten dugu benetan? Ez da oxigenoa bakarrik!',
      chart_label: 'AIREA',
      gases: [
        { name: 'Nitrogenoa (N₂)', desc: 'Gas ugariena. Ez da erreakzionatzen.' },
        { name: 'Oxigenoa (O₂)', desc: 'Bizitzarako ezinbestekoa. Errekuntzan parte hartzen du.' },
        { name: 'Argona', desc: 'Gas noblea, oso egonkorra.' },
        { name: 'Besteak', desc: 'CO₂, ur-lurruna, ozonoa...' }
      ],
      warning_title: 'Hausnarketarako',
      warning_text: 'Atmosferan gero eta <strong>Karbono Dioxido (CO₂)</strong> gehiago dago giza jardueren ondorioz. Gasa hau oso gutxi den arren (%0.04), sekulako eragina du planetaren tenperaturan. Hori da <strong>Klima Aldaketaren</strong> eragile nagusia.'
    },
    exp: {
      title: 'Aireak Presioa Egiten Du',
      subtitle: 'Aireak pisua dauka. Zenbat eta aire gehiago izan gainean, pisu handiagoa. Hori da <strong>Presio Atmosferikoa</strong>. Egin ditzagun hiru saiakuntza sinple hori ikusteko.',
      session: 'Saioa',
      materials: 'Beharrezko Materiala',
      procedure: 'Prozedura',
      btn_show: 'Ikusi Zer Gertatu Den',
      explanation: 'Azalpena',
      items: [
        {
          title: "Karta Indartsua",
          materials: ["Edalontzi bat", "Karta edo kartulina zati bat", "Palankana (segurtasunerako)", "Ura"],
          procedure: ["Bete urez ertzeraino edalontzia.", "Jarri karta edalontziaren ahoa erabat estaliz.", "Eman buelta edalontziari, eskua kartan duzula.", "Poliki-poliki askatu eskua."],
          explanation: "Aireak presioa egiten du norabide guztietan, baita gorantz ere! Kanpoko airearen presioa (kartaren azpian) handiagoa da edalontzi barruko uraren pisua baino."
        },
        {
          title: "Jausten ez den ura",
          materials: ["Plastikozko botila txiki bat", "Kirtendun orratza", "Ura"],
          procedure: ["Egin zulo txiki bat botilaren behealdean orratzarekin.", "Bete botila urez (ura aterako da).", "Jarri tapoia eta estuki itxi. Zer gertatzen da?", "Orain ireki tapoia apur bat."],
          explanation: "Tapoia itxita dagoenean, airea ezin da goitik sartu ura bultzatzeko. Kanpoko presioak zuloetan ura barruan mantentzen du. Irekitzean, airea sartu eta ura bultzatzen du."
        },
        {
          title: "Ura botilan gora",
          materials: ["Kandela", "Plater sakona", "Ura", "Kristalezko botila zabala"],
          procedure: ["Piztu kandela plateraren erdian, urez inguratuta.", "Estali kandela botilarekin.", "Behatu sugarra itzaltzen denean zer gertatzen den urarekin."],
          explanation: "Kandelak oxigenoa kontsumitu eta airea berotu du. Itzaltzean, airea hoztu eta uzkurtu egiten da, presioa jaitsiz. Kanpoko presio atmosferikoak ura barrura bultzatzen du lekua betetzeko."
        }
      ]
    },
    pol: {
      title: 'Atmosferaren Kutsadura',
      subtitle: 'Giza jarduerek atmosferaren oreka naturala apurtzen dute.',
      problems: [
        { title: 'Ozono Geruzaren Suntsiketa', desc: 'CFC gasen ondorioz, Lurra babesten duen ozono geruza mehetzen ari da, izpi ultramore kaltegarriak sartzen utziz.' },
        { title: 'Berotegi Efektua', desc: 'CO₂ gehiegik beroa "harrapatzen" du atmosferan. Horrek planetaren tenperatura igotzen du (Aldaketa Klimatikoa).' },
        { title: 'Euri Azidoa', desc: 'Fabriketako sufrea eta nitrogenoa urarekin nahastean azido bihurtzen dira, basoak eta eraikinak kaltetuz euria egitean.' }
      ],
      project: {
        title: '5. Jarduera: Taldeko Aurkezpena',
        subtitle: '3 edo 4 ikasleko taldeetan',
        points_title: 'Landu beharreko puntuak:',
        points: [
          'Atmosferaren definizioa, jatorria eta konposizioa (Hasierakoa vs Oraina).',
          'Aukeratutako kutsadura-arazoa azaldu.',
          'Kausak: Zerk sortzen du?',
          'Ondorioak: Zer eragin ditu?',
          'Irtenbideak: Zer egin dezakegu?'
        ],
        criteria_title: 'Ebaluazio Irizpideak',
        criteria: [
          'Azala: Izenburua, Taldea, Izen-abizenak.',
          'Kontzeptu argiak eta laburrak.',
          'Diapositibetan testu gutxi eta garbia.',
          'Irudi esanguratsuak eta lagungarriak.'
        ]
      }
    },
    eval: {
      title: 'Autoebaluazioa',
      subtitle: 'Zer moduz joan da unitatea? Egiaztatu zure ezagutzak.',
      success: 'Zorionak! Unitatea guztiz menperatzen duzu! 🏆',
      pending: 'Jarraitu puntuak betetzen!',
      items: [
        { category: "Txostena", text: "Epean entregatu dut." },
        { category: "Txostena", text: "Jarduera guztiak egin ditut." },
        { category: "Txostena", text: "Ordena eta txukuntasuna mantendu dut." },
        { category: "Txostena", text: "Egindako jardueren zuzenketak egin ditut." },
        { category: "Txostena", text: "Letra, ortografia eta hizkuntza zaindu ditut." },
        { category: "Badakit...?", text: "Atmosfera definitzen eta historian zehar aldaketak azaltzen." },
        { category: "Badakit...?", text: "Airea gas-nahaste bat dela eta gas nagusiak zein diren." },
        { category: "Badakit...?", text: "Atmosferaren 3 funtzio nagusiak aipatzen." },
        { category: "Badakit...?", text: "Zer den presio atmosferikoa eta nola aldatzen den." },
        { category: "Badakit...?", text: "Kutsadura arazo nagusiak zerrendatzen eta azaltzen." },
        { category: "Badakit...?", text: "Aldaketa klimatikoa zer den azaltzen." },
        { category: "Badakit...?", text: "Arazoei aurre egiteko neurriak proposatzen." }
      ]
    }
  },
  es: {
    nav: {
      home: 'Inicio',
      intro: 'Introducción',
      layers: 'Capas (3D)',
      composition: 'Composición',
      experiments: 'Experimentos',
      pollution: 'Contaminación',
      eval: 'Evaluación',
      project: 'Proyecto Atmósfera 3D ©'
    },
    home: {
      badge: '1º ESO - Ciencias Naturales',
      title_line1: 'ATMÓSFERA',
      title_line2: 'TERRESTRE',
      subtitle: 'Bienvenido a tu laboratorio virtual. Investiga el cielo, realiza experimentos y comprende cómo funciona el escudo invisible de nuestro planeta.',
      start_btn: 'Iniciar Simulación 3D',
      cards: {
        intro: 'Introducción',
        comp: 'Composición',
        lab: 'Laboratorio',
        pol: 'Contaminación'
      }
    },
    intro: {
      title: '¿Qué es la Atmósfera?',
      subtitle: 'Los humanos siempre han mirado al cielo. La meteorología es la ciencia que lo estudia.',
      cards: {
        atmos: {
          title: 'Atmósfera',
          text: 'Es la <strong>capa de gas</strong> que rodea la Tierra (y otros cuerpos celestes). La fuerza de la gravedad la mantiene alrededor de la Tierra.'
        },
        air: {
          title: 'Aire',
          text: 'Es la <strong>mezcla de gases</strong> que compone la atmósfera. No es un solo gas, sino la suma de muchos (Nitrógeno, Oxígeno...).'
        }
      },
      history: {
        title: 'Historia de la Tierra y la Atmósfera',
        items: [
          { title: 'Atmósfera Primitiva', time: 'Hace 4.500 millones de años', desc: 'Al principio, la atmósfera era muy diferente. Estaba formada por gases volcánicos: Vapor de agua, CO₂, Nitrógeno y Azufre. ¡NO había Oxígeno!' },
          { title: 'El Gran Cambio', time: 'Hace 2.500 millones de años', desc: 'Aparecieron las primeras bacterias y algas en los océanos. Empezaron a hacer la fotosíntesis: tomaron CO₂ y liberaron Oxígeno (O₂).' },
          { title: 'Atmósfera Actual', time: 'Hoy en día', desc: 'A lo largo de millones de años, el oxígeno se acumuló. Esto creó la capa de Ozono y permitió que la vida pasara del agua a la tierra firme.' }
        ]
      },
      functions: {
        title: 'Funciones de la Atmósfera',
        items: [
          { title: 'Protección', desc: 'Filtra los rayos ultravioleta dañinos del Sol (Capa de Ozono) y nos protege de los meteoritos.' },
          { title: 'Temperatura', desc: 'Gracias al efecto invernadero natural, mantiene la temperatura de la Tierra adecuada para la vida (15ºC de media).' },
          { title: 'Gases', desc: 'Contiene los gases que necesitamos los seres vivos: O₂ para la respiración y CO₂ para la fotosíntesis.' }
        ]
      }
    },
    layers: {
      page_title: 'Capas de la Atmósfera',
      page_desc: 'Usa el ratón o el dedo para girar la Tierra. Haz clic en los botones de abajo para explorar cada capa.',
      simulation: 'SIMULACIÓN',
      controls: 'Arrastra para girar • Rueda para zoom',
      data: {
        lurra: { title: "Tierra", height: "Superficie", desc: "Nuestro hogar. Sin atmósfera, la temperatura media aquí sería de -18ºC. La atmósfera funciona como una manta.", fact: "El 70% de la Tierra es agua, por eso se ve azul desde el espacio.", camDist: 16 },
        troposfera: { title: "Troposfera", height: "0 - 12 km", desc: "Aquí ocurre nuestra vida. El clima (lluvia, nieve), las nubes y las montañas están en esta capa.", fact: "¡El Monte Everest (8.848m) llega casi al final de esta capa! Los aviones comerciales vuelan aquí.", camDist: 18 },
        estratosfera: { title: "Estratosfera", height: "12 - 50 km", desc: "Es una capa muy estable. Aquí está la famosa **Capa de Ozono**, que nos protege de los rayos peligrosos del Sol.", fact: "Aquí casi no hay nubes. Los globos meteorológicos llegan hasta esta altura para recoger datos.", camDist: 22 },
        mesosfera: { title: "Mesosfera", height: "50 - 80 km", desc: "Es la capa más fría (-90ºC). Las rocas que vienen del espacio se incendian aquí.", fact: "¡Las 'estrellas fugaces' que ves por la noche no son estrellas! Son pequeñas rocas desintegrándose en esta capa.", camDist: 28 },
        termosfera: { title: "Termosfera", height: "80 - 700 km", desc: "La temperatura es muy alta aquí. Las naves espaciales y algunos satélites orbitan aquí.", fact: "Las maravillosas Auroras Boreales se forman en esta capa por el viento solar.", camDist: 35 },
        exosfera: { title: "Exosfera", height: "> 700 km", desc: "El límite final de la atmósfera. Aquí hay muy pocas partículas de aire y escapan al espacio.", fact: "La mayoría de satélites artificiales están aquí, girando constantemente alrededor de la Tierra.", camDist: 50 }
      }
    },
    comp: {
      title: 'Composición del Aire',
      subtitle: '¿Qué respiramos realmente? ¡No es solo oxígeno!',
      chart_label: 'AIRE',
      gases: [
        { name: 'Nitrógeno (N₂)', desc: 'Gas más abundante. No reacciona fácilmente.' },
        { name: 'Oxígeno (O₂)', desc: 'Esencial para la vida. Participa en la combustión.' },
        { name: 'Argón', desc: 'Gas noble, muy estable.' },
        { name: 'Otros', desc: 'CO₂, vapor de agua, ozono...' }
      ],
      warning_title: 'Para reflexionar',
      warning_text: 'En la atmósfera hay cada vez más <strong>Dióxido de Carbono (CO₂)</strong> debido a las actividades humanas. Aunque este gas es muy poco (%0.04), tiene un impacto enorme en la temperatura del planeta. Es el principal causante del <strong>Cambio Climático</strong>.'
    },
    exp: {
      title: 'El Aire Ejerce Presión',
      subtitle: 'El aire tiene peso. Cuanto más aire hay encima, mayor es el peso. Eso es la <strong>Presión Atmosférica</strong>. Hagamos tres experimentos simples para verlo.',
      session: 'Sesión',
      materials: 'Material Necesario',
      procedure: 'Procedimiento',
      btn_show: 'Ver Qué Ha Pasado',
      explanation: 'Explicación',
      items: [
        {
          title: "La Carta Fuerte",
          materials: ["Un vaso", "Una carta o trozo de cartulina", "Un recipiente (por seguridad)", "Agua"],
          procedure: ["Llena el vaso de agua hasta el borde.", "Coloca la carta cubriendo totalmente la boca del vaso.", "Da la vuelta al vaso, sujetando la carta con la mano.", "Suelta la mano poco a poco."],
          explanation: "¡El aire ejerce presión en todas direcciones, incluso hacia arriba! La presión del aire exterior (debajo de la carta) es mayor que el peso del agua dentro del vaso."
        },
        {
          title: "El agua que no cae",
          materials: ["Una botella de plástico pequeña", "Aguja con mango", "Agua"],
          procedure: ["Haz un pequeño agujero en la base de la botella con la aguja.", "Llena la botella de agua (el agua saldrá).", "Pon el tapón y cierra fuerte. ¿Qué pasa?", "Ahora abre un poco el tapón."],
          explanation: "Cuando el tapón está cerrado, el aire no puede entrar por arriba para empujar el agua. La presión exterior mantiene el agua dentro por los agujeros. Al abrir, entra aire y empuja el agua."
        },
        {
          title: "Agua subiendo por la botella",
          materials: ["Vela", "Plato hondo", "Agua", "Botella de cristal ancha"],
          procedure: ["Enciende la vela en el centro del plato, rodeada de agua.", "Cubre la vela con la botella.", "Observa qué pasa con el agua cuando la llama se apaga."],
          explanation: "La vela ha consumido el oxígeno y calentado el aire. Al apagarse, el aire se enfría y se contrae, bajando la presión. La presión atmosférica exterior empuja el agua hacia dentro para ocupar el espacio."
        }
      ]
    },
    pol: {
      title: 'Contaminación Atmosférica',
      subtitle: 'Las actividades humanas rompen el equilibrio natural de la atmósfera.',
      problems: [
        { title: 'Destrucción Capa de Ozono', desc: 'Debido a los gases CFC, la capa de ozono que protege la Tierra se está adelgazando, dejando entrar rayos ultravioleta dañinos.' },
        { title: 'Efecto Invernadero', desc: 'El exceso de CO₂ "atrapa" el calor en la atmósfera. Esto eleva la temperatura del planeta (Cambio Climático).' },
        { title: 'Lluvia Ácida', desc: 'El azufre y nitrógeno de las fábricas se mezclan con agua y se vuelven ácido, dañando bosques y edificios al llover.' }
      ],
      project: {
        title: '5ª Actividad: Presentación en Grupo',
        subtitle: 'En grupos de 3 o 4 alumnos',
        points_title: 'Puntos a trabajar:',
        points: [
          'Definición, origen y composición de la atmósfera (Inicial vs Actual).',
          'Explicar el problema de contaminación elegido.',
          'Causas: ¿Qué lo produce?',
          'Consecuencias: ¿Qué efectos tiene?',
          'Soluciones: ¿Qué podemos hacer?'
        ],
        criteria_title: 'Criterios de Evaluación',
        criteria: [
          'Portada: Título, Grupo, Nombres.',
          'Conceptos claros y breves.',
          'Poco texto y limpio en las diapositivas.',
          'Imágenes significativas y útiles.'
        ]
      }
    },
    eval: {
      title: 'Autoevaluación',
      subtitle: '¿Qué tal ha ido la unidad? Verifica tus conocimientos.',
      success: '¡Felicidades! ¡Dominas la unidad por completo! 🏆',
      pending: '¡Sigue completando los puntos!',
      items: [
        { category: "Informe", text: "Lo he entregado a tiempo." },
        { category: "Informe", text: "He realizado todas las actividades." },
        { category: "Informe", text: "He mantenido el orden y la limpieza." },
        { category: "Informe", text: "He hecho las correcciones de las actividades." },
        { category: "Informe", text: "He cuidado la letra, ortografía y lengua." },
        { category: "¿Sé...?", text: "Definir la atmósfera y explicar sus cambios en la historia." },
        { category: "¿Sé...?", text: "Que el aire es una mezcla de gases y cuáles son los principales." },
        { category: "¿Sé...?", text: "Citar las 3 funciones principales de la atmósfera." },
        { category: "¿Sé...?", text: "Qué es la presión atmosférica y cómo cambia." },
        { category: "¿Sé...?", text: "Listar y explicar los principales problemas de contaminación." },
        { category: "¿Sé...?", text: "Explicar qué es el cambio climático." },
        { category: "¿Sé...?", text: "Proponer medidas para afrontar los problemas." }
      ]
    }
  },
  ar: {
    nav: {
      home: 'الرئيسية',
      intro: 'مقدمة',
      layers: 'الطبقات (3D)',
      composition: 'التركيب',
      experiments: 'تجارب',
      pollution: 'التلوث',
      eval: 'التقييم',
      project: 'مشروع الغلاف الجوي ثلاثي الأبعاد ©'
    },
    home: {
      badge: 'الصف الأول الإعدادي - علوم طبيعية',
      title_line1: 'الغلاف الجوي',
      title_line2: 'للأرض',
      subtitle: 'مرحبًا بك في مختبرك الافتراضي. استكشف السماء، وقم بالتجارب وافهم كيف يعمل الدرع غير المرئي لكوكبنا.',
      start_btn: 'بدء المحاكاة ثلاثية الأبعاد',
      cards: {
        intro: 'مقدمة',
        comp: 'التركيب',
        lab: 'المختبر',
        pol: 'التلوث'
      }
    },
    intro: {
      title: 'ما هو الغلاف الجوي؟',
      subtitle: 'لطالما نظر البشر إلى السماء. الأرصاد الجوية هو العلم الذي يدرس ذلك.',
      cards: {
        atmos: {
          title: 'الغلاف الجوي',
          text: 'هو <strong>طبقة الغاز</strong> التي تحيط بالأرض (والأجرام السماوية الأخرى). تحافظ قوة الجاذبية عليه حول الأرض.'
        },
        air: {
          title: 'الهواء',
          text: 'هو <strong>خليط الغازات</strong> الذي يتكون منه الغلاف الجوي. ليس غازًا واحدًا، بل مجموع الكثير (نيتروجين، أكسجين...).'
        }
      },
      history: {
        title: 'تاريخ الأرض والغلاف الجوي',
        items: [
          { title: 'الغلاف الجوي البدائي', time: 'قبل 4.5 مليار سنة', desc: 'في البداية، كان الغلاف الجوي مختلفًا جدًا. كان يتكون من غازات بركانية: بخار الماء، ثاني أكسيد الكربون، النيتروجين والكبريت. لم يكن هناك أكسجين!' },
          { title: 'التغيير الكبير', time: 'قبل 2.5 مليار سنة', desc: 'ظهرت البكتيريا والطحالب الأولى في المحيطات. بدأت في القيام بالتمثيل الضوئي: أخذت ثاني أكسيد الكربون وأطلقت الأكسجين (O₂).' },
          { title: 'الغلاف الجوي الحالي', time: 'اليوم', desc: 'على مدى ملايين السنين، تراكم الأكسجين. مما أدى إلى تكوين طبقة الأوزون وسمح للحياة بالانتقال من الماء إلى اليابسة.' }
        ]
      },
      functions: {
        title: 'وظائف الغلاف الجوي',
        items: [
          { title: 'الحماية', desc: 'يقوم بتصفية الأشعة فوق البنفسجية الضارة من الشمس (طبقة الأوزون) ويحمينا من النيازك.' },
          { title: 'درجة الحرارة', desc: 'بفضل ظاهرة الاحتباس الحراري الطبيعية، يحافظ على درجة حرارة الأرض مناسبة للحياة (متوسط 15 درجة مئوية).' },
          { title: 'الغازات', desc: 'يحتوي على الغازات التي تحتاجها الكائنات الحية: O₂ للتنفس و CO₂ للتمثيل الضوئي.' }
        ]
      }
    },
    layers: {
      page_title: 'طبقات الغلاف الجوي',
      page_desc: 'استخدم الفأرة أو إصبعك لتدوير الأرض. انقر على الأزرار أدناه لاستكشاف كل طبقة.',
      simulation: 'محاكاة',
      controls: 'اسحب للدوران • عجلة للتكبير',
      data: {
        lurra: { title: "الأرض", height: "السطح", desc: "منزلنا. بدون الغلاف الجوي، سيكون متوسط درجة الحرارة هنا -18 درجة مئوية. الغلاف الجوي يعمل كبطانية.", fact: "70% من الأرض ماء، ولهذا تبدو زرقاء من الفضاء.", camDist: 16 },
        troposfera: { title: "التروبوسفير", height: "0 - 12 كم", desc: "هنا تحدث حياتنا. الطقس (مطر، ثلج)، الغيوم والجبال توجد في هذه الطبقة.", fact: "جبل إيفرست (8.848م) يصل تقريبًا إلى نهاية هذه الطبقة! الطائرات التجارية تطير هنا.", camDist: 18 },
        estratosfera: { title: "الستراتوسفير", height: "12 - 50 كم", desc: "هي طبقة مستقرة جدًا. توجد هنا **طبقة الأوزون** الشهيرة، التي تحمينا من أشعة الشمس الخطرة.", fact: "لا توجد غيوم تقريبًا هنا. تصل بالونات الأرصاد الجوية إلى هذا الارتفاع لجمع البيانات.", camDist: 22 },
        mesosfera: { title: "الميزوسفير", height: "50 - 80 كم", desc: "هي أبرد طبقة (-90 درجة مئوية). تحترق الصخور القادمة من الفضاء هنا.", fact: "الشهب التي تراها في الليل ليست نجومًا! إنها صخور صغيرة تتفتت في هذه الطبقة.", camDist: 28 },
        termosfera: { title: "الترمسفير", height: "80 - 700 كم", desc: "درجة الحرارة مرتفعة جدًا هنا. تدور المركبات الفضائية وبعض الأقمار الصناعية هنا.", fact: "تتشكل الأضواء الشمالية الرائعة (الشفق القطبي) في هذه الطبقة بسبب الرياح الشمسية.", camDist: 35 },
        exosfera: { title: "إكسوسفير", height: "> 700 كم", desc: "الحد النهائي للغلاف الجوي. يوجد عدد قليل جدًا من جزيئات الهواء هنا وتهرب إلى الفضاء.", fact: "توجد معظم الأقمار الصناعية هنا، تدور باستمرار حول الأرض.", camDist: 50 }
      }
    },
    comp: {
      title: 'تركيب الهواء',
      subtitle: 'ماذا نتنفس حقًا؟ ليس الأكسجين فقط!',
      chart_label: 'الهواء',
      gases: [
        { name: 'نيتروجين (N₂)', desc: 'الغاز الأكثر وفرة. لا يتفاعل بسهولة.' },
        { name: 'أكسجين (O₂)', desc: 'ضروري للحياة. يشارك في الاحتراق.' },
        { name: 'أرجون', desc: 'غاز نبيل، مستقر جدًا.' },
        { name: 'أخرى', desc: 'CO₂، بخار الماء، أوزون...' }
      ],
      warning_title: 'للتفكير',
      warning_text: 'يوجد المزيد والمزيد من <strong>ثاني أكسيد الكربون (CO₂)</strong> في الغلاف الجوي بسبب الأنشطة البشرية. على الرغم من أن هذا الغاز قليل جدًا (%0.04)، إلا أن له تأثيرًا كبيرًا على درجة حرارة الكوكب. هو المسبب الرئيسي <strong>للتغير المناخي</strong>.'
    },
    exp: {
      title: 'الهواء يمارس ضغطًا',
      subtitle: 'للهواء وزن. كلما زاد الهواء فوقنا، زاد الوزن. هذا هو <strong>الضغط الجوي</strong>. لنقم بثلاث تجارب بسيطة لرؤية ذلك.',
      session: 'جلسة',
      materials: 'المواد اللازمة',
      procedure: 'الإجراءات',
      btn_show: 'انظر ماذا حدث',
      explanation: 'تفسير',
      items: [
        {
          title: "البطاقة القوية",
          materials: ["كوب", "بطاقة أو قطعة من الورق المقوى", "وعاء (للأمان)", "ماء"],
          procedure: ["املأ الكوب بالماء حتى الحافة.", "ضع البطاقة تغطي فم الكوب تمامًا.", "اقلب الكوب، ممسكًا البطاقة بيدك.", "اترك يدك ببطء."],
          explanation: "الهواء يمارس ضغطًا في جميع الاتجاهات، حتى للأعلى! ضغط الهواء الخارجي (تحت البطاقة) أكبر من وزن الماء داخل الكوب."
        },
        {
          title: "الماء الذي لا يسقط",
          materials: ["زجاجة بلاستيكية صغيرة", "إبرة بمقبض", "ماء"],
          procedure: ["اصنع ثقبًا صغيرًا في قاع الزجاجة بالإبرة.", "املأ الزجاجة بالماء (سيخرج الماء).", "ضع الغطاء وأغلقه بإحكام. ماذا يحدث؟", "الآن افتح الغطاء قليلاً."],
          explanation: "عندما يكون الغطاء مغلقًا، لا يمكن للهواء الدخول من الأعلى لدفع الماء. الضغط الخارجي يحافظ على الماء بالداخل عند الثقوب. عند الفتح، يدخل الهواء ويدفع الماء."
        },
        {
          title: "الماء يصعد في الزجاجة",
          materials: ["شمعة", "طبق عميق", "ماء", "زجاجة زجاجية واسعة"],
          procedure: ["أشعل الشمعة في وسط الطبق، محاطة بالماء.", "غطِ الشمعة بالزجاجة.", "لاحظ ماذا يحدث للماء عندما تنطفئ الشعلة."],
          explanation: "استهلكت الشمعة الأكسجين وسخنت الهواء. عند الانطفاء، يبرد الهواء وينكمش، مما يقلل الضغط. يدفع الضغط الجوي الخارجي الماء إلى الداخل لملء الفراغ."
        }
      ]
    },
    pol: {
      title: 'تلوث الغلاف الجوي',
      subtitle: 'الأنشطة البشرية تكسر التوازن الطبيعي للغلاف الجوي.',
      problems: [
        { title: 'تدمير طبقة الأوزون', desc: 'بسبب غازات CFC، تترقق طبقة الأوزون التي تحمي الأرض، مما يسمح بدخول الأشعة فوق البنفسجية الضارة.' },
        { title: 'الاحتباس الحراري', desc: 'فائض CO₂ "يحبس" الحرارة في الغلاف الجوي. هذا يرفع درجة حرارة الكوكب (التغير المناخي).' },
        { title: 'المطر الحمضي', desc: 'يختلط الكبريت والنيتروجين من المصانع بالماء ويصبح حمضًا، مما يضر بالغابات والمباني عند هطول المطر.' }
      ],
      project: {
        title: 'النشاط الخامس: عرض جماعي',
        subtitle: 'في مجموعات من 3 أو 4 طلاب',
        points_title: 'النقاط للعمل عليها:',
        points: [
          'تعريف، أصل وتركيب الغلاف الجوي (البدائي مقابل الحالي).',
          'شرح مشكلة التلوث المختارة.',
          'الأسباب: ما الذي يسببها؟',
          'العواقب: ما هي آثارها؟',
          'الحلول: ماذا يمكننا أن نفعل؟'
        ],
        criteria_title: 'معايير التقييم',
        criteria: [
          'الغلاف: العنوان، المجموعة، الأسماء.',
          'مفاهيم واضحة وموجزة.',
          'نص قليل ونظيف في الشرائح.',
          'صور معبرة ومفيدة.'
        ]
      }
    },
    eval: {
      title: 'التقييم الذاتي',
      subtitle: 'كيف سارت الوحدة؟ تحقق من معلوماتك.',
      success: 'تهانينا! أنت تتقن الوحدة تمامًا! 🏆',
      pending: 'استمر في إكمال النقاط!',
      items: [
        { category: "التقرير", text: "سلمته في الوقت المحدد." },
        { category: "التقرير", text: "أنجزت جميع الأنشطة." },
        { category: "التقرير", text: "حافظت على النظام والنظافة." },
        { category: "التقرير", text: "قمت بتصحيح الأنشطة." },
        { category: "التقرير", text: "اهتممت بالخط والإملاء واللغة." },
        { category: "أعرف...؟", text: "تعريف الغلاف الجوي وشرح تغيراته عبر التاريخ." },
        { category: "أعرف...؟", text: "أن الهواء خليط من الغازات وما هي الرئيسية منها." },
        { category: "أعرف...؟", text: "ذكر الوظائف الثلاث الرئيسية للغلاف الجوي." },
        { category: "أعرف...؟", text: "ما هو الضغط الجوي وكيف يتغير." },
        { category: "أعرف...؟", text: "سرد وشرح مشاكل التلوث الرئيسية." },
        { category: "أعرف...؟", text: "شرح ما هو التغير المناخي." },
        { category: "أعرف...؟", text: "اقتراح تدابير لمواجهة المشاكل." }
      ]
    }
  }
};