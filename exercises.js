// Complete Exercises Data for All 90 Units
// Spanish Learning App - Comprehensive Exercise Set

const exercisesData = {
    1: {
        title: 'Unit 1: The Spanish Alphabet and Sounds',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 1.1: Letter Names and Sounds',
                questions: [
                    { question: 'The name of the letter "H" in Spanish is _____.', answer: 'hache', caseSensitive: false },
                    { question: 'The name of the letter "Ñ" in Spanish is _____.', answer: 'eñe', caseSensitive: false },
                    { question: 'The letter "H" in Spanish is always _____ (pronounced/silent).', answer: 'silent', caseSensitive: false },
                    { question: 'The name of the letter "V" in Spanish is _____.', answer: 'uve', caseSensitive: false },
                    { question: 'The name of the letter "Y" in Spanish is _____ or ye.', answer: 'i griega', caseSensitive: false },
                    { question: 'Spanish has _____ vowels that never change pronunciation.', answer: '5', alt: 'five', caseSensitive: false },
                    { question: 'The Spanish word for "hello" is _____.', answer: 'hola', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 1.2: Pronunciation and Sounds',
                questions: [
                    {
                        question: 'Which sound does "J" make in "jamón"?',
                        options: ['/j/ like English "yes"', '/x/ like Scottish "loch"', '/h/ like English "hat"', '/dʒ/ like English "judge"'],
                        answer: '/x/ like Scottish "loch"'
                    },
                    {
                        question: 'Which sound does "LL" make in "llama"?',
                        options: ['/l/', '/ʝ/ like "y" in "yes"', '/j/', '/ʎ/'],
                        answer: '/ʝ/ like "y" in "yes"'
                    },
                    {
                        question: 'The letter "H" in "hola" is:',
                        options: ['pronounced like English "h"', 'silent', 'like /x/', 'like /h/'],
                        answer: 'silent'
                    },
                    {
                        question: 'How is "ñ" in "niño" pronounced?',
                        options: ['/n/', '/ɲ/ like "ny" in "canyon"', '/m/', '/ŋ/'],
                        answer: '/ɲ/ like "ny" in "canyon"'
                    },
                    {
                        question: 'What makes Spanish vowels different from English vowels?',
                        options: ['They glide', 'They are long', 'They are short and crisp, no glide', 'They change pronunciation'],
                        answer: 'They are short and crisp, no glide'
                    },
                    {
                        question: 'B and V in Spanish are:',
                        options: ['pronounced differently', 'pronounced the same way', 'B is silent', 'V is silent'],
                        answer: 'pronounced the same way'
                    },
                    {
                        question: 'Where is the stress in "casa" (ending in vowel)?',
                        options: ['First syllable (CA-sa)', 'Second syllable (ca-SA)', 'Both equally', 'No stress'],
                        answer: 'First syllable (CA-sa)'
                    },
                    {
                        question: 'Where is the stress in "comer" (ending in -r)?',
                        options: ['First syllable (CO-mer)', 'Second syllable (co-MER)', 'Both equally', 'No stress'],
                        answer: 'Second syllable (co-MER)'
                    }
                ]
            }
        ]
    },
    2: {
        title: 'Unit 2: Subject Pronouns and Ser',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 2.1: Conjugate Ser',
                questions: [
                    { question: 'Yo _____ estudiante. (I am a student)', answer: 'soy', caseSensitive: false },
                    { question: 'Tú _____ inteligente. (You are intelligent)', answer: 'eres', caseSensitive: false },
                    { question: 'Él _____ alto. (He is tall)', answer: 'es', caseSensitive: false },
                    { question: 'Nosotros _____ profesores. (We are teachers)', answer: 'somos', caseSensitive: false },
                    { question: 'Vosotros _____ de España. (You all are from Spain)', answer: 'sois', caseSensitive: false },
                    { question: 'Ellos _____ hermanos. (They are brothers)', answer: 'son', caseSensitive: false },
                    { question: 'Ella _____ de México. (She is from Mexico)', answer: 'es', caseSensitive: false },
                    { question: 'Usted _____ muy amable. (You are very kind)', answer: 'es', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 2.2: Ser Usage and Nationalities',
                questions: [
                    {
                        question: 'Juan es de España. Juan es _____.',
                        options: ['español', 'Español', 'española', 'españoles'],
                        answer: 'español'
                    },
                    {
                        question: 'María es de México. María es _____.',
                        options: ['mexicano', 'Mexicana', 'mexicana', 'mexicanos'],
                        answer: 'mexicana'
                    },
                    {
                        question: 'Ellas son de Francia. Ellas son _____.',
                        options: ['francés', 'francesa', 'franceses', 'francesas'],
                        answer: 'francesas'
                    },
                    {
                        question: 'Nosotros somos de Estados Unidos. Somos _____.',
                        options: ['estadounidense', 'estadounidenses', 'americano', 'americanos'],
                        answer: 'estadounidenses'
                    },
                    {
                        question: 'When would you use "usted" instead of "tú"?',
                        options: ['With a close friend', 'With your boss or stranger', 'With a child', 'With a peer'],
                        answer: 'With your boss or stranger'
                    },
                    {
                        question: 'Which sentence uses "ser" correctly?',
                        options: ['Soy médico (no article)', 'Soy un médico', 'Estoy médico', 'Tengo médico'],
                        answer: 'Soy médico (no article)'
                    },
                    {
                        question: 'Nationalities in Spanish are:',
                        options: ['Always capitalized', 'Never capitalized', 'Sometimes capitalized', 'Capitalized at start of sentence only'],
                        answer: 'Never capitalized'
                    }
                ]
            }
        ]
    },
    3: {
        title: 'Unit 3: Greetings and Introductions',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 3.1: Complete the Greetings',
                questions: [
                    { question: '_____ días. (Good morning)', answer: 'Buenos', caseSensitive: false },
                    { question: 'Buenas _____. (Good afternoon)', answer: 'tardes', caseSensitive: false },
                    { question: 'Buenas _____. (Good evening/night)', answer: 'noches', caseSensitive: false },
                    { question: '¿Cómo te _____? (What is your name? - informal)', answer: 'llamas', caseSensitive: false },
                    { question: 'Me _____ María. (My name is María)', answer: 'llamo', caseSensitive: false },
                    { question: '_____ gusto. (Nice to meet you)', answer: 'Mucho', caseSensitive: false },
                    { question: 'Hasta _____. (See you tomorrow)', answer: 'mañana', caseSensitive: false },
                    { question: '_____ luego. (See you later)', answer: 'Hasta', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 3.2: Appropriate Greetings and Responses',
                questions: [
                    {
                        question: 'What greeting would you use at 9:00 AM?',
                        options: ['Buenas noches', 'Buenas tardes', 'Buenos días', 'Hola'],
                        answer: 'Buenos días'
                    },
                    {
                        question: 'What greeting would you use at 3:00 PM?',
                        options: ['Buenos días', 'Buenas tardes', 'Buenas noches', 'Hasta luego'],
                        answer: 'Buenas tardes'
                    },
                    {
                        question: 'What greeting would you use at 9:00 PM?',
                        options: ['Buenos días', 'Buenas tardes', 'Buenas noches', 'Hasta pronto'],
                        answer: 'Buenas noches'
                    },
                    {
                        question: 'How do you respond to "Mucho gusto"?',
                        options: ['De nada', 'Igualmente', 'Por favor', 'Gracias'],
                        answer: 'Igualmente'
                    },
                    {
                        question: 'How do you ask "What is your name?" formally?',
                        options: ['¿Cómo te llamas?', '¿Cómo se llama usted?', '¿Qué es tu nombre?', '¿Cuál llamas?'],
                        answer: '¿Cómo se llama usted?'
                    },
                    {
                        question: 'How do you say "See you soon"?',
                        options: ['Hasta luego', 'Hasta mañana', 'Hasta pronto', 'Nos vemos'],
                        answer: 'Hasta pronto'
                    },
                    {
                        question: 'What does "¿Qué tal?" mean?',
                        options: ['What time is it?', 'How\'s it going?', 'What is your name?', 'Where are you?'],
                        answer: 'How\'s it going?'
                    },
                    {
                        question: 'How do you say "So-so"?',
                        options: ['Bien', 'Muy bien', 'Regular', 'Fenomenal'],
                        answer: 'Regular'
                    }
                ]
            }
        ]
    },
    4: {
        title: 'Unit 4: Articles and Gender',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 4.1: Definite and Indefinite Articles',
                questions: [
                    { question: '_____ libro (the book - masculine singular)', answer: 'el', caseSensitive: false },
                    { question: '_____ casa (the house - feminine singular)', answer: 'la', caseSensitive: false },
                    { question: '_____ libros (the books - masculine plural)', answer: 'los', caseSensitive: false },
                    { question: '_____ casas (the houses - feminine plural)', answer: 'las', caseSensitive: false },
                    { question: '_____ perro (a dog)', answer: 'un', caseSensitive: false },
                    { question: '_____ mesa (a table)', answer: 'una', caseSensitive: false },
                    { question: '_____ estudiantes (some students - masculine)', answer: 'unos', caseSensitive: false },
                    { question: '_____ amigas (some friends - feminine)', answer: 'unas', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 4.2: Gender Rules and Exceptions',
                questions: [
                    {
                        question: '_____ problema (the problem)',
                        options: ['el', 'la', 'los', 'las'],
                        answer: 'el'
                    },
                    {
                        question: '_____ mano (the hand)',
                        options: ['el', 'la', 'los', 'las'],
                        answer: 'la'
                    },
                    {
                        question: '_____ día (the day)',
                        options: ['el', 'la', 'los', 'las'],
                        answer: 'el'
                    },
                    {
                        question: '_____ foto (the photo - short for fotografía)',
                        options: ['el', 'la', 'los', 'las'],
                        answer: 'la'
                    },
                    {
                        question: '_____ universidad (the university)',
                        options: ['el', 'la', 'los', 'las'],
                        answer: 'la'
                    },
                    {
                        question: '_____ canción (the song)',
                        options: ['el', 'la', 'los', 'las'],
                        answer: 'la'
                    },
                    {
                        question: 'Words ending in -o are usually:',
                        options: ['Masculine', 'Feminine', 'Either', 'Neutral'],
                        answer: 'Masculine'
                    },
                    {
                        question: 'Words ending in -ión are usually:',
                        options: ['Masculine', 'Feminine', 'Either', 'Neutral'],
                        answer: 'Feminine'
                    }
                ]
            }
        ]
    },
    5: {
        title: 'Unit 5: Numbers 0-100',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 5.1: Write Numbers in Spanish',
                questions: [
                    { question: '0 = _____', answer: 'cero', caseSensitive: false },
                    { question: '7 = _____', answer: 'siete', caseSensitive: false },
                    { question: '15 = _____', answer: 'quince', caseSensitive: false },
                    { question: '20 = _____', answer: 'veinte', caseSensitive: false },
                    { question: '23 = _____', answer: 'veintitres', alt: 'veintitrés', caseSensitive: false },
                    { question: '31 = treinta y _____', answer: 'uno', caseSensitive: false },
                    { question: '48 = cuarenta y _____', answer: 'ocho', caseSensitive: false },
                    { question: '100 = _____', answer: 'cien', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 5.2: Number Recognition and Usage',
                questions: [
                    {
                        question: 'What is "dieciséis"?',
                        options: ['6', '16', '60', '66'],
                        answer: '16'
                    },
                    {
                        question: 'What is "cincuenta"?',
                        options: ['5', '15', '50', '500'],
                        answer: '50'
                    },
                    {
                        question: 'How do you say "91"?',
                        options: ['noventa y uno', 'noventaiuno', 'noventa uno', 'nueve uno'],
                        answer: 'noventa y uno'
                    },
                    {
                        question: 'What is "setenta y seis"?',
                        options: ['76', '67', '77', '66'],
                        answer: '76'
                    },
                    {
                        question: 'How do you write "21"?',
                        options: ['veinte y uno', 'veintiuno', 'veinti uno', 'ventuno'],
                        answer: 'veintiuno'
                    },
                    {
                        question: '"Uno" becomes "un" before:',
                        options: ['Feminine nouns', 'Masculine nouns', 'Plural nouns', 'Verbs'],
                        answer: 'Masculine nouns'
                    },
                    {
                        question: 'How do you ask "How old are you?" in Spanish?',
                        options: ['¿Qué edad tienes?', '¿Cuántos años tienes?', '¿Cuántos tienes?', '¿Qué años tienes?'],
                        answer: '¿Cuántos años tienes?'
                    }
                ]
            }
        ]
    },
    6: {
        title: 'Unit 6: Days, Months, and Dates',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 6.1: Days and Months',
                questions: [
                    { question: 'Monday in Spanish is _____.', answer: 'lunes', caseSensitive: false },
                    { question: 'Friday in Spanish is _____.', answer: 'viernes', caseSensitive: false },
                    { question: 'Sunday in Spanish is _____.', answer: 'domingo', caseSensitive: false },
                    { question: 'January in Spanish is _____.', answer: 'enero', caseSensitive: false },
                    { question: 'July in Spanish is _____.', answer: 'julio', caseSensitive: false },
                    { question: 'December in Spanish is _____.', answer: 'diciembre', caseSensitive: false },
                    { question: 'The weekend in Spanish is el fin de _____.', answer: 'semana', caseSensitive: false },
                    { question: 'Days and months in Spanish are _____ (capitalized/not capitalized).', answer: 'not capitalized', alt: 'not', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 6.2: Dates and Seasons',
                questions: [
                    {
                        question: 'How do you say "January 1st"?',
                        options: ['el primero de enero', 'el uno de enero', 'uno de enero', 'el primer enero'],
                        answer: 'el uno de enero'
                    },
                    {
                        question: 'How do you say "March 15th"?',
                        options: ['el quince de marzo', 'quince de marzo', 'marzo quince', 'el marzo quince'],
                        answer: 'el quince de marzo'
                    },
                    {
                        question: 'What does "¿Qué día es hoy?" mean?',
                        options: ['What time is it?', 'What day is today?', 'What date is today?', 'What is your day?'],
                        answer: 'What day is today?'
                    },
                    {
                        question: 'Spring in Spanish is:',
                        options: ['el verano', 'la primavera', 'el otoño', 'el invierno'],
                        answer: 'la primavera'
                    },
                    {
                        question: 'How do you say "in May"?',
                        options: ['a mayo', 'de mayo', 'en mayo', 'por mayo'],
                        answer: 'en mayo'
                    },
                    {
                        question: 'Which article do you use with days for "on Monday"?',
                        options: ['el lunes', 'la lunes', 'un lunes', 'lunes'],
                        answer: 'el lunes'
                    },
                    {
                        question: 'How do you say "every Monday" (on Mondays)?',
                        options: ['el lunes', 'los lunes', 'un lunes', 'lunes'],
                        answer: 'los lunes'
                    }
                ]
            }
        ]
    },
    7: {
        title: 'Unit 7: Colors and Adjectives',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 7.1: Adjective Agreement',
                questions: [
                    { question: 'El libro es _____. (rojo)', answer: 'rojo', caseSensitive: false },
                    { question: 'La casa es _____. (rojo)', answer: 'roja', caseSensitive: false },
                    { question: 'Los coches son _____. (azul)', answer: 'azules', caseSensitive: false },
                    { question: 'Las flores son _____. (amarillo)', answer: 'amarillas', caseSensitive: false },
                    { question: 'El perro es _____. (negro)', answer: 'negro', caseSensitive: false },
                    { question: 'La gata es _____. (blanco)', answer: 'blanca', caseSensitive: false },
                    { question: 'Los libros son _____. (verde)', answer: 'verdes', caseSensitive: false },
                    { question: 'Las mesas son _____. (grande)', answer: 'grandes', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 7.2: Colors and Adjective Placement',
                questions: [
                    {
                        question: 'How do you say "the red car"?',
                        options: ['el rojo coche', 'el coche rojo', 'el coche es rojo', 'rojo el coche'],
                        answer: 'el coche rojo'
                    },
                    {
                        question: 'How do you say "the green table"?',
                        options: ['la verde mesa', 'la mesa verde', 'verde la mesa', 'la mesa es verde'],
                        answer: 'la mesa verde'
                    },
                    {
                        question: 'Which color does NOT change for gender?',
                        options: ['rojo', 'negro', 'azul', 'blanco'],
                        answer: 'azul'
                    },
                    {
                        question: 'Which color does NOT change for gender?',
                        options: ['amarillo', 'morado', 'verde', 'negro'],
                        answer: 'verde'
                    },
                    {
                        question: 'In Spanish, most adjectives come:',
                        options: ['Before the noun', 'After the noun', 'Either position', 'It depends on the adjective'],
                        answer: 'After the noun'
                    },
                    {
                        question: 'How do you make "azul" plural?',
                        options: ['azuls', 'azules', 'azuless', 'azul'],
                        answer: 'azules'
                    },
                    {
                        question: 'What is "pink" in Spanish?',
                        options: ['rojo', 'rosa', 'morado', 'naranja'],
                        answer: 'rosa'
                    }
                ]
            }
        ]
    },
    8: {
        title: 'Unit 8: The Verb "Tener" (To Have)',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 8.1: Conjugate Tener',
                questions: [
                    { question: 'Yo _____ un perro. (I have)', answer: 'tengo', caseSensitive: false },
                    { question: 'Tú _____ dos hermanos. (You have)', answer: 'tienes', caseSensitive: false },
                    { question: 'Ella _____ una casa grande. (She has)', answer: 'tiene', caseSensitive: false },
                    { question: 'Nosotros _____ un coche rojo. (We have)', answer: 'tenemos', caseSensitive: false },
                    { question: 'Vosotros _____ hambre. (You all have)', answer: 'teneis', alt: 'tenéis', caseSensitive: false },
                    { question: 'Ellos _____ sed. (They have)', answer: 'tienen', caseSensitive: false },
                    { question: 'Yo _____ 25 años. (I am 25 years old)', answer: 'tengo', caseSensitive: false },
                    { question: '¿Cuántos años _____ tú? (How old are you?)', answer: 'tienes', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 8.2: Tener Expressions',
                questions: [
                    {
                        question: 'How do you say "I am hungry" in Spanish?',
                        options: ['Soy hambre', 'Estoy hambre', 'Tengo hambre', 'Hay hambre'],
                        answer: 'Tengo hambre'
                    },
                    {
                        question: 'How do you say "She is thirsty"?',
                        options: ['Ella es sed', 'Ella está sed', 'Ella tiene sed', 'Ella hay sed'],
                        answer: 'Ella tiene sed'
                    },
                    {
                        question: 'How do you say "We are cold"?',
                        options: ['Somos frío', 'Estamos frío', 'Tenemos frío', 'Hacemos frío'],
                        answer: 'Tenemos frío'
                    },
                    {
                        question: 'How do you say "You are right"?',
                        options: ['Eres razón', 'Estás razón', 'Tienes razón', 'Haces razón'],
                        answer: 'Tienes razón'
                    },
                    {
                        question: 'What does "tener prisa" mean?',
                        options: ['to be happy', 'to be in a hurry', 'to be tired', 'to be afraid'],
                        answer: 'to be in a hurry'
                    },
                    {
                        question: 'What does "tener miedo" mean?',
                        options: ['to be angry', 'to be afraid', 'to be tired', 'to be hungry'],
                        answer: 'to be afraid'
                    },
                    {
                        question: 'How do you say "I have to study"?',
                        options: ['Tengo estudiar', 'Tengo que estudiar', 'Tengo de estudiar', 'Tengo a estudiar'],
                        answer: 'Tengo que estudiar'
                    },
                    {
                        question: 'How do you express age in Spanish?',
                        options: ['Use ser + años', 'Use estar + años', 'Use tener + años', 'Use hay + años'],
                        answer: 'Use tener + años'
                    }
                ]
            }
        ]
    },
    9: {
        title: 'Unit 9: Regular -AR Verbs (Present Tense)',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 9.1: Conjugate -AR Verbs',
                questions: [
                    { question: 'Yo _____ español. (hablar)', answer: 'hablo', caseSensitive: false },
                    { question: 'Tú _____ mucho. (estudiar)', answer: 'estudias', caseSensitive: false },
                    { question: 'Ella _____ en un hospital. (trabajar)', answer: 'trabaja', caseSensitive: false },
                    { question: 'Nosotros _____ salsa. (bailar)', answer: 'bailamos', caseSensitive: false },
                    { question: 'Vosotros _____ al parque. (caminar)', answer: 'camináis', alt: 'caminais', caseSensitive: false },
                    { question: 'Ellos _____ música. (escuchar)', answer: 'escuchan', caseSensitive: false },
                    { question: 'Yo _____ en la piscina. (nadar)', answer: 'nado', caseSensitive: false },
                    { question: 'Nosotros _____ pizza. (comprar)', answer: 'compramos', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 9.2: -AR Verb Usage',
                questions: [
                    {
                        question: 'Yo _____ en la biblioteca. (estudiar)',
                        options: ['estudio', 'estudias', 'estudia', 'estudian'],
                        answer: 'estudio'
                    },
                    {
                        question: 'Tú _____ la televisión. (mirar)',
                        options: ['miro', 'miras', 'mira', 'miran'],
                        answer: 'miras'
                    },
                    {
                        question: 'Nosotros _____ español. (enseñar)',
                        options: ['enseño', 'enseñas', 'enseña', 'enseñamos'],
                        answer: 'enseñamos'
                    },
                    {
                        question: 'Ellas _____ la cena. (cocinar)',
                        options: ['cocino', 'cocinas', 'cocina', 'cocinan'],
                        answer: 'cocinan'
                    },
                    {
                        question: 'How do you say "I don\'t speak French"?',
                        options: ['Hablo no francés', 'No hablo francés', 'No francés hablo', 'Hablo francés no'],
                        answer: 'No hablo francés'
                    },
                    {
                        question: 'What is the -AR verb ending for "yo"?',
                        options: ['-o', '-as', '-a', '-amos'],
                        answer: '-o'
                    },
                    {
                        question: 'What is the -AR verb ending for "nosotros"?',
                        options: ['-o', '-as', '-a', '-amos'],
                        answer: '-amos'
                    },
                    {
                        question: 'Subject pronouns in Spanish are:',
                        options: ['Always required', 'Never used', 'Often optional', 'Only for emphasis'],
                        answer: 'Often optional'
                    }
                ]
            }
        ]
    },
    10: {
        title: 'Unit 10: Regular -ER and -IR Verbs (Present Tense)',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 10.1: Conjugate -ER and -IR Verbs',
                questions: [
                    { question: 'Yo _____ frutas. (comer - ER)', answer: 'como', caseSensitive: false },
                    { question: 'Tú _____ agua. (beber - ER)', answer: 'bebes', caseSensitive: false },
                    { question: 'Ella _____ un libro. (leer - ER)', answer: 'lee', caseSensitive: false },
                    { question: 'Nosotros _____ en Madrid. (vivir - IR)', answer: 'vivimos', caseSensitive: false },
                    { question: 'Vosotros _____ cartas. (escribir - IR)', answer: 'escribis', alt: 'escribís', caseSensitive: false },
                    { question: 'Ellos _____ español. (aprender - ER)', answer: 'aprenden', caseSensitive: false },
                    { question: 'Yo _____ la puerta. (abrir - IR)', answer: 'abro', caseSensitive: false },
                    { question: 'Nosotros _____ en el parque. (correr - ER)', answer: 'corremos', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 10.2: -ER and -IR Verb Recognition',
                questions: [
                    {
                        question: 'Yo _____ en Barcelona. (vivir)',
                        options: ['vivo', 'vives', 'vive', 'viven'],
                        answer: 'vivo'
                    },
                    {
                        question: 'Tú _____ mucho. (leer)',
                        options: ['leo', 'lees', 'lee', 'leen'],
                        answer: 'lees'
                    },
                    {
                        question: 'Nosotros _____ regalos. (recibir)',
                        options: ['recibo', 'recibes', 'recibe', 'recibimos'],
                        answer: 'recibimos'
                    },
                    {
                        question: 'Ellas _____ chocolate. (vender)',
                        options: ['vendo', 'vendes', 'vende', 'venden'],
                        answer: 'venden'
                    },
                    {
                        question: 'What is the main difference between -ER and -IR verbs in present tense?',
                        options: ['All forms are different', 'Only nosotros and vosotros differ', 'They are exactly the same', 'Only yo form differs'],
                        answer: 'Only nosotros and vosotros differ'
                    },
                    {
                        question: 'What is the -ER ending for "nosotros"?',
                        options: ['-amos', '-emos', '-imos', '-emos'],
                        answer: '-emos'
                    },
                    {
                        question: 'What is the -IR ending for "nosotros"?',
                        options: ['-amos', '-emos', '-imos', '-amos'],
                        answer: '-imos'
                    },
                    {
                        question: 'All three verb types (-AR, -ER, -IR) use which ending for "yo"?',
                        options: ['-o', '-as/-es', '-a/-e', '-amos/-emos/-imos'],
                        answer: '-o'
                    }
                ]
            }
        ]
    },
    11: {
        title: 'Unit 11: Family and Relationships',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 11.1: Family Vocabulary and Possessives',
                questions: [
                    { question: 'My father in Spanish is _____ padre.', answer: 'mi', caseSensitive: false },
                    { question: 'Your (informal) mother is _____ madre.', answer: 'tu', caseSensitive: false },
                    { question: 'Our grandmother is _____ abuela.', answer: 'nuestra', caseSensitive: false },
                    { question: 'Their siblings are _____ hermanos.', answer: 'sus', caseSensitive: false },
                    { question: 'The male word for "brother" is _____.', answer: 'hermano', caseSensitive: false },
                    { question: 'The female word for "sister" is _____.', answer: 'hermana', caseSensitive: false },
                    { question: 'The word for "parents" is _____ padres.', answer: 'los', caseSensitive: false },
                    { question: 'My older brother is mi hermano _____.', answer: 'mayor', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 11.2: Family Relationships',
                questions: [
                    {
                        question: 'How do you say "my children"?',
                        options: ['mi hijos', 'mis hijos', 'mi hijo', 'mis hijo'],
                        answer: 'mis hijos'
                    },
                    {
                        question: 'How do you say "our mother"?',
                        options: ['nuestro madre', 'nuestra madre', 'nuestros madre', 'nuestras madre'],
                        answer: 'nuestra madre'
                    },
                    {
                        question: 'How do you say "their aunt"?',
                        options: ['su tía', 'sus tía', 'su tío', 'sus tías'],
                        answer: 'su tía'
                    },
                    {
                        question: 'What does "los hermanos" mean?',
                        options: ['The brothers', 'The sisters', 'The siblings (brothers and/or sisters)', 'The parents'],
                        answer: 'The siblings (brothers and/or sisters)'
                    },
                    {
                        question: 'How do you ask "How many siblings do you have?"',
                        options: ['¿Qué hermanos tienes?', '¿Cuántos hermanos tienes?', '¿Cuál hermanos tienes?', '¿Dónde hermanos tienes?'],
                        answer: '¿Cuántos hermanos tienes?'
                    },
                    {
                        question: 'What is "nephew" in Spanish?',
                        options: ['el tío', 'el primo', 'el sobrino', 'el hijo'],
                        answer: 'el sobrino'
                    },
                    {
                        question: 'Possessive adjectives agree with:',
                        options: ['The possessor', 'The thing being possessed', 'Both possessor and possessed', 'Neither'],
                        answer: 'The thing being possessed'
                    }
                ]
            }
        ]
    },
    12: {
        title: 'Unit 12: The Verb "Ir" (To Go) and Places',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 12.1: Conjugate Ir and Places',
                questions: [
                    { question: 'Yo _____ a la escuela. (I go)', answer: 'voy', caseSensitive: false },
                    { question: 'Tú _____ al parque. (You go)', answer: 'vas', caseSensitive: false },
                    { question: 'Ella _____ a casa. (She goes)', answer: 'va', caseSensitive: false },
                    { question: 'Nosotros _____ al cine. (We go)', answer: 'vamos', caseSensitive: false },
                    { question: 'Vosotros _____ a la playa. (You all go)', answer: 'vais', alt: 'váis', caseSensitive: false },
                    { question: 'Ellos _____ al supermercado. (They go)', answer: 'van', caseSensitive: false },
                    { question: 'Yo _____ a estudiar. (I am going to study)', answer: 'voy', caseSensitive: false },
                    { question: 'a + el = _____ (contraction)', answer: 'al', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 12.2: Ir Usage and Near Future',
                questions: [
                    {
                        question: 'How do you say "I am going to the library"?',
                        options: ['Voy la biblioteca', 'Voy a la biblioteca', 'Voy en la biblioteca', 'Voy por la biblioteca'],
                        answer: 'Voy a la biblioteca'
                    },
                    {
                        question: 'How do you say "We are going home"?',
                        options: ['Vamos a la casa', 'Vamos a casa', 'Vamos en casa', 'Vamos la casa'],
                        answer: 'Vamos a casa'
                    },
                    {
                        question: 'How do you say "I am going to eat"?',
                        options: ['Voy comer', 'Voy a comer', 'Voy de comer', 'Voy por comer'],
                        answer: 'Voy a comer'
                    },
                    {
                        question: 'How do you ask "Where are you going?"',
                        options: ['¿Dónde vas?', '¿Adónde vas?', '¿Qué vas?', '¿Cuándo vas?'],
                        answer: '¿Adónde vas?'
                    },
                    {
                        question: 'What is "the restaurant" in Spanish?',
                        options: ['el restaurante', 'la restaurante', 'el restauranto', 'la restauranto'],
                        answer: 'el restaurante'
                    },
                    {
                        question: 'What is "the beach" in Spanish?',
                        options: ['el playa', 'la playa', 'el playo', 'la playo'],
                        answer: 'la playa'
                    },
                    {
                        question: 'The verb "ir" is:',
                        options: ['Regular', 'Slightly irregular', 'Very irregular', 'Stem-changing'],
                        answer: 'Very irregular'
                    },
                    {
                        question: 'To form the near future, use:',
                        options: ['ir + infinitive', 'ir + a + infinitive', 'ir + de + infinitive', 'ir + que + infinitive'],
                        answer: 'ir + a + infinitive'
                    }
                ]
            }
        ]
    },
    13: {
        title: 'Unit 13: Telling Time and Daily Routines',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 13.1: Tell the Time',
                questions: [
                    { question: 'It is 1:00. Es _____ una.', answer: 'la', caseSensitive: false },
                    { question: 'It is 3:00. Son _____ tres.', answer: 'las', caseSensitive: false },
                    { question: 'It is 2:15. Son las dos y _____.', answer: 'cuarto', caseSensitive: false },
                    { question: 'It is 4:30. Son las cuatro y _____.', answer: 'media', caseSensitive: false },
                    { question: 'It is 5:45. Son las seis _____ cuarto.', answer: 'menos', caseSensitive: false },
                    { question: 'At what time? ¿A _____ hora?', answer: 'que', alt: 'qué', caseSensitive: false },
                    { question: '8:00 AM is las ocho de la _____.', answer: 'mañana', caseSensitive: false },
                    { question: '9:00 PM is las nueve de la _____.', answer: 'noche', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 13.2: Time and Daily Routines',
                questions: [
                    {
                        question: 'What time is "Son las tres y veinte"?',
                        options: ['3:20', '2:20', '3:30', '3:15'],
                        answer: '3:20'
                    },
                    {
                        question: 'What time is "Son las cinco menos diez"?',
                        options: ['5:10', '4:50', '5:50', '4:10'],
                        answer: '4:50'
                    },
                    {
                        question: 'How do you say "It is noon"?',
                        options: ['Es mediodía', 'Es medianoche', 'Son las doce', 'Es las doce'],
                        answer: 'Es mediodía'
                    },
                    {
                        question: 'How do you say "at 7:30"?',
                        options: ['a las siete y media', 'en las siete y media', 'por las siete y media', 'de las siete y media'],
                        answer: 'a las siete y media'
                    },
                    {
                        question: 'What does "desayunar" mean?',
                        options: ['to have lunch', 'to have breakfast', 'to have dinner', 'to have a snack'],
                        answer: 'to have breakfast'
                    },
                    {
                        question: 'What does "acostarse" mean?',
                        options: ['to wake up', 'to get up', 'to go to bed', 'to shower'],
                        answer: 'to go to bed'
                    },
                    {
                        question: 'For 1:00, use:',
                        options: ['Es la una', 'Son la una', 'Es las una', 'Son las una'],
                        answer: 'Es la una'
                    },
                    {
                        question: 'For all other hours, use:',
                        options: ['Es la', 'Es las', 'Son la', 'Son las'],
                        answer: 'Son las'
                    }
                ]
            }
        ]
    },
    14: {
        title: 'Unit 14: Food and Drinks',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 14.1: Food Vocabulary and Gustar',
                questions: [
                    { question: '_____ gusta el café. (I like coffee)', answer: 'Me', caseSensitive: false },
                    { question: 'Te _____ las manzanas. (You like apples)', answer: 'gustan', caseSensitive: false },
                    { question: 'Le _____ el pan. (He/She likes bread)', answer: 'gusta', caseSensitive: false },
                    { question: 'Nos _____ las frutas. (We like fruits)', answer: 'gustan', caseSensitive: false },
                    { question: 'The breakfast in Spanish is el _____.', answer: 'desayuno', caseSensitive: false },
                    { question: 'The dinner in Spanish is la _____.', answer: 'cena', caseSensitive: false },
                    { question: 'Apple in Spanish is la _____.', answer: 'manzana', caseSensitive: false },
                    { question: 'Chicken in Spanish is el _____.', answer: 'pollo', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 14.2: Food, Drinks, and Gustar',
                questions: [
                    {
                        question: 'How do you say "I like pizza" (singular)?',
                        options: ['Me gusta la pizza', 'Me gustan la pizza', 'Me gusta las pizzas', 'Me gustan las pizzas'],
                        answer: 'Me gusta la pizza'
                    },
                    {
                        question: 'How do you say "I like apples" (plural)?',
                        options: ['Me gusta las manzanas', 'Me gustan las manzanas', 'Me gusta la manzana', 'Me gusto las manzanas'],
                        answer: 'Me gustan las manzanas'
                    },
                    {
                        question: 'What is "water" in Spanish (with article)?',
                        options: ['la agua', 'el agua', 'las aguas', 'los aguas'],
                        answer: 'el agua'
                    },
                    {
                        question: 'How do you say "I would like" (polite)?',
                        options: ['Quiero', 'Quisiera', 'Quise', 'Querría'],
                        answer: 'Quisiera'
                    },
                    {
                        question: 'What does "la cuenta, por favor" mean?',
                        options: ['The menu, please', 'The check, please', 'The bill, please', 'Both B and C'],
                        answer: 'Both B and C'
                    },
                    {
                        question: 'What is "potato" in Latin America?',
                        options: ['la papa', 'la patata', 'el papa', 'el patata'],
                        answer: 'la papa'
                    },
                    {
                        question: 'Use "gusta" with:',
                        options: ['Singular nouns only', 'Plural nouns only', 'Singular nouns and infinitives', 'Plural nouns and infinitives'],
                        answer: 'Singular nouns and infinitives'
                    },
                    {
                        question: 'Use "gustan" with:',
                        options: ['Singular nouns', 'Plural nouns', 'Infinitives', 'Both A and C'],
                        answer: 'Plural nouns'
                    }
                ]
            }
        ]
    },
    15: {
        title: 'Unit 15: Weather and Seasons',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 15.1: Weather Expressions',
                questions: [
                    { question: 'It is sunny. _____ sol.', answer: 'Hace', caseSensitive: false },
                    { question: 'It is hot. Hace _____.', answer: 'calor', caseSensitive: false },
                    { question: 'It is cold. Hace _____.', answer: 'frio', alt: 'frío', caseSensitive: false },
                    { question: 'It is raining. _____.', answer: 'Llueve', caseSensitive: false },
                    { question: 'It is snowing. _____.', answer: 'Nieva', caseSensitive: false },
                    { question: 'It is windy. Hace _____.', answer: 'viento', caseSensitive: false },
                    { question: 'It is cloudy. Está _____.', answer: 'nublado', caseSensitive: false },
                    { question: 'The weather is nice. Hace _____ tiempo.', answer: 'buen', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 15.2: Weather and Seasons',
                questions: [
                    {
                        question: 'How do you ask "What\'s the weather like?"',
                        options: ['¿Qué hora hace?', '¿Qué tiempo hace?', '¿Cómo hace?', '¿Cuál tiempo hace?'],
                        answer: '¿Qué tiempo hace?'
                    },
                    {
                        question: 'Summer in Spanish is:',
                        options: ['la primavera', 'el verano', 'el otoño', 'el invierno'],
                        answer: 'el verano'
                    },
                    {
                        question: 'Winter in Spanish is:',
                        options: ['la primavera', 'el verano', 'el otoño', 'el invierno'],
                        answer: 'el invierno'
                    },
                    {
                        question: 'How do you say "It is 25 degrees"?',
                        options: ['Hace 25 grados', 'Estamos a 25 grados', 'Es 25 grados', 'Both A and B'],
                        answer: 'Both A and B'
                    },
                    {
                        question: 'Most weather expressions use which verb?',
                        options: ['ser', 'estar', 'hacer', 'tener'],
                        answer: 'hacer'
                    },
                    {
                        question: 'What is "rain" (the noun) in Spanish?',
                        options: ['el lluvia', 'la lluvia', 'el llover', 'la llover'],
                        answer: 'la lluvia'
                    },
                    {
                        question: 'What is "snow" (the noun) in Spanish?',
                        options: ['el nieve', 'la nieve', 'el nevar', 'la nevar'],
                        answer: 'la nieve'
                    },
                    {
                        question: 'Most Spanish-speaking countries use:',
                        options: ['Fahrenheit', 'Celsius', 'Kelvin', 'Both A and B'],
                        answer: 'Celsius'
                    }
                ]
            }
        ]
    },
    16: {
        title: 'Unit 16: Reflexive Verbs',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 16.1: Conjugate Reflexive Verbs',
                questions: [
                    { question: 'Yo _____ _____ a las siete. (despertarse)', answer: 'me despierto', caseSensitive: false },
                    { question: 'Tú _____ _____ temprano. (levantarse)', answer: 'te levantas', caseSensitive: false },
                    { question: 'Ella _____ _____ todos los días. (ducharse)', answer: 'se ducha', caseSensitive: false },
                    { question: 'Nosotros _____ _____ los dientes. (cepillarse)', answer: 'nos cepillamos', caseSensitive: false },
                    { question: 'Ellos _____ _____ tarde. (acostarse)', answer: 'se acuestan', caseSensitive: false },
                    { question: 'Yo _____ _____ María. (llamarse)', answer: 'me llamo', caseSensitive: false },
                    { question: '¿Cómo _____ _____? (tú, llamarse)', answer: 'te llamas', caseSensitive: false },
                    { question: 'Nosotros _____ _____ rápidamente. (vestirse)', answer: 'nos vestimos', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 16.2: Reflexive Pronouns and Daily Routine',
                questions: [
                    {
                        question: 'Which reflexive pronoun goes with "yo"?',
                        options: ['me', 'te', 'se', 'nos'],
                        answer: 'me'
                    },
                    {
                        question: '"Levantarse" means:',
                        options: ['to go to bed', 'to get up', 'to wake up', 'to shower'],
                        answer: 'to get up'
                    },
                    {
                        question: '"Acostarse" means:',
                        options: ['to wake up', 'to get up', 'to go to bed', 'to get dressed'],
                        answer: 'to go to bed'
                    },
                    {
                        question: 'Ella _____ ducha por la mañana.',
                        options: ['me', 'te', 'se', 'nos'],
                        answer: 'se'
                    },
                    {
                        question: '"Despertarse" is stem-changing:',
                        options: ['o→ue', 'e→ie', 'e→i', 'no stem change'],
                        answer: 'e→ie'
                    },
                    {
                        question: 'Nosotros _____ divertimos mucho.',
                        options: ['me', 'te', 'se', 'nos'],
                        answer: 'nos'
                    },
                    {
                        question: '"Vestirse" means:',
                        options: ['to take off clothes', 'to get dressed', 'to wash oneself', 'to comb hair'],
                        answer: 'to get dressed'
                    },
                    {
                        question: 'Where does the reflexive pronoun go?',
                        options: ['after the conjugated verb', 'before the conjugated verb', 'at the end of the sentence', 'at the beginning'],
                        answer: 'before the conjugated verb'
                    }
                ]
            }
        ]
    },
    17: {
        title: 'Unit 17: The Preterite Tense (Regular Verbs)',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 17.1: Preterite Regular Verbs',
                questions: [
                    { question: 'Yo _____ español ayer. (hablar)', answer: 'hable', alt: 'hablé', caseSensitive: false },
                    { question: 'Tú _____ pizza anoche. (comer)', answer: 'comiste', caseSensitive: false },
                    { question: 'Ella _____ en Madrid. (vivir)', answer: 'vivio', alt: 'vivió', caseSensitive: false },
                    { question: 'Nosotros _____ mucho. (trabajar)', answer: 'trabajamos', caseSensitive: false },
                    { question: 'Ellos _____ una carta. (escribir)', answer: 'escribieron', caseSensitive: false },
                    { question: 'Yo _____ en la biblioteca. (estudiar)', answer: 'estudie', alt: 'estudié', caseSensitive: false },
                    { question: 'Tú _____ el libro. (leer)', answer: 'leiste', alt: 'leíste', caseSensitive: false },
                    { question: 'Nosotros _____ la puerta. (abrir)', answer: 'abrimos', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 17.2: Preterite Usage and Time Expressions',
                questions: [
                    {
                        question: 'Which time expression signals preterite?',
                        options: ['siempre', 'todos los días', 'ayer', 'generalmente'],
                        answer: 'ayer'
                    },
                    {
                        question: 'Preterite is used for:',
                        options: ['habitual actions', 'completed actions', 'ongoing actions', 'future actions'],
                        answer: 'completed actions'
                    },
                    {
                        question: 'Ayer yo _____ pizza. (comer)',
                        options: ['comí', 'comía', 'como', 'comeré'],
                        answer: 'comí'
                    },
                    {
                        question: 'La semana pasada ellos _____ a México. (viajar)',
                        options: ['viajan', 'viajaban', 'viajaron', 'viajarán'],
                        answer: 'viajaron'
                    },
                    {
                        question: 'The nosotros form of -AR verbs is the same in present and preterite.',
                        options: ['True', 'False'],
                        answer: 'True'
                    },
                    {
                        question: 'Which ending is preterite -AR (yo)?',
                        options: ['-o', '-é', '-í', '-aba'],
                        answer: '-é'
                    },
                    {
                        question: 'Which ending is preterite -ER/-IR (tú)?',
                        options: ['-aste', '-iste', '-es', '-ías'],
                        answer: '-iste'
                    },
                    {
                        question: 'Anoche _____ en casa. (nosotros, comer)',
                        options: ['comemos', 'comíamos', 'comimos', 'comeremos'],
                        answer: 'comimos'
                    }
                ]
            }
        ]
    },
    18: {
        title: 'Unit 18: Irregular Preterite Verbs (Part 1)',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 18.1: Irregular Preterite Verbs',
                questions: [
                    { question: 'Yo _____ al cine. (ir)', answer: 'fui', caseSensitive: false },
                    { question: 'Tú _____ la tarea. (hacer)', answer: 'hiciste', caseSensitive: false },
                    { question: 'Él _____ que salir. (tener)', answer: 'tuvo', caseSensitive: false },
                    { question: 'Nosotros _____ en casa. (estar)', answer: 'estuvimos', caseSensitive: false },
                    { question: 'Ellos _____ estudiantes. (ser)', answer: 'fueron', caseSensitive: false },
                    { question: 'Yo _____ venir. (poder)', answer: 'pude', caseSensitive: false },
                    { question: 'Ella _____ el libro en la mesa. (poner)', answer: 'puso', caseSensitive: false },
                    { question: '¿Qué _____ tú ayer? (hacer)', answer: 'hiciste', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 18.2: Ser/Ir and Other Irregulars',
                questions: [
                    {
                        question: 'Ser and ir have identical forms in the preterite.',
                        options: ['True', 'False'],
                        answer: 'True'
                    },
                    {
                        question: 'Ayer _____ al parque. (ir)',
                        options: ['fui', 'fue', 'iba', 'va'],
                        answer: 'fui'
                    },
                    {
                        question: 'Ella _____ médica. (ser - preterite)',
                        options: ['fue', 'era', 'es', 'fui'],
                        answer: 'fue'
                    },
                    {
                        question: 'In "hizo" the c changes to z to:',
                        options: ['look better', 'maintain the /s/ sound', 'add emphasis', 'follow spelling rules'],
                        answer: 'maintain the /s/ sound'
                    },
                    {
                        question: 'Nosotros _____ la verdad. (saber)',
                        options: ['sabimos', 'supimos', 'sabemos', 'sepamos'],
                        answer: 'supimos'
                    },
                    {
                        question: 'Ellos _____ temprano. (venir)',
                        options: ['venieron', 'vinieron', 'vienen', 'venían'],
                        answer: 'vinieron'
                    },
                    {
                        question: 'Which verb does NOT follow the pattern tuve/tuvo?',
                        options: ['estar (estuve)', 'poder (pude)', 'hacer (hice)', 'poner (puse)'],
                        answer: 'hacer (hice)'
                    },
                    {
                        question: 'Context tells us if "fue" means:',
                        options: ['he was or he went', 'I was or I went', 'they were', 'we went'],
                        answer: 'he was or he went'
                    }
                ]
            }
        ]
    },
    19: {
        title: 'Unit 19: Direct Object Pronouns',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 19.1: Replace with Direct Object Pronouns',
                questions: [
                    { question: 'Veo la película. → _____ veo.', answer: 'La', caseSensitive: false },
                    { question: 'Como el pan. → _____ como.', answer: 'Lo', caseSensitive: false },
                    { question: 'Compro los libros. → _____ compro.', answer: 'Los', caseSensitive: false },
                    { question: 'Ayudo a mi madre. → _____ ayudo.', answer: 'La', caseSensitive: false },
                    { question: 'No tengo las llaves. → No _____ tengo.', answer: 'las', caseSensitive: false },
                    { question: 'Conozco a Juan. → _____ conozco.', answer: 'Lo', caseSensitive: false },
                    { question: '¿Me ayudas? Sí, _____ ayudo.', answer: 'te', caseSensitive: false },
                    { question: 'Voy a ver la película. → Voy a ver_____.', answer: 'la', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 19.2: Direct Object Pronoun Usage',
                questions: [
                    {
                        question: 'Which pronoun replaces "el libro"?',
                        options: ['lo', 'la', 'los', 'las'],
                        answer: 'lo'
                    },
                    {
                        question: 'Which pronoun replaces "las películas"?',
                        options: ['lo', 'la', 'los', 'las'],
                        answer: 'las'
                    },
                    {
                        question: 'Direct object pronouns go _____ conjugated verbs.',
                        options: ['before', 'after', 'inside', 'nowhere near'],
                        answer: 'before'
                    },
                    {
                        question: 'With infinitives, pronouns can:',
                        options: ['only go before', 'only attach to the end', 'go before or attach to the end', 'never be used'],
                        answer: 'go before or attach to the end'
                    },
                    {
                        question: 'Estoy viendo la película. → _____ estoy viendo.',
                        options: ['Lo', 'La', 'Los', 'Las'],
                        answer: 'La'
                    },
                    {
                        question: 'The direct object answers:',
                        options: ['who? what?', 'when? where?', 'how? why?', 'to whom?'],
                        answer: 'who? what?'
                    },
                    {
                        question: 'When the direct object is a person, use:',
                        options: ['a before the noun', 'de before the noun', 'en before the noun', 'no preposition'],
                        answer: 'a before the noun'
                    },
                    {
                        question: '¿Tienes el libro? Sí, _____ tengo.',
                        options: ['lo', 'la', 'le', 'me'],
                        answer: 'lo'
                    }
                ]
            }
        ]
    },
    20: {
        title: 'Unit 20: Comparisons and Superlatives',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 20.1: Comparisons',
                questions: [
                    { question: 'Juan es más alto _____ Pedro.', answer: 'que', caseSensitive: false },
                    { question: 'María es menos alta _____ Ana.', answer: 'que', caseSensitive: false },
                    { question: 'Soy tan alto _____ tú.', answer: 'como', caseSensitive: false },
                    { question: 'Tengo _____ libros _____ tú. (as many...as)', answer: 'tantos como', caseSensitive: false },
                    { question: 'Este libro es _____ que ese. (better)', answer: 'mejor', caseSensitive: false },
                    { question: 'Hoy está _____ que ayer. (worse)', answer: 'peor', caseSensitive: false },
                    { question: 'Mi hermano _____ tiene 20 años. (older)', answer: 'mayor', caseSensitive: false },
                    { question: 'Tengo más _____ 20 años.', answer: 'de', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 20.2: Superlatives and Irregular Forms',
                questions: [
                    {
                        question: '"The tallest" in Spanish:',
                        options: ['el más alto', 'más alto', 'el alto', 'altísimo'],
                        answer: 'el más alto'
                    },
                    {
                        question: 'Say "better" NOT:',
                        options: ['mejor', 'más bueno', 'buenísimo', 'muy bueno'],
                        answer: 'más bueno'
                    },
                    {
                        question: 'Say "worse" NOT:',
                        options: ['peor', 'más malo', 'malísimo', 'muy malo'],
                        answer: 'más malo'
                    },
                    {
                        question: 'Use más/menos _____ before numbers.',
                        options: ['que', 'de', 'como', 'tan'],
                        answer: 'de'
                    },
                    {
                        question: 'Pedro es _____ de la clase. (the tallest)',
                        options: ['más alto', 'el más alto', 'altísimo', 'muy alto'],
                        answer: 'el más alto'
                    },
                    {
                        question: 'Es el _____ restaurante de la ciudad. (best)',
                        options: ['más bueno', 'mejor', 'buenísimo', 'muy bueno'],
                        answer: 'mejor'
                    },
                    {
                        question: 'The absolute superlative -ísimo means:',
                        options: ['very very / extremely', 'the most', 'more than', 'less than'],
                        answer: 'very very / extremely'
                    },
                    {
                        question: 'La comida está _____ (extremely delicious)',
                        options: ['rica', 'más rica', 'la más rica', 'riquísima'],
                        answer: 'riquísima'
                    }
                ]
            }
        ]
    },
    21: {
        title: 'Unit 21: The Imperfect Tense',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 21.1: Conjugate Imperfect',
                questions: [
                    { question: 'Yo _____ fútbol de niño. (jugar)', answer: 'jugaba', caseSensitive: false },
                    { question: 'Tú _____ mucho. (comer)', answer: 'comias', alt: 'comías', caseSensitive: false },
                    { question: 'Ella _____ en España. (vivir)', answer: 'vivia', alt: 'vivía', caseSensitive: false },
                    { question: 'Nosotros _____ amigos. (ser)', answer: 'eramos', alt: 'éramos', caseSensitive: false },
                    { question: 'Ellos _____ al parque todos los días. (ir)', answer: 'iban', caseSensitive: false },
                    { question: 'Yo _____ la televisión. (ver)', answer: 'veia', alt: 'veía', caseSensitive: false },
                    { question: 'Tú _____ mucho. (trabajar)', answer: 'trabajabas', caseSensitive: false },
                    { question: 'Cuando _____ joven, vivía aquí. (ser)', answer: 'era', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 21.2: Imperfect vs. Preterite',
                questions: [
                    {
                        question: 'How many verbs are irregular in the imperfect?',
                        options: ['none', 'three', 'many', 'all'],
                        answer: 'three'
                    },
                    {
                        question: 'The imperfect is used for:',
                        options: ['completed actions', 'habitual/ongoing past actions', 'future actions', 'commands'],
                        answer: 'habitual/ongoing past actions'
                    },
                    {
                        question: 'De niño, _____ pizza todos los viernes.',
                        options: ['comí', 'comía', 'como', 'he comido'],
                        answer: 'comía'
                    },
                    {
                        question: 'Ayer _____ pizza. (one time)',
                        options: ['comí', 'comía', 'como', 'he comido'],
                        answer: 'comí'
                    },
                    {
                        question: 'Which signals imperfect?',
                        options: ['ayer', 'todos los días', 'anoche', 'la semana pasada'],
                        answer: 'todos los días'
                    },
                    {
                        question: '_____ cuando salí. (It was raining)',
                        options: ['Llovió', 'Llovía', 'Llueve', 'Ha llovido'],
                        answer: 'Llovía'
                    },
                    {
                        question: 'The imperfect ending for -ER/-IR (yo) is:',
                        options: ['-aba', '-ía', '-é', '-í'],
                        answer: '-ía'
                    },
                    {
                        question: '_____ las tres cuando llegó.',
                        options: ['Fueron', 'Eran', 'Son', 'Han sido'],
                        answer: 'Eran'
                    }
                ]
            }
        ]
    },
    22: {
        title: 'Unit 22: Indirect Object Pronouns',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 22.1: Indirect Object Pronouns',
                questions: [
                    { question: 'Yo _____ doy el libro. (to you - informal)', answer: 'te', caseSensitive: false },
                    { question: 'Él _____ escribe una carta. (to me)', answer: 'me', caseSensitive: false },
                    { question: 'Nosotros _____ compramos flores. (to her)', answer: 'le', caseSensitive: false },
                    { question: 'Ellos _____ dan regalos. (to us)', answer: 'nos', caseSensitive: false },
                    { question: 'Yo _____ mando un email. (to them)', answer: 'les', caseSensitive: false },
                    { question: '_____ gusta el café. (to me)', answer: 'Me', caseSensitive: false },
                    { question: '_____ dices la verdad. (to him/her)', answer: 'Le', caseSensitive: false },
                    { question: 'El profesor _____ explica la lección. (to us)', answer: 'nos', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 22.2: Indirect Object Pronoun Usage',
                questions: [
                    {
                        question: 'Indirect object pronouns answer:',
                        options: ['what?', 'to whom? for whom?', 'when?', 'how?'],
                        answer: 'to whom? for whom?'
                    },
                    {
                        question: 'Le can mean:',
                        options: ['to/for me', 'to/for you (informal)', 'to/for him/her/you (formal)', 'to/for us'],
                        answer: 'to/for him/her/you (formal)'
                    },
                    {
                        question: 'Unlike direct object pronouns, indirect object pronouns:',
                        options: ['show gender', 'do not show gender', 'change with number only', 'never change'],
                        answer: 'do not show gender'
                    },
                    {
                        question: 'Mi madre _____ da dinero. (to me)',
                        options: ['me', 'te', 'le', 'la'],
                        answer: 'me'
                    },
                    {
                        question: '_____ encanta la música. (I love)',
                        options: ['Me', 'Te', 'Le', 'Se'],
                        answer: 'Me'
                    },
                    {
                        question: 'To clarify "le", you can add:',
                        options: ['a él, a ella, a usted', 'de él', 'con él', 'por él'],
                        answer: 'a él, a ella, a usted'
                    },
                    {
                        question: 'Which verb always uses indirect object pronouns?',
                        options: ['tener', 'hacer', 'gustar', 'ser'],
                        answer: 'gustar'
                    },
                    {
                        question: '_____ duele la cabeza. (My head hurts)',
                        options: ['Me', 'Mi', 'Yo', 'Mí'],
                        answer: 'Me'
                    }
                ]
            }
        ]
    },
    23: {
        title: 'Unit 23: The Present Progressive',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 23.1: Form Present Progressive',
                questions: [
                    { question: 'Yo _____ _____ español. (estudiar)', answer: 'estoy estudiando', caseSensitive: false },
                    { question: 'Tú _____ _____ pizza. (comer)', answer: 'estás comiendo', alt: 'estas comiendo', caseSensitive: false },
                    { question: 'Ella _____ _____ un libro. (leer)', answer: 'está leyendo', alt: 'esta leyendo', caseSensitive: false },
                    { question: 'Nosotros _____ _____. (trabajar)', answer: 'estamos trabajando', caseSensitive: false },
                    { question: 'Ellos _____ _____. (dormir)', answer: 'están durmiendo', alt: 'estan durmiendo', caseSensitive: false },
                    { question: 'Yo _____ _____ una carta. (escribir)', answer: 'estoy escribiendo', caseSensitive: false },
                    { question: '¿Qué _____ _____? (tú, hacer)', answer: 'estás haciendo', alt: 'estas haciendo', caseSensitive: false },
                    { question: 'Ellos _____ _____. (venir)', answer: 'están viniendo', alt: 'estan viniendo', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 23.2: Gerunds and Usage',
                questions: [
                    {
                        question: 'The gerund ending for -AR verbs is:',
                        options: ['-ando', '-iendo', '-ado', '-ido'],
                        answer: '-ando'
                    },
                    {
                        question: 'The gerund ending for -ER/-IR verbs is:',
                        options: ['-ando', '-iendo', '-ado', '-ido'],
                        answer: '-iendo'
                    },
                    {
                        question: 'The gerund of "leer" is:',
                        options: ['leendo', 'leyendo', 'leiendo', 'liendo'],
                        answer: 'leyendo'
                    },
                    {
                        question: 'Spanish uses present progressive:',
                        options: ['more than English', 'less than English', 'the same as English', 'never'],
                        answer: 'less than English'
                    },
                    {
                        question: 'Use present progressive for:',
                        options: ['actions happening right now', 'habitual actions', 'general statements', 'all of the above'],
                        answer: 'actions happening right now'
                    },
                    {
                        question: '"I am studying Spanish (in general)" in Spanish:',
                        options: ['Estoy estudiando español', 'Estudio español', 'He estudiado español', 'Estudiaré español'],
                        answer: 'Estudio español'
                    },
                    {
                        question: 'The gerund of "dormir" is:',
                        options: ['dormiendo', 'durmiendo', 'dorm iendo', 'dormando'],
                        answer: 'durmiendo'
                    },
                    {
                        question: 'With gerunds, pronouns can:',
                        options: ['only go before estar', 'only attach to gerund', 'go before estar or attach to gerund', 'never be used'],
                        answer: 'go before estar or attach to gerund'
                    }
                ]
            }
        ]
    },
    24: {
        title: 'Unit 24: Por vs. Para',
        exercises: [
            {
                type: 'multipleChoice',
                title: 'Exercise 24.1: Choose Por or Para',
                questions: [
                    {
                        question: 'Este regalo es _____ ti. (for you - recipient)',
                        options: ['por', 'para'],
                        answer: 'para'
                    },
                    {
                        question: 'Caminamos _____ el parque. (through)',
                        options: ['por', 'para'],
                        answer: 'por'
                    },
                    {
                        question: 'Estudio _____ ser médico. (in order to)',
                        options: ['por', 'para'],
                        answer: 'para'
                    },
                    {
                        question: 'Gracias _____ tu ayuda. (for - thanks)',
                        options: ['por', 'para'],
                        answer: 'por'
                    },
                    {
                        question: 'Salimos _____ Madrid mañana. (destination)',
                        options: ['por', 'para'],
                        answer: 'para'
                    },
                    {
                        question: 'Hablo _____ teléfono. (by means of)',
                        options: ['por', 'para'],
                        answer: 'por'
                    },
                    {
                        question: 'Trabajo _____ una empresa. (employment)',
                        options: ['por', 'para'],
                        answer: 'para'
                    },
                    {
                        question: 'Pagué 50 dólares _____ el libro. (exchange)',
                        options: ['por', 'para'],
                        answer: 'por'
                    }
                ]
            },
            {
                type: 'fillBlank',
                title: 'Exercise 24.2: Fill in Por or Para',
                questions: [
                    { question: 'La tarea es _____ mañana. (deadline)', answer: 'para', caseSensitive: false },
                    { question: 'Viajo _____ avión. (by means)', answer: 'por', caseSensitive: false },
                    { question: 'Lo hago _____ ti. (because of you)', answer: 'por', caseSensitive: false },
                    { question: 'Necesito dinero _____ viajar. (purpose)', answer: 'para', caseSensitive: false },
                    { question: '_____ la mañana estudio. (during)', answer: 'Por', caseSensitive: false },
                    { question: 'Estudié _____ tres horas. (duration)', answer: 'por', caseSensitive: false },
                    { question: '_____ mí, es difícil. (in my opinion)', answer: 'Para', caseSensitive: false },
                    { question: 'Viajamos _____ España. (through)', answer: 'por', caseSensitive: false }
                ]
            }
        ]
    },
    25: {
        title: 'Unit 25: Commands (Imperative) - Tú and Usted',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 25.1: Affirmative Tú Commands',
                questions: [
                    { question: '_____ más despacio. (hablar)', answer: 'Habla', caseSensitive: false },
                    { question: '_____ la verdad. (decir)', answer: 'Di', caseSensitive: false },
                    { question: '_____ la tarea. (hacer)', answer: 'Haz', caseSensitive: false },
                    { question: '_____ aquí. (venir)', answer: 'Ven', caseSensitive: false },
                    { question: '_____ paciente. (ser)', answer: 'Se', alt: 'Sé', caseSensitive: false },
                    { question: '_____ al médico. (ir)', answer: 'Ve', caseSensitive: false },
                    { question: '_____ la mesa. (poner)', answer: 'Pon', caseSensitive: false },
                    { question: '_____ ahora. (salir)', answer: 'Sal', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 25.2: Negative and Formal Commands',
                questions: [
                    {
                        question: 'Affirmative tú commands use the _____ form.',
                        options: ['yo', 'tú', 'él/ella', 'nosotros'],
                        answer: 'él/ella'
                    },
                    {
                        question: 'Negative tú command for "hablar":',
                        options: ['no habla', 'no hables', 'no hablas', 'no hable'],
                        answer: 'no hables'
                    },
                    {
                        question: 'Formal usted command for "comer":',
                        options: ['come', 'comes', 'coma', 'comí'],
                        answer: 'coma'
                    },
                    {
                        question: 'Negative tú command for "ir":',
                        options: ['no ve', 'no vas', 'no vayas', 'no va'],
                        answer: 'no vayas'
                    },
                    {
                        question: 'With affirmative commands, pronouns:',
                        options: ['go before', 'attach to the end', 'are never used', 'go in the middle'],
                        answer: 'attach to the end'
                    },
                    {
                        question: 'With negative commands, pronouns:',
                        options: ['go before the verb', 'attach to the end', 'are never used', 'go after'],
                        answer: 'go before the verb'
                    },
                    {
                        question: 'How many irregular affirmative tú commands are there?',
                        options: ['none', 'three', 'eight', 'many'],
                        answer: 'eight'
                    },
                    {
                        question: '¡Ház___! (Do it!)',
                        options: ['lo', 'la', 'le', 'los'],
                        answer: 'lo'
                    }
                ]
            }
        ]
    },
    26: {
        title: 'Unit 26: Demonstratives (This, That, These, Those)',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 26.1: Demonstrative Adjectives',
                questions: [
                    { question: '_____ libro es interesante. (this - near me)', answer: 'Este', caseSensitive: false },
                    { question: '_____ casa es grande. (that - near you)', answer: 'Esa', caseSensitive: false },
                    { question: '_____ montañas son hermosas. (those - far away)', answer: 'Aquellas', caseSensitive: false },
                    { question: '_____ libros son míos. (these)', answer: 'Estos', caseSensitive: false },
                    { question: '¿Qué es _____? (this - neuter)', answer: 'esto', caseSensitive: false },
                    { question: 'No me gusta _____. (that - neuter, idea)', answer: 'eso', caseSensitive: false },
                    { question: '_____ coche es rojo. (that - near you)', answer: 'Ese', caseSensitive: false },
                    { question: '_____ sillas son cómodas. (those - far away)', answer: 'Aquellas', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 26.2: Demonstrative Usage',
                questions: [
                    {
                        question: 'Spanish has _____ levels of demonstratives.',
                        options: ['two', 'three', 'four', 'five'],
                        answer: 'three'
                    },
                    {
                        question: '"Este" is used for:',
                        options: ['near the speaker', 'near the listener', 'far from both', 'anywhere'],
                        answer: 'near the speaker'
                    },
                    {
                        question: '"Ese" is used for:',
                        options: ['near the speaker', 'near the listener', 'far from both', 'anywhere'],
                        answer: 'near the listener'
                    },
                    {
                        question: '"Aquel" is used for:',
                        options: ['near the speaker', 'near the listener', 'far from both', 'near either'],
                        answer: 'far from both'
                    },
                    {
                        question: 'Neuter demonstratives (esto, eso, aquello) refer to:',
                        options: ['masculine nouns', 'feminine nouns', 'abstract ideas/unidentified things', 'plural nouns'],
                        answer: 'abstract ideas/unidentified things'
                    },
                    {
                        question: 'Which is neuter?',
                        options: ['este', 'esta', 'esto', 'estos'],
                        answer: 'esto'
                    },
                    {
                        question: '¿Cuál prefieres, _____ o ese?',
                        options: ['este', 'esta', 'esto', 'estos'],
                        answer: 'este'
                    },
                    {
                        question: 'Demonstrative adjectives must agree in:',
                        options: ['gender only', 'number only', 'gender and number', 'neither'],
                        answer: 'gender and number'
                    }
                ]
            }
        ]
    },
    27: {
        title: 'Unit 27: Possessive Pronouns',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 27.1: Possessive Pronouns',
                questions: [
                    { question: 'Este libro es _____. (mine)', answer: 'mio', alt: 'mío', caseSensitive: false },
                    { question: 'La casa es _____. (yours - informal)', answer: 'tuya', caseSensitive: false },
                    { question: 'Mi libro y _____ _____. (yours - informal, el libro)', answer: 'el tuyo', caseSensitive: false },
                    { question: 'Un amigo _____. (of mine)', answer: 'mio', alt: 'mío', caseSensitive: false },
                    { question: 'Nuestra casa y _____ _____. (theirs, la casa)', answer: 'la suya', caseSensitive: false },
                    { question: 'Mis padres y _____ _____. (yours, los padres)', answer: 'los tuyos', caseSensitive: false },
                    { question: 'El coche es _____. (ours)', answer: 'nuestro', caseSensitive: false },
                    { question: 'Prefiero _____ _____. (mine, el libro)', answer: 'el mio', alt: 'el mío', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 27.2: Possessive Forms',
                questions: [
                    {
                        question: 'Short-form possessives go _____ the noun.',
                        options: ['before', 'after', 'inside', 'nowhere near'],
                        answer: 'before'
                    },
                    {
                        question: 'Long-form possessives go _____ the noun.',
                        options: ['before', 'after', 'inside', 'never with nouns'],
                        answer: 'after'
                    },
                    {
                        question: 'After "ser", use possessives:',
                        options: ['with article', 'without article', 'never', 'with preposition'],
                        answer: 'without article'
                    },
                    {
                        question: 'To replace a noun, use:',
                        options: ['short form only', 'long form with article', 'long form without article', 'neither'],
                        answer: 'long form with article'
                    },
                    {
                        question: '"Mi libro" uses which form?',
                        options: ['short', 'long', 'both', 'neither'],
                        answer: 'short'
                    },
                    {
                        question: '"Un amigo mío" uses which form?',
                        options: ['short', 'long', 'both', 'neither'],
                        answer: 'long'
                    },
                    {
                        question: 'To clarify "suyo", you can say:',
                        options: ['el de él, el de ella', 'su de él', 'lo suyo', 'suyo mismo'],
                        answer: 'el de él, el de ella'
                    },
                    {
                        question: 'Possessive pronouns agree with:',
                        options: ['the owner', 'the thing possessed', 'both', 'neither'],
                        answer: 'the thing possessed'
                    }
                ]
            }
        ]
    },
    28: {
        title: 'Unit 28: Adverbs and Adverbial Phrases',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 28.1: Form Adverbs with -mente',
                questions: [
                    { question: 'rápido → _____', answer: 'rapidamente', alt: 'rápidamente', caseSensitive: false },
                    { question: 'lento → _____', answer: 'lentamente', caseSensitive: false },
                    { question: 'fácil → _____', answer: 'facilmente', alt: 'fácilmente', caseSensitive: false },
                    { question: 'normal → _____', answer: 'normalmente', caseSensitive: false },
                    { question: 'feliz → _____', answer: 'felizmente', caseSensitive: false },
                    { question: 'claro → _____', answer: 'claramente', caseSensitive: false },
                    { question: 'directo → _____', answer: 'directamente', caseSensitive: false },
                    { question: 'general → _____', answer: 'generalmente', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 28.2: Adverb Usage',
                questions: [
                    {
                        question: 'To form adverbs, add -mente to:',
                        options: ['masculine form', 'feminine form', 'infinitive', 'gerund'],
                        answer: 'feminine form'
                    },
                    {
                        question: 'Use "muy" before:',
                        options: ['verbs', 'adjectives/adverbs', 'nouns', 'all of these'],
                        answer: 'adjectives/adverbs'
                    },
                    {
                        question: 'Use "mucho" after:',
                        options: ['verbs', 'adjectives', 'adverbs', 'never use mucho'],
                        answer: 'verbs'
                    },
                    {
                        question: 'Es _____ alto. (very)',
                        options: ['muy', 'mucho', 'tanto', 'más'],
                        answer: 'muy'
                    },
                    {
                        question: 'Trabajo _____. (a lot)',
                        options: ['muy', 'mucho', 'tanto', 'más'],
                        answer: 'mucho'
                    },
                    {
                        question: 'Which is an adverb of time?',
                        options: ['aquí', 'bien', 'siempre', 'muy'],
                        answer: 'siempre'
                    },
                    {
                        question: 'Which is an adverb of place?',
                        options: ['ayer', 'bien', 'aquí', 'muy'],
                        answer: 'aquí'
                    },
                    {
                        question: 'Which is an adverb of manner?',
                        options: ['ahora', 'allí', 'bien', 'mucho'],
                        answer: 'bien'
                    }
                ]
            }
        ]
    },
    29: {
        title: 'Unit 29: Question Words and Forming Questions',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 29.1: Question Words',
                questions: [
                    { question: '_____ te llamas? (What is your name?)', answer: 'Como', alt: 'Cómo', caseSensitive: false },
                    { question: '_____ vives? (Where do you live?)', answer: 'Donde', alt: 'Dónde', caseSensitive: false },
                    { question: '_____ eres? (Where are you from?)', answer: 'De donde', alt: 'De dónde', caseSensitive: false },
                    { question: '_____ años tienes? (How old are you?)', answer: 'Cuantos', alt: 'Cuántos', caseSensitive: false },
                    { question: '_____ llegas? (When do you arrive?)', answer: 'Cuando', alt: 'Cuándo', caseSensitive: false },
                    { question: '_____ estudias español? (Why do you study?)', answer: 'Por que', alt: 'Por qué', caseSensitive: false },
                    { question: '_____ es tu nombre? (What is your name?)', answer: 'Cual', alt: 'Cuál', caseSensitive: false },
                    { question: '_____ es ella? (Who is she?)', answer: 'Quien', alt: 'Quién', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 29.2: Question Formation',
                questions: [
                    {
                        question: 'Use "qué" before:',
                        options: ['a noun', 'ser + noun', 'choosing from options', 'never use qué'],
                        answer: 'a noun'
                    },
                    {
                        question: 'Use "cuál" before:',
                        options: ['a noun', 'ser + noun', 'both', 'neither'],
                        answer: 'ser + noun'
                    },
                    {
                        question: '"¿Por qué?" means:',
                        options: ['because', 'why', 'for what', 'what for'],
                        answer: 'why'
                    },
                    {
                        question: '"Porque" means:',
                        options: ['because', 'why', 'for what', 'what for'],
                        answer: 'because'
                    },
                    {
                        question: 'Question words in Spanish:',
                        options: ['never have accents', 'always have accents', 'sometimes have accents', 'lose accents in questions'],
                        answer: 'always have accents'
                    },
                    {
                        question: '¿_____ libro lees?',
                        options: ['Qué', 'Cuál', 'Quién', 'Cómo'],
                        answer: 'Qué'
                    },
                    {
                        question: '¿_____ prefieres? (choosing)',
                        options: ['Qué', 'Cuál', 'Quién', 'Cómo'],
                        answer: 'Cuál'
                    },
                    {
                        question: 'Prepositions go _____ question words.',
                        options: ['before', 'after', 'never with', 'inside'],
                        answer: 'before'
                    }
                ]
            }
        ]
    },
    30: {
        title: 'Unit 30: Review and Consolidation - A2 Level',
        exercises: [
            {
                type: 'multipleChoice',
                title: 'Exercise 30.1: Comprehensive A2 Review',
                questions: [
                    {
                        question: 'Cuando _____ niño, jugaba mucho. (imperfect)',
                        options: ['fui', 'era', 'estuve', 'soy'],
                        answer: 'era'
                    },
                    {
                        question: 'Ayer _____ al cine. (preterite)',
                        options: ['fui', 'iba', 'voy', 'he ido'],
                        answer: 'fui'
                    },
                    {
                        question: 'Yo _____ levanto a las 7. (reflexive)',
                        options: ['me', 'te', 'se', 'nos'],
                        answer: 'me'
                    },
                    {
                        question: 'Este regalo es _____ ti. (para - recipient)',
                        options: ['por', 'para'],
                        answer: 'para'
                    },
                    {
                        question: 'Gracias _____ tu ayuda. (por - reason)',
                        options: ['por', 'para'],
                        answer: 'por'
                    },
                    {
                        question: '¡_____ la tarea! (hacer - tú command)',
                        options: ['Hace', 'Haz', 'Haga', 'Haces'],
                        answer: 'Haz'
                    },
                    {
                        question: 'Juan es más alto _____ Pedro.',
                        options: ['que', 'de', 'como', 'tan'],
                        answer: 'que'
                    },
                    {
                        question: '_____ gusta el café. (I like)',
                        options: ['Me', 'Te', 'Le', 'Se'],
                        answer: 'Me'
                    }
                ]
            },
            {
                type: 'fillBlank',
                title: 'Exercise 30.2: Mixed A2 Skills',
                questions: [
                    { question: 'De niño, _____ (ir - imperfect) al parque.', answer: 'iba', caseSensitive: false },
                    { question: 'Ella _____ _____ (llamarse) Ana.', answer: 'se llama', caseSensitive: false },
                    { question: 'Estoy _____ (leer - gerund) un libro.', answer: 'leyendo', caseSensitive: false },
                    { question: 'Este libro es _____. (mine)', answer: 'mio', alt: 'mío', caseSensitive: false },
                    { question: 'Hablo _____ (rapidly)', answer: 'rapidamente', alt: 'rápidamente', caseSensitive: false },
                    { question: '_____ te llamas? (What is your name?)', answer: 'Como', alt: 'Cómo', caseSensitive: false },
                    { question: 'No _____ (ir - negative tú command) allí.', answer: 'vayas', caseSensitive: false },
                    { question: '_____ libro prefieres? (this or that)', answer: 'Que', alt: 'Qué', caseSensitive: false }
                ]
            }
        ]
    },
    31: {
        title: 'Unit 31: The Future Tense',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 31.1: Regular and Irregular Future',
                questions: [
                    { question: 'Mañana yo _____ con el profesor. (hablar)', answer: 'hablare', alt: 'hablaré', caseSensitive: false },
                    { question: 'Nosotros _____ a las dos. (comer)', answer: 'comeremos', caseSensitive: false },
                    { question: 'Ellos _____ en España. (vivir)', answer: 'viviran', alt: 'vivirán', caseSensitive: false },
                    { question: 'Yo _____ tiempo mañana. (tener)', answer: 'tendre', alt: 'tendré', caseSensitive: false },
                    { question: 'Tú _____ hacerlo. (poder)', answer: 'podras', alt: 'podrás', caseSensitive: false },
                    { question: 'Ellos _____ a la fiesta. (venir)', answer: 'vendran', alt: 'vendrán', caseSensitive: false },
                    { question: 'Yo _____ la tarea. (hacer)', answer: 'hare', alt: 'haré', caseSensitive: false },
                    { question: 'Ella _____ la verdad. (saber)', answer: 'sabra', alt: 'sabrá', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 31.2: Future Tense Uses',
                questions: [
                    {
                        question: 'Which irregular future stem is correct? (decir)',
                        options: ['decir-', 'dir-', 'decr-', 'dic-'],
                        answer: 'dir-'
                    },
                    {
                        question: '¿Qué hora será? means:',
                        options: ['What time will it be?', 'What time can it be? (I wonder)', 'What time was it?', 'What time is it?'],
                        answer: 'What time can it be? (I wonder)'
                    },
                    {
                        question: '"Serán las tres" expresses:',
                        options: ['certainty about the future', 'probability about the present', 'past conjecture', 'a command'],
                        answer: 'probability about the present'
                    },
                    {
                        question: 'Which verb keeps -e/-i in the infinitive for future? (all others drop it)',
                        options: ['poder', 'saber', 'querer', 'caber'],
                        answer: 'querer'
                    },
                    {
                        question: 'El año que viene viajaré a España. This future tense expresses:',
                        options: ['probability', 'a command', 'future action', 'past conjecture'],
                        answer: 'future action'
                    },
                    {
                        question: 'Yo _____ a las ocho. (salir - irregular future)',
                        options: ['saliré', 'saldré', 'salré', 'saldiré'],
                        answer: 'saldré'
                    },
                    {
                        question: 'Time expression commonly used with future tense:',
                        options: ['ayer', 'la próxima semana', 'el año pasado', 'anoche'],
                        answer: 'la próxima semana'
                    }
                ]
            }
        ]
    },
    32: {
        title: 'Unit 32: The Conditional Tense',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 32.1: Conditional Conjugation',
                questions: [
                    { question: 'Yo _____ contigo, pero no tengo tiempo. (hablar)', answer: 'hablaria', alt: 'hablaría', caseSensitive: false },
                    { question: 'Nosotros _____ pizza. (comer)', answer: 'comeriamos', alt: 'comeríamos', caseSensitive: false },
                    { question: 'Ellos _____ en España. (vivir)', answer: 'vivirian', alt: 'vivirían', caseSensitive: false },
                    { question: 'Yo _____ tiempo. (tener)', answer: 'tendria', alt: 'tendría', caseSensitive: false },
                    { question: 'Tú _____ hacerlo. (poder)', answer: 'podrias', alt: 'podrías', caseSensitive: false },
                    { question: 'Ellos _____ si pudieran. (venir)', answer: 'vendrian', alt: 'vendrían', caseSensitive: false },
                    { question: 'Yo _____ la tarea. (hacer)', answer: 'haria', alt: 'haría', caseSensitive: false },
                    { question: 'Él _____ la verdad. (decir)', answer: 'diria', alt: 'diría', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 32.2: Uses of the Conditional',
                questions: [
                    {
                        question: '¿Podrías ayudarme? This is an example of:',
                        options: ['future action', 'polite request', 'past habit', 'certainty'],
                        answer: 'polite request'
                    },
                    {
                        question: 'Me _____ un café. (I would like)',
                        options: ['gusta', 'gustará', 'gustaría', 'guste'],
                        answer: 'gustaría'
                    },
                    {
                        question: 'Si tuviera dinero, _____ por el mundo. (I would travel)',
                        options: ['viajo', 'viajaré', 'viajaría', 'viaje'],
                        answer: 'viajaría'
                    },
                    {
                        question: 'Yo que tú, _____ más. (I would study - giving advice)',
                        options: ['estudio', 'estudiaré', 'estudiaría', 'estudie'],
                        answer: 'estudiaría'
                    },
                    {
                        question: 'Dijo que vendría. This conditional expresses:',
                        options: ['polite request', 'future in the past', 'probability about present', 'hypothetical situation'],
                        answer: 'future in the past'
                    },
                    {
                        question: 'Serían las tres cuando llegó. This expresses:',
                        options: ['future action', 'past probability', 'present probability', 'polite request'],
                        answer: 'past probability'
                    },
                    {
                        question: 'The conditional uses the same stems as:',
                        options: ['present tense', 'future tense', 'preterite', 'imperfect'],
                        answer: 'future tense'
                    }
                ]
            }
        ]
    },
    33: {
        title: 'Unit 33: Introduction to the Subjunctive Mood',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 33.1: Form Present Subjunctive',
                questions: [
                    { question: 'Espero que él _____ (venir)', answer: 'venga', caseSensitive: false },
                    { question: 'Quiero que tú _____ (estudiar)', answer: 'estudies', caseSensitive: false },
                    { question: 'Es importante que nosotros _____ (hablar)', answer: 'hablemos', caseSensitive: false },
                    { question: 'Me alegra que tú _____ aquí. (estar)', answer: 'estes', alt: 'estés', caseSensitive: false },
                    { question: 'Dudo que ella _____ (venir)', answer: 'venga', caseSensitive: false },
                    { question: 'Es necesario que yo _____ (ir)', answer: 'vaya', caseSensitive: false },
                    { question: 'Ojalá que _____ (llover)', answer: 'llueva', caseSensitive: false },
                    { question: 'Es posible que ellos _____ (saber)', answer: 'sepan', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 33.2: Subjunctive vs Indicative',
                questions: [
                    {
                        question: 'Sé que él _____. (venir - certainty)',
                        options: ['viene', 'venga', 'vendrá', 'viniera'],
                        answer: 'viene'
                    },
                    {
                        question: 'Espero que él _____. (venir - wish)',
                        options: ['viene', 'venga', 'vendrá', 'viniera'],
                        answer: 'venga'
                    },
                    {
                        question: 'Present subjunctive of "ser" (nosotros):',
                        options: ['somos', 'seamos', 'seremos', 'fuéramos'],
                        answer: 'seamos'
                    },
                    {
                        question: 'Present subjunctive of "haber" (él):',
                        options: ['ha', 'hay', 'haya', 'hubiera'],
                        answer: 'haya'
                    },
                    {
                        question: 'Which expression requires subjunctive?',
                        options: ['Sé que...', 'Es cierto que...', 'Creo que...', 'Dudo que...'],
                        answer: 'Dudo que...'
                    },
                    {
                        question: 'To form subjunctive, start with yo form and:',
                        options: ['add infinitive endings', 'drop -o and add opposite endings', 'use preterite endings', 'use imperfect endings'],
                        answer: 'drop -o and add opposite endings'
                    },
                    {
                        question: 'No creo que _____ verdad. (ser)',
                        options: ['es', 'sea', 'será', 'fuera'],
                        answer: 'sea'
                    }
                ]
            }
        ]
    },
    34: {
        title: 'Unit 34: Present Perfect Tense',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 34.1: Form Present Perfect',
                questions: [
                    { question: 'Yo _____ _____ con María. (hablar)', answer: 'he hablado', caseSensitive: false },
                    { question: 'Tú _____ _____ mucho. (comer)', answer: 'has comido', caseSensitive: false },
                    { question: 'Ella _____ _____ aquí. (vivir)', answer: 'ha vivido', caseSensitive: false },
                    { question: 'Nosotros _____ _____ español. (estudiar)', answer: 'hemos estudiado', caseSensitive: false },
                    { question: 'Ellos _____ _____ la película. (ver)', answer: 'han visto', caseSensitive: false },
                    { question: 'Yo _____ _____ la tarea. (hacer)', answer: 'he hecho', caseSensitive: false },
                    { question: '¿_____ _____ mis llaves? (ver - tú)', answer: 'Has visto', caseSensitive: false },
                    { question: 'Nosotros _____ _____ la puerta. (abrir)', answer: 'hemos abierto', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 34.2: Irregular Past Participles',
                questions: [
                    {
                        question: 'Past participle of "hacer":',
                        options: ['hacido', 'hecho', 'hacío', 'hacido'],
                        answer: 'hecho'
                    },
                    {
                        question: 'Past participle of "ver":',
                        options: ['veído', 'vido', 'visto', 'verio'],
                        answer: 'visto'
                    },
                    {
                        question: 'Past participle of "abrir":',
                        options: ['abrido', 'abierto', 'abrito', 'abrío'],
                        answer: 'abierto'
                    },
                    {
                        question: 'Past participle of "escribir":',
                        options: ['escribido', 'escrito', 'escribío', 'escritido'],
                        answer: 'escrito'
                    },
                    {
                        question: 'Past participle of "romper":',
                        options: ['rompido', 'roto', 'rompío', 'rompado'],
                        answer: 'roto'
                    },
                    {
                        question: 'He comido hoy. This uses present perfect for:',
                        options: ['distant past', 'recent past', 'future', 'hypothetical'],
                        answer: 'recent past'
                    },
                    {
                        question: 'Present perfect is formed with:',
                        options: ['ser + participle', 'estar + participle', 'haber (present) + participle', 'haber (imperfect) + participle'],
                        answer: 'haber (present) + participle'
                    }
                ]
            }
        ]
    },
    35: {
        title: 'Unit 35: Subjunctive with Doubt and Emotion',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 35.1: Doubt and Certainty',
                questions: [
                    { question: 'Dudo que él _____ (venir)', answer: 'venga', caseSensitive: false },
                    { question: 'No creo que _____ (ser) verdad.', answer: 'sea', caseSensitive: false },
                    { question: 'Es posible que _____ (llover)', answer: 'llueva', caseSensitive: false },
                    { question: 'Es dudoso que ellos _____ (ganar)', answer: 'ganen', caseSensitive: false },
                    { question: 'Estoy seguro de que él _____ (venir - indicative)', answer: 'viene', alt: 'vendrá', caseSensitive: false },
                    { question: 'No estoy seguro de que él _____ (venir - subjunctive)', answer: 'venga', caseSensitive: false },
                    { question: 'Es cierto que _____ (estudiar - indicative)', answer: 'estudia', caseSensitive: false },
                    { question: 'No es cierto que _____ (estudiar - subjunctive)', answer: 'estudie', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 35.2: Emotion Expressions',
                questions: [
                    {
                        question: 'Me alegra que tú _____ aquí. (estar)',
                        options: ['estás', 'estés', 'estarás', 'estuvieras'],
                        answer: 'estés'
                    },
                    {
                        question: 'Espero que _____ (venir)',
                        options: ['vienes', 'vengas', 'vendrás', 'vinieras'],
                        answer: 'vengas'
                    },
                    {
                        question: 'Temo que _____ (llover)',
                        options: ['llueve', 'llueva', 'lloverá', 'lloviera'],
                        answer: 'llueva'
                    },
                    {
                        question: 'Es triste que no _____ venir. (poder)',
                        options: ['puede', 'pueda', 'podrá', 'pudiera'],
                        answer: 'pueda'
                    },
                    {
                        question: 'Me sorprende que _____ español. (saber)',
                        options: ['sabes', 'sepas', 'sabrás', 'supieras'],
                        answer: 'sepas'
                    },
                    {
                        question: 'Which requires indicative?',
                        options: ['Dudo que', 'Es posible que', 'Es obvio que', 'No creo que'],
                        answer: 'Es obvio que'
                    },
                    {
                        question: 'Quizás _____ mañana. (venir - more doubt)',
                        options: ['viene', 'venga', 'vendrá', 'viniera'],
                        answer: 'venga'
                    }
                ]
            }
        ]
    },
    36: {
        title: 'Unit 36: Relative Pronouns (que, quien, cual)',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 36.1: Que, Quien, Lo que',
                questions: [
                    { question: 'El libro _____ leo es interesante.', answer: 'que', caseSensitive: false },
                    { question: 'La persona con _____ hablo es mi amiga.', answer: 'quien', caseSensitive: false },
                    { question: 'Los estudiantes _____ estudian pasan.', answer: 'que', caseSensitive: false },
                    { question: '_____ dices es verdad. (What you say)', answer: 'Lo que', caseSensitive: false },
                    { question: 'El hombre de _____ te hablé...', answer: 'quien', caseSensitive: false },
                    { question: 'No entiendo _____ quieres. (what)', answer: 'lo que', caseSensitive: false },
                    { question: 'La casa _____ compré es grande.', answer: 'que', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 36.2: Relative Pronoun Usage',
                questions: [
                    {
                        question: 'El que estudia aprende. "El que" means:',
                        options: ['that', 'the one who', 'which', 'whose'],
                        answer: 'the one who'
                    },
                    {
                        question: 'La razón por _____ vine...',
                        options: ['que', 'quien', 'la que', 'cuyo'],
                        answer: 'la que'
                    },
                    {
                        question: 'After prepositions with people, use:',
                        options: ['que', 'quien', 'cual', 'cuyo'],
                        answer: 'quien'
                    },
                    {
                        question: '"Lo que" refers to:',
                        options: ['specific nouns', 'people only', 'ideas/concepts', 'places'],
                        answer: 'ideas/concepts'
                    },
                    {
                        question: 'Haz _____ quieras. (whatever)',
                        options: ['que', 'quien', 'lo que', 'cual'],
                        answer: 'lo que'
                    },
                    {
                        question: 'Which is most common for "that/which/who"?',
                        options: ['que', 'quien', 'cual', 'cuyo'],
                        answer: 'que'
                    },
                    {
                        question: 'La persona _____ trabajo es mi jefe.',
                        options: ['que', 'con quien', 'para quien', 'de quien'],
                        answer: 'para quien'
                    }
                ]
            }
        ]
    },
    37: {
        title: 'Unit 37: Past Perfect (Pluperfect) Tense',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 37.1: Form Past Perfect',
                questions: [
                    { question: 'Cuando llegué, ellos ya _____ _____. (salir)', answer: 'habian salido', alt: 'habían salido', caseSensitive: false },
                    { question: 'Yo _____ _____ antes de que llegaras. (terminar)', answer: 'habia terminado', alt: 'había terminado', caseSensitive: false },
                    { question: 'Nunca _____ _____ esa película. (ver - yo)', answer: 'habia visto', alt: 'había visto', caseSensitive: false },
                    { question: 'Ella _____ _____ mucho. (trabajar)', answer: 'habia trabajado', alt: 'había trabajado', caseSensitive: false },
                    { question: 'Nosotros _____ _____ antes del examen. (estudiar)', answer: 'habiamos estudiado', alt: 'habíamos estudiado', caseSensitive: false },
                    { question: 'Tú _____ _____ la verdad. (decir)', answer: 'habias dicho', alt: 'habías dicho', caseSensitive: false },
                    { question: 'Ellos _____ _____ a España. (ir)', answer: 'habian ido', alt: 'habían ido', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 37.2: Using Past Perfect',
                questions: [
                    {
                        question: 'Past perfect is formed with:',
                        options: ['haber (present) + participle', 'haber (imperfect) + participle', 'haber (preterite) + participle', 'haber (future) + participle'],
                        answer: 'haber (imperfect) + participle'
                    },
                    {
                        question: 'Cuando llegué, ya _____ comido.',
                        options: ['he', 'había', 'hube', 'habré'],
                        answer: 'había'
                    },
                    {
                        question: 'Past perfect shows an action that happened:',
                        options: ['in the present', 'before another past action', 'in the future', 'right now'],
                        answer: 'before another past action'
                    },
                    {
                        question: 'Estaba cansado porque _____ mucho.',
                        options: ['he trabajado', 'había trabajado', 'trabajé', 'trabajaba'],
                        answer: 'había trabajado'
                    },
                    {
                        question: 'Common time expression with past perfect:',
                        options: ['mañana', 'ya', 'pronto', 'ahora'],
                        answer: 'ya'
                    },
                    {
                        question: 'Me contó que nunca _____ estado en España.',
                        options: ['ha', 'había', 'hubo', 'habrá'],
                        answer: 'había'
                    },
                    {
                        question: 'In timeline: había comido happened _____ llegué',
                        options: ['after', 'before', 'at the same time as', 'instead of'],
                        answer: 'before'
                    }
                ]
            }
        ]
    },
    38: {
        title: 'Unit 38: Subjunctive in Adverbial Clauses',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 38.1: Adverbial Clauses with Subjunctive',
                questions: [
                    { question: 'Te llamo cuando _____ (llegar - future)', answer: 'llegue', caseSensitive: false },
                    { question: 'Antes de que _____ (salir), apaga las luces.', answer: 'salgas', caseSensitive: false },
                    { question: 'Trabajo para que mi familia _____ (vivir) bien.', answer: 'viva', caseSensitive: false },
                    { question: 'En caso de que _____ (llover), lleva paraguas.', answer: 'llueva', caseSensitive: false },
                    { question: 'A menos que _____ (estudiar), no pasarás.', answer: 'estudies', caseSensitive: false },
                    { question: 'Con tal de que _____ (venir), iré.', answer: 'vengas', caseSensitive: false },
                    { question: 'Sin que nadie lo _____ (saber), salimos.', answer: 'sepa', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 38.2: ESCAPA Conjunctions',
                questions: [
                    {
                        question: 'Which conjunction ALWAYS requires subjunctive?',
                        options: ['cuando (past)', 'antes de que', 'cuando (habitual)', 'después de que (past)'],
                        answer: 'antes de que'
                    },
                    {
                        question: 'Te llamo cuando llegué. This is:',
                        options: ['subjunctive (future)', 'indicative (past)', 'conditional', 'imperative'],
                        answer: 'indicative (past)'
                    },
                    {
                        question: 'Te llamaré cuando _____.',
                        options: ['llego', 'llegue', 'llegué', 'llegaré'],
                        answer: 'llegue'
                    },
                    {
                        question: 'ESCAPA stands for conjunctions that:',
                        options: ['never take subjunctive', 'always take subjunctive', 'sometimes take subjunctive', 'take conditional'],
                        answer: 'always take subjunctive'
                    },
                    {
                        question: 'Para que _____ a tiempo... (llegar)',
                        options: ['llego', 'llegue', 'llegué', 'llegaré'],
                        answer: 'llegue'
                    },
                    {
                        question: 'Cuando + subjunctive expresses:',
                        options: ['past action', 'habitual action', 'future/pending action', 'present action'],
                        answer: 'future/pending action'
                    },
                    {
                        question: 'Aunque _____ (tener) dinero, no compraría eso.',
                        options: ['tengo', 'tenga', 'tuviera', 'tendré'],
                        answer: 'tenga'
                    }
                ]
            }
        ]
    },
    39: {
        title: 'Unit 39: Preterite vs. Imperfect - Advanced Usage',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 39.1: Verbs That Change Meaning',
                questions: [
                    { question: 'Ayer _____ a Juan. (conocer - met for first time)', answer: 'conoci', alt: 'conocí', caseSensitive: false },
                    { question: 'Yo ya _____ a Juan. (conocer - already knew)', answer: 'conocia', alt: 'conocía', caseSensitive: false },
                    { question: 'Ayer _____ la verdad. (saber - found out)', answer: 'supe', caseSensitive: false },
                    { question: 'Yo _____ la verdad. (saber - knew)', answer: 'sabia', alt: 'sabía', caseSensitive: false },
                    { question: '_____ hacerlo. (poder - managed to)', answer: 'Pude', caseSensitive: false },
                    { question: '_____ hacerlo pero no quise. (poder - was able to)', answer: 'Podia', alt: 'Podía', caseSensitive: false },
                    { question: '_____ llamarte. (querer - tried to)', answer: 'Quise', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 39.2: Mixed Preterite vs Imperfect',
                questions: [
                    {
                        question: 'Cuando era niño, _____ al parque. (used to go)',
                        options: ['fui', 'iba', 'iré', 'iría'],
                        answer: 'iba'
                    },
                    {
                        question: 'Ayer _____ al parque. (went once)',
                        options: ['fui', 'iba', 'iré', 'iría'],
                        answer: 'fui'
                    },
                    {
                        question: 'Eran las tres cuando _____. (I arrived)',
                        options: ['llegué', 'llegaba', 'llegaré', 'llegaría'],
                        answer: 'llegué'
                    },
                    {
                        question: 'Hacía sol cuando _____. (it started to rain)',
                        options: ['llovió', 'llovía', 'llueve', 'lloviera'],
                        answer: 'llovió'
                    },
                    {
                        question: 'Conocí means:',
                        options: ['I knew', 'I met (for first time)', 'I used to know', 'I will know'],
                        answer: 'I met (for first time)'
                    },
                    {
                        question: 'Conocía means:',
                        options: ['I met', 'I knew/was acquainted with', 'I will know', 'I meet'],
                        answer: 'I knew/was acquainted with'
                    },
                    {
                        question: 'Background description uses:',
                        options: ['preterite', 'imperfect', 'future', 'conditional'],
                        answer: 'imperfect'
                    }
                ]
            }
        ]
    },
    40: {
        title: 'Unit 40: Por vs. Para - Advanced Usage',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 40.1: Por vs Para',
                questions: [
                    { question: 'Trabajo _____ Google. (employer)', answer: 'para', caseSensitive: false },
                    { question: 'Gracias _____ tu ayuda. (thanks for)', answer: 'por', caseSensitive: false },
                    { question: 'Voy _____ Madrid. (destination)', answer: 'para', caseSensitive: false },
                    { question: 'Paso _____ el parque. (through)', answer: 'por', caseSensitive: false },
                    { question: 'Estudio _____ aprender. (purpose)', answer: 'para', caseSensitive: false },
                    { question: 'Lo hice _____ ti. (for you/for your sake)', answer: 'por', caseSensitive: false },
                    { question: 'El regalo es _____ ti. (recipient)', answer: 'para', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 40.2: Por vs Para Mastery',
                questions: [
                    {
                        question: 'Salgo _____ España mañana. (leaving for)',
                        options: ['por', 'para', 'a', 'de'],
                        answer: 'para'
                    },
                    {
                        question: 'Lo compré _____ 20 euros. (exchange)',
                        options: ['por', 'para', 'a', 'de'],
                        answer: 'por'
                    },
                    {
                        question: 'Es _____ el lunes. (deadline)',
                        options: ['por', 'para', 'a', 'de'],
                        answer: 'para'
                    },
                    {
                        question: 'Hablé _____ teléfono. (by means of)',
                        options: ['por', 'para', 'a', 'con'],
                        answer: 'por'
                    },
                    {
                        question: 'Lo hago _____ ser mejor. (in order to)',
                        options: ['por', 'para', 'a', 'de'],
                        answer: 'para'
                    },
                    {
                        question: 'Viajamos _____ tres horas. (duration)',
                        options: ['por', 'para', 'a', 'durante'],
                        answer: 'por'
                    },
                    {
                        question: 'No pude ir _____ el tráfico. (because of)',
                        options: ['por', 'para', 'a', 'de'],
                        answer: 'por'
                    }
                ]
            }
        ]
    },
    41: {
        title: 'Unit 41: Passive Voice and Se Constructions',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 41.1: Passive Se',
                questions: [
                    { question: '_____ habla español aquí.', answer: 'Se', caseSensitive: false },
                    { question: '_____ venden casas.', answer: 'Se', caseSensitive: false },
                    { question: '_____ necesita un profesor.', answer: 'Se', caseSensitive: false },
                    { question: '_____ dice que...', answer: 'Se', caseSensitive: false },
                    { question: '_____ prohibe fumar.', answer: 'Se', caseSensitive: false },
                    { question: '_____ come bien aquí.', answer: 'Se', caseSensitive: false },
                    { question: '_____ puede entrar por aquí.', answer: 'Se', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 41.2: Passive Voice Types',
                questions: [
                    {
                        question: 'El libro _____ escrito por Cervantes. (ser passive)',
                        options: ['es', 'fue', 'está', 'sea'],
                        answer: 'fue'
                    },
                    {
                        question: 'La puerta _____ cerrada. (estar - result state)',
                        options: ['es', 'fue', 'está', 'sea'],
                        answer: 'está'
                    },
                    {
                        question: 'Se habla español. This is:',
                        options: ['ser passive', 'passive se', 'estar passive', 'reflexive'],
                        answer: 'passive se'
                    },
                    {
                        question: 'Passive Se agrees with:',
                        options: ['agent', 'subject', 'nothing', 'object'],
                        answer: 'subject'
                    },
                    {
                        question: 'Se venden casas. "Casas" is:',
                        options: ['singular', 'plural', 'masculine', 'feminine only'],
                        answer: 'plural'
                    },
                    {
                        question: 'Ser + participle expresses:',
                        options: ['state', 'action being done', 'result', 'habit'],
                        answer: 'action being done'
                    },
                    {
                        question: 'Estar + participle expresses:',
                        options: ['action', 'result/state', 'future', 'doubt'],
                        answer: 'result/state'
                    }
                ]
            }
        ]
    },
    42: {
        title: 'Unit 42: Gerunds and Progressive Tenses',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 42.1: Form Progressive Tenses',
                questions: [
                    { question: 'Yo _____ _____. (hablar - present progressive)', answer: 'estoy hablando', caseSensitive: false },
                    { question: 'Nosotros _____ _____. (comer - present progressive)', answer: 'estamos comiendo', caseSensitive: false },
                    { question: 'Ellos _____ _____. (dormir - present progressive)', answer: 'estan durmiendo', alt: 'están durmiendo', caseSensitive: false },
                    { question: 'Yo _____ _____. (trabajar - past progressive)', answer: 'estaba trabajando', caseSensitive: false },
                    { question: 'Tú _____ _____. (leer - past progressive)', answer: 'estabas leyendo', caseSensitive: false },
                    { question: 'Ella _____ _____. (estudiar - future progressive)', answer: 'estara estudiando', alt: 'estará estudiando', caseSensitive: false },
                    { question: '¿Qué _____ _____? (hacer - present progressive)', answer: 'estas haciendo', alt: 'estás haciendo', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 42.2: Gerund Usage',
                questions: [
                    {
                        question: 'Gerunds are formed by adding:',
                        options: ['-ado/-ido', '-ando/-iendo', '-ar/-er/-ir', '-ará/-erá'],
                        answer: '-ando/-iendo'
                    },
                    {
                        question: 'Gerund of "leer":',
                        options: ['leendo', 'leyendo', 'leindo', 'leendo'],
                        answer: 'leyendo'
                    },
                    {
                        question: 'Gerund of "dormir":',
                        options: ['dormiendo', 'durmiendo', 'dormiando', 'duermiendo'],
                        answer: 'durmiendo'
                    },
                    {
                        question: 'Progressive tenses express:',
                        options: ['completed action', 'ongoing action', 'future action', 'habitual action'],
                        answer: 'ongoing action'
                    },
                    {
                        question: 'As a noun in Spanish, use _____ not gerund:',
                        options: ['past participle', 'infinitive', 'present tense', 'future'],
                        answer: 'infinitive'
                    },
                    {
                        question: 'Estaba durmiendo cuando llamaste. This is:',
                        options: ['present progressive', 'past progressive', 'future progressive', 'conditional progressive'],
                        answer: 'past progressive'
                    },
                    {
                        question: 'Which is correct for "Swimming is fun"?',
                        options: ['Nadando es divertido', 'Nadar es divertido', 'Nado es divertido', 'Nadado es divertido'],
                        answer: 'Nadar es divertido'
                    }
                ]
            }
        ]
    },
    43: {
        title: 'Unit 43: Infinitives and Prepositions',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 43.1: Verbs with Prepositions',
                questions: [
                    { question: 'Voy _____ estudiar.', answer: 'a', caseSensitive: false },
                    { question: 'Empiezo _____ trabajar.', answer: 'a', caseSensitive: false },
                    { question: 'Dejo _____ fumar.', answer: 'de', caseSensitive: false },
                    { question: 'Acabo _____ llegar.', answer: 'de', caseSensitive: false },
                    { question: 'Sueño _____ viajar.', answer: 'con', caseSensitive: false },
                    { question: 'Insisto _____ pagar.', answer: 'en', caseSensitive: false },
                    { question: 'Quiero _____. (no preposition)', answer: 'comer', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 43.2: Infinitives After Prepositions',
                questions: [
                    {
                        question: 'Antes _____ salir...',
                        options: ['a', 'de', 'en', 'con'],
                        answer: 'de'
                    },
                    {
                        question: 'Después _____ comer...',
                        options: ['a', 'de', 'en', 'con'],
                        answer: 'de'
                    },
                    {
                        question: 'Sin _____ nada...',
                        options: ['decir', 'diciendo', 'digo', 'dicho'],
                        answer: 'decir'
                    },
                    {
                        question: 'Al _____ means "upon arriving":',
                        options: ['llego', 'llegar', 'llegando', 'llegado'],
                        answer: 'llegar'
                    },
                    {
                        question: 'After prepositions in Spanish, use:',
                        options: ['gerund', 'infinitive', 'past participle', 'present tense'],
                        answer: 'infinitive'
                    },
                    {
                        question: 'Para _____ mejor...',
                        options: ['viviendo', 'vivir', 'vivo', 'vivido'],
                        answer: 'vivir'
                    },
                    {
                        question: 'Which verb requires "a" before infinitive?',
                        options: ['querer', 'empezar', 'poder', 'deber'],
                        answer: 'empezar'
                    }
                ]
            }
        ]
    },
    44: {
        title: 'Unit 44: Expressing Probability and Possibility',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 44.1: Future and Conditional of Probability',
                questions: [
                    { question: '¿Dónde está Juan? - _____ en casa. (He must be - estar, future)', answer: 'Estara', alt: 'Estará', caseSensitive: false },
                    { question: '¿Qué hora es? - _____ las tres. (It must be - ser, future)', answer: 'Seran', alt: 'Serán', caseSensitive: false },
                    { question: '¿Dónde estaba? - _____ en casa. (He was probably - conditional)', answer: 'Estaria', alt: 'Estaría', caseSensitive: false },
                    { question: '¿Qué hora era? - _____ las tres. (It was probably - conditional)', answer: 'Serian', alt: 'Serían', caseSensitive: false },
                    { question: '¿Tiene dinero? - _____. (He probably does - future)', answer: 'Tendra', alt: 'Tendrá', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 44.2: Probability Expressions',
                questions: [
                    {
                        question: 'Future tense expresses probability about:',
                        options: ['past', 'present', 'always future', 'never probability'],
                        answer: 'present'
                    },
                    {
                        question: 'Conditional tense expresses probability about:',
                        options: ['past', 'present', 'future', 'never probability'],
                        answer: 'past'
                    },
                    {
                        question: 'Quizás _____ mañana. (maybe - subjunctive)',
                        options: ['llueve', 'llueva', 'llovió', 'lloverá'],
                        answer: 'llueva'
                    },
                    {
                        question: 'A lo mejor _____ mañana. (maybe - indicative)',
                        options: ['llueve', 'llueva', 'lloviera', 'llovería'],
                        answer: 'llueve'
                    },
                    {
                        question: 'Es probable que _____ (subjunctive)',
                        options: ['viene', 'venga', 'vendrá', 'vino'],
                        answer: 'venga'
                    },
                    {
                        question: 'Debe de estar en casa. This expresses:',
                        options: ['obligation', 'probability', 'command', 'wish'],
                        answer: 'probability'
                    },
                    {
                        question: 'Which requires subjunctive?',
                        options: ['probablemente', 'a lo mejor', 'quizás', 'seguramente'],
                        answer: 'quizás'
                    }
                ]
            }
        ]
    },
    45: {
        title: 'Unit 45: Review and Consolidation - B1 Level',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 45.1: Mixed Tenses and Moods',
                questions: [
                    { question: 'Mañana _____ (comer - future)', answer: 'comlere', alt: 'comeré', caseSensitive: false },
                    { question: 'He _____ (estudiar - present perfect)', answer: 'estudiado', caseSensitive: false },
                    { question: 'Había _____ (salir - past perfect)', answer: 'salido', caseSensitive: false },
                    { question: 'Espero que _____ (venir - subjunctive)', answer: 'vengas', caseSensitive: false },
                    { question: 'Dudo que _____ (ser - subjunctive)', answer: 'sea', caseSensitive: false },
                    { question: 'Trabajo _____ Google. (por/para)', answer: 'para', caseSensitive: false },
                    { question: '_____ habla inglés aquí. (passive se)', answer: 'Se', caseSensitive: false },
                    { question: 'Estoy _____ (trabajar - gerund)', answer: 'trabajando', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 45.2: B1 Level Mastery',
                questions: [
                    {
                        question: 'If I were rich, I would travel. Choose correct:',
                        options: ['Si soy rico, viajaría', 'Si fuera rico, viajaría', 'Si sea rico, viajaré', 'Si era rico, viajo'],
                        answer: 'Si fuera rico, viajaría'
                    },
                    {
                        question: 'I hope you come. Choose correct:',
                        options: ['Espero que vienes', 'Espero que vengas', 'Espero que vendrás', 'Espero que vinieras'],
                        answer: 'Espero que vengas'
                    },
                    {
                        question: 'When I arrive, I\'ll call you. Choose correct:',
                        options: ['Cuando llego, te llamo', 'Cuando llegué, te llamé', 'Cuando llegue, te llamaré', 'Cuando llegaré, te llamaré'],
                        answer: 'Cuando llegue, te llamaré'
                    },
                    {
                        question: 'The book was written by Cervantes. Choose correct:',
                        options: ['El libro es escrito', 'El libro fue escrito', 'El libro está escrito', 'El libro será escrito'],
                        answer: 'El libro fue escrito'
                    },
                    {
                        question: 'He must be home. (probability) Choose correct:',
                        options: ['Debe estar en casa', 'Estará en casa', 'Está en casa', 'Both debe and estará'],
                        answer: 'Both debe and estará'
                    },
                    {
                        question: 'I work for Google. Choose correct:',
                        options: ['Trabajo por Google', 'Trabajo para Google', 'Trabajo a Google', 'Trabajo de Google'],
                        answer: 'Trabajo para Google'
                    },
                    {
                        question: 'I knew him (was acquainted). Choose correct:',
                        options: ['Lo conocí', 'Lo conocía', 'Lo he conocido', 'Lo conozco'],
                        answer: 'Lo conocía'
                    }
                ]
            }
        ]
    },
    46: {
        title: 'Unit 46: Imperfect Subjunctive - Formation and Basic Uses',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 46.1: Form Imperfect Subjunctive',
                questions: [
                    { question: 'Quería que tú _____ (venir) a la fiesta.', answer: 'vinieras', alt: 'vinieses', caseSensitive: false },
                    { question: 'Esperaba que ellos _____ (estudiar) más.', answer: 'estudiaran', alt: 'estudiasen', caseSensitive: false },
                    { question: 'Dudaba que él _____ (ser) el culpable.', answer: 'fuera', alt: 'fuese', caseSensitive: false },
                    { question: 'Era importante que nosotros _____ (saber) la verdad.', answer: 'supiéramos', alt: 'supiésemos', caseSensitive: false },
                    { question: 'Me pidió que yo _____ (ayudar) con el proyecto.', answer: 'ayudara', alt: 'ayudase', caseSensitive: false },
                    { question: 'No creía que ella _____ (poder) hacerlo.', answer: 'pudiera', alt: 'pudiese', caseSensitive: false },
                    { question: 'Te recomendé que _____ (leer) ese libro.', answer: 'leyeras', alt: 'leyeses', caseSensitive: false },
                    { question: 'Ojalá que yo _____ (tener) más tiempo.', answer: 'tuviera', alt: 'tuviese', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 46.2: Imperfect Subjunctive Uses',
                questions: [
                    {
                        question: 'Polite request: _____ un café, por favor.',
                        options: ['Quiero', 'Querría', 'Quisiera', 'Quería'],
                        answer: 'Quisiera'
                    },
                    {
                        question: 'Habla como si _____ todo. (as if he knew)',
                        options: ['sabe', 'sepa', 'supiera', 'sabría'],
                        answer: 'supiera'
                    },
                    {
                        question: 'Me alegró que tú _____ . (I was glad you came)',
                        options: ['vienes', 'vengas', 'vinieras', 'vendrías'],
                        answer: 'vinieras'
                    },
                    {
                        question: 'No creía que _____ verdad.',
                        options: ['es', 'sea', 'fuera', 'sería'],
                        answer: 'fuera'
                    },
                    {
                        question: 'The imperfect subjunctive is formed from:',
                        options: ['yo form of present', 'ellos form of preterite', 'infinitive', 'tú form of present'],
                        answer: 'ellos form of preterite'
                    },
                    {
                        question: 'Era posible que _____ (they would rain).',
                        options: ['llueve', 'llueva', 'lloviera', 'lloverá'],
                        answer: 'lloviera'
                    },
                    {
                        question: 'Temía que ella _____ enferma.',
                        options: ['está', 'esté', 'estuviera', 'estaría'],
                        answer: 'estuviera'
                    }
                ]
            }
        ]
    },
    47: {
        title: 'Unit 47: Conditional Sentences (Si Clauses)',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 47.1: Conditional Sentence Types',
                questions: [
                    { question: 'Si _____ (llover) mañana, me quedaré en casa. (Type 1 - possible)', answer: 'llueve', caseSensitive: false },
                    { question: 'Si _____ (tener) dinero, compraría un coche. (Type 2 - hypothetical)', answer: 'tuviera', alt: 'tuviese', caseSensitive: false },
                    { question: 'Si hubiera sabido, te lo _____ (decir). (Type 3 - past)', answer: 'habría dicho', caseSensitive: false },
                    { question: 'Si _____ (estudiar) más, aprobarás. (Type 1)', answer: 'estudias', caseSensitive: false },
                    { question: 'Si yo _____ (ser) tú, no lo haría. (Type 2)', answer: 'fuera', alt: 'fuese', caseSensitive: false },
                    { question: 'Si ellos hubieran venido, nos _____ (ver). (Type 3)', answer: 'habrían visto', alt: 'habríamos visto', caseSensitive: false },
                    { question: 'Si _____ (hacer) buen tiempo, iremos a la playa. (Type 1)', answer: 'hace', caseSensitive: false },
                    { question: 'Si pudiera viajar, _____ (ir) a España. (Type 2)', answer: 'iría', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 47.2: Identify Conditional Types',
                questions: [
                    {
                        question: 'Si tengo tiempo, te llamaré. This is:',
                        options: ['Type 1 (possible/likely)', 'Type 2 (hypothetical present)', 'Type 3 (hypothetical past)', 'Not a conditional'],
                        answer: 'Type 1 (possible/likely)'
                    },
                    {
                        question: 'Si tuviera tiempo, te llamaría. This is:',
                        options: ['Type 1 (possible/likely)', 'Type 2 (hypothetical present)', 'Type 3 (hypothetical past)', 'Not a conditional'],
                        answer: 'Type 2 (hypothetical present)'
                    },
                    {
                        question: 'Si hubiera tenido tiempo, te habría llamado. This is:',
                        options: ['Type 1 (possible/likely)', 'Type 2 (hypothetical present)', 'Type 3 (hypothetical past)', 'Not a conditional'],
                        answer: 'Type 3 (hypothetical past)'
                    },
                    {
                        question: 'De + infinitive can replace:',
                        options: ['Type 1 only', 'Type 2 only', 'Type 3 only', 'Any type'],
                        answer: 'Any type'
                    },
                    {
                        question: 'Como + subjunctive expresses:',
                        options: ['condition', 'cause', 'warning/threat', 'time'],
                        answer: 'warning/threat'
                    },
                    {
                        question: 'Si llueve, no iré. The result clause uses:',
                        options: ['present', 'future', 'conditional', 'imperfect subjunctive'],
                        answer: 'future'
                    },
                    {
                        question: 'In the si clause of Type 2, you NEVER use:',
                        options: ['imperfect subjunctive', 'conditional', 'preterite', 'imperfect'],
                        answer: 'conditional'
                    }
                ]
            }
        ]
    },
    48: {
        title: 'Unit 48: Subjunctive in Adjectival Clauses',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 48.1: Indicative vs Subjunctive in Relative Clauses',
                questions: [
                    { question: 'Tengo un amigo que _____ (hablar) español. (exists)', answer: 'habla', caseSensitive: false },
                    { question: 'Busco un amigo que _____ (hablar) español. (doesn\'t exist yet)', answer: 'hable', caseSensitive: false },
                    { question: 'Conozco a alguien que _____ (poder) ayudarte. (specific person)', answer: 'puede', caseSensitive: false },
                    { question: 'Necesito a alguien que _____ (poder) ayudarme. (unknown person)', answer: 'pueda', caseSensitive: false },
                    { question: 'Hay un restaurante que _____ (servir) comida vegana. (exists)', answer: 'sirve', caseSensitive: false },
                    { question: '¿Hay algún restaurante que _____ (servir) comida vegana? (uncertain)', answer: 'sirva', caseSensitive: false },
                    { question: 'Tenemos una casa que _____ (tener) jardín. (we have it)', answer: 'tiene', caseSensitive: false },
                    { question: 'Queremos una casa que _____ (tener) jardín. (we want it)', answer: 'tenga', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 48.2: Adjectival Clause Contexts',
                questions: [
                    {
                        question: 'Busco un libro que _____ interesante.',
                        options: ['es', 'sea', 'fue', 'sería'],
                        answer: 'sea'
                    },
                    {
                        question: 'Tengo el libro que _____ ayer.',
                        options: ['compre', 'compré', 'compra', 'comprara'],
                        answer: 'compré'
                    },
                    {
                        question: 'No hay nadie que _____ hacerlo.',
                        options: ['puede', 'pueda', 'pudo', 'podría'],
                        answer: 'pueda'
                    },
                    {
                        question: 'Conozco a alguien que _____ en Google.',
                        options: ['trabaje', 'trabaja', 'trabajara', 'trabajó'],
                        answer: 'trabaja'
                    },
                    {
                        question: '¿Conoces a alguien que _____ árabe?',
                        options: ['habla', 'hable', 'hablara', 'habló'],
                        answer: 'hable'
                    },
                    {
                        question: 'Vivo en una ciudad que _____ muy bonita.',
                        options: ['sea', 'es', 'fuera', 'sería'],
                        answer: 'es'
                    },
                    {
                        question: 'Quiero vivir en una ciudad que _____ segura.',
                        options: ['es', 'sea', 'fue', 'era'],
                        answer: 'sea'
                    }
                ]
            }
        ]
    },
    49: {
        title: 'Unit 49: Perfect Subjunctive Tenses',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 49.1: Present Perfect Subjunctive',
                questions: [
                    { question: 'Espero que tú _____ _____ bien. (comer)', answer: 'hayas comido', caseSensitive: false },
                    { question: 'Dudo que él _____ _____ la verdad. (decir)', answer: 'haya dicho', caseSensitive: false },
                    { question: 'Es posible que nosotros _____ _____ el examen. (aprobar)', answer: 'hayamos aprobado', caseSensitive: false },
                    { question: 'No creo que ellos _____ _____ ya. (llegar)', answer: 'hayan llegado', caseSensitive: false },
                    { question: 'Me alegra que tú _____ _____ el trabajo. (terminar)', answer: 'hayas terminado', caseSensitive: false },
                    { question: 'Ojalá que _____ _____ buen tiempo. (hacer)', answer: 'haya hecho', caseSensitive: false },
                    { question: 'Es probable que ella _____ _____ . (salir)', answer: 'haya salido', caseSensitive: false },
                    { question: 'Temo que tú no _____ _____ estudiar. (poder)', answer: 'hayas podido', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 49.2: Past Perfect Subjunctive',
                questions: [
                    {
                        question: 'Si yo _____ _____ , habría ido. (if I had known)',
                        options: ['he sabido', 'haya sabido', 'hubiera sabido', 'había sabido'],
                        answer: 'hubiera sabido'
                    },
                    {
                        question: 'Ojalá ellos _____ _____ antes. (I wish they had come)',
                        options: ['han venido', 'hayan venido', 'hubieran venido', 'habían venido'],
                        answer: 'hubieran venido'
                    },
                    {
                        question: 'Dudaba que tú _____ _____ eso. (I doubted you had done)',
                        options: ['has hecho', 'hayas hecho', 'hubieras hecho', 'habías hecho'],
                        answer: 'hubieras hecho'
                    },
                    {
                        question: 'Si nosotros _____ _____ dinero, lo habríamos comprado.',
                        options: ['hemos tenido', 'hayamos tenido', 'hubiéramos tenido', 'habíamos tenido'],
                        answer: 'hubiéramos tenido'
                    },
                    {
                        question: 'Past perfect subjunctive uses:',
                        options: ['haya + participle', 'hubiera + participle', 'he + participle', 'había + participle'],
                        answer: 'hubiera + participle'
                    },
                    {
                        question: 'No creía que ella _____ _____ la carta.',
                        options: ['ha escrito', 'haya escrito', 'hubiera escrito', 'había escrito'],
                        answer: 'hubiera escrito'
                    },
                    {
                        question: 'Present perfect subjunctive is used when the main verb is:',
                        options: ['past tense', 'present/future tense', 'conditional', 'imperfect'],
                        answer: 'present/future tense'
                    }
                ]
            }
        ]
    },
    50: {
        title: 'Unit 50: Discourse Markers and Connectors',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 50.1: Discourse Markers for Structure',
                questions: [
                    { question: '_____ _____ _____, quiero hablar del clima. (First of all)', answer: 'En primer lugar', alt: 'Primero', caseSensitive: false },
                    { question: '_____ _____ , hablaremos de la economía. (Furthermore)', answer: 'Ademas', alt: 'Además', caseSensitive: false },
                    { question: '_____ _____ _____ , resumiré los puntos principales. (In conclusion)', answer: 'En conclusion', alt: 'Para concluir', caseSensitive: false },
                    { question: '_____ _____ _____ , es importante estudiar. (On the other hand)', answer: 'Por otro lado', alt: 'Por otra parte', caseSensitive: false },
                    { question: '_____ _____ , debemos actuar. (Therefore)', answer: 'Por lo tanto', alt: 'Por consiguiente', caseSensitive: false },
                    { question: 'Estudié mucho; _____ _____ , aprobé. (as a result)', answer: 'por eso', alt: 'asi que', caseSensitive: false },
                    { question: 'Llovía; _____ _____ , salimos. (nevertheless)', answer: 'sin embargo', alt: 'no obstante', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 50.2: Choose Appropriate Connector',
                questions: [
                    {
                        question: 'Estudié mucho; _____ , aprobé el examen.',
                        options: ['sin embargo', 'por lo tanto', 'aunque', 'mientras'],
                        answer: 'por lo tanto'
                    },
                    {
                        question: 'Estaba cansado; _____ , seguí trabajando.',
                        options: ['por eso', 'por lo tanto', 'sin embargo', 'así que'],
                        answer: 'sin embargo'
                    },
                    {
                        question: '_____ , me gustaría agradecer a todos. (To begin with)',
                        options: ['Finalmente', 'Para empezar', 'Por último', 'En conclusión'],
                        answer: 'Para empezar'
                    },
                    {
                        question: 'No tengo dinero. _____ , no puedo ir.',
                        options: ['Aunque', 'Sin embargo', 'Por consiguiente', 'Mientras'],
                        answer: 'Por consiguiente'
                    },
                    {
                        question: '_____ era difícil, lo intenté.',
                        options: ['Porque', 'Aunque', 'Por eso', 'Así que'],
                        answer: 'Aunque'
                    },
                    {
                        question: '_____ , quisiera mencionar un punto importante.',
                        options: ['Sin embargo', 'Asimismo', 'Por último', 'Aunque'],
                        answer: 'Asimismo'
                    },
                    {
                        question: 'To contrast two ideas, use:',
                        options: ['por lo tanto', 'sin embargo', 'además', 'por ejemplo'],
                        answer: 'sin embargo'
                    }
                ]
            }
        ]
    },
    51: {
        title: 'Unit 51: Reported Speech (Estilo Indirecto)',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 51.1: Transform to Reported Speech',
                questions: [
                    { question: 'María: "Estoy cansada." → María dijo que _____ cansada.', answer: 'estaba', caseSensitive: false },
                    { question: 'Juan: "Vendré mañana." → Juan dijo que _____ mañana.', answer: 'vendria', alt: 'vendría', caseSensitive: false },
                    { question: 'Ellos: "Hemos terminado." → Dijeron que _____ terminado.', answer: 'habian', alt: 'habían', caseSensitive: false },
                    { question: 'Ella: "No lo haré." → Dijo que no lo _____ .', answer: 'haria', alt: 'haría', caseSensitive: false },
                    { question: 'Pedro: "Quiero agua." → Pedro dijo que _____ agua.', answer: 'queria', alt: 'quería', caseSensitive: false },
                    { question: 'Ana: "He comido." → Ana dijo que _____ comido.', answer: 'habia', alt: 'había', caseSensitive: false },
                    { question: 'Tú: "Estudio mucho." → Dijiste que _____ mucho.', answer: 'estudiabas', caseSensitive: false },
                    { question: 'Carlos: "Iré al cine." → Carlos dijo que _____ al cine.', answer: 'iria', alt: 'iría', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 51.2: Reported Speech Rules',
                questions: [
                    {
                        question: 'Direct: "Estoy aquí." → Indirect: Dijo que _____ allí.',
                        options: ['estoy', 'estaba', 'estaré', 'estaría'],
                        answer: 'estaba'
                    },
                    {
                        question: 'Direct: "Compraré esto." → Indirect: Dijo que _____ aquello.',
                        options: ['compraré', 'compraría', 'compré', 'compro'],
                        answer: 'compraría'
                    },
                    {
                        question: 'Direct: "¿Dónde está Juan?" → Preguntó dónde _____ Juan.',
                        options: ['está', 'estaba', 'estuvo', 'estaría'],
                        answer: 'estaba'
                    },
                    {
                        question: 'Direct: "Ven aquí." → Me dijo que _____ allí.',
                        options: ['ven', 'venga', 'fuera', 'viniera'],
                        answer: 'fuera'
                    },
                    {
                        question: 'When reporting, "hoy" becomes:',
                        options: ['hoy', 'ese día', 'mañana', 'ayer'],
                        answer: 'ese día'
                    },
                    {
                        question: 'When reporting, "mañana" becomes:',
                        options: ['mañana', 'al día siguiente', 'el próximo día', 'pasado mañana'],
                        answer: 'al día siguiente'
                    },
                    {
                        question: 'Direct: "He trabajado mucho." → Dijo que _____ mucho.',
                        options: ['he trabajado', 'había trabajado', 'trabajé', 'trabajaba'],
                        answer: 'había trabajado'
                    }
                ]
            }
        ]
    },
    52: {
        title: 'Unit 52: Advanced Uses of SER and ESTAR',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 52.1: SER vs ESTAR - Meaning Changes',
                questions: [
                    { question: 'Ella _____ lista. (She is clever)', answer: 'es', caseSensitive: false },
                    { question: 'Ella _____ lista. (She is ready)', answer: 'esta', alt: 'está', caseSensitive: false },
                    { question: 'El café _____ rico. (Coffee is delicious - inherent quality)', answer: 'es', caseSensitive: false },
                    { question: 'El café _____ rico. (The coffee tastes good - right now)', answer: 'esta', alt: 'está', caseSensitive: false },
                    { question: 'Juan _____ aburrido. (Juan is boring)', answer: 'es', caseSensitive: false },
                    { question: 'Juan _____ aburrido. (Juan is bored)', answer: 'esta', alt: 'está', caseSensitive: false },
                    { question: 'Mi abuelo _____ vivo. (My grandfather is lively)', answer: 'es', caseSensitive: false },
                    { question: 'Mi abuelo _____ vivo. (My grandfather is alive)', answer: 'esta', alt: 'está', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 52.2: SER and ESTAR Fixed Expressions',
                questions: [
                    {
                        question: '_____ de acuerdo contigo. (I agree)',
                        options: ['Soy', 'Estoy', 'Fue', 'Era'],
                        answer: 'Estoy'
                    },
                    {
                        question: '_____ en las nubes. (to be daydreaming)',
                        options: ['Ser', 'Estar', 'Fue', 'Era'],
                        answer: 'Estar'
                    },
                    {
                        question: '_____ pan comido. (It\'s a piece of cake)',
                        options: ['Es', 'Está', 'Fue', 'Estaba'],
                        answer: 'Es'
                    },
                    {
                        question: '_____ de moda. (to be fashionable)',
                        options: ['Ser', 'Estar', 'Fue', 'Era'],
                        answer: 'Estar'
                    },
                    {
                        question: '_____ muerto de miedo. (to be scared to death)',
                        options: ['Ser', 'Estar', 'Fue', 'Era'],
                        answer: 'Estar'
                    },
                    {
                        question: 'No _____ para menos. (It\'s no wonder)',
                        options: ['es', 'está', 'fue', 'era'],
                        answer: 'es'
                    },
                    {
                        question: 'With adjectives describing temporary states, use:',
                        options: ['ser', 'estar', 'both equally', 'neither'],
                        answer: 'estar'
                    }
                ]
            }
        ]
    },
    53: {
        title: 'Unit 53: Diminutives and Augmentatives',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 53.1: Form Diminutives',
                questions: [
                    { question: 'casa → _____ (little house)', answer: 'casita', caseSensitive: false },
                    { question: 'perro → _____ (little dog)', answer: 'perrito', caseSensitive: false },
                    { question: 'café → _____ (a little coffee)', answer: 'cafecito', alt: 'cafeito', caseSensitive: false },
                    { question: 'chico → _____ (little boy)', answer: 'chiquito', alt: 'chiquillo', caseSensitive: false },
                    { question: 'momento → _____ (just a moment)', answer: 'momentito', caseSensitive: false },
                    { question: 'libro → _____ (little book)', answer: 'librito', caseSensitive: false },
                    { question: 'pan → _____ (bread roll)', answer: 'panecillo', caseSensitive: false },
                    { question: 'agua → _____ (a bit of water)', answer: 'agüita', alt: 'aguita', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 53.2: Augmentatives and Meanings',
                questions: [
                    {
                        question: 'libro → librote means:',
                        options: ['little book', 'big heavy book', 'bookshelf', 'library'],
                        answer: 'big heavy book'
                    },
                    {
                        question: 'hombre → hombrón means:',
                        options: ['little man', 'big burly man', 'old man', 'young man'],
                        answer: 'big burly man'
                    },
                    {
                        question: 'Diminutive -ito/-ita can express:',
                        options: ['only size', 'only affection', 'size, affection, or irony', 'formality'],
                        answer: 'size, affection, or irony'
                    },
                    {
                        question: '"Un momentito" is used to say:',
                        options: ['a long time', 'just a moment', 'never', 'always'],
                        answer: 'just a moment'
                    },
                    {
                        question: 'coche → cochazo means:',
                        options: ['toy car', 'awesome car', 'old car', 'small car'],
                        answer: 'awesome car'
                    },
                    {
                        question: 'The augmentative suffix -ón/-ona adds:',
                        options: ['smallness', 'cuteness', 'largeness/intensity', 'formality'],
                        answer: 'largeness/intensity'
                    },
                    {
                        question: 'Which is a common diminutive suffix?',
                        options: ['-mente', '-ito', '-dad', '-ción'],
                        answer: '-ito'
                    }
                ]
            }
        ]
    },
    54: {
        title: 'Unit 54: Idiomatic Expressions and Collocations',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 54.1: Common Idioms with Body Parts',
                questions: [
                    { question: 'No tener pelos en la _____ = to not mince words', answer: 'lengua', caseSensitive: false },
                    { question: 'Estar hasta las _____ = to be fed up', answer: 'narices', caseSensitive: false },
                    { question: 'Costar un _____ de la cara = to cost an arm and a leg', answer: 'ojo', caseSensitive: false },
                    { question: 'Meter la _____ = to put one\'s foot in it', answer: 'pata', caseSensitive: false },
                    { question: 'Tomar el _____ a alguien = to pull someone\'s leg', answer: 'pelo', caseSensitive: false },
                    { question: 'Dar en el _____ = to hit the nail on the head', answer: 'clavo', caseSensitive: false },
                    { question: 'Ser pan _____ = to be a piece of cake', answer: 'comido', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 54.2: Idiomatic Expressions',
                questions: [
                    {
                        question: 'Llover a cántaros means:',
                        options: ['to sprinkle', 'to rain cats and dogs', 'to be cloudy', 'to snow'],
                        answer: 'to rain cats and dogs'
                    },
                    {
                        question: 'Estar en las nubes means:',
                        options: ['to be happy', 'to be daydreaming', 'to be angry', 'to be flying'],
                        answer: 'to be daydreaming'
                    },
                    {
                        question: 'Dormir como un tronco means:',
                        options: ['to have insomnia', 'to sleep like a log', 'to be tired', 'to snore'],
                        answer: 'to sleep like a log'
                    },
                    {
                        question: 'Ser un cero a la izquierda means:',
                        options: ['to be important', 'to be a nobody', 'to be mathematical', 'to be left-handed'],
                        answer: 'to be a nobody'
                    },
                    {
                        question: 'Estar como una cabra means:',
                        options: ['to be smart', 'to be crazy', 'to be hungry', 'to be a goat'],
                        answer: 'to be crazy'
                    },
                    {
                        question: 'No tener ni idea means:',
                        options: ['to have many ideas', 'to have no clue', 'to be creative', 'to be thoughtful'],
                        answer: 'to have no clue'
                    },
                    {
                        question: 'Quedarse de piedra means:',
                        options: ['to be heavy', 'to be shocked/stunned', 'to be solid', 'to be calm'],
                        answer: 'to be shocked/stunned'
                    }
                ]
            }
        ]
    },
    55: {
        title: 'Unit 55: Verbs Like GUSTAR',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 55.1: Conjugate Verbs Like Gustar',
                questions: [
                    { question: 'A mí me _____ (gustar) el chocolate.', answer: 'gusta', caseSensitive: false },
                    { question: 'A ti te _____ (encantar) los gatos.', answer: 'encantan', caseSensitive: false },
                    { question: 'A él le _____ (interesar) la política.', answer: 'interesa', caseSensitive: false },
                    { question: 'A nosotros nos _____ (faltar) dinero.', answer: 'falta', caseSensitive: false },
                    { question: 'A ellos les _____ (doler) las piernas.', answer: 'duelen', caseSensitive: false },
                    { question: 'A mí me _____ (molestar) el ruido.', answer: 'molesta', caseSensitive: false },
                    { question: 'A ella le _____ (quedar) bien ese vestido.', answer: 'queda', caseSensitive: false },
                    { question: 'A nosotros nos _____ (importar) tu opinión.', answer: 'importa', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 55.2: Verbs Like Gustar',
                questions: [
                    {
                        question: 'Me _____ las películas de terror. (I like)',
                        options: ['gusta', 'gustan', 'gusto', 'gustas'],
                        answer: 'gustan'
                    },
                    {
                        question: 'Te _____ estudiar español. (You love)',
                        options: ['encanta', 'encantan', 'encanto', 'encantas'],
                        answer: 'encanta'
                    },
                    {
                        question: 'Le _____ la cabeza. (His head hurts)',
                        options: ['duele', 'duelen', 'duelo', 'dueles'],
                        answer: 'duele'
                    },
                    {
                        question: 'Nos _____ tres euros. (We\'re short 3 euros)',
                        options: ['falta', 'faltan', 'falto', 'faltas'],
                        answer: 'faltan'
                    },
                    {
                        question: 'Les _____ el tiempo. (They ran out of time)',
                        options: ['acabó', 'acabaron', 'acaba', 'acaban'],
                        answer: 'acabó'
                    },
                    {
                        question: 'Which pronoun goes with "me gusta"?',
                        options: ['yo', 'a mí', 'mi', 'me'],
                        answer: 'a mí'
                    },
                    {
                        question: 'With gustar, the verb agrees with:',
                        options: ['the person who likes', 'the thing being liked', 'always singular', 'the subject pronoun'],
                        answer: 'the thing being liked'
                    }
                ]
            }
        ]
    },
    56: {
        title: 'Unit 56: Compound Tenses Review and Mastery',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 56.1: All Compound Tenses',
                questions: [
                    { question: 'Yo _____ _____ en España. (have lived - present perfect)', answer: 'he vivido', caseSensitive: false },
                    { question: 'Tú ya _____ _____ cuando llegué. (had left - past perfect)', answer: 'habias salido', alt: 'habías salido', caseSensitive: false },
                    { question: 'Ella _____ _____ antes del mediodía. (will have arrived - future perfect)', answer: 'habra llegado', alt: 'habrá llegado', caseSensitive: false },
                    { question: 'Nosotros _____ _____ más. (would have studied - conditional perfect)', answer: 'habriamos estudiado', alt: 'habríamos estudiado', caseSensitive: false },
                    { question: 'Espero que ellos _____ _____ . (have finished - present perfect subjunctive)', answer: 'hayan terminado', caseSensitive: false },
                    { question: 'Dudaba que tú _____ _____ . (had come - past perfect subjunctive)', answer: 'hubieras venido', alt: 'hubieses venido', caseSensitive: false },
                    { question: 'Para mañana, yo _____ _____ el libro. (will have read)', answer: 'habre leido', alt: 'habré leído', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 56.2: Choose Correct Compound Tense',
                questions: [
                    {
                        question: 'Ya _____ _____ tres veces. (I have been)',
                        options: ['he estado', 'había estado', 'habré estado', 'habría estado'],
                        answer: 'he estado'
                    },
                    {
                        question: 'Cuando llegué, ya _____ _____ . (they had left)',
                        options: ['han salido', 'habían salido', 'habrán salido', 'habrían salido'],
                        answer: 'habían salido'
                    },
                    {
                        question: 'Para el lunes, _____ _____ el proyecto. (I will have finished)',
                        options: ['he terminado', 'había terminado', 'habré terminado', 'habría terminado'],
                        answer: 'habré terminado'
                    },
                    {
                        question: 'Yo _____ _____ más, pero no pude. (I would have studied)',
                        options: ['he estudiado', 'había estudiado', 'habré estudiado', 'habría estudiado'],
                        answer: 'habría estudiado'
                    },
                    {
                        question: 'Dudo que _____ _____ . (they have arrived)',
                        options: ['han llegado', 'hayan llegado', 'habían llegado', 'habrán llegado'],
                        answer: 'hayan llegado'
                    },
                    {
                        question: 'Si hubiera sabido, _____ _____ . (I would have gone)',
                        options: ['he ido', 'haya ido', 'había ido', 'habría ido'],
                        answer: 'habría ido'
                    },
                    {
                        question: 'Which tense uses "haya + participle"?',
                        options: ['present perfect', 'present perfect subjunctive', 'past perfect', 'future perfect'],
                        answer: 'present perfect subjunctive'
                    }
                ]
            }
        ]
    },
    57: {
        title: 'Unit 57: Advanced Prepositions and Prepositional Phrases',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 57.1: Complex Prepositional Phrases',
                questions: [
                    { question: '_____ _____ _____ la lluvia, salimos. (Despite the rain)', answer: 'A pesar de', alt: 'Pese a', caseSensitive: false },
                    { question: 'Lo hice _____ _____ ayudarte. (in order to help you)', answer: 'a fin de', alt: 'con el fin de', caseSensitive: false },
                    { question: '_____ _____ _____ tu pregunta, no sé. (With regard to)', answer: 'En cuanto a', alt: 'Con respecto a', caseSensitive: false },
                    { question: 'Estudiamos _____ _____ aprobar. (for the purpose of)', answer: 'a fin de', alt: 'con el fin de', caseSensitive: false },
                    { question: '_____ _____ _____ esto, decidimos continuar. (Taking into account)', answer: 'Teniendo en cuenta', alt: 'En vista de', caseSensitive: false },
                    { question: 'Llegó tarde _____ _____ tráfico. (due to)', answer: 'debido al', alt: 'a causa del', caseSensitive: false },
                    { question: 'Trabaja _____ _____ _____ vivir. (in order to)', answer: 'con el fin de', alt: 'a fin de', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 57.2: Prepositional Phrases in Context',
                questions: [
                    {
                        question: 'Confío _____ ti. (I trust in you)',
                        options: ['con', 'en', 'de', 'a'],
                        answer: 'en'
                    },
                    {
                        question: 'Sueño _____ viajar. (I dream of traveling)',
                        options: ['en', 'con', 'de', 'a'],
                        answer: 'con'
                    },
                    {
                        question: 'Me enamoré _____ ella. (I fell in love with her)',
                        options: ['con', 'en', 'de', 'a'],
                        answer: 'de'
                    },
                    {
                        question: 'Insisto _____ hacerlo. (I insist on doing it)',
                        options: ['con', 'en', 'de', 'a'],
                        answer: 'en'
                    },
                    {
                        question: 'Se trata _____ un problema serio. (It\'s about)',
                        options: ['con', 'en', 'de', 'a'],
                        answer: 'de'
                    },
                    {
                        question: 'Cuento _____ tu ayuda. (I\'m counting on)',
                        options: ['con', 'en', 'de', 'a'],
                        answer: 'con'
                    },
                    {
                        question: 'A pesar de means:',
                        options: ['because of', 'despite', 'in order to', 'according to'],
                        answer: 'despite'
                    }
                ]
            }
        ]
    },
    58: {
        title: 'Unit 58: Expressing Opinions and Debating',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 58.1: Opinion Phrases',
                questions: [
                    { question: 'En mi _____ , es importante estudiar. (In my opinion)', answer: 'opinion', alt: 'opinión', caseSensitive: false },
                    { question: 'Desde mi punto de _____ , tienes razón. (From my point of view)', answer: 'vista', caseSensitive: false },
                    { question: 'Estoy _____ acuerdo contigo. (I agree)', answer: 'de', caseSensitive: false },
                    { question: 'No estoy de acuerdo _____ eso. (I don\'t agree with that)', answer: 'con', caseSensitive: false },
                    { question: 'Me parece que _____ razón. (It seems you\'re right)', answer: 'tienes', caseSensitive: false },
                    { question: 'A mi _____ , es mejor esperar. (In my judgment)', answer: 'juicio', caseSensitive: false },
                    { question: 'Considero que _____ necesario. (I consider it necessary)', answer: 'es', caseSensitive: false },
                    { question: 'Por un _____ ... por otro lado... (On one hand... on the other)', answer: 'lado', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 58.2: Agreeing and Disagreeing',
                questions: [
                    {
                        question: 'To strongly agree, you say:',
                        options: ['No estoy de acuerdo', 'Estoy totalmente de acuerdo', 'Depende', 'Ni idea'],
                        answer: 'Estoy totalmente de acuerdo'
                    },
                    {
                        question: 'To politely disagree:',
                        options: ['Estás equivocado', 'Eso no es cierto', 'No estoy del todo de acuerdo', 'Te equivocas'],
                        answer: 'No estoy del todo de acuerdo'
                    },
                    {
                        question: '"Hasta cierto punto" means:',
                        options: ['totally', 'to a certain extent', 'never', 'always'],
                        answer: 'to a certain extent'
                    },
                    {
                        question: 'To express a counterargument, use:',
                        options: ['Además', 'Sin embargo', 'Por lo tanto', 'Asimismo'],
                        answer: 'Sin embargo'
                    },
                    {
                        question: 'To add support to an argument:',
                        options: ['Por el contrario', 'Además', 'Aunque', 'A pesar de'],
                        answer: 'Además'
                    },
                    {
                        question: '"En mi opinión" requires:',
                        options: ['subjunctive always', 'indicative', 'infinitive', 'conditional'],
                        answer: 'indicative'
                    },
                    {
                        question: 'To conclude an argument:',
                        options: ['En primer lugar', 'Por último', 'Por ejemplo', 'Mientras que'],
                        answer: 'Por último'
                    }
                ]
            }
        ]
    },
    59: {
        title: 'Unit 59: Advanced Sentence Structures and Style',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 59.1: Nominalization',
                questions: [
                    { question: 'desarrollar → el _____ (development)', answer: 'desarrollo', caseSensitive: false },
                    { question: 'contaminar → la _____ (contamination)', answer: 'contaminacion', alt: 'contaminación', caseSensitive: false },
                    { question: 'conocer → el _____ (knowledge)', answer: 'conocimiento', caseSensitive: false },
                    { question: 'importante → la _____ (importance)', answer: 'importancia', caseSensitive: false },
                    { question: 'crecer → el _____ (growth)', answer: 'crecimiento', caseSensitive: false },
                    { question: 'libre → la _____ (freedom)', answer: 'libertad', caseSensitive: false },
                    { question: 'fracasar → el _____ (failure)', answer: 'fracaso', caseSensitive: false },
                    { question: 'elegante → la _____ (elegance)', answer: 'elegancia', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 59.2: Advanced Connectors and Structures',
                questions: [
                    {
                        question: '"Cabe destacar que" means:',
                        options: ['It should be noted that', 'It doesn\'t matter', 'For example', 'However'],
                        answer: 'It should be noted that'
                    },
                    {
                        question: '"A raíz de" means:',
                        options: ['In spite of', 'As a result of', 'Before', 'After'],
                        answer: 'As a result of'
                    },
                    {
                        question: '"Terminada la reunión, todos se fueron" uses:',
                        options: ['gerund', 'infinitive', 'absolute participle construction', 'simple past'],
                        answer: 'absolute participle construction'
                    },
                    {
                        question: 'Which is more formal?',
                        options: ['Cuando llegamos, empezó', 'Nuestra llegada marcó el inicio', 'Llegamos y empezó', 'Después de llegar'],
                        answer: 'Nuestra llegada marcó el inicio'
                    },
                    {
                        question: '"Dadas las circunstancias" means:',
                        options: ['Given the circumstances', 'Despite the circumstances', 'Before the circumstances', 'After the circumstances'],
                        answer: 'Given the circumstances'
                    },
                    {
                        question: '"No obstante" is similar to:',
                        options: ['por lo tanto', 'sin embargo', 'además', 'porque'],
                        answer: 'sin embargo'
                    },
                    {
                        question: 'Nominalization makes writing:',
                        options: ['informal', 'conversational', 'formal and academic', 'simple'],
                        answer: 'formal and academic'
                    }
                ]
            }
        ]
    },
    60: {
        title: 'Unit 60: Review and Consolidation - B2 Level',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 60.1: Comprehensive B2 Grammar Review',
                questions: [
                    { question: 'Si _____ (tener) tiempo, iría. (Type 2 conditional)', answer: 'tuviera', alt: 'tuviese', caseSensitive: false },
                    { question: 'Espero que _____ _____ bien. (you have eaten)', answer: 'hayas comido', caseSensitive: false },
                    { question: 'Busco un hotel que _____ (tener) piscina. (subjunctive - non-existent)', answer: 'tenga', caseSensitive: false },
                    { question: 'María dijo que _____ (venir) mañana. (reported speech)', answer: 'vendria', alt: 'vendría', caseSensitive: false },
                    { question: 'A mí me _____ (gustar) las películas.', answer: 'gustan', caseSensitive: false },
                    { question: 'Ella _____ lista. (She is ready - ESTAR)', answer: 'esta', alt: 'está', caseSensitive: false },
                    { question: 'perro → _____ (little dog - diminutive)', answer: 'perrito', caseSensitive: false },
                    { question: 'Confío _____ ti. (in)', answer: 'en', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 60.2: B2 Comprehensive Review',
                questions: [
                    {
                        question: 'Para mañana, _____ _____ el proyecto.',
                        options: ['he terminado', 'habré terminado', 'había terminado', 'habría terminado'],
                        answer: 'habré terminado'
                    },
                    {
                        question: 'Si hubiera sabido, _____ _____ .',
                        options: ['he ido', 'habré ido', 'habría ido', 'haya ido'],
                        answer: 'habría ido'
                    },
                    {
                        question: 'Which is the imperfect subjunctive of "tener"?',
                        options: ['tenga', 'tuviera', 'tendría', 'tuvo'],
                        answer: 'tuviera'
                    },
                    {
                        question: 'Direct: "Estoy cansado" → Indirect: Dijo que _____ cansado.',
                        options: ['está', 'estaba', 'estaría', 'estuvo'],
                        answer: 'estaba'
                    },
                    {
                        question: '"Estar en las nubes" means:',
                        options: ['to be angry', 'to be daydreaming', 'to be flying', 'to be happy'],
                        answer: 'to be daydreaming'
                    },
                    {
                        question: '"Por lo tanto" expresses:',
                        options: ['contrast', 'cause', 'consequence', 'addition'],
                        answer: 'consequence'
                    },
                    {
                        question: 'Nominalization converts:',
                        options: ['verbs to adjectives', 'verbs/adjectives to nouns', 'nouns to verbs', 'adjectives to adverbs'],
                        answer: 'verbs/adjectives to nouns'
                    },
                    {
                        question: 'The past perfect subjunctive uses:',
                        options: ['haya + participle', 'hubiera + participle', 'he + participle', 'había + participle'],
                        answer: 'hubiera + participle'
                    }
                ]
            }
        ]
    },
    // C1 Level Units 61-75
    61: {
        title: 'Unit 61: Literary and Archaic Subjunctive Forms',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 61.1: Future Subjunctive and Archaic Forms',
                questions: [
                    { question: 'Si él _____ (hablare) con claridad, lo entenderé. (future subjunctive of hablar)', answer: 'hablare', caseSensitive: false },
                    { question: 'Quien _____ (fuere) culpable será castigado. (future subjunctive of ser)', answer: 'fuere', caseSensitive: false },
                    { question: 'Si _____ (tuviere) tiempo, lo haría. (future subjunctive of tener)', answer: 'tuviere', caseSensitive: false },
                    { question: 'Como si _____ (fuese) verdad. (-se form of ser)', answer: 'fuese', caseSensitive: false },
                    { question: 'Aunque lo _____ (quisiera) hacer, no puedo. (-ra form of querer)', answer: 'quisiera', caseSensitive: false },
                    { question: 'Si _____ (hubiere) sabido, habría venido. (future perfect subjunctive)', answer: 'hubiere', caseSensitive: false },
                    { question: '_____ lo que fuere... (Be that as it may - sea)', answer: 'Sea', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 61.2: Archaic Subjunctive Recognition',
                questions: [
                    {
                        question: 'The future subjunctive form "hablare" is most commonly found in:',
                        options: ['everyday conversation', 'legal documents', 'text messages', 'casual writing'],
                        answer: 'legal documents'
                    },
                    {
                        question: 'Which ending is characteristic of the -se variant of imperfect subjunctive?',
                        options: ['-ra', '-se', '-re', '-ría'],
                        answer: '-se'
                    },
                    {
                        question: '"Si alguien viniere" is an example of:',
                        options: ['present subjunctive', 'imperfect subjunctive', 'future subjunctive', 'conditional'],
                        answer: 'future subjunctive'
                    },
                    {
                        question: 'The phrase "Sea como fuere" means:',
                        options: ['Be as it is', 'Be that as it may', 'Whatever it was', 'However it went'],
                        answer: 'Be that as it may'
                    },
                    {
                        question: 'In modern Spanish, the -se and -ra forms of imperfect subjunctive are:',
                        options: ['completely different in meaning', 'interchangeable in most contexts', 'only used in Spain', 'archaic and never used'],
                        answer: 'interchangeable in most contexts'
                    },
                    {
                        question: 'Independent subjunctive clauses (like "¡Viva España!") express:',
                        options: ['doubt', 'wishes or commands', 'facts', 'past events'],
                        answer: 'wishes or commands'
                    },
                    {
                        question: 'The future subjunctive has been largely replaced by:',
                        options: ['future indicative', 'present subjunctive', 'imperfect subjunctive', 'conditional'],
                        answer: 'present subjunctive'
                    }
                ]
            }
        ]
    },
    62: {
        title: 'Unit 62: Stylistic Devices - Euphemism, Irony, and Understatement',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 62.1: Euphemisms and Stylistic Devices',
                questions: [
                    { question: 'To euphemistically say someone died: Ha _____ a mejor vida. (passed away)', answer: 'pasado', caseSensitive: false },
                    { question: 'Instead of "viejo" (old), use: Una persona de edad _____ . (advanced)', answer: 'avanzada', caseSensitive: false },
                    { question: 'Euphemism for "poor": De recursos _____ . (limited)', answer: 'limitados', caseSensitive: false },
                    { question: 'Instead of "gordo" (fat): Tiene _____ de más. (weight)', answer: 'peso', alt: 'kilos', caseSensitive: false },
                    { question: 'Euphemism for "fired": Fue _____ de sus funciones. (relieved)', answer: 'relevado', alt: 'despedido', caseSensitive: false },
                    { question: 'Litotes example - "No es poco inteligente" means: Es muy _____ . (intelligent)', answer: 'inteligente', caseSensitive: false },
                    { question: 'Ironic statement when something goes wrong: ¡Qué _____ ! (great - ironic)', answer: 'bien', alt: 'genial', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 62.2: Identifying Stylistic Devices',
                questions: [
                    {
                        question: 'Which is an example of euphemism?',
                        options: ['"murió" (died)', '"falleció" (passed away)', '"está muerto" (is dead)', 'all are direct'],
                        answer: '"falleció" (passed away)'
                    },
                    {
                        question: 'Irony involves saying:',
                        options: ['exactly what you mean', 'the opposite of what you mean', 'nothing at all', 'only facts'],
                        answer: 'the opposite of what you mean'
                    },
                    {
                        question: 'Understatement (litotes) achieves its effect by:',
                        options: ['exaggeration', 'deliberate minimization', 'direct statement', 'repetition'],
                        answer: 'deliberate minimization'
                    },
                    {
                        question: '"No está mal" (It\'s not bad) as litotes really means:',
                        options: ['It\'s terrible', 'It\'s quite good', 'It\'s okay', 'It\'s bad'],
                        answer: 'It\'s quite good'
                    },
                    {
                        question: 'Which phrase shows irony? (After a disaster)',
                        options: ['"Qué desastre"', '"Qué bien nos va"', '"Esto está mal"', '"Qué problema"'],
                        answer: '"Qué bien nos va"'
                    },
                    {
                        question: 'Hyperbole is:',
                        options: ['understatement', 'exaggeration', 'euphemism', 'irony'],
                        answer: 'exaggeration'
                    },
                    {
                        question: 'A euphemism for "unemployed" is:',
                        options: ['sin trabajo', 'en busca de empleo', 'desempleado', 'parado'],
                        answer: 'en busca de empleo'
                    }
                ]
            }
        ]
    },
    63: {
        title: 'Unit 63: Academic Writing and Formal Presentations',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 63.1: Academic Writing Structures',
                questions: [
                    { question: 'El presente trabajo se _____ en... (is based on)', answer: 'basa', alt: 'fundamenta', caseSensitive: false },
                    { question: 'Cabe _____ que... (It should be noted)', answer: 'destacar', alt: 'señalar', caseSensitive: false },
                    { question: 'Se _____ que... (It is argued that)', answer: 'sostiene', alt: 'argumenta', caseSensitive: false },
                    { question: 'Con respecto a lo _____ ... (aforementioned)', answer: 'expuesto', alt: 'mencionado', caseSensitive: false },
                    { question: 'Dicho de otro _____ ... (In other words)', answer: 'modo', alt: 'manera', caseSensitive: false },
                    { question: 'Por _____ ... (Therefore, consequently)', answer: 'consiguiente', alt: 'tanto', caseSensitive: false },
                    { question: 'En _____ de lo anterior... (In view of the above)', answer: 'virtud', alt: 'vista', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 63.2: Impersonal and Formal Constructions',
                questions: [
                    {
                        question: 'The most formal way to introduce a thesis is:',
                        options: ['Creo que...', 'Pienso que...', 'Se sostiene que...', 'Me parece que...'],
                        answer: 'Se sostiene que...'
                    },
                    {
                        question: 'Which connector shows cause/effect?',
                        options: ['Asimismo', 'Por consiguiente', 'Sin embargo', 'A pesar de'],
                        answer: 'Por consiguiente'
                    },
                    {
                        question: 'To add information formally:',
                        options: ['Y también', 'Además', 'Asimismo', 'También'],
                        answer: 'Asimismo'
                    },
                    {
                        question: 'Which phrase introduces contrast?',
                        options: ['Asimismo', 'No obstante', 'En efecto', 'Por ende'],
                        answer: 'No obstante'
                    },
                    {
                        question: 'To cite formally:',
                        options: ['Según él', 'Conforme a', 'Como dice', 'Pues dice'],
                        answer: 'Conforme a'
                    },
                    {
                        question: 'Impersonal "se" constructions are used to:',
                        options: ['sound informal', 'achieve objectivity', 'show personal opinion', 'express emotions'],
                        answer: 'achieve objectivity'
                    },
                    {
                        question: 'To conclude an academic argument:',
                        options: ['Pues bueno', 'En conclusión', 'Ya está', 'Entonces'],
                        answer: 'En conclusión'
                    }
                ]
            }
        ]
    },
    64: {
        title: 'Unit 64: Regional Spanish Variations - Peninsular vs. Latin American',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 64.1: Voseo and Regional Pronouns',
                questions: [
                    { question: 'In Argentina, "tú hablas" becomes: Vos _____ . (you speak - voseo)', answer: 'hablas', alt: 'hablás', caseSensitive: false },
                    { question: 'Voseo conjugation of "tener": Vos _____ . (you have)', answer: 'tenes', alt: 'tenés', caseSensitive: false },
                    { question: 'In Spain, "you all" informal is: _____ (vosotros)', answer: 'vosotros', caseSensitive: false },
                    { question: 'Vosotros form of "hablar": Vosotros _____ . (you all speak)', answer: 'hablais', alt: 'habláis', caseSensitive: false },
                    { question: 'In most of Latin America, "you all" is: _____ (even informal)', answer: 'ustedes', caseSensitive: false },
                    { question: 'Distinción is pronouncing "c/z" as: _____ (theta sound)', answer: 'θ', alt: 'theta', caseSensitive: false },
                    { question: 'Seseo is pronouncing "c/z" as: _____ ', answer: 's', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 64.2: Regional Vocabulary and Variations',
                questions: [
                    {
                        question: 'In Argentina, informal "you" is:',
                        options: ['tú', 'vos', 'usted', 'vosotros'],
                        answer: 'vos'
                    },
                    {
                        question: '"Computer" in Spain is:',
                        options: ['computadora', 'ordenador', 'computador', 'PC'],
                        answer: 'ordenador'
                    },
                    {
                        question: '"Car" in Spain is typically:',
                        options: ['carro', 'auto', 'coche', 'automóvil'],
                        answer: 'coche'
                    },
                    {
                        question: '"To drive" in Latin America is often:',
                        options: ['conducir', 'manejar', 'guiar', 'pilotear'],
                        answer: 'manejar'
                    },
                    {
                        question: '"Potato" in Spain is:',
                        options: ['papa', 'patata', 'tubérculo', 'batata'],
                        answer: 'patata'
                    },
                    {
                        question: 'Vosotros is primarily used in:',
                        options: ['Mexico', 'Argentina', 'Spain', 'All Spanish-speaking countries'],
                        answer: 'Spain'
                    },
                    {
                        question: 'Distinción vs. seseo refers to:',
                        options: ['verb conjugation', 'pronunciation of c/z', 'vocabulary choice', 'formality level'],
                        answer: 'pronunciation of c/z'
                    }
                ]
            }
        ]
    },
    65: {
        title: 'Unit 65: Spanish Proverbs, Sayings, and Cultural References',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 65.1: Complete Proverbs (Refranes)',
                questions: [
                    { question: 'A caballo regalado no se le mira el _____ . (Don\'t look a gift horse in the mouth)', answer: 'diente', caseSensitive: false },
                    { question: 'No dejes para mañana lo que puedas hacer _____ . (Don\'t procrastinate)', answer: 'hoy', caseSensitive: false },
                    { question: 'A quien madruga, Dios le _____ . (Early bird gets the worm)', answer: 'ayuda', caseSensitive: false },
                    { question: 'Más vale tarde que _____ . (Better late than never)', answer: 'nunca', caseSensitive: false },
                    { question: 'En boca cerrada no entran _____ . (Silence is golden)', answer: 'moscas', caseSensitive: false },
                    { question: 'No es oro todo lo que _____ . (All that glitters)', answer: 'brilla', alt: 'reluce', caseSensitive: false },
                    { question: 'Del dicho al _____ hay mucho trecho. (Easier said than done)', answer: 'hecho', caseSensitive: false },
                    { question: 'Perro que ladra no _____ . (Barking dogs don\'t bite)', answer: 'muerde', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 65.2: Proverbs and Cultural References',
                questions: [
                    {
                        question: '"A caballo regalado no se le mira el diente" means:',
                        options: ['Check gifts carefully', 'Don\'t look a gift horse in the mouth', 'Horses need dental care', 'Be grateful for gifts'],
                        answer: 'Don\'t look a gift horse in the mouth'
                    },
                    {
                        question: 'Which proverb means "Easier said than done"?',
                        options: ['Del dicho al hecho hay mucho trecho', 'A quien madruga Dios le ayuda', 'Más vale tarde que nunca', 'Ojos que no ven'],
                        answer: 'Del dicho al hecho hay mucho trecho'
                    },
                    {
                        question: '"Camarón que se duerme se lo lleva la corriente" warns about:',
                        options: ['swimming', 'being alert and proactive', 'sleeping', 'fishing'],
                        answer: 'being alert and proactive'
                    },
                    {
                        question: '"En boca cerrada no entran moscas" advises:',
                        options: ['oral hygiene', 'keeping quiet sometimes', 'eating carefully', 'avoiding flies'],
                        answer: 'keeping quiet sometimes'
                    },
                    {
                        question: 'Don Quijote represents:',
                        options: ['practical wisdom', 'idealism and imagination', 'Spanish history', 'medieval knights'],
                        answer: 'idealism and imagination'
                    },
                    {
                        question: '"Ojos que no ven, corazón que no siente" means:',
                        options: ['Blindness is sad', 'Out of sight, out of mind', 'Love is blind', 'Eyes reveal feelings'],
                        answer: 'Out of sight, out of mind'
                    },
                    {
                        question: '"No hay mal que por bien no venga" is equivalent to:',
                        options: ['Bad things happen', 'Every cloud has a silver lining', 'Good conquers evil', 'Prevention is better'],
                        answer: 'Every cloud has a silver lining'
                    }
                ]
            }
        ]
    },
    66: {
        title: 'Unit 66: Spanish Literature Analysis - Poetry and Prose',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 66.1: Literary Terminology and Versification',
                questions: [
                    { question: 'Un _____ tiene 14 versos. (A sonnet has 14 lines)', answer: 'soneto', caseSensitive: false },
                    { question: 'Rima _____ matches vowels from the last stressed syllable. (assonant rhyme)', answer: 'asonante', caseSensitive: false },
                    { question: 'Rima _____ matches all sounds from the last stressed syllable. (consonant rhyme)', answer: 'consonante', caseSensitive: false },
                    { question: 'El _____ de un personaje se desarrolla a lo largo de la historia. (character development)', answer: 'desarrollo', alt: 'arco', caseSensitive: false },
                    { question: 'La _____ es el tiempo y lugar de la historia. (setting)', answer: 'ambientacion', alt: 'ambientación', caseSensitive: false },
                    { question: 'Un verso de ocho sílabas se llama _____. (octosyllabic)', answer: 'octosílabo', alt: 'octosílabico', caseSensitive: false },
                    { question: 'La _____ es una estrofa de cuatro versos. (quatrain)', answer: 'cuarteta', alt: 'cuarteto', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 66.2: Literary Movements and Analysis',
                questions: [
                    {
                        question: 'A sonnet has:',
                        options: ['10 lines', '12 lines', '14 lines', '16 lines'],
                        answer: '14 lines'
                    },
                    {
                        question: 'Rima consonante requires matching:',
                        options: ['only vowels', 'only consonants', 'all sounds from last stress', 'nothing'],
                        answer: 'all sounds from last stress'
                    },
                    {
                        question: 'The narrator who knows everything is:',
                        options: ['first person', 'omniscient', 'limited third person', 'unreliable'],
                        answer: 'omniscient'
                    },
                    {
                        question: 'Metaphor differs from simile by:',
                        options: ['using "como"', 'direct comparison without "como"', 'being longer', 'being shorter'],
                        answer: 'direct comparison without "como"'
                    },
                    {
                        question: 'The climax of a story is:',
                        options: ['the beginning', 'the highest point of tension', 'the resolution', 'the setting'],
                        answer: 'the highest point of tension'
                    },
                    {
                        question: 'Literary movements include:',
                        options: ['Barroco, Romanticismo', 'Realismo, Modernismo', 'Generación del 98', 'All of the above'],
                        answer: 'All of the above'
                    },
                    {
                        question: 'A quatrain (cuarteta) has:',
                        options: ['2 lines', '3 lines', '4 lines', '8 lines'],
                        answer: '4 lines'
                    }
                ]
            }
        ]
    },
    67: {
        title: 'Unit 67: Advanced Argumentation and Debate',
        exercises: [
            {
                type: 'multipleChoice',
                title: 'Exercise 67.1: Debate Expressions',
                questions: [
                    {
                        question: 'To present your position:',
                        options: ['Creo que', 'Sostengo que', 'Pienso que', 'Me parece'],
                        answer: 'Sostengo que'
                    },
                    {
                        question: 'To refute an argument:',
                        options: ['Estoy de acuerdo', 'Discrepo en que', 'Opino igual', 'Sí, pero'],
                        answer: 'Discrepo en que'
                    },
                    {
                        question: 'To concede a point:',
                        options: ['No es cierto', 'Es verdad que, sin embargo', 'Totalmente falso', 'Nunca'],
                        answer: 'Es verdad que, sin embargo'
                    },
                    {
                        question: 'To emphasize:',
                        options: ['Tal vez', 'Quizás', 'Cabe recalcar que', 'Puede ser'],
                        answer: 'Cabe recalcar que'
                    },
                    {
                        question: 'To conclude your argument:',
                        options: ['Pues', 'Bueno', 'En síntesis', 'Ya'],
                        answer: 'En síntesis'
                    }
                ]
            },
            {
                type: 'fillBlank',
                title: 'Exercise 67.2: Argumentative Structures',
                questions: [
                    { question: 'Desde mi punto de _____ ... (view)', answer: 'vista', caseSensitive: false },
                    { question: 'Por un _____ ..., por otro lado... (On one hand)', answer: 'lado', caseSensitive: false },
                    { question: 'A _____ de conclusión... (By way of)', answer: 'modo', alt: 'manera', caseSensitive: false },
                    { question: 'Los datos _____ que... (demonstrate)', answer: 'demuestran', alt: 'muestran', caseSensitive: false },
                    { question: 'Se puede _____ que... (argue)', answer: 'argumentar', alt: 'sostener', caseSensitive: false }
                ]
            }
        ]
    },
    68: {
        title: 'Unit 68: Business and Professional Spanish',
        exercises: [
            {
                type: 'multipleChoice',
                title: 'Exercise 68.1: Business Vocabulary',
                questions: [
                    {
                        question: '"Board of Directors" in Spanish:',
                        options: ['Junta Directiva', 'Directorio', 'Consejo de Administración', 'all acceptable'],
                        answer: 'all acceptable'
                    },
                    {
                        question: 'To schedule a meeting:',
                        options: ['hacer una reunión', 'concertar una reunión', 'tener una reunión', 'dar una reunión'],
                        answer: 'concertar una reunión'
                    },
                    {
                        question: '"Quarterly report":',
                        options: ['informe anual', 'informe trimestral', 'informe mensual', 'informe semanal'],
                        answer: 'informe trimestral'
                    },
                    {
                        question: '"To launch a product":',
                        options: ['tirar un producto', 'lanzar un producto', 'empezar un producto', 'dar un producto'],
                        answer: 'lanzar un producto'
                    },
                    {
                        question: '"Market share":',
                        options: ['parte del mercado', 'cuota de mercado', 'mercado compartido', 'acción del mercado'],
                        answer: 'cuota de mercado'
                    }
                ]
            },
            {
                type: 'fillBlank',
                title: 'Exercise 68.2: Business Communication',
                questions: [
                    { question: 'Adjunto el _____ solicitado. (document)', answer: 'documento', alt: 'archivo', caseSensitive: false },
                    { question: 'Les _____ a la brevedad. (We will contact you)', answer: 'contactaremos', alt: 'llamaremos', caseSensitive: false },
                    { question: 'Según lo _____... (agreed)', answer: 'acordado', alt: 'convenido', caseSensitive: false },
                    { question: 'Nos _____ informarle que... (We are pleased)', answer: 'complacemos', alt: 'place', caseSensitive: false },
                    { question: 'A la espera de su pronta _____ . (response)', answer: 'respuesta', caseSensitive: false }
                ]
            }
        ]
    },
    69: {
        title: 'Unit 69: Spanish in the Media - News, Journalism, and Broadcasting',
        exercises: [
            {
                type: 'multipleChoice',
                title: 'Exercise 69.1: Media Vocabulary',
                questions: [
                    {
                        question: '"Headline" in Spanish:',
                        options: ['cabeza', 'titular', 'encabezado', 'both titular and encabezado'],
                        answer: 'both titular and encabezado'
                    },
                    {
                        question: '"To cover a story":',
                        options: ['tapar una historia', 'cubrir una noticia', 'esconder una noticia', 'contar una historia'],
                        answer: 'cubrir una noticia'
                    },
                    {
                        question: '"Breaking news":',
                        options: ['noticias rotas', 'última hora', 'noticias viejas', 'noticias falsas'],
                        answer: 'última hora'
                    },
                    {
                        question: '"Press release":',
                        options: ['prensa libre', 'comunicado de prensa', 'prensa liberada', 'nota de prensa'],
                        answer: 'comunicado de prensa'
                    },
                    {
                        question: '"To go viral":',
                        options: ['enfermarse', 'hacerse viral', 'contagiarse', 'expandirse'],
                        answer: 'hacerse viral'
                    }
                ]
            },
            {
                type: 'fillBlank',
                title: 'Exercise 69.2: News Reporting',
                questions: [
                    { question: 'Según _____ de prensa... (sources)', answer: 'fuentes', caseSensitive: false },
                    { question: 'Se _____ que... (It is reported)', answer: 'informa', alt: 'reporta', caseSensitive: false },
                    { question: 'El _____ del día. (headline)', answer: 'titular', alt: 'encabezado', caseSensitive: false },
                    { question: 'En _____ ... (live)', answer: 'vivo', alt: 'directo', caseSensitive: false },
                    { question: 'La _____ de opinión. (editorial)', answer: 'columna', alt: 'sección', caseSensitive: false }
                ]
            }
        ]
    },
    70: {
        title: 'Unit 70: Colloquial Spanish and Street Language',
        exercises: [
            {
                type: 'multipleChoice',
                title: 'Exercise 70.1: Common Slang',
                questions: [
                    {
                        question: '"Tío" in Spain means:',
                        options: ['uncle only', 'guy/dude', 'old man', 'father'],
                        answer: 'guy/dude'
                    },
                    {
                        question: '"Qué guay" means:',
                        options: ['how ugly', 'how cool', 'how boring', 'how expensive'],
                        answer: 'how cool'
                    },
                    {
                        question: '"Estar en las nubes" means:',
                        options: ['to fly', 'to be daydreaming', 'to be happy', 'to be tall'],
                        answer: 'to be daydreaming'
                    },
                    {
                        question: '"Meter la pata" means:',
                        options: ['to kick', 'to put your foot in it', 'to walk', 'to run'],
                        answer: 'to put your foot in it'
                    },
                    {
                        question: '"Estar hecho polvo" means:',
                        options: ['to be dusty', 'to be exhausted', 'to be angry', 'to be happy'],
                        answer: 'to be exhausted'
                    }
                ]
            },
            {
                type: 'fillBlank',
                title: 'Exercise 70.2: Idiomatic Expressions',
                questions: [
                    { question: 'No tener ni _____ (to be broke)', answer: 'un duro', alt: 'un peso', caseSensitive: false },
                    { question: 'Tomar el _____ (to pull someone\'s leg)', answer: 'pelo', caseSensitive: false },
                    { question: 'Dar la _____ (to annoy)', answer: 'lata', alt: 'tabarra', caseSensitive: false },
                    { question: 'Estar en la _____ (to be up to date)', answer: 'onda', caseSensitive: false },
                    { question: 'Costar un _____ de la cara (to cost an arm and a leg)', answer: 'ojo', caseSensitive: false }
                ]
            }
        ]
    },
    71: {
        title: 'Unit 71: Advanced Medical and Health Spanish',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 71.1: Body Systems and Medical Conditions',
                questions: [
                    { question: 'El sistema _____ incluye el corazón y los vasos sanguíneos. (circulatory)', answer: 'circulatorio', caseSensitive: false },
                    { question: 'El sistema _____ incluye los pulmones. (respiratory)', answer: 'respiratorio', caseSensitive: false },
                    { question: 'La _____ es una inflamación de las articulaciones. (arthritis)', answer: 'artritis', caseSensitive: false },
                    { question: 'Un dolor _____ es intenso y súbito. (sharp pain)', answer: 'agudo', alt: 'punzante', caseSensitive: false },
                    { question: 'La _____ magnética es un estudio de diagnóstico. (MRI)', answer: 'resonancia', caseSensitive: false },
                    { question: 'El _____ cardíaco es una emergencia médica. (heart attack)', answer: 'infarto', alt: 'ataque', caseSensitive: false },
                    { question: 'La _____ es un tratamiento para el cáncer. (chemotherapy)', answer: 'quimioterapia', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 71.2: Medical Procedures and Healthcare',
                questions: [
                    {
                        question: '"MRI" in Spanish is:',
                        options: ['Tomografía computarizada', 'Resonancia magnética', 'Radiografía', 'Ecografía'],
                        answer: 'Resonancia magnética'
                    },
                    {
                        question: '"Blood test" translates to:',
                        options: ['prueba de sangre', 'análisis de sangre', 'examen sanguíneo', 'test de sangre'],
                        answer: 'análisis de sangre'
                    },
                    {
                        question: 'The medical specialty that deals with the heart is:',
                        options: ['neurología', 'cardiología', 'pediatría', 'oncología'],
                        answer: 'cardiología'
                    },
                    {
                        question: '"Shortness of breath" can be expressed as:',
                        options: ['falta de aire', 'dificultad para respirar', 'disnea', 'all of the above'],
                        answer: 'all of the above'
                    },
                    {
                        question: '"Emergency room" in Spanish is:',
                        options: ['sala de emergencia', 'urgencias', 'emergencias', 'all acceptable'],
                        answer: 'all acceptable'
                    },
                    {
                        question: 'A "stroke" in Spanish is:',
                        options: ['infarto', 'derrame cerebral', 'ataque cardíaco', 'embolia pulmonar'],
                        answer: 'derrame cerebral'
                    },
                    {
                        question: '"To prescribe" medication is:',
                        options: ['dar', 'recetar', 'ordenar', 'mandar'],
                        answer: 'recetar'
                    }
                ]
            }
        ]
    },
    72: {
        title: 'Unit 72: Legal Spanish and Judicial System',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 72.1: Legal Terminology and Judicial System',
                questions: [
                    { question: 'El _____ es el conjunto de leyes de un país. (law as a field)', answer: 'derecho', caseSensitive: false },
                    { question: 'Una _____ es una norma legal específica. (a specific law)', answer: 'ley', caseSensitive: false },
                    { question: 'El _____ emite sentencias en los juicios. (judge)', answer: 'juez', alt: 'jueza', caseSensitive: false },
                    { question: 'Un _____ es un crimen o infracción penal. (crime)', answer: 'delito', caseSensitive: false },
                    { question: 'El _____ representa al Estado en casos penales. (prosecutor)', answer: 'fiscal', caseSensitive: false },
                    { question: 'El _____ defiende al acusado. (defense attorney)', answer: 'abogado', alt: 'defensor', caseSensitive: false },
                    { question: 'La _____ es el documento que inicia un juicio civil. (lawsuit)', answer: 'demanda', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 72.2: Legal Processes and Documents',
                questions: [
                    {
                        question: '"Lawsuit" in Spanish can be:',
                        options: ['ley', 'demanda', 'juicio', 'both demanda and juicio'],
                        answer: 'both demanda and juicio'
                    },
                    {
                        question: 'The difference between "derecho" and "ley" is:',
                        options: ['They mean the same', 'Derecho is law as a field, ley is a specific law', 'Ley is older term', 'No difference'],
                        answer: 'Derecho is law as a field, ley is a specific law'
                    },
                    {
                        question: 'In a criminal trial, who represents the state?',
                        options: ['El juez', 'El fiscal', 'El abogado defensor', 'El demandante'],
                        answer: 'El fiscal'
                    },
                    {
                        question: '"Plaintiff" in Spanish is:',
                        options: ['acusado', 'demandante', 'abogado', 'juez'],
                        answer: 'demandante'
                    },
                    {
                        question: '"Defendant" translates to:',
                        options: ['defensor', 'demandado', 'acusador', 'demandante'],
                        answer: 'demandado'
                    },
                    {
                        question: 'A "delito" is:',
                        options: ['a law', 'a crime', 'a trial', 'a sentence'],
                        answer: 'a crime'
                    },
                    {
                        question: '"Power of attorney" is:',
                        options: ['poder de abogado', 'poder notarial', 'poder legal', 'carta poder'],
                        answer: 'poder notarial'
                    }
                ]
            }
        ]
    },
    73: {
        title: 'Unit 73: Scientific and Technical Spanish',
        exercises: [
            {
                type: 'multipleChoice',
                title: 'Exercise 73.1: Scientific Vocabulary',
                questions: [
                    {
                        question: '"Hypothesis" in Spanish:',
                        options: ['hipótesis', 'teoría', 'suposición', 'idea'],
                        answer: 'hipótesis'
                    },
                    {
                        question: '"To conduct an experiment":',
                        options: ['hacer un experimento', 'llevar a cabo un experimento', 'realizar un experimento', 'all acceptable'],
                        answer: 'all acceptable'
                    },
                    {
                        question: '"Variables" in research:',
                        options: ['variantes', 'variables', 'variaciones', 'cambios'],
                        answer: 'variables'
                    },
                    {
                        question: '"Peer review":',
                        options: ['revisión de pares', 'revisión por pares', 'evaluación por pares', 'all acceptable'],
                        answer: 'all acceptable'
                    },
                    {
                        question: '"Findings" in a study:',
                        options: ['hallazgos', 'descubrimientos', 'resultados', 'all acceptable'],
                        answer: 'all acceptable'
                    }
                ]
            },
            {
                type: 'fillBlank',
                title: 'Exercise 73.2: Research Methodology',
                questions: [
                    { question: 'La _____ de la investigación... (methodology)', answer: 'metodologia', alt: 'metodología', caseSensitive: false },
                    { question: 'Los _____ experimentales... (subjects)', answer: 'sujetos', alt: 'participantes', caseSensitive: false },
                    { question: 'Se _____ que... (It was observed)', answer: 'observo', alt: 'observó', caseSensitive: false },
                    { question: 'El _____ de control. (control group)', answer: 'grupo', caseSensitive: false },
                    { question: 'La _____ estadística. (statistical significance)', answer: 'significancia', alt: 'significación', caseSensitive: false }
                ]
            }
        ]
    },
    74: {
        title: 'Unit 74: Environmental and Climate Spanish',
        exercises: [
            {
                type: 'multipleChoice',
                title: 'Exercise 74.1: Environmental Issues',
                questions: [
                    {
                        question: '"Climate change":',
                        options: ['cambio climático', 'cambio de clima', 'cambio del tiempo', 'cambio ambiental'],
                        answer: 'cambio climático'
                    },
                    {
                        question: '"Renewable energy":',
                        options: ['energía renovable', 'energía nueva', 'energía limpia', 'energía verde'],
                        answer: 'energía renovable'
                    },
                    {
                        question: '"Carbon footprint":',
                        options: ['huella de carbono', 'pisada de carbono', 'marca de carbono', 'paso de carbono'],
                        answer: 'huella de carbono'
                    },
                    {
                        question: '"Endangered species":',
                        options: ['especies peligrosas', 'especies en peligro', 'especies amenazadas', 'both en peligro and amenazadas'],
                        answer: 'both en peligro and amenazadas'
                    },
                    {
                        question: '"Sustainability":',
                        options: ['sustentabilidad', 'sostenibilidad', 'both are correct', 'neither'],
                        answer: 'both are correct'
                    }
                ]
            },
            {
                type: 'fillBlank',
                title: 'Exercise 74.2: Conservation Vocabulary',
                questions: [
                    { question: 'El _____ del medio ambiente. (protection)', answer: 'cuidado', alt: 'protección', caseSensitive: false },
                    { question: 'La _____ de recursos. (conservation)', answer: 'conservacion', alt: 'conservación', caseSensitive: false },
                    { question: 'Reducir las _____ de carbono. (emissions)', answer: 'emisiones', caseSensitive: false },
                    { question: 'El _____ global. (global warming)', answer: 'calentamiento', caseSensitive: false },
                    { question: 'Fuentes de energía _____ . (renewable)', answer: 'renovables', alt: 'limpias', caseSensitive: false }
                ]
            }
        ]
    },
    75: {
        title: 'Unit 75: Review and Consolidation - C1 Level',
        exercises: [
            {
                type: 'multipleChoice',
                title: 'Exercise 75.1: C1 Comprehensive Review',
                questions: [
                    {
                        question: 'Which connector shows concession?',
                        options: ['Por ende', 'No obstante', 'Asimismo', 'En efecto'],
                        answer: 'No obstante'
                    },
                    {
                        question: '"Tus ojos son estrellas" is:',
                        options: ['simile', 'metáfora', 'hipérbole', 'ironía'],
                        answer: 'metáfora'
                    },
                    {
                        question: 'To cite formally:',
                        options: ['Dice que', 'Conforme a', 'Según él', 'Pues'],
                        answer: 'Conforme a'
                    },
                    {
                        question: 'In Argentina, informal "you":',
                        options: ['tú', 'vos', 'usted', 'vosotros'],
                        answer: 'vos'
                    },
                    {
                        question: '"A quien madruga..."',
                        options: ['Dios le ayuda', 'duerme poco', 'se cansa', 'come bien'],
                        answer: 'Dios le ayuda'
                    }
                ]
            },
            {
                type: 'fillBlank',
                title: 'Exercise 75.2: Mixed C1 Skills',
                questions: [
                    { question: 'Se _____ que las teorías... (affirms - academic)', answer: 'sostiene', alt: 'afirma', caseSensitive: false },
                    { question: 'La vida es un _____ (theater - metaphor)', answer: 'teatro', caseSensitive: false },
                    { question: 'Se _____ una metodología cualitativa. (employed)', answer: 'empleo', alt: 'empleó', caseSensitive: false },
                    { question: 'Computer in Spain: _____', answer: 'ordenador', caseSensitive: false },
                    { question: 'No es oro todo lo que _____.', answer: 'brilla', alt: 'reluce', caseSensitive: false }
                ]
            }
        ]
    },
    // C2 Level Units 76-90
    76: {
        title: 'Unit 76: Advanced Rhetorical Devices and Persuasive Techniques',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 76.1: Rhetorical Appeals and Devices',
                questions: [
                    { question: 'The appeal to credibility and character is called _____.', answer: 'ethos', caseSensitive: false },
                    { question: 'The appeal to emotion is called _____.', answer: 'pathos', caseSensitive: false },
                    { question: 'The appeal to logic and reason is called _____.', answer: 'logos', caseSensitive: false },
                    { question: 'Repetition at the beginning of clauses is called _____ in Spanish.', answer: 'anáfora', alt: 'anafora', caseSensitive: false },
                    { question: 'Repetition at the end of clauses is called _____.', answer: 'epístrofe', alt: 'epistrofe', caseSensitive: false },
                    { question: 'A reversed parallel structure like "comer para vivir, no vivir para comer" is called _____.', answer: 'quiasmo', caseSensitive: false },
                    { question: 'The rhetorical device using contrasting ideas in parallel is called _____.', answer: 'antítesis', alt: 'antitesis', caseSensitive: false },
                    { question: 'The omission of conjunctions (like "Vine, vi, vencí") is called _____.', answer: 'asíndeton', alt: 'asindeton', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 76.2: Persuasive Language and Fallacies',
                questions: [
                    {
                        question: 'Which phrase is an example of a rhetorical question?',
                        options: ['¿Cuántos años tienes?', '¿Acaso no merecemos todos la felicidad?', '¿Dónde está el libro?', '¿Cómo te llamas?'],
                        answer: '¿Acaso no merecemos todos la felicidad?'
                    },
                    {
                        question: 'The phrase "Es innegable que" is used to:',
                        options: ['Express doubt', 'Establish fact status', 'Ask a question', 'Show uncertainty'],
                        answer: 'Establish fact status'
                    },
                    {
                        question: 'Which is an example of the "Rule of Three" (tricolon)?',
                        options: ['Uno, dos', 'Libertad, igualdad, fraternidad', 'Blanco y negro', 'Grande, muy grande'],
                        answer: 'Libertad, igualdad, fraternidad'
                    },
                    {
                        question: 'A "falsa dicotomía" (false dilemma) presents:',
                        options: ['Many options', 'Only two options', 'No options', 'Three options'],
                        answer: 'Only two options'
                    },
                    {
                        question: 'The phrase "No cabe duda de que" is used to:',
                        options: ['Express uncertainty', 'Eliminate uncertainty', 'Ask for confirmation', 'Show confusion'],
                        answer: 'Eliminate uncertainty'
                    },
                    {
                        question: 'An oxymoron like "silencio ensordecedor" uses:',
                        options: ['Similar words', 'Contradictory terms', 'Synonyms', 'Technical jargon'],
                        answer: 'Contradictory terms'
                    },
                    {
                        question: 'The persuasive technique "argumentum ad populum" appeals to:',
                        options: ['Authority', 'Popularity', 'Fear', 'Pity'],
                        answer: 'Popularity'
                    }
                ]
            }
        ]
    },
    77: {
        title: 'Unit 77: Philosophical and Abstract Discourse',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 77.1: Philosophical Branches and Concepts',
                questions: [
                    { question: 'The study of knowledge is called _____.', answer: 'epistemología', alt: 'epistemologia', caseSensitive: false },
                    { question: 'The study of being and existence is called _____.', answer: 'ontología', alt: 'ontologia', caseSensitive: false },
                    { question: 'The study of morality and right action is called _____.', answer: 'ética', alt: 'etica', caseSensitive: false },
                    { question: 'The study of beauty and art is called _____.', answer: 'estética', alt: 'estetica', caseSensitive: false },
                    { question: 'What something fundamentally is refers to its _____.', answer: 'esencia', caseSensitive: false },
                    { question: 'The capacity for self-determination is called _____ _____.', answer: 'libre albedrío', alt: 'libre albedrio', caseSensitive: false },
                    { question: 'The famous quote "Pienso, luego _____" is attributed to Descartes.', answer: 'existo', caseSensitive: false },
                    { question: 'José Ortega y Gasset said "Yo soy yo y mi _____".', answer: 'circunstancia', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 77.2: Philosophical Schools and Concepts',
                questions: [
                    {
                        question: 'Which philosopher is associated with "la razón poética"?',
                        options: ['Miguel de Unamuno', 'José Ortega y Gasset', 'María Zambrano', 'Octavio Paz'],
                        answer: 'María Zambrano'
                    },
                    {
                        question: 'Utilitarianism focuses on:',
                        options: ['Individual rights', 'Greatest good for greatest number', 'Divine command', 'Social contract'],
                        answer: 'Greatest good for greatest number'
                    },
                    {
                        question: 'The categorical imperative is associated with:',
                        options: ['Aristotle', 'Kant', 'Nietzsche', 'Hegel'],
                        answer: 'Kant'
                    },
                    {
                        question: 'Existential anxiety (la angustia existencial) is a concept in:',
                        options: ['Empiricism', 'Rationalism', 'Existentialism', 'Stoicism'],
                        answer: 'Existentialism'
                    },
                    {
                        question: 'The phrase "En última instancia" means:',
                        options: ['In the beginning', 'Ultimately', 'Never', 'Sometimes'],
                        answer: 'Ultimately'
                    },
                    {
                        question: 'Determinism is the belief that:',
                        options: ['We have free will', 'All events are causally predetermined', 'Nothing exists', 'Knowledge is impossible'],
                        answer: 'All events are causally predetermined'
                    },
                    {
                        question: 'Which work is by Miguel de Unamuno?',
                        options: ['La rebelión de las masas', 'Del sentimiento trágico de la vida', 'El laberinto de la soledad', 'Piedra de sol'],
                        answer: 'Del sentimiento trágico de la vida'
                    }
                ]
            }
        ]
    },
    78: {
        title: 'Unit 78: Spanish Language History and Evolution',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 78.1: Latin to Spanish Evolution',
                questions: [
                    { question: 'Spanish evolved from _____ Latin, not Classical Latin.', answer: 'vulgar', caseSensitive: false },
                    { question: 'The Latin word "filium" became _____ in Spanish.', answer: 'hijo', caseSensitive: false },
                    { question: 'The Latin "noctem" became _____ in Spanish.', answer: 'noche', caseSensitive: false },
                    { question: 'The unique Spanish change F- → H- means "filium" lost the initial _____ sound.', answer: 'f', caseSensitive: false },
                    { question: 'Spanish has approximately _____ words of Arabic origin.', answer: '4000', alt: '4,000', caseSensitive: false },
                    { question: 'The Arabic word "az-zayt" became _____ in Spanish.', answer: 'aceite', caseSensitive: false },
                    { question: 'The Real Academia Española was founded in _____.', answer: '1713', caseSensitive: false },
                    { question: 'Antonio de Nebrija published the first Spanish grammar in _____.', answer: '1492', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 78.2: Language History and Influences',
                questions: [
                    {
                        question: 'The word "ojalá" comes from:',
                        options: ['Latin', 'Arabic "law šāʾ Allāh"', 'Greek', 'French'],
                        answer: 'Arabic "law šāʾ Allāh"'
                    },
                    {
                        question: 'Which phonological change is unique to Spanish among Romance languages?',
                        options: ['-CT- → -ch-', 'F- → H-', 'Diphthongization', 'All of the above'],
                        answer: 'F- → H-'
                    },
                    {
                        question: 'The Nahuatl word "xocolātl" became:',
                        options: ['chili', 'chocolate', 'tomate', 'cacao'],
                        answer: 'chocolate'
                    },
                    {
                        question: 'Medieval Spanish had how many sibilant sounds?',
                        options: ['Two', 'Four', 'Six', 'Eight'],
                        answer: 'Six'
                    },
                    {
                        question: 'In the Americas, Spanish uses _____ for plural "you" in all contexts.',
                        options: ['vosotros', 'ustedes', 'vos', 'tú'],
                        answer: 'ustedes'
                    },
                    {
                        question: 'The RAE motto "Limpia, fija y da esplendor" means:',
                        options: ['Clean, fix, and give splendor', 'Study, practice, and perfect', 'Read, write, and speak', 'Learn, teach, and share'],
                        answer: 'Clean, fix, and give splendor'
                    },
                    {
                        question: 'Which indigenous language contributed "papa" (potato)?',
                        options: ['Nahuatl', 'Quechua', 'Taíno', 'Guaraní'],
                        answer: 'Quechua'
                    },
                    {
                        question: 'The Cantar de Mio Cid was written around:',
                        options: ['1000', '1207', '1492', '1605'],
                        answer: '1207'
                    }
                ]
            }
        ]
    },
    79: {
        title: 'Unit 79: Creative and Literary Writing in Spanish',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 79.1: Narrative Techniques',
                questions: [
                    { question: 'A first-person narrator is called "el narrador en _____ persona".', answer: 'primera', caseSensitive: false },
                    { question: 'An omniscient narrator is called "el narrador _____".', answer: 'omnisciente', caseSensitive: false },
                    { question: 'A flashback is called "la _____" in Spanish.', answer: 'analepsis', alt: 'retrospección', caseSensitive: false },
                    { question: 'Beginning a story in the middle of action is called "_____ _____ _____".', answer: 'in medias res', caseSensitive: false },
                    { question: 'Stream of consciousness is "el _____ de conciencia".', answer: 'flujo', caseSensitive: false },
                    { question: 'A one-dimensional character is called "el personaje _____".', answer: 'plano', caseSensitive: false },
                    { question: 'The climax of a story is "el _____".', answer: 'clímax', alt: 'climax', caseSensitive: false },
                    { question: 'A short story is called "el _____" in Spanish.', answer: 'cuento', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 79.2: Literary Devices and Genres',
                questions: [
                    {
                        question: 'Which verb is better for "showing" nervousness than "telling"?',
                        options: ['Estaba nervioso', 'Sus manos temblaban', 'Era nervioso', 'Sentía nervios'],
                        answer: 'Sus manos temblaban'
                    },
                    {
                        question: 'Magical realism is called:',
                        options: ['realismo fantástico', 'realismo mágico', 'fantasía real', 'magia real'],
                        answer: 'realismo mágico'
                    },
                    {
                        question: 'Which is a dialogue tag in Spanish?',
                        options: ['dijo', 'susurró', 'murmuró', 'All of the above'],
                        answer: 'All of the above'
                    },
                    {
                        question: 'A character who changes throughout the story is:',
                        options: ['estático', 'plano', 'dinámico', 'redondo'],
                        answer: 'dinámico'
                    },
                    {
                        question: 'Foreshadowing in Spanish is:',
                        options: ['el presagio', 'el clímax', 'la metáfora', 'el símbolo'],
                        answer: 'el presagio'
                    },
                    {
                        question: 'Which sense is NOT typically engaged in descriptive writing?',
                        options: ['Sight', 'Smell', 'Telepathy', 'Touch'],
                        answer: 'Telepathy'
                    },
                    {
                        question: 'A plot twist is called:',
                        options: ['el giro argumental', 'el nudo', 'el desenlace', 'la exposición'],
                        answer: 'el giro argumental'
                    }
                ]
            }
        ]
    },
    80: {
        title: 'Unit 80: Sociolinguistics and Language Variation',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 80.1: Sociolinguistic Concepts',
                questions: [
                    { question: 'The level of formality in language use is called _____.', answer: 'registro', caseSensitive: false },
                    { question: 'A regional variety of a language is called a _____.', answer: 'dialecto', caseSensitive: false },
                    { question: 'Alternating between languages is called _____ de código.', answer: 'cambio', caseSensitive: false },
                    { question: 'The coexistence of high and low language varieties is called _____.', answer: 'diglosia', caseSensitive: false },
                    { question: 'Argentina uses "___" instead of "tú" for informal singular "you".', answer: 'vos', caseSensitive: false },
                    { question: 'In Spain, "vosotros" is used for informal _____ "you".', answer: 'plural', caseSensitive: false },
                    { question: 'Text abbreviation "TQM" means "Te _____ mucho".', answer: 'quiero', caseSensitive: false },
                    { question: 'Spanish laughter online is written as _____.', answer: 'jajaja', alt: 'jaja', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 80.2: Language Variation and Registers',
                questions: [
                    {
                        question: 'Code-switching is:',
                        options: ['A language error', 'A sophisticated linguistic skill', 'Always inappropriate', 'Only for beginners'],
                        answer: 'A sophisticated linguistic skill'
                    },
                    {
                        question: 'Which register is most formal?',
                        options: ['Casual', 'Consultative', 'Frozen/Ritual', 'Intimate'],
                        answer: 'Frozen/Ritual'
                    },
                    {
                        question: 'In Latin America, ustedes is used:',
                        options: ['Only formally', 'Only informally', 'For all plural contexts', 'Never'],
                        answer: 'For all plural contexts'
                    },
                    {
                        question: 'Leísmo is:',
                        options: ['An error everywhere', 'Accepted in parts of Spain', 'Standard in all Spanish', 'From Latin America'],
                        answer: 'Accepted in parts of Spain'
                    },
                    {
                        question: 'Spanglish is an example of:',
                        options: ['Poor Spanish', 'Code-switching', 'Standard Spanish', 'Formal register'],
                        answer: 'Code-switching'
                    },
                    {
                        question: 'Women historically use more:',
                        options: ['Vulgar language', 'Polite forms', 'Slang', 'Interruptions'],
                        answer: 'Polite forms'
                    },
                    {
                        question: 'Yeísmo (LL = Y) is now:',
                        options: ['Stigmatized', 'Standard in most areas', 'Only in Spain', 'Archaic'],
                        answer: 'Standard in most areas'
                    },
                    {
                        question: 'Which is a gender-inclusive alternative to "todos"?',
                        options: ['todxs', 'todes', 'todas y todos', 'All of the above'],
                        answer: 'All of the above'
                    }
                ]
            }
        ]
    },
    81: {
        title: 'Unit 81: Translation Theory and Practice',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 81.1: Translation Concepts and False Friends',
                questions: [
                    { question: 'The language being translated FROM is called the lengua _____.', answer: 'origen', caseSensitive: false },
                    { question: 'The language being translated INTO is called the lengua _____.', answer: 'meta', caseSensitive: false },
                    { question: '"Embarazada" does NOT mean embarrassed, it means _____.', answer: 'pregnant', alt: 'embarazada', caseSensitive: false },
                    { question: '"Éxito" does NOT mean exit, it means _____.', answer: 'success', alt: 'éxito', caseSensitive: false },
                    { question: '"Actual" does NOT mean actual, it means _____.', answer: 'current', alt: 'presente', caseSensitive: false },
                    { question: '"Asistir" does NOT mean assist, it means _____.', answer: 'attend', alt: 'asistir', caseSensitive: false },
                    { question: 'The Spanish word "sobremesa" has no direct English _____.', answer: 'equivalent', alt: 'translation', caseSensitive: false },
                    { question: 'Translation between written texts is "_____", while oral is interpretación.', answer: 'traducción', alt: 'traduccion', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 81.2: Translation Approaches and Challenges',
                questions: [
                    {
                        question: 'Which translation approach preserves the exact words and structure?',
                        options: ['Literal/Word-for-word', 'Free', 'Communicative', 'Adaptive'],
                        answer: 'Literal/Word-for-word'
                    },
                    {
                        question: 'Which approach adapts content culturally for the target audience?',
                        options: ['Literal', 'Semantic', 'Localization', 'Word-for-word'],
                        answer: 'Localization'
                    },
                    {
                        question: 'The best translation of the idiom "llover a cántaros" is:',
                        options: ['To rain pitchers', 'To rain cats and dogs', 'Heavy rain', 'Water falling'],
                        answer: 'To rain cats and dogs'
                    },
                    {
                        question: 'How should you translate "sobremesa" (after-meal conversation)?',
                        options: ['Literally as "over table"', 'Explain or keep original with note', 'Ignore it', 'Use "dessert"'],
                        answer: 'Explain or keep original with note'
                    },
                    {
                        question: 'The tú/usted distinction in Spanish is often lost in English because:',
                        options: ['English has no "you"', 'English uses same "you" for all', 'Spanish is more complex', 'English is informal'],
                        answer: 'English uses same "you" for all'
                    },
                    {
                        question: 'Simultaneous interpretation is done:',
                        options: ['After the speaker finishes', 'In real-time while speaker talks', 'The next day', 'Never'],
                        answer: 'In real-time while speaker talks'
                    },
                    {
                        question: 'When translating "Espero que venga", what is lost in "I hope he comes"?',
                        options: ['The verb tense', 'The subjunctive mood marker', 'The subject', 'Nothing'],
                        answer: 'The subjunctive mood marker'
                    }
                ]
            }
        ]
    },
    82: {
        title: 'Unit 82: Spanish Cinema and Visual Storytelling',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 82.1: Film Vocabulary',
                questions: [
                    { question: 'A feature film is called un _____.', answer: 'largometraje', caseSensitive: false },
                    { question: 'A short film is called un _____.', answer: 'cortometraje', caseSensitive: false },
                    { question: 'The screenplay or script is called el _____.', answer: 'guion', alt: 'guión', caseSensitive: false },
                    { question: 'Film editing is called el _____.', answer: 'montaje', caseSensitive: false },
                    { question: 'A close-up shot is called el _____ plano.', answer: 'primer', caseSensitive: false },
                    { question: 'Looking down at subject (high angle) is called un _____.', answer: 'picado', caseSensitive: false },
                    { question: 'Looking up at subject (low angle) is called un _____.', answer: 'contrapicado', caseSensitive: false },
                    { question: 'The soundtrack is called la _____ sonora.', answer: 'banda', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 82.2: Directors and Film Analysis',
                questions: [
                    {
                        question: 'Which director is known for vibrant colors and LGBT themes?',
                        options: ['Luis Buñuel', 'Pedro Almodóvar', 'Carlos Saura', 'Alfonso Cuarón'],
                        answer: 'Pedro Almodóvar'
                    },
                    {
                        question: 'Luis Buñuel is associated with:',
                        options: ['Realism', 'Surrealism', 'Romanticism', 'Impressionism'],
                        answer: 'Surrealism'
                    },
                    {
                        question: 'Which film is by Guillermo del Toro?',
                        options: ['Roma', 'Volver', 'El laberinto del fauno', 'Amores perros'],
                        answer: 'El laberinto del fauno'
                    },
                    {
                        question: '"Roma" (2018) was directed by:',
                        options: ['Pedro Almodóvar', 'Alfonso Cuarón', 'Alejandro González Iñárritu', 'Pablo Larraín'],
                        answer: 'Alfonso Cuarón'
                    },
                    {
                        question: 'Film noir in Spanish is:',
                        options: ['cine oscuro', 'cine negro', 'cine claro', 'cine blanco'],
                        answer: 'cine negro'
                    },
                    {
                        question: 'A positive film review might say "La trama es _____":',
                        options: ['predecible', 'floja', 'incoherente', 'inteligente'],
                        answer: 'inteligente'
                    },
                    {
                        question: 'The famous surrealist film "Un perro andaluz" features:',
                        options: ['A happy ending', 'An eye-slitting scene', 'A love story', 'A documentary'],
                        answer: 'An eye-slitting scene'
                    },
                    {
                        question: 'Mise-en-scène in Spanish is:',
                        options: ['la cinematografía', 'la puesta en escena', 'el montaje', 'la trama'],
                        answer: 'la puesta en escena'
                    }
                ]
            }
        ]
    },
    83: {
        title: 'Unit 83: Spanish in the Digital Age',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 83.1: Technology Vocabulary',
                questions: [
                    { question: 'A computer in Spain is called un _____, in the Americas la computadora.', answer: 'ordenador', caseSensitive: false },
                    { question: 'A mobile phone in Spain is un _____, in the Americas un celular.', answer: 'móvil', alt: 'movil', caseSensitive: false },
                    { question: 'To download is _____.', answer: 'descargar', caseSensitive: false },
                    { question: 'To upload is _____ or subir.', answer: 'cargar', alt: 'subir', caseSensitive: false },
                    { question: 'Cloud storage is la _____.', answer: 'nube', caseSensitive: false },
                    { question: 'Artificial intelligence is la _____ artificial.', answer: 'inteligencia', caseSensitive: false },
                    { question: 'Machine learning is el _____ automático.', answer: 'aprendizaje', caseSensitive: false },
                    { question: 'Cybersecurity is la _____.', answer: 'ciberseguridad', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 83.2: Digital Communication',
                questions: [
                    {
                        question: 'To "like" something on social media can be said as:',
                        options: ['gustar', 'dar me gusta', 'querer', 'amar'],
                        answer: 'dar me gusta'
                    },
                    {
                        question: 'The Spanish abbreviation "XQ" means:',
                        options: ['Por favor', 'Porque', 'Muchas gracias', 'Hasta luego'],
                        answer: 'Porque'
                    },
                    {
                        question: 'How do Spanish speakers typically write laughter online?',
                        options: ['hahaha', 'jajaja', 'hehehe', 'lolol'],
                        answer: 'jajaja'
                    },
                    {
                        question: 'Blockchain in Spanish is:',
                        options: ['la cadena digital', 'la cadena de bloques', 'el bloque en cadena', 'la tecnología de bloques'],
                        answer: 'la cadena de bloques'
                    },
                    {
                        question: 'The RAE has accepted which verb for "to tweet"?',
                        options: ['twittear', 'tuitear', 'pajaro', 'gorjear'],
                        answer: 'tuitear'
                    },
                    {
                        question: 'A formal email opening in Spanish business context is:',
                        options: ['Hola!', 'Estimado/a [Nombre]:', 'Qué tal', 'Hey'],
                        answer: 'Estimado/a [Nombre]:'
                    },
                    {
                        question: 'The Internet of Things is:',
                        options: ['el internet de las cosas', 'el internet de todo', 'la red de objetos', 'las cosas conectadas'],
                        answer: 'el internet de las cosas'
                    },
                    {
                        question: 'Two-factor authentication is:',
                        options: ['autenticación doble', 'autenticación de dos factores', 'verificación doble', 'seguridad doble'],
                        answer: 'autenticación de dos factores'
                    }
                ]
            }
        ]
    },
    84: {
        title: 'Unit 84: Spanish in Science and Research',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 84.1: Research Methodology',
                questions: [
                    { question: 'Research is called la _____.', answer: 'investigación', alt: 'investigacion', caseSensitive: false },
                    { question: 'A hypothesis is called la _____.', answer: 'hipótesis', alt: 'hipotesis', caseSensitive: false },
                    { question: 'The sample in a study is called la _____.', answer: 'muestra', caseSensitive: false },
                    { question: 'The results are called los _____.', answer: 'resultados', caseSensitive: false },
                    { question: 'The abstract of a paper is el _____.', answer: 'resumen', alt: 'abstract', caseSensitive: false },
                    { question: 'The literature review is la _____ bibliográfica.', answer: 'revisión', alt: 'revision', caseSensitive: false },
                    { question: 'Peer review is la _____ por pares.', answer: 'revisión', alt: 'revision', caseSensitive: false },
                    { question: 'An academic paper often ends with las _____.', answer: 'conclusiones', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 84.2: Academic Writing',
                questions: [
                    {
                        question: 'How should you begin stating a research objective in Spanish?',
                        options: ['Yo quiero...', 'El objetivo de este estudio es...', 'Voy a investigar...', 'Me gustaría...'],
                        answer: 'El objetivo de este estudio es...'
                    },
                    {
                        question: 'To say "the data were collected" you should use:',
                        options: ['Nosotros recopilamos los datos', 'Yo recopilé los datos', 'Los datos se recopilaron', 'Recopilamos datos'],
                        answer: 'Los datos se recopilaron'
                    },
                    {
                        question: 'Which phrase introduces results?',
                        options: ['Los resultados muestran que...', 'Yo encontré que...', 'Nosotros vimos...', 'Parece que...'],
                        answer: 'Los resultados muestran que...'
                    },
                    {
                        question: 'To cite a source formally in text, you use:',
                        options: ['Como dijo García', 'Según García (2020)...', 'García piensa', 'En opinión de García'],
                        answer: 'Según García (2020)...'
                    },
                    {
                        question: 'The methodology section should use which tense primarily?',
                        options: ['Present', 'Future', 'Preterite/Imperfect', 'Conditional'],
                        answer: 'Preterite/Imperfect'
                    },
                    {
                        question: 'A good conclusion phrase is:',
                        options: ['Yo creo que...', 'En conclusión...', 'Para mí...', 'Finalmente yo pienso...'],
                        answer: 'En conclusión...'
                    },
                    {
                        question: 'Academic writing in Spanish should avoid:',
                        options: ['First person (yo, nosotros)', 'Passive constructions', 'Technical terms', 'Complex sentences'],
                        answer: 'First person (yo, nosotros)'
                    }
                ]
            }
        ]
    },
    85: {
        title: 'Unit 85: Spanish in International Relations and Diplomacy',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 85.1: International Organizations and Diplomacy',
                questions: [
                    { question: 'The United Nations in Spanish is las Naciones _____ (ONU).', answer: 'Unidas', caseSensitive: false },
                    { question: 'The European Union in Spanish is la _____ Europea (UE).', answer: 'Unión', alt: 'Union', caseSensitive: false },
                    { question: 'An ambassador is called un embajador or una _____.', answer: 'embajadora', caseSensitive: false },
                    { question: 'A treaty is called un _____.', answer: 'tratado', caseSensitive: false },
                    { question: 'National sovereignty is la _____.', answer: 'soberanía', alt: 'soberania', caseSensitive: false },
                    { question: 'A summit meeting is called una _____.', answer: 'cumbre', caseSensitive: false },
                    { question: 'A ceasefire is el _____ al fuego.', answer: 'cese', caseSensitive: false },
                    { question: 'Human rights are los _____ humanos.', answer: 'derechos', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 85.2: Political Terminology',
                questions: [
                    {
                        question: 'A coup d\'état in Spanish is:',
                        options: ['un golpe de mano', 'un golpe de estado', 'una revolución', 'una rebelión'],
                        answer: 'un golpe de estado'
                    },
                    {
                        question: 'The formal way to address an ambassador is:',
                        options: ['Señor/Señora', 'Su Excelencia', 'Doctor/Doctora', 'Don/Doña'],
                        answer: 'Su Excelencia'
                    },
                    {
                        question: 'To condemn something strongly in diplomatic language:',
                        options: ['No nos gusta', 'Condenamos enérgicamente', 'Está mal', 'No estamos de acuerdo'],
                        answer: 'Condenamos enérgicamente'
                    },
                    {
                        question: 'A bilateral agreement involves:',
                        options: ['One country', 'Two countries', 'Many countries', 'The UN'],
                        answer: 'Two countries'
                    },
                    {
                        question: 'Climate change in Spanish is:',
                        options: ['el cambio de clima', 'el cambio climático', 'la variación del clima', 'el clima diferente'],
                        answer: 'el cambio climático'
                    },
                    {
                        question: 'Sustainable development is:',
                        options: ['desarrollo sostenible', 'desarrollo sustentable', 'Both are correct', 'Neither'],
                        answer: 'Both are correct'
                    },
                    {
                        question: 'To say "on behalf of the government" you say:',
                        options: ['Por el gobierno', 'En nombre del gobierno de', 'Del gobierno', 'Para el gobierno'],
                        answer: 'En nombre del gobierno de'
                    }
                ]
            }
        ]
    },
    86: {
        title: 'Unit 86: Spanish in Economics and Finance',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 86.1: Economic Terms',
                questions: [
                    { question: 'Gross Domestic Product is el Producto _____ Bruto (PIB).', answer: 'Interno', caseSensitive: false },
                    { question: 'Inflation is called la _____.', answer: 'inflación', alt: 'inflacion', caseSensitive: false },
                    { question: 'Unemployment is el _____.', answer: 'desempleo', caseSensitive: false },
                    { question: 'Supply and demand is la _____ y la demanda.', answer: 'oferta', caseSensitive: false },
                    { question: 'The stock market is la _____ de valores.', answer: 'bolsa', caseSensitive: false },
                    { question: 'A stock or share is una _____.', answer: 'acción', alt: 'accion', caseSensitive: false },
                    { question: 'Interest rate is la _____ de interés.', answer: 'tasa', caseSensitive: false },
                    { question: 'A mortgage is una _____.', answer: 'hipoteca', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 86.2: Financial and Business Concepts',
                questions: [
                    {
                        question: 'A bull market (rising prices) is called:',
                        options: ['mercado toro', 'mercado alcista', 'mercado subiendo', 'mercado positivo'],
                        answer: 'mercado alcista'
                    },
                    {
                        question: 'A bear market (falling prices) is called:',
                        options: ['mercado oso', 'mercado bajista', 'mercado cayendo', 'mercado negativo'],
                        answer: 'mercado bajista'
                    },
                    {
                        question: 'The balance sheet is:',
                        options: ['el balance general', 'el estado de resultados', 'el flujo de caja', 'la cuenta de pérdidas'],
                        answer: 'el balance general'
                    },
                    {
                        question: 'Cash flow is:',
                        options: ['el dinero rápido', 'el flujo de caja', 'la liquidez rápida', 'el efectivo móvil'],
                        answer: 'el flujo de caja'
                    },
                    {
                        question: 'To say "the economy is booming":',
                        options: ['La economía explota', 'La economía está en auge', 'La economía es grande', 'La economía funciona'],
                        answer: 'La economía está en auge'
                    },
                    {
                        question: 'Assets are called:',
                        options: ['los pasivos', 'los activos', 'las deudas', 'los gastos'],
                        answer: 'los activos'
                    },
                    {
                        question: 'Liabilities are called:',
                        options: ['los pasivos', 'los activos', 'las ganancias', 'los ingresos'],
                        answer: 'los pasivos'
                    },
                    {
                        question: 'The central bank is:',
                        options: ['el banco grande', 'el banco central', 'el banco nacional', 'el banco principal'],
                        answer: 'el banco central'
                    }
                ]
            }
        ]
    },
    87: {
        title: 'Unit 87: Spanish Poetry and Versification',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 87.1: Poetic Forms and Meters',
                questions: [
                    { question: 'A 14-line poem with specific rhyme scheme is called a _____.', answer: 'soneto', caseSensitive: false },
                    { question: 'An 8-syllable verse is called an _____.', answer: 'octosílabo', alt: 'octosilabo', caseSensitive: false },
                    { question: 'An 11-syllable verse is called an _____.', answer: 'endecasílabo', alt: 'endecasilabo', caseSensitive: false },
                    { question: 'Poetry with no fixed meter or rhyme is _____ libre.', answer: 'verso', caseSensitive: false },
                    { question: 'Rhyme where all sounds match from stressed vowel is rima _____.', answer: 'consonante', caseSensitive: false },
                    { question: 'Rhyme where only vowels match is rima _____.', answer: 'asonante', caseSensitive: false },
                    { question: 'When a word ends in a vowel and next begins with vowel, they merge: _____.', answer: 'sinalefa', caseSensitive: false },
                    { question: 'A 10-line stanza with 8-syllable verses is called a _____.', answer: 'décima', alt: 'decima', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 87.2: Spanish Poets and Poetry',
                questions: [
                    {
                        question: 'Who wrote "Romancero gitano"?',
                        options: ['Pablo Neruda', 'Federico García Lorca', 'Octavio Paz', 'Rubén Darío'],
                        answer: 'Federico García Lorca'
                    },
                    {
                        question: 'Which poet is associated with "Veinte poemas de amor"?',
                        options: ['Pablo Neruda', 'Gustavo Adolfo Bécquer', 'Antonio Machado', 'Gabriela Mistral'],
                        answer: 'Pablo Neruda'
                    },
                    {
                        question: 'Sor Juana Inés de la Cruz was part of which literary period?',
                        options: ['Romanticism', 'Baroque', 'Modernismo', 'Generation of \'27'],
                        answer: 'Baroque'
                    },
                    {
                        question: 'Which movement was Rubén Darío associated with?',
                        options: ['Romanticism', 'Realism', 'Modernismo', 'Surrealism'],
                        answer: 'Modernismo'
                    },
                    {
                        question: 'In Spanish poetry, if a line ends in an aguda (last syllable stressed), you:',
                        options: ['Subtract 1 syllable', 'Add 1 syllable', 'Count as is', 'Add 2 syllables'],
                        answer: 'Add 1 syllable'
                    },
                    {
                        question: 'Which poet said "Yo soy yo y mi circunstancia"?',
                        options: ['Ortega y Gasset', 'Unamuno', 'García Lorca', 'Neruda'],
                        answer: 'Ortega y Gasset'
                    },
                    {
                        question: 'A romance is characterized by:',
                        options: ['14 lines', '8-syllable lines with assonant rhyme in even lines', '11-syllable lines', 'Free verse'],
                        answer: '8-syllable lines with assonant rhyme in even lines'
                    }
                ]
            }
        ]
    },
    88: {
        title: 'Unit 88: Spanish Humor, Wordplay, and Wit',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 88.1: Wordplay and Humor Types',
                questions: [
                    { question: 'A pun or wordplay is called un _____ de palabras.', answer: 'juego', caseSensitive: false },
                    { question: 'Double meaning in Spanish is _____ sentido.', answer: 'doble', caseSensitive: false },
                    { question: 'A palindrome (reads same forwards and backwards) is un _____.', answer: 'palíndromo', alt: 'palindromo', caseSensitive: false },
                    { question: 'A tongue twister in Spanish is un _____.', answer: 'trabalenguas', caseSensitive: false },
                    { question: 'The absurd humor format asking "¿Cuál es el colmo de...?" is called _____.', answer: 'colmos', alt: 'colmo', caseSensitive: false },
                    { question: 'A riddle in Spanish is called una _____.', answer: 'adivinanza', caseSensitive: false },
                    { question: 'The famous tongue twister starts "_____ tristes tigres".', answer: 'Tres', caseSensitive: false },
                    { question: 'Spanish speakers write laughter online as _____.', answer: 'jajaja', alt: 'jaja', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 88.2: Regional Humor and Comedy',
                questions: [
                    {
                        question: 'Mexican humor often features:',
                        options: ['Surrealism', 'Albures (double entendre)', 'Political satire only', 'Dark humor'],
                        answer: 'Albures (double entendre)'
                    },
                    {
                        question: 'Which comedian is famous in Mexico for wordplay?',
                        options: ['Gila', 'Cantinflas', 'Les Luthiers', 'Capusotto'],
                        answer: 'Cantinflas'
                    },
                    {
                        question: 'Argentine humor is typically:',
                        options: ['Slapstick', 'Witty and intellectual', 'Children-focused', 'Religious'],
                        answer: 'Witty and intellectual'
                    },
                    {
                        question: 'The riddle "Oro parece, plata no es" refers to:',
                        options: ['oro (gold)', 'plátano (banana)', 'plata (silver)', 'platino (platinum)'],
                        answer: 'plátano (banana)'
                    },
                    {
                        question: 'A colmo might be: "¿Cuál es el colmo de un electricista?"',
                        options: ['Que su mujer se llame Luz', 'Que le guste la oscuridad', 'Que trabaje de día', 'Que odie la electricidad'],
                        answer: 'Que su mujer se llame Luz'
                    },
                    {
                        question: 'Taking an idiom literally for comic effect is an example of:',
                        options: ['Translation', 'Wordplay', 'Drama', 'Poetry'],
                        answer: 'Wordplay'
                    },
                    {
                        question: 'Spanish humor that uses exaggeration is:',
                        options: ['hipérbole', 'metáfora', 'símil', 'personificación'],
                        answer: 'hipérbole'
                    }
                ]
            }
        ]
    },
    89: {
        title: 'Unit 89: Mastery of Spanish Subjunctive - Advanced Applications',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 89.1: Subjunctive Tenses',
                questions: [
                    { question: 'Espero que ella _____ (venir, present subj.).', answer: 'venga', caseSensitive: false },
                    { question: 'Esperaba que ella _____ (venir, imperfect subj. -ra).', answer: 'viniera', alt: 'viniese', caseSensitive: false },
                    { question: 'Me alegra que _____ (llegar, ellos, present perfect subj.).', answer: 'hayan llegado', caseSensitive: false },
                    { question: 'Si yo _____ (tener, imperfect subj.) dinero, viajaría.', answer: 'tuviera', alt: 'tuviese', caseSensitive: false },
                    { question: 'Ojalá _____ (llover, present subj.).', answer: 'llueva', caseSensitive: false },
                    { question: 'Habla como si _____ (saber, imperfect subj.) todo.', answer: 'supiera', alt: 'supiese', caseSensitive: false },
                    { question: 'Es importante que tú _____ (estudiar, present subj.).', answer: 'estudies', caseSensitive: false },
                    { question: 'Dudaba que ellos _____ (poder, imperfect subj.) venir.', answer: 'pudieran', alt: 'pudiesen', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 89.2: Subjunctive vs Indicative',
                questions: [
                    {
                        question: 'After "No creo que" you use:',
                        options: ['Indicative', 'Subjunctive', 'Either', 'Neither'],
                        answer: 'Subjunctive'
                    },
                    {
                        question: 'After "Es obvio que" you use:',
                        options: ['Indicative', 'Subjunctive', 'Future', 'Conditional'],
                        answer: 'Indicative'
                    },
                    {
                        question: 'With "cuando" talking about future, you use:',
                        options: ['Future tense', 'Present subjunctive', 'Present indicative', 'Conditional'],
                        answer: 'Present subjunctive'
                    },
                    {
                        question: '"Aunque sea difícil" means:',
                        options: ['Although it is difficult (known fact)', 'Even if it is/may be difficult (hypothetical)', 'Because it is difficult', 'When it is difficult'],
                        answer: 'Even if it is/may be difficult (hypothetical)'
                    },
                    {
                        question: 'After "como si" (as if) you always use:',
                        options: ['Present subjunctive', 'Imperfect or pluperfect subjunctive', 'Indicative', 'Future'],
                        answer: 'Imperfect or pluperfect subjunctive'
                    },
                    {
                        question: 'The -se form of imperfect subjunctive is:',
                        options: ['More common in speech', 'More formal/literary', 'Wrong', 'Only used in poetry'],
                        answer: 'More formal/literary'
                    },
                    {
                        question: '"Busco un libro que explique esto" (with subjunctive) means:',
                        options: ['I\'m looking for a specific book I know', 'I\'m looking for any book that explains this', 'I found a book', 'I don\'t want a book'],
                        answer: 'I\'m looking for any book that explains this'
                    },
                    {
                        question: 'In the sentence "El hecho de que esté aquí", why is subjunctive used?',
                        options: ['It\'s uncertain', 'It triggers emotion/reaction despite being factual', 'It\'s wrong', 'Random choice'],
                        answer: 'It triggers emotion/reaction despite being factual'
                    }
                ]
            }
        ]
    },
    90: {
        title: 'Unit 90: Review and Consolidation - C2 Mastery',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 90.1: C2 Level Comprehensive Review',
                questions: [
                    { question: 'At C2 level, you should be able to express yourself _____ and precisely.', answer: 'fluently', alt: 'fluidamente', caseSensitive: false },
                    { question: 'The three classical rhetorical appeals are ethos, pathos, and _____.', answer: 'logos', caseSensitive: false },
                    { question: 'Spanish evolved from _____ Latin.', answer: 'vulgar', caseSensitive: false },
                    { question: 'A false friend is a word that looks similar but has a _____ meaning.', answer: 'different', caseSensitive: false },
                    { question: 'Code-switching is alternating between _____ or dialects.', answer: 'languages', alt: 'idiomas', caseSensitive: false },
                    { question: 'In academic writing, you should avoid using first _____ (yo, nosotros).', answer: 'person', alt: 'persona', caseSensitive: false },
                    { question: 'An 11-syllable verse in poetry is called an _____.', answer: 'endecasílabo', alt: 'endecasilabo', caseSensitive: false },
                    { question: 'The subjunctive mood is used to express uncertainty, desire, emotion, and _____.', answer: 'doubt', alt: 'duda', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 90.2: C2 Mastery Assessment',
                questions: [
                    {
                        question: 'Which is NOT a characteristic of C2 proficiency?',
                        options: ['Understand virtually everything heard or read', 'Express yourself spontaneously and fluently', 'Need to translate from English mentally', 'Differentiate finer shades of meaning'],
                        answer: 'Need to translate from English mentally'
                    },
                    {
                        question: 'How many comprehensive units are in the complete Spanish curriculum?',
                        options: ['75', '80', '85', '90'],
                        answer: '90'
                    },
                    {
                        question: 'Spanish has approximately how many speakers worldwide?',
                        options: ['300 million', '400 million', '500 million', '600 million'],
                        answer: '500 million'
                    },
                    {
                        question: 'To maintain C2 level Spanish, you should:',
                        options: ['Use it regularly', 'Read Spanish daily', 'Engage with Spanish-speaking communities', 'All of the above'],
                        answer: 'All of the above'
                    },
                    {
                        question: 'Which is a characteristic of native-like proficiency beyond C2?',
                        options: ['20,000+ active vocabulary words', 'Deep cultural knowledge', 'Unconscious grammar mastery', 'All of the above'],
                        answer: 'All of the above'
                    },
                    {
                        question: 'C2 level in literature means you can:',
                        options: ['Read children\'s books', 'Read contemporary novels fluently', 'Read and analyze classical literature like Cervantes', 'Both B and C'],
                        answer: 'Both B and C'
                    },
                    {
                        question: 'Achieving C2 level means you are among:',
                        options: ['All Spanish learners', 'Most Spanish learners', 'A select group of highly proficient speakers', 'Average learners'],
                        answer: 'A select group of highly proficient speakers'
                    },
                    {
                        question: 'The motto of continuing language learning is:',
                        options: ['Language is complete when you reach C2', 'You\'re now a user, not a student', 'Stop studying after C2', 'Only native speakers can improve'],
                        answer: 'You\'re now a user, not a student'
                    }
                ]
            }
        ]
    }
};
