// ============================================
// HolaHoreca - Lesson Data
// All hospitality-focused Spanish vocabulary
// ============================================

const THEMES = [
    {
        id: 'basics',
        name: 'Basisbegrippen',
        emoji: '👋',
        description: 'Begroetingen en basiswoorden',
        color: '#e74c3c',
        unlockAfter: null, // Always unlocked
        lessons: [
            {
                id: 'basics-1',
                title: 'Begroetingen',
                words: [
                    { es: 'Hola', nl: 'Hallo', phonetic: 'oh-la', example: '¡Hola! Bienvenido al restaurante.', exampleNl: 'Hallo! Welkom in het restaurant.' },
                    { es: 'Buenos días', nl: 'Goedemorgen', phonetic: 'bweh-nos dee-as', example: 'Buenos días, ¿tiene reserva?', exampleNl: 'Goedemorgen, heeft u een reservering?' },
                    { es: 'Buenas tardes', nl: 'Goedemiddag', phonetic: 'bweh-nas tar-des', example: 'Buenas tardes, bienvenidos.', exampleNl: 'Goedemiddag, welkom.' },
                    { es: 'Buenas noches', nl: 'Goedenavond', phonetic: 'bweh-nas no-ches', example: 'Buenas noches, ¿mesa para dos?', exampleNl: 'Goedenavond, een tafel voor twee?' },
                    { es: 'Adiós', nl: 'Tot ziens', phonetic: 'a-dee-os', example: 'Adiós, ¡que tenga un buen día!', exampleNl: 'Tot ziens, fijne dag nog!' },
                    { es: 'Hasta luego', nl: 'Tot later', phonetic: 'as-ta lweh-go', example: 'Hasta luego, vuelvan pronto.', exampleNl: 'Tot later, kom snel terug.' },
                ]
            },
            {
                id: 'basics-2',
                title: 'Beleefdheid',
                words: [
                    { es: 'Por favor', nl: 'Alstublieft', phonetic: 'por fa-vor', example: 'Su mesa, por favor.', exampleNl: 'Uw tafel, alstublieft.' },
                    { es: 'Gracias', nl: 'Dank u', phonetic: 'gra-see-as', example: '¡Muchas gracias!', exampleNl: 'Heel erg bedankt!' },
                    { es: 'De nada', nl: 'Graag gedaan', phonetic: 'de na-da', example: 'De nada, estamos para servirle.', exampleNl: 'Graag gedaan, wij zijn er om u te bedienen.' },
                    { es: 'Disculpe', nl: 'Pardon / Excuseer', phonetic: 'dis-kul-pe', example: 'Disculpe, ¿puedo ayudarle?', exampleNl: 'Pardon, kan ik u helpen?' },
                    { es: 'Lo siento', nl: 'Het spijt me', phonetic: 'lo see-en-to', example: 'Lo siento, esa mesa está reservada.', exampleNl: 'Het spijt me, die tafel is gereserveerd.' },
                    { es: 'Con mucho gusto', nl: 'Met veel plezier', phonetic: 'kon moe-cho gus-to', example: 'Con mucho gusto le traigo la carta.', exampleNl: 'Met veel plezier breng ik u de kaart.' },
                ]
            },
            {
                id: 'basics-3',
                title: 'Basisvragen',
                words: [
                    { es: '¿Cómo está?', nl: 'Hoe gaat het?', phonetic: 'ko-mo es-ta', example: '¿Cómo está usted hoy?', exampleNl: 'Hoe gaat het met u vandaag?' },
                    { es: '¿Qué desea?', nl: 'Wat wenst u?', phonetic: 'ke de-se-a', example: '¿Qué desea beber?', exampleNl: 'Wat wenst u te drinken?' },
                    { es: '¿Necesita algo?', nl: 'Heeft u iets nodig?', phonetic: 'ne-se-see-ta al-go', example: '¿Necesita algo más?', exampleNl: 'Heeft u nog iets nodig?' },
                    { es: 'Sí', nl: 'Ja', phonetic: 'see', example: 'Sí, enseguida.', exampleNl: 'Ja, meteen.' },
                    { es: 'No', nl: 'Nee', phonetic: 'no', example: 'No, lo siento, no tenemos.', exampleNl: 'Nee, het spijt me, dat hebben we niet.' },
                    { es: 'Un momento', nl: 'Een moment', phonetic: 'oen mo-men-to', example: 'Un momento, por favor.', exampleNl: 'Een moment, alstublieft.' },
                ]
            }
        ]
    },
    {
        id: 'restaurant',
        name: 'Het Restaurant',
        emoji: '🍽️',
        description: 'Tafel, bestek en restaurant-termen',
        color: '#27ae60',
        unlockAfter: 'basics',
        lessons: [
            {
                id: 'restaurant-1',
                title: 'Tafel dekken',
                words: [
                    { es: 'la mesa', nl: 'de tafel', phonetic: 'la me-sa', example: 'Su mesa está lista.', exampleNl: 'Uw tafel is klaar.' },
                    { es: 'la silla', nl: 'de stoel', phonetic: 'la see-ja', example: '¿Necesita otra silla?', exampleNl: 'Heeft u nog een stoel nodig?' },
                    { es: 'el plato', nl: 'het bord', phonetic: 'el pla-to', example: 'Le retiro el plato.', exampleNl: 'Ik neem uw bord mee.' },
                    { es: 'el tenedor', nl: 'de vork', phonetic: 'el te-ne-dor', example: '¿Le traigo otro tenedor?', exampleNl: 'Zal ik u een andere vork brengen?' },
                    { es: 'el cuchillo', nl: 'het mes', phonetic: 'el koe-chie-jo', example: 'Aquí tiene su cuchillo.', exampleNl: 'Hier is uw mes.' },
                    { es: 'la cuchara', nl: 'de lepel', phonetic: 'la koe-cha-ra', example: '¿Necesita una cuchara?', exampleNl: 'Heeft u een lepel nodig?' },
                ]
            },
            {
                id: 'restaurant-2',
                title: 'Op tafel',
                words: [
                    { es: 'el vaso', nl: 'het glas', phonetic: 'el va-so', example: 'Le traigo un vaso limpio.', exampleNl: 'Ik breng u een schoon glas.' },
                    { es: 'la copa', nl: 'het wijnglas', phonetic: 'la ko-pa', example: '¿Una copa de vino?', exampleNl: 'Een glas wijn?' },
                    { es: 'la servilleta', nl: 'het servet', phonetic: 'la ser-vee-je-ta', example: 'Aquí tiene su servilleta.', exampleNl: 'Hier is uw servet.' },
                    { es: 'la carta', nl: 'de menukaart', phonetic: 'la kar-ta', example: '¿Le traigo la carta?', exampleNl: 'Zal ik u de kaart brengen?' },
                    { es: 'la cuenta', nl: 'de rekening', phonetic: 'la kwen-ta', example: 'La cuenta, por favor.', exampleNl: 'De rekening, alstublieft.' },
                    { es: 'la propina', nl: 'de fooi', phonetic: 'la pro-pee-na', example: 'Muchas gracias por la propina.', exampleNl: 'Heel erg bedankt voor de fooi.' },
                ]
            },
            {
                id: 'restaurant-3',
                title: 'Reserveringen',
                words: [
                    { es: 'la reserva', nl: 'de reservering', phonetic: 'la re-ser-va', example: '¿Tiene una reserva?', exampleNl: 'Heeft u een reservering?' },
                    { es: 'reservar', nl: 'reserveren', phonetic: 're-ser-var', example: 'Quiero reservar una mesa.', exampleNl: 'Ik wil een tafel reserveren.' },
                    { es: '¿Para cuántas personas?', nl: 'Voor hoeveel personen?', phonetic: 'pa-ra kwan-tas per-so-nas', example: '¿Para cuántas personas es la reserva?', exampleNl: 'Voor hoeveel personen is de reservering?' },
                    { es: 'la terraza', nl: 'het terras', phonetic: 'la te-rra-sa', example: '¿Prefiere la terraza?', exampleNl: 'Heeft u liever het terras?' },
                    { es: 'dentro', nl: 'binnen', phonetic: 'den-tro', example: '¿Mesa dentro o fuera?', exampleNl: 'Tafel binnen of buiten?' },
                    { es: 'fuera', nl: 'buiten', phonetic: 'fwe-ra', example: 'Hay mesas fuera también.', exampleNl: 'Er zijn ook tafels buiten.' },
                ]
            }
        ]
    },
    {
        id: 'drinks',
        name: 'Dranken',
        emoji: '🥤',
        description: 'Drankjes bestellen en serveren',
        color: '#3498db',
        unlockAfter: 'basics',
        lessons: [
            {
                id: 'drinks-1',
                title: 'Warme dranken',
                words: [
                    { es: 'el café', nl: 'de koffie', phonetic: 'el ka-fe', example: '¿Un café solo o con leche?', exampleNl: 'Een zwarte koffie of met melk?' },
                    { es: 'el café con leche', nl: 'koffie met melk', phonetic: 'el ka-fe kon le-che', example: 'Un café con leche, por favor.', exampleNl: 'Een koffie met melk, alstublieft.' },
                    { es: 'el té', nl: 'de thee', phonetic: 'el te', example: '¿Qué tipo de té desea?', exampleNl: 'Welke soort thee wenst u?' },
                    { es: 'el chocolate caliente', nl: 'warme chocolademelk', phonetic: 'el cho-ko-la-te ka-lee-en-te', example: 'El chocolate caliente está muy bueno.', exampleNl: 'De warme chocolademelk is erg lekker.' },
                    { es: 'el azúcar', nl: 'de suiker', phonetic: 'el a-soe-kar', example: '¿Quiere azúcar?', exampleNl: 'Wilt u suiker?' },
                    { es: 'la leche', nl: 'de melk', phonetic: 'la le-che', example: '¿Con leche o sin leche?', exampleNl: 'Met melk of zonder melk?' },
                ]
            },
            {
                id: 'drinks-2',
                title: 'Koude dranken',
                words: [
                    { es: 'el agua', nl: 'het water', phonetic: 'el a-gwa', example: '¿Agua con gas o sin gas?', exampleNl: 'Water met of zonder bubbels?' },
                    { es: 'el zumo de naranja', nl: 'sinaasappelsap', phonetic: 'el soe-mo de na-ran-cha', example: 'Un zumo de naranja natural.', exampleNl: 'Een vers sinaasappelsap.' },
                    { es: 'la cerveza', nl: 'het bier', phonetic: 'la ser-ve-sa', example: '¿Una cerveza fría?', exampleNl: 'Een koud bier?' },
                    { es: 'el refresco', nl: 'frisdrank', phonetic: 'el re-fres-ko', example: '¿Qué refrescos tienen?', exampleNl: 'Welke frisdranken hebben jullie?' },
                    { es: 'el hielo', nl: 'het ijs', phonetic: 'el ee-e-lo', example: '¿Con hielo?', exampleNl: 'Met ijs?' },
                    { es: 'la botella', nl: 'de fles', phonetic: 'la bo-te-ja', example: 'Una botella de agua, por favor.', exampleNl: 'Een fles water, alstublieft.' },
                ]
            },
            {
                id: 'drinks-3',
                title: 'Wijn & Cocktails',
                words: [
                    { es: 'el vino tinto', nl: 'rode wijn', phonetic: 'el vee-no tin-to', example: '¿Un vino tinto de la casa?', exampleNl: 'Een rode huiswijn?' },
                    { es: 'el vino blanco', nl: 'witte wijn', phonetic: 'el vee-no blan-ko', example: 'Tenemos un vino blanco muy bueno.', exampleNl: 'We hebben een heel goede witte wijn.' },
                    { es: 'la sangría', nl: 'sangria', phonetic: 'la san-gree-a', example: 'La sangría es nuestra especialidad.', exampleNl: 'Sangria is onze specialiteit.' },
                    { es: 'la copa de vino', nl: 'glas wijn', phonetic: 'la ko-pa de vee-no', example: '¿Una copa de vino para empezar?', exampleNl: 'Een glas wijn om te beginnen?' },
                    { es: 'seco', nl: 'droog', phonetic: 'se-ko', example: '¿Prefiere un vino seco o dulce?', exampleNl: 'Prefereert u een droge of zoete wijn?' },
                    { es: 'dulce', nl: 'zoet', phonetic: 'doel-se', example: 'Este vino es dulce.', exampleNl: 'Deze wijn is zoet.' },
                ]
            }
        ]
    },
    {
        id: 'food',
        name: 'Eten & Gerechten',
        emoji: '🥘',
        description: 'Gerechten, ingrediënten en bereidingen',
        color: '#e67e22',
        unlockAfter: 'restaurant',
        lessons: [
            {
                id: 'food-1',
                title: 'Maaltijden',
                words: [
                    { es: 'el desayuno', nl: 'het ontbijt', phonetic: 'el de-sa-joe-no', example: 'El desayuno se sirve de 8 a 10.', exampleNl: 'Het ontbijt wordt geserveerd van 8 tot 10.' },
                    { es: 'la comida', nl: 'de lunch / het eten', phonetic: 'la ko-mee-da', example: 'La comida está lista.', exampleNl: 'De lunch is klaar.' },
                    { es: 'la cena', nl: 'het diner', phonetic: 'la se-na', example: '¿A qué hora es la cena?', exampleNl: 'Hoe laat is het diner?' },
                    { es: 'el menú del día', nl: 'het dagmenu', phonetic: 'el me-noe del dee-a', example: 'Hoy tenemos un menú del día especial.', exampleNl: 'Vandaag hebben we een speciaal dagmenu.' },
                    { es: 'el primer plato', nl: 'het voorgerecht', phonetic: 'el pree-mer pla-to', example: 'De primer plato tenemos ensalada.', exampleNl: 'Als voorgerecht hebben we salade.' },
                    { es: 'el postre', nl: 'het nagerecht', phonetic: 'el pos-tre', example: '¿Desean postre?', exampleNl: 'Wenst u een nagerecht?' },
                ]
            },
            {
                id: 'food-2',
                title: 'Populaire gerechten',
                words: [
                    { es: 'la paella', nl: 'paella (rijstgerecht)', phonetic: 'la pa-e-ja', example: 'La paella es para dos personas.', exampleNl: 'De paella is voor twee personen.' },
                    { es: 'las tapas', nl: 'tapas (kleine hapjes)', phonetic: 'las ta-pas', example: '¿Quieren compartir unas tapas?', exampleNl: 'Willen jullie wat tapas delen?' },
                    { es: 'la ensalada', nl: 'de salade', phonetic: 'la en-sa-la-da', example: 'Una ensalada mixta, por favor.', exampleNl: 'Een gemengde salade, alstublieft.' },
                    { es: 'la sopa', nl: 'de soep', phonetic: 'la so-pa', example: 'La sopa del día es gazpacho.', exampleNl: 'De soep van de dag is gazpacho.' },
                    { es: 'el pescado', nl: 'de vis', phonetic: 'el pes-ka-do', example: 'El pescado está muy fresco.', exampleNl: 'De vis is heel vers.' },
                    { es: 'la carne', nl: 'het vlees', phonetic: 'la kar-ne', example: '¿Cómo quiere la carne?', exampleNl: 'Hoe wilt u het vlees?' },
                ]
            },
            {
                id: 'food-3',
                title: 'Bereidingswijzen',
                words: [
                    { es: 'a la plancha', nl: 'gegrild (op de plaat)', phonetic: 'a la plan-cha', example: 'El pollo a la plancha está delicioso.', exampleNl: 'De gegrilde kip is heerlijk.' },
                    { es: 'frito', nl: 'gebakken / gefrituurd', phonetic: 'free-to', example: '¿Prefiere el pescado frito?', exampleNl: 'Heeft u liever gebakken vis?' },
                    { es: 'al horno', nl: 'uit de oven', phonetic: 'al or-no', example: 'Las patatas al horno son muy buenas.', exampleNl: 'De ovenaardappelen zijn erg goed.' },
                    { es: 'crudo', nl: 'rauw', phonetic: 'kroe-do', example: 'El jamón está crudo, es normal.', exampleNl: 'De ham is rauw, dat is normaal.' },
                    { es: 'caliente', nl: 'warm / heet', phonetic: 'ka-lee-en-te', example: 'Cuidado, el plato está caliente.', exampleNl: 'Voorzichtig, het bord is heet.' },
                    { es: 'frío', nl: 'koud', phonetic: 'free-o', example: 'El gazpacho se sirve frío.', exampleNl: 'Gazpacho wordt koud geserveerd.' },
                ]
            }
        ]
    },
    {
        id: 'service',
        name: 'Bediening',
        emoji: '🤵',
        description: 'Service-zinnen en klantvragen',
        color: '#9b59b6',
        unlockAfter: 'restaurant',
        lessons: [
            {
                id: 'service-1',
                title: 'Bestelling opnemen',
                words: [
                    { es: '¿Puedo tomar su pedido?', nl: 'Mag ik uw bestelling opnemen?', phonetic: 'pwe-do to-mar soe pe-dee-do', example: 'Buenas tardes, ¿puedo tomar su pedido?', exampleNl: 'Goedemiddag, mag ik uw bestelling opnemen?' },
                    { es: '¿Qué van a tomar?', nl: 'Wat willen jullie nemen?', phonetic: 'ke van a to-mar', example: '¿Qué van a tomar de beber?', exampleNl: 'Wat willen jullie drinken?' },
                    { es: 'Le recomiendo', nl: 'Ik raad u aan', phonetic: 'le re-ko-mee-en-do', example: 'Le recomiendo la paella.', exampleNl: 'Ik raad u de paella aan.' },
                    { es: '¿Algo más?', nl: 'Nog iets anders?', phonetic: 'al-go mas', example: '¿Desean algo más?', exampleNl: 'Wensen jullie nog iets anders?' },
                    { es: 'Enseguida', nl: 'Meteen / Komt eraan', phonetic: 'en-se-gee-da', example: 'Enseguida le traigo su bebida.', exampleNl: 'Ik breng u meteen uw drankje.' },
                    { es: 'Marchando', nl: 'Komt eraan! (keuken)', phonetic: 'mar-chan-do', example: '¡Marchando una paella!', exampleNl: 'Een paella komt eraan!' },
                ]
            },
            {
                id: 'service-2',
                title: 'Problemen oplossen',
                words: [
                    { es: '¿Está todo bien?', nl: 'Is alles goed?', phonetic: 'es-ta to-do bee-en', example: '¿Está todo bien con su comida?', exampleNl: 'Is alles goed met uw eten?' },
                    { es: 'Lo cambio enseguida', nl: 'Ik verwissel het meteen', phonetic: 'lo kam-bee-o en-se-gee-da', example: 'Lo siento, lo cambio enseguida.', exampleNl: 'Het spijt me, ik verwissel het meteen.' },
                    { es: 'No hay problema', nl: 'Geen probleem', phonetic: 'no ai pro-ble-ma', example: 'No hay problema, le traigo otro.', exampleNl: 'Geen probleem, ik breng u een ander.' },
                    { es: 'Tiene razón', nl: 'U heeft gelijk', phonetic: 'tee-e-ne ra-son', example: 'Tiene razón, disculpe la espera.', exampleNl: 'U heeft gelijk, excuses voor het wachten.' },
                    { es: 'la alergia', nl: 'de allergie', phonetic: 'la a-ler-chee-a', example: '¿Tiene alguna alergia?', exampleNl: 'Heeft u allergieën?' },
                    { es: 'sin gluten', nl: 'glutenvrij', phonetic: 'sin gloo-ten', example: 'Tenemos opciones sin gluten.', exampleNl: 'We hebben glutenvrije opties.' },
                ]
            },
            {
                id: 'service-3',
                title: 'Afrekenen & Afscheid',
                words: [
                    { es: '¿Desean la cuenta?', nl: 'Wenst u de rekening?', phonetic: 'de-se-an la kwen-ta', example: '¿Desean la cuenta o algo más?', exampleNl: 'Wenst u de rekening of nog iets?' },
                    { es: 'en efectivo', nl: 'contant', phonetic: 'en e-fek-tee-vo', example: '¿Paga en efectivo o con tarjeta?', exampleNl: 'Betaalt u contant of met kaart?' },
                    { es: 'con tarjeta', nl: 'met (bank)kaart', phonetic: 'kon tar-che-ta', example: 'Puede pagar con tarjeta.', exampleNl: 'U kunt met kaart betalen.' },
                    { es: '¡Que aproveche!', nl: 'Eet smakelijk!', phonetic: 'ke a-pro-ve-che', example: 'Aquí tienen, ¡que aproveche!', exampleNl: 'Alstublieft, eet smakelijk!' },
                    { es: 'Gracias por venir', nl: 'Bedankt voor uw bezoek', phonetic: 'gra-see-as por ve-neer', example: 'Gracias por venir, ¡hasta pronto!', exampleNl: 'Bedankt voor uw bezoek, tot snel!' },
                    { es: '¡Vuelvan pronto!', nl: 'Kom snel terug!', phonetic: 'vwel-van pron-to', example: 'Adiós, ¡vuelvan pronto!', exampleNl: 'Tot ziens, kom snel terug!' },
                ]
            }
        ]
    },
    {
        id: 'hotel',
        name: 'Hotel & Receptie',
        emoji: '🏨',
        description: 'Inchecken, kamers en hotelservice',
        color: '#1abc9c',
        unlockAfter: 'service',
        lessons: [
            {
                id: 'hotel-1',
                title: 'Inchecken',
                words: [
                    { es: 'la habitación', nl: 'de kamer', phonetic: 'la a-bee-ta-see-on', example: 'Su habitación es la número 205.', exampleNl: 'Uw kamer is nummer 205.' },
                    { es: 'la llave', nl: 'de sleutel', phonetic: 'la ja-ve', example: 'Aquí tiene su llave.', exampleNl: 'Hier is uw sleutel.' },
                    { es: 'el check-in', nl: 'het inchecken', phonetic: 'el chek-in', example: 'El check-in es a partir de las 14:00.', exampleNl: 'Het inchecken is vanaf 14:00.' },
                    { es: 'el check-out', nl: 'het uitchecken', phonetic: 'el chek-aut', example: 'El check-out es antes de las 12:00.', exampleNl: 'Het uitchecken is voor 12:00.' },
                    { es: 'el pasaporte', nl: 'het paspoort', phonetic: 'el pa-sa-por-te', example: '¿Me permite su pasaporte?', exampleNl: 'Mag ik uw paspoort?' },
                    { es: 'la recepción', nl: 'de receptie', phonetic: 'la re-sep-see-on', example: 'Puede preguntar en recepción.', exampleNl: 'U kunt het vragen bij de receptie.' },
                ]
            },
            {
                id: 'hotel-2',
                title: 'Kamertypen & Faciliteiten',
                words: [
                    { es: 'la habitación doble', nl: 'tweepersoonskamer', phonetic: 'la a-bee-ta-see-on do-ble', example: '¿Quiere una habitación doble?', exampleNl: 'Wilt u een tweepersoonskamer?' },
                    { es: 'la habitación individual', nl: 'eenpersoonskamer', phonetic: 'la a-bee-ta-see-on in-dee-vee-dwal', example: 'Solo tenemos habitaciones individuales.', exampleNl: 'We hebben alleen eenpersoonskamers.' },
                    { es: 'la piscina', nl: 'het zwembad', phonetic: 'la pis-see-na', example: 'La piscina está en el primer piso.', exampleNl: 'Het zwembad is op de eerste verdieping.' },
                    { es: 'el desayuno incluido', nl: 'ontbijt inbegrepen', phonetic: 'el de-sa-joe-no in-kloo-ee-do', example: 'El precio incluye el desayuno.', exampleNl: 'De prijs omvat het ontbijt.' },
                    { es: 'el ascensor', nl: 'de lift', phonetic: 'el as-sen-sor', example: 'El ascensor está a la derecha.', exampleNl: 'De lift is aan de rechterkant.' },
                    { es: 'el wifi', nl: 'de wifi', phonetic: 'el wee-fee', example: 'La contraseña del wifi es...', exampleNl: 'Het wifi-wachtwoord is...' },
                ]
            }
        ]
    },
    {
        id: 'numbers',
        name: 'Getallen & Tijd',
        emoji: '🔢',
        description: 'Tellen, prijzen en tijden',
        color: '#2c3e50',
        unlockAfter: 'basics',
        lessons: [
            {
                id: 'numbers-1',
                title: 'Getallen 1-20',
                words: [
                    { es: 'uno', nl: 'één', phonetic: 'oe-no', example: 'Mesa para uno.', exampleNl: 'Tafel voor één.' },
                    { es: 'dos', nl: 'twee', phonetic: 'dos', example: 'Mesa para dos.', exampleNl: 'Tafel voor twee.' },
                    { es: 'tres', nl: 'drie', phonetic: 'tres', example: 'Tres cervezas, por favor.', exampleNl: 'Drie bier, alstublieft.' },
                    { es: 'cinco', nl: 'vijf', phonetic: 'sin-ko', example: 'Son cinco euros.', exampleNl: 'Dat is vijf euro.' },
                    { es: 'diez', nl: 'tien', phonetic: 'dee-es', example: 'La mesa es para las diez.', exampleNl: 'De tafel is voor tien uur.' },
                    { es: 'veinte', nl: 'twintig', phonetic: 've-in-te', example: 'Son veinte euros en total.', exampleNl: 'Dat is twintig euro in totaal.' },
                ]
            },
            {
                id: 'numbers-2',
                title: 'Tijd & Dagen',
                words: [
                    { es: '¿Qué hora es?', nl: 'Hoe laat is het?', phonetic: 'ke o-ra es', example: '¿Qué hora es? Son las dos.', exampleNl: 'Hoe laat is het? Het is twee uur.' },
                    { es: 'hoy', nl: 'vandaag', phonetic: 'oi', example: 'Hoy tenemos paella.', exampleNl: 'Vandaag hebben we paella.' },
                    { es: 'mañana', nl: 'morgen', phonetic: 'ma-nja-na', example: 'Mañana estamos cerrados.', exampleNl: 'Morgen zijn we gesloten.' },
                    { es: 'la hora', nl: 'het uur / de tijd', phonetic: 'la o-ra', example: '¿A qué hora cierra el restaurante?', exampleNl: 'Hoe laat sluit het restaurant?' },
                    { es: 'abierto', nl: 'open', phonetic: 'a-bee-er-to', example: 'Estamos abiertos desde las ocho.', exampleNl: 'We zijn open vanaf acht uur.' },
                    { es: 'cerrado', nl: 'gesloten', phonetic: 'se-rra-do', example: 'Lo siento, estamos cerrados.', exampleNl: 'Het spijt me, we zijn gesloten.' },
                ]
            }
        ]
    },
    {
        id: 'kitchen',
        name: 'De Keuken',
        emoji: '👨‍🍳',
        description: 'Keukentermen en communicatie',
        color: '#d35400',
        unlockAfter: 'food',
        lessons: [
            {
                id: 'kitchen-1',
                title: 'Keukenbenodigdheden',
                words: [
                    { es: 'la cocina', nl: 'de keuken', phonetic: 'la ko-see-na', example: 'Voy a la cocina.', exampleNl: 'Ik ga naar de keuken.' },
                    { es: 'el chef', nl: 'de chef-kok', phonetic: 'el chef', example: 'El chef recomienda el pescado.', exampleNl: 'De chef-kok raadt de vis aan.' },
                    { es: 'el horno', nl: 'de oven', phonetic: 'el or-no', example: 'Está en el horno.', exampleNl: 'Het zit in de oven.' },
                    { es: 'la sartén', nl: 'de koekenpan', phonetic: 'la sar-ten', example: 'Necesito la sartén grande.', exampleNl: 'Ik heb de grote koekenpan nodig.' },
                    { es: 'limpiar', nl: 'schoonmaken', phonetic: 'lim-pee-ar', example: 'Hay que limpiar la cocina.', exampleNl: 'De keuken moet schoongemaakt worden.' },
                    { es: 'preparar', nl: 'voorbereiden / klaarmaken', phonetic: 'pre-pa-rar', example: 'Voy a preparar la mesa.', exampleNl: 'Ik ga de tafel klaarmaken.' },
                ]
            },
            {
                id: 'kitchen-2',
                title: 'Keukencommunicatie',
                words: [
                    { es: '¡Oído!', nl: 'Gehoord! (begrepen)', phonetic: 'o-ee-do', example: '¡Oído! Dos paellas marchando.', exampleNl: 'Gehoord! Twee paella\'s komen eraan.' },
                    { es: '¡Caliente!', nl: 'Heet! (waarschuwing)', phonetic: 'ka-lee-en-te', example: '¡Cuidado, caliente!', exampleNl: 'Voorzichtig, heet!' },
                    { es: 'la comanda', nl: 'de bestelling (keuken)', phonetic: 'la ko-man-da', example: 'Tengo una nueva comanda.', exampleNl: 'Ik heb een nieuwe bestelling.' },
                    { es: 'Está listo', nl: 'Het is klaar', phonetic: 'es-ta lis-to', example: '¡La mesa cuatro está lista!', exampleNl: 'Tafel vier is klaar!' },
                    { es: 'Se acabó', nl: 'Het is op', phonetic: 'se a-ka-bo', example: 'Se acabó el pescado.', exampleNl: 'De vis is op.' },
                    { es: 'Necesito ayuda', nl: 'Ik heb hulp nodig', phonetic: 'ne-se-see-to a-joe-da', example: 'Necesito ayuda con esta mesa.', exampleNl: 'Ik heb hulp nodig met deze tafel.' },
                ]
            }
        ]
    },
    {
        id: 'emergency',
        name: 'Noodgevallen & Praktisch',
        emoji: '🆘',
        description: 'Noodsituaties en praktische zinnen',
        color: '#c0392b',
        unlockAfter: 'service',
        lessons: [
            {
                id: 'emergency-1',
                title: 'Noodsituaties',
                words: [
                    { es: '¡Ayuda!', nl: 'Help!', phonetic: 'a-joe-da', example: '¡Necesito ayuda, por favor!', exampleNl: 'Ik heb hulp nodig, alstublieft!' },
                    { es: 'Llame a una ambulancia', nl: 'Bel een ambulance', phonetic: 'ja-me a oe-na am-boe-lan-see-a', example: 'Por favor, llame a una ambulancia.', exampleNl: 'Bel alstublieft een ambulance.' },
                    { es: 'el baño', nl: 'het toilet / de badkamer', phonetic: 'el ba-njo', example: '¿Dónde está el baño?', exampleNl: 'Waar is het toilet?' },
                    { es: 'No entiendo', nl: 'Ik begrijp het niet', phonetic: 'no en-tee-en-do', example: 'Lo siento, no entiendo.', exampleNl: 'Het spijt me, ik begrijp het niet.' },
                    { es: '¿Puede repetir?', nl: 'Kunt u herhalen?', phonetic: 'pwe-de re-pe-teer', example: '¿Puede repetir, por favor?', exampleNl: 'Kunt u dat herhalen, alstublieft?' },
                    { es: 'Hablo un poco de español', nl: 'Ik spreek een beetje Spaans', phonetic: 'a-blo oen po-ko de es-pa-njol', example: 'Hablo un poco de español, disculpe.', exampleNl: 'Ik spreek een beetje Spaans, excuseer.' },
                ]
            }
        ]
    }
];

// Kudos messages - given for various small achievements
const KUDOS = {
    firstWord: [
        '🌟 Je eerste Spaanse woord! De reis begint!',
        '🎯 Eén woord geleerd — zo begint elke reis!',
        '✨ Je eerste stap naar vloeiend Spaans!'
    ],
    perfectLesson: [
        '🏆 Perfecte les! Alles goed!',
        '💪 Foutloos! Je bent een natuurtalent!',
        '🌟 Wow, alles correct! Increíble!',
        '🔥 Perfect! De gasten gaan je geweldig vinden!'
    ],
    lessonComplete: [
        '👏 Goed gedaan! Weer een les erbij!',
        '💪 Stap voor stap word je beter!',
        '🎯 Mooi werk! Je Spaans wordt steeds beter!',
        '⭐ Fantastisch, weer iets geleerd!',
        '👍 Lekker bezig! Ga zo door!'
    ],
    streakMessages: [
        '🔥 {n} dagen op rij! Ga zo door!',
        '🔥 Al {n} dagen achter elkaar! Wat een doorzetter!',
        '🔥 {n}-daagse reeks! Je bent on fire!'
    ],
    themeComplete: [
        '🎓 Thema voltooid! Je beheerst nu de basis!',
        '📚 Weer een thema afgerond! Je maakt serieuze vooruitgang!',
        '🏅 Thema klaar! Je bent echt aan het groeien!'
    ],
    reviewGood: [
        '🧠 Goede herhaling! Je geheugen is scherp!',
        '💪 Goed onthouden! Het zit steeds vaster!',
        '⭐ Mooie herhaling! Het begint te klikken!'
    ],
    comeback: [
        '🎉 Welkom terug! Fijn dat je er weer bent!',
        '👋 Je bent terug! Laten we verder gaan!',
        '🌟 Daar ben je weer! Je stage in Spanje komt dichterbij!'
    ],
    milestone10: [
        '🎊 10 woorden geleerd! Je bouwt een mooie woordenschat op!',
        '📖 Al 10 woorden! Je kunt al een kort gesprekje voeren!'
    ],
    milestone25: [
        '🥳 25 woorden! Je kunt al aardig wat in het restaurant!',
        '🎯 Een kwart van 100! Blijf zo doorgaan!'
    ],
    milestone50: [
        '🏆 50 woorden! Halverwege de eerste 100!',
        '💪 Al 50 woorden! Je bent goed op weg voor je stage!'
    ],
    milestone100: [
        '🎉🎉 100 WOORDEN! Dat is een serieuze mijlpaal!',
        '🏅 Driecijferig! Met 100 woorden kun je al veel!'
    ],
    timeSpent: [
        '⏰ Je hebt al {n} minuten besteed aan leren. Elk minuutje telt!',
    ]
};

// Achievement definitions
const ACHIEVEMENTS = [
    { id: 'first-lesson', name: 'Eerste Les', desc: 'Voltooi je allereerste les', icon: '🎓', condition: (stats) => stats.lessonsCompleted >= 1 },
    { id: 'first-perfect', name: 'Perfectionist', desc: 'Haal een perfecte score in een les', icon: '💎', condition: (stats) => stats.perfectLessons >= 1 },
    { id: 'words-10', name: 'Woordenverzamelaar', desc: 'Leer 10 woorden', icon: '📝', condition: (stats) => stats.wordsLearned >= 10 },
    { id: 'words-25', name: 'Taalbouwer', desc: 'Leer 25 woorden', icon: '🧱', condition: (stats) => stats.wordsLearned >= 25 },
    { id: 'words-50', name: 'Halve Eeuw', desc: 'Leer 50 woorden', icon: '⭐', condition: (stats) => stats.wordsLearned >= 50 },
    { id: 'words-100', name: 'Centurion', desc: 'Leer 100 woorden', icon: '💯', condition: (stats) => stats.wordsLearned >= 100 },
    { id: 'streak-3', name: 'Drie op Rij', desc: 'Haal een 3-daagse reeks', icon: '🔥', condition: (stats) => stats.maxStreak >= 3 },
    { id: 'streak-7', name: 'Weekkampioen', desc: 'Haal een 7-daagse reeks', icon: '🗓️', condition: (stats) => stats.maxStreak >= 7 },
    { id: 'streak-30', name: 'Maandmeester', desc: 'Haal een 30-daagse reeks', icon: '📅', condition: (stats) => stats.maxStreak >= 30 },
    { id: 'theme-1', name: 'Thema Ontdekker', desc: 'Rond je eerste thema af', icon: '📚', condition: (stats) => stats.themesCompleted >= 1 },
    { id: 'theme-3', name: 'Thema Expert', desc: 'Rond 3 thema\'s af', icon: '🎯', condition: (stats) => stats.themesCompleted >= 3 },
    { id: 'theme-all', name: 'Meester Kelner', desc: 'Rond alle thema\'s af', icon: '🏆', condition: (stats) => stats.themesCompleted >= THEMES.length },
    { id: 'review-10', name: 'Herhaal Held', desc: 'Doe 10 herhalingssessies', icon: '🔄', condition: (stats) => stats.reviewSessions >= 10 },
    { id: 'time-30', name: 'Halve Uur', desc: 'Besteed 30 minuten aan leren', icon: '⏰', condition: (stats) => stats.totalMinutes >= 30 },
    { id: 'time-60', name: 'Uurwerk', desc: 'Besteed 1 uur aan leren', icon: '⏱️', condition: (stats) => stats.totalMinutes >= 60 },
    { id: 'time-300', name: 'Toegewijde Leerling', desc: 'Besteed 5 uur aan leren', icon: '🎖️', condition: (stats) => stats.totalMinutes >= 300 },
];

// Level thresholds
const LEVELS = [
    { name: 'Principiante', nameNl: 'Beginner', minXp: 0, icon: '🌱' },
    { name: 'Estudiante', nameNl: 'Student', minXp: 100, icon: '📖' },
    { name: 'Aprendiz', nameNl: 'Leerling', minXp: 300, icon: '📝' },
    { name: 'Intermedio', nameNl: 'Gevorderd', minXp: 600, icon: '⭐' },
    { name: 'Avanzado', nameNl: 'Ver gevorderd', minXp: 1000, icon: '🌟' },
    { name: 'Experto', nameNl: 'Expert', minXp: 1500, icon: '💎' },
    { name: 'Maestro', nameNl: 'Meester', minXp: 2500, icon: '🏆' },
    { name: 'Profesional', nameNl: 'Professioneel', minXp: 4000, icon: '👑' },
];
