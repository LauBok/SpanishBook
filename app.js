// Spanish Learning App - Main JavaScript File

// ==================== DATA STRUCTURES ====================

// Course units data
const units = [
    // A1 Units (1-15)
    { id: 1, level: 'A1', title: 'The Spanish Alphabet and Sounds', description: 'Master the Spanish alphabet, pronunciation, and IPA notation' },
    { id: 2, level: 'A1', title: 'Subject Pronouns and Ser', description: 'Learn subject pronouns and conjugate the verb ser' },
    { id: 3, level: 'A1', title: 'Greetings and Introductions', description: 'Essential phrases for greeting and introducing yourself' },
    { id: 4, level: 'A1', title: 'Articles and Gender', description: 'Master definite/indefinite articles and noun gender' },
    { id: 5, level: 'A1', title: 'Numbers 0-100', description: 'Count and use numbers in everyday contexts' },
    { id: 6, level: 'A1', title: 'Days, Months, and Dates', description: 'Express time and daily schedules' },
    { id: 7, level: 'A1', title: 'Colors and Adjectives', description: 'Talk about dates and calendar expressions' },
    { id: 8, level: 'A1', title: 'The Verb "Tener" (To Have)', description: 'Conjugate and use regular -AR verbs in present tense' },
    { id: 9, level: 'A1', title: 'Regular -AR Verbs (Present Tense)', description: 'Conjugate regular -ER and -IR verbs' },
    { id: 10, level: 'A1', title: 'Regular -ER and -IR Verbs (Present Tense)', description: 'Family vocabulary and possessive adjectives' },
    { id: 11, level: 'A1', title: 'Family and Relationships', description: 'Descriptive adjectives with proper agreement' },
    { id: 12, level: 'A1', title: 'The Verb "Ir" (To Go) and Places', description: 'Conjugate tener and use tener expressions' },
    { id: 13, level: 'A1', title: 'Telling Time and Daily Routines', description: 'Reflexive verbs for daily activities' },
    { id: 14, level: 'A1', title: 'Food and Drinks', description: 'Use estar for location and condition' },
    { id: 15, level: 'A1', title: 'Weather and Seasons', description: 'Comprehensive review of A1 level' },

    // A2 Units (16-30)
    { id: 16, level: 'A2', title: 'Reflexive Verbs', description: 'Master the differences between ser and estar' },
    { id: 17, level: 'A2', title: 'The Preterite Tense (Regular Verbs)', description: 'Express movement and future plans with ir' },
    { id: 18, level: 'A2', title: 'Irregular Preterite Verbs (Part 1)', description: 'Learn e to ie stem changes' },
    { id: 19, level: 'A2', title: 'Direct Object Pronouns', description: 'Learn o to ue stem changes' },
    { id: 20, level: 'A2', title: 'Comparisons and Superlatives', description: 'Learn e to i stem changes' },
    { id: 21, level: 'A2', title: 'The Imperfect Tense', description: 'Food vocabulary and restaurant expressions' },
    { id: 22, level: 'A2', title: 'Indirect Object Pronouns', description: 'Express likes and dislikes with gustar' },
    { id: 23, level: 'A2', title: 'The Present Progressive', description: 'Shopping vocabulary and expressions' },
    { id: 24, level: 'A2', title: 'Por vs. Para', description: 'Colors and detailed descriptions' },
    { id: 25, level: 'A2', title: 'Commands (Imperative) - Tú and Usted', description: 'Weather expressions and seasonal vocabulary' },
    { id: 26, level: 'A2', title: 'Demonstratives (This, That, These, Those)', description: 'Past tense with regular verbs' },
    { id: 27, level: 'A2', title: 'Possessive Pronouns', description: 'Irregular preterite conjugations' },
    { id: 28, level: 'A2', title: 'Adverbs and Adverbial Phrases', description: 'Travel vocabulary and expressions' },
    { id: 29, level: 'A2', title: 'Question Words and Forming Questions', description: 'Introduction to imperfect tense' },
    { id: 30, level: 'A2', title: 'Review and Consolidation - A2 Level', description: 'Comprehensive review of A2 level' },

    // B1 Units (31-45)
    { id: 31, level: 'B1', title: 'The Future Tense', description: 'Formation and uses of imperfect tense' },
    { id: 32, level: 'B1', title: 'The Conditional Tense', description: 'Advanced usage of past tenses' },
    { id: 33, level: 'B1', title: 'Introduction to the Subjunctive Mood', description: 'Replace direct objects with pronouns' },
    { id: 34, level: 'B1', title: 'Present Perfect Tense', description: 'Use indirect object pronouns correctly' },
    { id: 35, level: 'B1', title: 'Subjunctive with Doubt and Emotion', description: 'Combine direct and indirect pronouns' },
    { id: 36, level: 'B1', title: 'Relative Pronouns (que, quien, cual)', description: 'Give formal commands with usted/ustedes' },
    { id: 37, level: 'B1', title: 'Past Perfect (Pluperfect) Tense', description: 'Use informal tú commands' },
    { id: 38, level: 'B1', title: 'Subjunctive in Adverbial Clauses', description: 'Express future actions and plans' },
    { id: 39, level: 'B1', title: 'Preterite vs. Imperfect - Advanced Usage', description: 'Talk about future completed actions' },
    { id: 40, level: 'B1', title: 'Por vs. Para - Advanced Usage', description: 'Health vocabulary and expressions' },
    { id: 41, level: 'B1', title: 'At the Doctor\'s Office', description: 'Medical vocabulary and situations' },
    { id: 42, level: 'B1', title: 'Gerunds and Progressive Tenses', description: 'School and career vocabulary' },
    { id: 43, level: 'B1', title: 'Infinitives and Prepositions', description: 'Express recent past with present perfect' },
    { id: 44, level: 'B1', title: 'Expressing Probability and Possibility', description: 'Make comparisons' },
    { id: 45, level: 'B1', title: 'Review and Consolidation - B1 Level', description: 'Comprehensive review of B1 level' },

    // B2 Units (46-60)
    { id: 46, level: 'B2', title: 'Imperfect Subjunctive - Formation and Basic Uses', description: 'Form the present subjunctive' },
    { id: 47, level: 'B2', title: 'Conditional Sentences (Si Clauses)', description: 'Express wishes and desires' },
    { id: 48, level: 'B2', title: 'Subjunctive in Adjectival Clauses', description: 'Use subjunctive with emotional reactions' },
    { id: 49, level: 'B2', title: 'Perfect Subjunctive Tenses', description: 'Express doubt and denial' },
    { id: 50, level: 'B2', title: 'Discourse Markers and Connectors', description: 'Use subjunctive with impersonal expressions' },
    { id: 51, level: 'B2', title: 'Reported Speech (Estilo Indirecto)', description: 'Subjunctive with time and condition' },
    { id: 52, level: 'B2', title: 'Advanced Uses of SER and ESTAR', description: 'Unknown or non-existent antecedents' },
    { id: 53, level: 'B2', title: 'Diminutives and Augmentatives', description: 'Express hypothetical situations' },
    { id: 54, level: 'B2', title: 'Idiomatic Expressions and Collocations', description: 'Conditional sentences with present/future' },
    { id: 55, level: 'B2', title: 'Verbs Like GUSTAR', description: 'Form and use imperfect subjunctive' },
    { id: 56, level: 'B2', title: 'Compound Tenses Review and Mastery', description: 'Hypothetical past situations' },
    { id: 57, level: 'B2', title: 'Advanced Prepositions and Prepositional Phrases', description: 'Master the differences between por and para' },
    { id: 58, level: 'B2', title: 'Expressing Opinions and Debating', description: 'Modern technology vocabulary' },
    { id: 59, level: 'B2', title: 'Advanced Sentence Structures and Style', description: 'Environmental issues and vocabulary' },
    { id: 60, level: 'B2', title: 'Review and Consolidation - B2 Level', description: 'Comprehensive review of B2 level' },

    // C1 Units (61-75)
    { id: 61, level: 'C1', title: 'Literary and Archaic Subjunctive Forms', description: 'Express past before past' },
    { id: 62, level: 'C1', title: 'Stylistic Devices - Euphemism, Irony, and Understatement', description: 'Hypothetical past outcomes' },
    { id: 63, level: 'C1', title: 'Academic Writing and Formal Presentations', description: 'Subjunctive in perfect tenses' },
    { id: 64, level: 'C1', title: 'Regional Spanish Variations - Peninsular vs. Latin American', description: 'Advanced subjunctive usage' },
    { id: 65, level: 'C1', title: 'Spanish Proverbs, Sayings, and Cultural References', description: 'Master subjunctive tense sequencing' },
    { id: 66, level: 'C1', title: 'Spanish Literature Analysis - Poetry and Prose', description: 'Passive constructions' },
    { id: 67, level: 'C1', title: 'Advanced Argumentation and Debate', description: 'Se constructions for passive meaning' },
    { id: 68, level: 'C1', title: 'Business and Professional Spanish', description: 'Complex relative clauses' },
    { id: 69, level: 'C1', title: 'Spanish in the Media - News, Journalism, and Broadcasting', description: 'Connect ideas sophisticatedly' },
    { id: 70, level: 'C1', title: 'Colloquial Spanish and Street Language', description: 'Argue and debate effectively' },
    { id: 71, level: 'C1', title: 'Advanced Medical and Health Spanish', description: 'Political vocabulary and concepts' },
    { id: 72, level: 'C1', title: 'Legal Spanish and Judicial System', description: 'Business and economic terminology' },
    { id: 73, level: 'C1', title: 'Scientific and Technical Spanish', description: 'Classical literary works' },
    { id: 74, level: 'C1', title: 'Environmental and Climate Spanish', description: 'Contemporary literature' },
    { id: 75, level: 'C1', title: 'Review and Consolidation - C1 Level', description: 'Comprehensive review of C1 level' },

    // C2 Units (76-90)
    { id: 76, level: 'C2', title: 'Advanced Rhetorical Devices and Persuasive Techniques', description: 'Master complex idioms' },
    { id: 77, level: 'C2', title: 'Philosophical and Abstract Discourse', description: 'Informal and colloquial language' },
    { id: 78, level: 'C2', title: 'Spanish Language History and Evolution', description: 'Spanish dialects and variations' },
    { id: 79, level: 'C2', title: 'Creative and Literary Writing in Spanish', description: 'Mexican Spanish features' },
    { id: 80, level: 'C2', title: 'Sociolinguistics and Language Variation', description: 'South American varieties' },
    { id: 81, level: 'C2', title: 'Translation Theory and Practice', description: 'Formal vs. informal registers' },
    { id: 82, level: 'C2', title: 'Spanish Cinema and Visual Storytelling', description: 'Academic writing skills' },
    { id: 83, level: 'C2', title: 'Spanish in the Digital Age', description: 'Translation strategies' },
    { id: 84, level: 'C2', title: 'Spanish in Science and Research', description: 'Analyze Spanish poetry' },
    { id: 85, level: 'C2', title: 'Spanish in International Relations and Diplomacy', description: 'Philosophical vocabulary' },
    { id: 86, level: 'C2', title: 'Spanish in Economics and Finance', description: 'Scientific terminology' },
    { id: 87, level: 'C2', title: 'Spanish Poetry and Versification', description: 'Legal language and concepts' },
    { id: 88, level: 'C2', title: 'Spanish Humor, Wordplay, and Wit', description: 'Journalistic Spanish' },
    { id: 89, level: 'C2', title: 'Mastery of Spanish Subjunctive - Advanced Applications', description: 'Current events and debates' },
    { id: 90, level: 'C2', title: 'Review and Consolidation - C2 Mastery', description: 'Complete C2 assessment' }
];

// Sample exercises data (expandable)
const exercisesData = {
    1: {
        title: 'Unit 1: The Spanish Alphabet and Sounds',
        exercises: [
            {
                type: 'fillBlank',
                title: 'Exercise 1.1: Letter Names',
                questions: [
                    { question: 'The name of the letter "B" in Spanish is _____.', answer: 'be', caseSensitive: false },
                    { question: 'The name of the letter "V" in Spanish is _____.', answer: 'uve', caseSensitive: false },
                    { question: 'The name of the letter "Ñ" in Spanish is _____.', answer: 'eñe', caseSensitive: false },
                    { question: 'The name of the letter "H" in Spanish is _____.', answer: 'hache', caseSensitive: false },
                    { question: 'The name of the letter "Y" in Spanish is _____ or _____.', answer: 'i griega', alt: 'ye', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 1.2: Sound Identification',
                questions: [
                    {
                        question: 'Which sound does "C" make in "casa"?',
                        options: ['/k/', '/s/', '/θ/', '/tʃ/'],
                        answer: '/k/'
                    },
                    {
                        question: 'Which sound does "C" make in "cine" (in Latin America)?',
                        options: ['/k/', '/s/', '/θ/', '/tʃ/'],
                        answer: '/s/'
                    },
                    {
                        question: 'Which sound does "G" make in "gato"?',
                        options: ['/g/', '/x/', '/h/', '/ɣ/'],
                        answer: '/g/'
                    },
                    {
                        question: 'Which sound does "J" make in "jamón"?',
                        options: ['/j/', '/h/', '/x/', '/dʒ/'],
                        answer: '/x/'
                    },
                    {
                        question: 'The letter "H" in Spanish is:',
                        options: ['pronounced like English "h"', 'silent', 'like /x/', 'like /tʃ/'],
                        answer: 'silent'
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
                    { question: 'Yo _____ estudiante.', answer: 'soy', caseSensitive: false },
                    { question: 'Tú _____ de México.', answer: 'eres', caseSensitive: false },
                    { question: 'Ella _____ profesora.', answer: 'es', caseSensitive: false },
                    { question: 'Nosotros _____ amigos.', answer: 'somos', caseSensitive: false },
                    { question: 'Ellos _____ estudiantes.', answer: 'son', caseSensitive: false },
                    { question: 'Usted _____ muy amable.', answer: 'es', caseSensitive: false },
                    { question: 'Vosotros _____ de España.', answer: 'sois', caseSensitive: false },
                    { question: 'Él _____ médico.', answer: 'es', caseSensitive: false },
                    { question: 'Ustedes _____ inteligentes.', answer: 'son', caseSensitive: false },
                    { question: 'Nosotras _____ profesoras.', answer: 'somos', caseSensitive: false }
                ]
            },
            {
                type: 'multipleChoice',
                title: 'Exercise 2.2: Nationalities',
                questions: [
                    {
                        question: 'Juan es de España. Es _____.',
                        options: ['español', 'Español', 'española', 'españoles'],
                        answer: 'español'
                    },
                    {
                        question: 'María es de México. Es _____.',
                        options: ['mexicano', 'Mexicana', 'mexicana', 'mexicanos'],
                        answer: 'mexicana'
                    },
                    {
                        question: 'Nosotros somos de Francia. Somos _____.',
                        options: ['francés', 'francesa', 'franceses', 'Franceses'],
                        answer: 'franceses'
                    },
                    {
                        question: 'Ellas son de China. Son _____.',
                        options: ['chino', 'chinos', 'china', 'chinas'],
                        answer: 'chinas'
                    },
                    {
                        question: 'When would you use "usted" instead of "tú"?',
                        options: [
                            'With a close friend',
                            'With your boss',
                            'With a child',
                            'With a classmate'
                        ],
                        answer: 'With your boss'
                    }
                ]
            }
        ]
    },
    3: {
        title: 'Unit 3: Greetings and Introductions',
        exercises: [
            {
                type: 'multipleChoice',
                title: 'Exercise 3.1: Appropriate Greetings',
                questions: [
                    {
                        question: 'What greeting would you use at 9:00 AM?',
                        options: ['Buenas noches', 'Buenas tardes', 'Buenos días', 'Hasta mañana'],
                        answer: 'Buenos días'
                    },
                    {
                        question: 'What greeting would you use at 3:00 PM?',
                        options: ['Buenos días', 'Buenas tardes', 'Buenas noches', 'Hasta luego'],
                        answer: 'Buenas tardes'
                    },
                    {
                        question: 'How do you say "See you tomorrow"?',
                        options: ['Hasta luego', 'Hasta mañana', 'Nos vemos', 'Adiós'],
                        answer: 'Hasta mañana'
                    },
                    {
                        question: 'How do you ask "What is your name?" informally?',
                        options: [
                            '¿Cómo se llama?',
                            '¿Cómo te llamas?',
                            '¿Qué es tu nombre?',
                            '¿Cuál es usted?'
                        ],
                        answer: '¿Cómo te llamas?'
                    },
                    {
                        question: 'How do you respond to "Mucho gusto"?',
                        options: ['De nada', 'Igualmente', 'Gracias', 'Por favor'],
                        answer: 'Igualmente'
                    }
                ]
            }
        ]
    }
};

// Reading passages data
const readingData = {
    A1: [
        {
            title: 'Mi Familia',
            meta: 'Level: A1 | Theme: Family | Words: ~150',
            text: `<p>Hola, me llamo Carlos. Tengo veinticinco años. Soy de Madrid, España. Soy profesor de español.</p>

            <p>Mi familia es grande. Tengo dos hermanos y una hermana. Mi hermano mayor se llama Luis. Tiene treinta años y es médico. Mi hermano menor se llama Pablo. Tiene veinte años y es estudiante. Mi hermana se llama Ana. Tiene veintidós años y es ingeniera.</p>

            <p>Mis padres se llaman José y María. Mi padre tiene cincuenta y cinco años. Es abogado. Mi madre tiene cincuenta y dos años. Es profesora también.</p>

            <p>También tengo dos abuelos. Mi abuelo se llama Antonio y tiene ochenta años. Mi abuela se llama Carmen y tiene setenta y ocho años. Ellos viven en Barcelona.</p>

            <p>Todos somos muy unidos. Los domingos comemos juntos en casa de mis padres. Me encanta mi familia.</p>`,
            vocabulary: [
                { word: 'mayor', meaning: 'older, oldest' },
                { word: 'menor', meaning: 'younger, youngest' },
                { word: 'unidos', meaning: 'close, united' },
                { word: 'juntos', meaning: 'together' },
                { word: 'Me encanta', meaning: 'I love (it enchants me)' }
            ],
            questions: [
                {
                    question: '¿Cómo se llama el narrador?',
                    options: ['Luis', 'Carlos', 'Pablo', 'Antonio'],
                    answer: 'Carlos'
                },
                {
                    question: '¿Cuántos hermanos tiene Carlos?',
                    options: ['Uno', 'Dos', 'Tres', 'Cuatro'],
                    answer: 'Tres'
                },
                {
                    question: '¿Qué es Luis?',
                    options: ['Profesor', 'Médico', 'Estudiante', 'Abogado'],
                    answer: 'Médico'
                },
                {
                    question: '¿Cuántos años tiene la madre de Carlos?',
                    options: ['50', '52', '55', '78'],
                    answer: '52'
                },
                {
                    question: '¿Dónde viven los abuelos?',
                    options: ['Madrid', 'Barcelona', 'Valencia', 'Sevilla'],
                    answer: 'Barcelona'
                },
                {
                    question: '¿Qué hacen los domingos?',
                    options: [
                        'Van al cine',
                        'Comen juntos en casa de los padres',
                        'Trabajan',
                        'Estudian'
                    ],
                    answer: 'Comen juntos en casa de los padres'
                }
            ]
        },
        {
            title: 'Un Día Normal',
            meta: 'Level: A1 | Theme: Daily Routine | Words: ~180',
            text: `<p>Me llamo Laura. Soy estudiante de medicina. Vivo en Barcelona con mi compañera de piso, Sandra.</p>

            <p>Todos los días me despierto a las siete de la mañana. Me levanto a las siete y cuarto. Primero, me ducho y me visto. Después, desayuno café con leche y tostadas. Me gusta mucho el café.</p>

            <p>A las ocho y media salgo de casa y voy a la universidad en metro. Las clases empiezan a las nueve. Estudio mucho porque la medicina es difícil, pero me encanta.</p>

            <p>Al mediodía, como en la cafetería de la universidad con mis amigos. Hablamos de las clases y de nuestros planes para el fin de semana.</p>

            <p>Por la tarde, tengo más clases o voy a la biblioteca a estudiar. Vuelvo a casa a las siete de la tarde. Ceno a las nueve y después veo la televisión o leo un libro.</p>

            <p>Me acuesto a las once de la noche porque necesito dormir ocho horas. Los fines de semana son diferentes. Los sábados salgo con mis amigos y los domingos descanso en casa.</p>`,
            vocabulary: [
                { word: 'compañera de piso', meaning: 'roommate (female)' },
                { word: 'me levanto', meaning: 'I get up' },
                { word: 'tostadas', meaning: 'toast' },
                { word: 'salgo', meaning: 'I leave, I go out' },
                { word: 'al mediodía', meaning: 'at noon' },
                { word: 'vuelvo', meaning: 'I return' },
                { word: 'descanso', meaning: 'I rest' }
            ],
            questions: [
                {
                    question: '¿Qué estudia Laura?',
                    options: ['Derecho', 'Medicina', 'Ingeniería', 'Literatura'],
                    answer: 'Medicina'
                },
                {
                    question: '¿A qué hora se despierta Laura?',
                    options: ['6:00', '7:00', '7:15', '8:30'],
                    answer: '7:00'
                },
                {
                    question: '¿Cómo va Laura a la universidad?',
                    options: ['A pie', 'En autobús', 'En metro', 'En coche'],
                    answer: 'En metro'
                },
                {
                    question: '¿Dónde come Laura al mediodía?',
                    options: [
                        'En casa',
                        'En la cafetería de la universidad',
                        'En un restaurante',
                        'No come'
                    ],
                    answer: 'En la cafetería de la universidad'
                },
                {
                    question: '¿A qué hora se acuesta Laura?',
                    options: ['9:00', '10:00', '11:00', '12:00'],
                    answer: '11:00'
                },
                {
                    question: '¿Qué hace Laura los domingos?',
                    options: [
                        'Sale con amigos',
                        'Estudia en la biblioteca',
                        'Descansa en casa',
                        'Va a la universidad'
                    ],
                    answer: 'Descansa en casa'
                }
            ]
        }
    ],
    A2: [
        {
            title: 'Unas Vacaciones en México',
            meta: 'Level: A2 | Theme: Travel | Words: ~220',
            text: `<p>El verano pasado fui de vacaciones a México con mi familia. Fue un viaje increíble que nunca voy a olvidar.</p>

            <p>Llegamos a la Ciudad de México el 15 de julio. Hacía mucho calor, pero estábamos muy emocionados. El primer día visitamos el Museo Nacional de Antropología. Es enorme y tiene artefactos fascinantes de las culturas prehispánicas. Mi hermana sacó muchas fotos.</p>

            <p>Al día siguiente fuimos a Teotihuacán. Subimos a la Pirámide del Sol. Era muy alto y mis piernas me dolían después, pero la vista desde arriba era espectacular. Podíamos ver toda la zona arqueológica.</p>

            <p>Después de tres días en la capital, viajamos a Playa del Carmen en la Riviera Maya. Allí nadamos en el mar Caribe, buceamos en cenotes y comimos comida deliciosa. Probé los tacos al pastor por primera vez. ¡Qué ricos!</p>

            <p>También visitamos las ruinas mayas de Tulum. Están junto al mar y son muy impresionantes. Aprendimos mucho sobre la historia de los mayas.</p>

            <p>El último día compramos recuerdos en un mercado local. Yo compré un sombrero y mi madre compró artesanías. Fue difícil volver a casa porque queríamos quedarnos más tiempo. México es un país maravilloso.</p>`,
            vocabulary: [
                { word: 'increíble', meaning: 'incredible, amazing' },
                { word: 'olvidar', meaning: 'to forget' },
                { word: 'artefactos', meaning: 'artifacts' },
                { word: 'me dolían', meaning: 'hurt me (plural subject)' },
                { word: 'buceamos', meaning: 'we snorkeled/dove' },
                { word: 'cenotes', meaning: 'natural sinkholes (typical in Mexico)' },
                { word: 'queríamos quedarnos', meaning: 'we wanted to stay' },
                { word: 'artesanías', meaning: 'handicrafts, artisan goods' }
            ],
            questions: [
                {
                    question: '¿Cuándo llegaron a México?',
                    options: ['El 15 de junio', 'El 15 de julio', 'El 15 de agosto', 'El 1 de julio'],
                    answer: 'El 15 de julio'
                },
                {
                    question: '¿Qué visitaron el primer día?',
                    options: [
                        'Teotihuacán',
                        'Tulum',
                        'El Museo Nacional de Antropología',
                        'Un mercado'
                    ],
                    answer: 'El Museo Nacional de Antropología'
                },
                {
                    question: '¿Qué subieron en Teotihuacán?',
                    options: [
                        'La Pirámide de la Luna',
                        'La Pirámide del Sol',
                        'Una montaña',
                        'Un edificio'
                    ],
                    answer: 'La Pirámide del Sol'
                },
                {
                    question: '¿Dónde nadaron en el mar Caribe?',
                    options: ['Cancún', 'Acapulco', 'Playa del Carmen', 'Veracruz'],
                    answer: 'Playa del Carmen'
                },
                {
                    question: '¿Qué comida probó el narrador por primera vez?',
                    options: ['Enchiladas', 'Tacos al pastor', 'Mole', 'Quesadillas'],
                    answer: 'Tacos al pastor'
                },
                {
                    question: '¿Cómo describe el narrador a México?',
                    options: ['Aburrido', 'Pequeño', 'Maravilloso', 'Frío'],
                    answer: 'Maravilloso'
                }
            ]
        }
    ],
    B1: [
        {
            title: 'La Importancia de Aprender Idiomas',
            meta: 'Level: B1 | Theme: Education | Words: ~280',
            text: `<p>En el mundo globalizado de hoy, aprender idiomas extranjeros se ha convertido en una habilidad esencial. Ya no es suficiente hablar solo el idioma materno; las personas que dominan varios idiomas tienen ventajas significativas tanto en su vida personal como profesional.</p>

            <p>Desde una perspectiva profesional, el conocimiento de idiomas abre puertas a oportunidades laborales internacionales. Las empresas multinacionales buscan empleados que puedan comunicarse con clientes y colegas de diferentes países. Por ejemplo, una persona que habla español, inglés y mandarín tiene muchas más posibilidades de conseguir un trabajo bien remunerado que alguien que solo habla un idioma.</p>

            <p>Además, aprender idiomas desarrolla habilidades cognitivas importantes. Los estudios científicos han demostrado que las personas bilingües o multilingües tienen mejor memoria, mayor capacidad de concentración y habilidades superiores para resolver problemas. Incluso puede retrasar la aparición de enfermedades como el Alzheimer.</p>

            <p>En el ámbito personal, conocer otros idiomas permite viajar con mayor facilidad y profundidad. Cuando visitas un país y hablas el idioma local, puedes conectar con las personas de una manera auténtica, comprender mejor su cultura y tener experiencias que los turistas monolingües no pueden tener.</p>

            <p>Por supuesto, aprender un nuevo idioma requiere tiempo, esfuerzo y dedicación. No es un proceso fácil, especialmente para los adultos. Sin embargo, con los recursos modernos disponibles hoy en día—aplicaciones móviles, cursos en línea, intercambios de idiomas—es más accesible que nunca.</p>

            <p>En conclusión, invertir tiempo en aprender idiomas es una de las mejores decisiones que una persona puede tomar. Los beneficios superan con creces el esfuerzo requerido.</p>`,
            vocabulary: [
                { word: 'se ha convertido', meaning: 'has become' },
                { word: 'dominan', meaning: 'master, command (verb)' },
                { word: 'ventajas', meaning: 'advantages' },
                { word: 'bien remunerado', meaning: 'well-paid' },
                { word: 'han demostrado', meaning: 'have demonstrated' },
                { word: 'retrasar', meaning: 'to delay, postpone' },
                { word: 'ámbito', meaning: 'sphere, field, realm' },
                { word: 'con creces', meaning: 'by far, amply' }
            ],
            questions: [
                {
                    question: 'Según el texto, ¿qué tipo de empleados buscan las empresas multinacionales?',
                    options: [
                        'Los que tienen experiencia',
                        'Los que pueden comunicarse en diferentes idiomas',
                        'Los que viven en ciudades grandes',
                        'Los que tienen títulos universitarios'
                    ],
                    answer: 'Los que pueden comunicarse en diferentes idiomas'
                },
                {
                    question: '¿Qué beneficio cognitivo NO se menciona en el texto?',
                    options: [
                        'Mejor memoria',
                        'Mayor concentración',
                        'Mejor habilidad matemática',
                        'Mejores habilidades para resolver problemas'
                    ],
                    answer: 'Mejor habilidad matemática'
                },
                {
                    question: '¿Qué enfermedad puede retrasarse con el aprendizaje de idiomas?',
                    options: ['Diabetes', 'Alzheimer', 'Cáncer', 'Hipertensión'],
                    answer: 'Alzheimer'
                },
                {
                    question: 'Según el texto, aprender idiomas en la actualidad es:',
                    options: [
                        'Imposible para adultos',
                        'Muy caro',
                        'Más accesible que antes',
                        'Solo posible en universidades'
                    ],
                    answer: 'Más accesible que antes'
                },
                {
                    question: '¿Cuál es la conclusión principal del texto?',
                    options: [
                        'Aprender idiomas es muy difícil',
                        'Solo los jóvenes pueden aprender idiomas',
                        'Invertir en aprender idiomas vale la pena',
                        'Es mejor viajar que estudiar idiomas'
                    ],
                    answer: 'Invertir en aprender idiomas vale la pena'
                }
            ]
        }
    ],
    B2: [
        {
            title: 'El Impacto de las Redes Sociales en la Sociedad Moderna',
            meta: 'Level: B2 | Theme: Technology & Society | Words: ~350',
            text: `<p>Las redes sociales han transformado radicalmente la forma en que nos comunicamos, consumimos información y nos relacionamos con los demás. Plataformas como Facebook, Instagram, Twitter y TikTok se han integrado tan profundamente en nuestra vida cotidiana que resulta difícil imaginar un mundo sin ellas. Sin embargo, este fenómeno relativamente reciente plantea importantes interrogantes sobre sus efectos en la sociedad.</p>

            <p>Por un lado, las redes sociales han democratizado el acceso a la información y han dado voz a personas que antes no tenían plataforma para expresarse. Los movimientos sociales contemporáneos, desde la Primavera Árabe hasta Black Lives Matter, han utilizado estas herramientas para organizarse y difundir su mensaje a nivel global. Además, han facilitado la conexión entre personas separadas por grandes distancias, permitiendo mantener relaciones que de otra manera se habrían desvanecido.</p>

            <p>No obstante, los aspectos negativos son igualmente significativos. La proliferación de noticias falsas y desinformación se ha convertido en una amenaza real para la democracia. Los algoritmos que determinan qué contenido vemos tienden a crear "burbujas de filtro", donde solo nos exponemos a opiniones que refuerzan nuestras creencias existentes, polarizando aún más la sociedad.</p>

            <p>Además, existe una creciente preocupación sobre el impacto de las redes sociales en la salud mental, especialmente entre los jóvenes. Estudios recientes sugieren que el uso excesivo de estas plataformas está correlacionado con mayores índices de ansiedad, depresión y baja autoestima. La constante comparación con las vidas aparentemente perfectas de otros usuarios puede generar sentimientos de insuficiencia y frustración.</p>

            <p>Otro aspecto preocupante es la cuestión de la privacidad. Las empresas tecnológicas recopilan cantidades masivas de datos sobre sus usuarios, información que luego utilizan para personalizar anuncios y, en algunos casos, venden a terceros. Muchos usuarios no son plenamente conscientes de la cantidad de información personal que están compartiendo.</p>

            <p>Ante este panorama complejo, es fundamental que la sociedad encuentre un equilibrio. Necesitamos regulaciones más estrictas que protejan la privacidad de los usuarios y combatan la desinformación, sin por ello coartar la libertad de expresión. Al mismo tiempo, como individuos, debemos desarrollar un uso más consciente y crítico de estas herramientas, reconociendo tanto sus potenciales beneficios como sus riesgos inherentes.</p>`,
            vocabulary: [
                { word: 'plantea', meaning: 'raises, poses (questions/issues)' },
                { word: 'han democratizado', meaning: 'have democratized' },
                { word: 'se habrían desvanecido', meaning: 'would have faded away' },
                { word: 'proliferación', meaning: 'proliferation, spread' },
                { word: 'desinformación', meaning: 'misinformation, disinformation' },
                { word: 'burbujas de filtro', meaning: 'filter bubbles' },
                { word: 'correlacionado', meaning: 'correlated' },
                { word: 'recopilan', meaning: 'collect, gather' },
                { word: 'coartar', meaning: 'to restrict, curtail' }
            ],
            questions: [
                {
                    question: 'Según el texto, ¿qué movimientos sociales han utilizado las redes sociales?',
                    options: [
                        'Solo movimientos europeos',
                        'La Primavera Árabe y Black Lives Matter',
                        'Únicamente protestas estudiantiles',
                        'Movimientos del siglo XX'
                    ],
                    answer: 'La Primavera Árabe y Black Lives Matter'
                },
                {
                    question: '¿Qué son las "burbujas de filtro"?',
                    options: [
                        'Un tipo de publicidad',
                        'Espacios donde solo vemos opiniones que refuerzan nuestras creencias',
                        'Herramientas para limpiar noticias',
                        'Grupos privados en redes sociales'
                    ],
                    answer: 'Espacios donde solo vemos opiniones que refuerzan nuestras creencias'
                },
                {
                    question: 'El texto sugiere que el uso excesivo de redes sociales está relacionado con:',
                    options: [
                        'Mejor salud física',
                        'Ansiedad, depresión y baja autoestima',
                        'Mayor productividad',
                        'Mejores relaciones familiares'
                    ],
                    answer: 'Ansiedad, depresión y baja autoestima'
                },
                {
                    question: '¿Qué problema menciona el texto respecto a la privacidad?',
                    options: [
                        'Las redes sociales no guardan datos',
                        'Los usuarios comparten demasiada información personal',
                        'Las empresas no usan los datos',
                        'La privacidad está completamente protegida'
                    ],
                    answer: 'Los usuarios comparten demasiada información personal'
                },
                {
                    question: 'La conclusión del texto propone:',
                    options: [
                        'Eliminar todas las redes sociales',
                        'No regular las redes sociales',
                        'Encontrar un equilibrio con regulaciones y uso consciente',
                        'Prohibir las redes sociales para jóvenes'
                    ],
                    answer: 'Encontrar un equilibrio con regulaciones y uso consciente'
                }
            ]
        }
    ],
    C1: [
        {
            title: 'El Desafío del Cambio Climático: Entre la Ciencia y la Política',
            meta: 'Level: C1 | Theme: Environment & Politics | Words: ~450',
            text: `<p>El cambio climático representa sin duda alguna uno de los desafíos más acuciantes que enfrenta la humanidad en el siglo XXI. A pesar de que el consenso científico sobre la existencia y las causas antropogénicas del calentamiento global es prácticamente unánime, la respuesta política y social ha sido, en el mejor de los casos, tibia y fragmentada. Esta dicotomía entre el conocimiento científico y la acción política plantea interrogantes fundamentales sobre nuestra capacidad colectiva para abordar crisis globales de magnitud sin precedentes.</p>

            <p>Los datos son irrefutables: la temperatura media global ha aumentado aproximadamente 1.1°C desde la era preindustrial, los niveles de dióxido de carbono en la atmósfera han alcanzado concentraciones nunca vistas en los últimos 800,000 años, y fenómenos meteorológicos extremos—desde huracanes devastadores hasta sequías prolongadas—se están volviendo cada vez más frecuentes e intensos. El Panel Intergubernamental sobre Cambio Climático (IPCC) ha advertido reiteradamente que, de no limitar el calentamiento a 1.5°C por encima de los niveles preindustriales, nos enfrentaremos a consecuencias catastróficas e irreversibles.</p>

            <p>No obstante, la traducción de este conocimiento científico en políticas públicas efectivas se ha visto obstaculizada por múltiples factores. En primer lugar, existe una desconexión temporal entre las acciones requeridas ahora y sus beneficios, que solo se materializarán décadas después. Esta dinámica resulta particularmente problemática en democracias donde los ciclos electorales incentivan el cortoplacismo. Los políticos se muestran reacios a implementar medidas costosas que puedan afectar su popularidad inmediata, aunque sean necesarias para la supervivencia a largo plazo.</p>

            <p>Adicionalmente, los poderosos intereses económicos de las industrias de combustibles fósiles han ejercido una influencia desproporcionada en el proceso político. Mediante el cabildeo intensivo, la financiación de campañas políticas y la difusión de desinformación, estos actores han logrado retrasar y diluir significativamente las políticas climáticas. El caso paradigmático es Estados Unidos, donde la polarización política ha transformado el cambio climático de un problema científico en un asunto partidista, con consecuencias nefastas para la formulación de políticas basadas en evidencia.</p>

            <p>La dimensión de justicia climática añade otra capa de complejidad. Los países desarrollados, responsables históricos de la mayoría de las emisiones acumuladas, son paradójicamente los menos vulnerables a los impactos del cambio climático, mientras que las naciones más pobres, que han contribuido mínimamente al problema, sufrirán las consecuencias más severas. Esta inequidad fundamental dificulta alcanzar acuerdos internacionales vinculantes.</p>

            <p>A pesar de estos obstáculos formidables, existen razones para un optimismo cauteloso. El Acuerdo de París, aunque imperfecto, representa un reconocimiento global de la necesidad de acción colectiva. La transición energética hacia fuentes renovables se está acelerando, impulsada tanto por avances tecnológicos como por la creciente competitividad económica de estas alternativas. Movimientos sociales liderados por jóvenes, como el inspirado por Greta Thunberg, han logrado colocar el tema climático en el centro del debate público.</p>

            <p>Sin embargo, el tiempo se agota. La ventana de oportunidad para evitar las consecuencias más catastróficas del cambio climático se está cerrando rápidamente. Se requiere no solo innovación tecnológica, sino también una transformación profunda de nuestros sistemas económicos, políticos y sociales. El verdadero desafío no es técnico ni científico, sino fundamentalmente político: ¿tenemos la voluntad colectiva para actuar a la escala y velocidad necesarias?</p>`,
            vocabulary: [
                { word: 'acuciantes', meaning: 'pressing, urgent' },
                { word: 'antropogénicas', meaning: 'anthropogenic (human-caused)' },
                { word: 'tibia', meaning: 'lukewarm, tepid' },
                { word: 'irrefutables', meaning: 'irrefutable, undeniable' },
                { word: 'reiteradamente', meaning: 'repeatedly, reiteratively' },
                { word: 'cortoplacismo', meaning: 'short-termism' },
                { word: 'reacios', meaning: 'reluctant, unwilling' },
                { word: 'cabildeo', meaning: 'lobbying' },
                { word: 'paradigmático', meaning: 'paradigmatic, exemplary' },
                { word: 'nefastas', meaning: 'disastrous, harmful' },
                { word: 'vinculantes', meaning: 'binding (legally)' },
                { word: 'formidables', meaning: 'formidable, daunting' }
            ],
            questions: [
                {
                    question: '¿Cuál es la principal contradicción que plantea el texto?',
                    options: [
                        'Entre ciencia y religión',
                        'Entre el consenso científico y la respuesta política',
                        'Entre países ricos y pobres',
                        'Entre jóvenes y ancianos'
                    ],
                    answer: 'Entre el consenso científico y la respuesta política'
                },
                {
                    question: 'Según el IPCC, ¿cuál es el límite de calentamiento que no debemos superar?',
                    options: ['0.5°C', '1.0°C', '1.5°C', '2.0°C'],
                    answer: '1.5°C'
                },
                {
                    question: '¿Por qué es difícil para los políticos implementar políticas climáticas según el texto?',
                    options: [
                        'No tienen dinero',
                        'Los ciclos electorales incentivan el cortoplacismo',
                        'No entienden la ciencia',
                        'Las leyes no lo permiten'
                    ],
                    answer: 'Los ciclos electorales incentivan el cortoplacismo'
                },
                {
                    question: 'La "dimensión de justicia climática" se refiere a:',
                    options: [
                        'Que todos contribuyen igual al problema',
                        'Que los países desarrollados sufren más',
                        'La inequidad entre quienes causaron el problema y quienes sufren las consecuencias',
                        'Que no hay solución posible'
                    ],
                    answer: 'La inequidad entre quienes causaron el problema y quienes sufren las consecuencias'
                },
                {
                    question: 'El tono general del texto es:',
                    options: [
                        'Completamente pesimista',
                        'Excesivamente optimista',
                        'Preocupado pero con optimismo cauteloso',
                        'Neutral e indiferente'
                    ],
                    answer: 'Preocupado pero con optimismo cauteloso'
                }
            ]
        }
    ],
    C2: [
        {
            title: 'La Naturaleza Efímera de la Memoria: Reflexiones Filosóficas',
            meta: 'Level: C2 | Theme: Philosophy & Psychology | Words: ~550',
            text: `<p>La memoria, ese repositorio nebuloso de experiencias pretéritas, constituye simultáneamente el fundamento de nuestra identidad y una de las facultades cognitivas más enigmáticas y falibles del ser humano. Lejos de funcionar como un dispositivo de grabación fiel que registra y almacena con precisión fotográfica los acontecimientos de nuestra vida, la memoria opera mediante procesos de reconstrucción dinámica, constantemente reelaborando y reinterpretando el pasado a través del prisma del presente.</p>

            <p>Esta naturaleza reconstructiva de la memoria ha sido corroborada extensamente por la investigación neurocientífica contemporánea. Los trabajos pioneros de Elizabeth Loftus sobre los "falsos recuerdos" han demostrado de manera concluyente que la memoria humana es extraordinariamente maleable y susceptible a la sugestión. En experimentos cuidadosamente controlados, los sujetos han llegado a "recordar" vívidamente eventos que jamás ocurrieron, o a modificar sustancialmente detalles de experiencias reales tras ser expuestos a información engañosa. Estas investigaciones no solo tienen implicaciones profundas para el sistema de justicia criminal—donde el testimonio ocular se ha considerado tradicionalmente como prueba de peso—sino que también nos obligan a reconsiderar nociones fundamentales sobre la fiabilidad del conocimiento basado en la experiencia personal.</p>

            <p>Desde una perspectiva fenomenológica, la temporalidad inherente a la existencia humana implica que nuestro ser está inexorablemente arraigado en un presente fugaz que continuamente se desliza hacia el pasado. Como articuló magistralmente Heidegger, la Dasein (el "ser-ahí") existe como un "ser-hacia-la-muerte", proyectándose constantemente hacia el futuro mientras arrastra consigo el peso de su facticidad histórica. La memoria, en este sentido, no es meramente un archivo de hechos pasados, sino el medio a través del cual el presente se constituye significativamente y el futuro se vislumbra como posibilidad.</p>

            <p>Jorge Luis Borges, en su magistral cuento "Funes el memorioso", explora las paradojas inherentes a una memoria perfecta. Ireneo Funes, tras un accidente, adquiere la capacidad de recordar absolutamente todo con una precisión sobrehumana. Sin embargo, lejos de constituir una bendición, esta memoria total resulta ser una maldición abrumadora. Funes se ve paralizado por el peso de los detalles infinitos, incapaz de abstraer, categorizar o pensar de manera general. La parábola de Borges sugiere una verdad contraintuitiva: el olvido, lejos de ser un defecto lamentable de nuestra maquinaria cognitiva, resulta ser una característica adaptativa esencial. La capacidad de olvidar—o más precisamente, de filtrar selectivamente qué recordar—es lo que hace posible el pensamiento abstracto, la formación de conceptos generales y, en última instancia, la funcionalidad cognitiva básica.</p>

            <p>El filósofo francés Paul Ricoeur, en su monumental obra "La memoria, la historia, el olvido", profundiza en las dimensiones éticas y políticas de la memoria colectiva. Ricoeur distingue entre diferentes modalidades del olvido: desde el olvido pasivo, producto del mero paso del tiempo, hasta formas activas de supresión mnémica que pueden servir tanto propósitos terapéuticos (como en el caso del trauma) como ideológicos (en la manipulación histórica). Esta reflexión adquiere particular relevancia en contextos post-conflicto, donde sociedades deben navegar el dilema entre la necesidad de recordar las atrocidades pasadas—para la justicia y la prevención—y la necesidad de olvidar para posibilitar la reconciliación y la construcción de un futuro compartido.</p>

            <p>En la era digital contemporánea, hemos externalizado crecientemente nuestra memoria a dispositivos tecnológicos, generando lo que algunos teóricos denominan "memoria transactiva". Ya no necesitamos recordar números telefónicos, direcciones o fechas importantes; podemos simplemente consultar nuestros smartphones. Esta externalización plantea interrogantes fascinantes: ¿está atrofiándose nuestra capacidad mnémica natural debido a esta dependencia tecnológica? ¿O estamos simplemente liberando recursos cognitivos para tipos más elevados de pensamiento? El filósofo Andy Clark argumenta que los artefactos tecnológicos funcionan como extensiones genuinas de nuestra mente, constituyendo parte integral de nuestro aparato cognitivo. Desde esta perspectiva, la distinción entre memoria "interna" y "externa" se vuelve cada vez más difusa y quizás menos relevante.</p>

            <p>La reflexión sobre la memoria nos conduce inevitablemente a cuestionar la solidez misma de nuestra identidad personal. Si, como sugiere el filósofo John Locke, la continuidad psicológica a través de la memoria constituye el criterio de la identidad personal, entonces la naturaleza reconstructiva y falible de la memoria implica que nuestro "yo" es una construcción narrativa en constante revisión. No somos tanto archivistas fieles de nuestra propia historia como narradores creativos, constantemente reescribiendo el pasado en función de las necesidades del presente y las aspiraciones del futuro.</p>

            <p>Quizás, en última instancia, debemos abrazar la paradoja esencial de la memoria humana: su precisión imperfecta no es un bug sino una feature, no un defecto a lamentar sino una característica que permite la adaptabilidad, la resiliencia y la creatividad humanas. Es precisamente en los intersticios entre recuerdo y olvido, entre fidelidad e invención, donde reside la esencia de lo que significa ser humano.</p>`,
            vocabulary: [
                { word: 'pretéritas', meaning: 'past, bygone' },
                { word: 'nebuloso', meaning: 'nebulous, hazy' },
                { word: 'falibles', meaning: 'fallible, prone to error' },
                { word: 'maleable', meaning: 'malleable, easily influenced' },
                { word: 'inexorablemente', meaning: 'inexorably, relentlessly' },
                { word: 'facticidad', meaning: 'facticity (philosophical term for givenness)' },
                { word: 'vislumbra', meaning: 'glimpses, envisions' },
                { word: 'contraintuitiva', meaning: 'counterintuitive' },
                { word: 'mnémica', meaning: 'mnemonic, related to memory' },
                { word: 'atrofiándose', meaning: 'atrophying, weakening' },
                { word: 'difusa', meaning: 'diffuse, blurred' },
                { word: 'intersticios', meaning: 'interstices, gaps' }
            ],
            questions: [
                {
                    question: 'Según el texto, la memoria funciona principalmente mediante:',
                    options: [
                        'Grabación fotográfica precisa',
                        'Procesos de reconstrucción dinámica',
                        'Almacenamiento digital',
                        'Repetición mecánica'
                    ],
                    answer: 'Procesos de reconstrucción dinámica'
                },
                {
                    question: 'Los experimentos de Elizabeth Loftus demostraron que:',
                    options: [
                        'La memoria es perfecta',
                        'Solo los niños tienen falsos recuerdos',
                        'La memoria es maleable y susceptible a la sugestión',
                        'El testimonio ocular es siempre confiable'
                    ],
                    answer: 'La memoria es maleable y susceptible a la sugestión'
                },
                {
                    question: 'En el cuento de Borges "Funes el memorioso", la memoria perfecta resulta ser:',
                    options: [
                        'Una gran ventaja',
                        'Una maldición paralizante',
                        'Imposible de lograr',
                        'Un don divino'
                    ],
                    answer: 'Una maldición paralizante'
                },
                {
                    question: 'Según el texto, el olvido es:',
                    options: [
                        'Siempre negativo',
                        'Un defecto que debe eliminarse',
                        'Una característica adaptativa esencial',
                        'Imposible de evitar'
                    ],
                    answer: 'Una característica adaptativa esencial'
                },
                {
                    question: 'La "memoria transactiva" se refiere a:',
                    options: [
                        'Memoria comercial',
                        'Memoria compartida entre personas',
                        'Memoria externalizada en dispositivos tecnológicos',
                        'Memoria temporal'
                    ],
                    answer: 'Memoria externalizada en dispositivos tecnológicos'
                },
                {
                    question: 'El texto concluye que la imperfección de la memoria:',
                    options: [
                        'Debe ser corregida con tecnología',
                        'Es una característica que permite adaptabilidad y creatividad',
                        'Hace imposible la identidad personal',
                        'Puede eliminarse con entrenamiento'
                    ],
                    answer: 'Es una característica que permite adaptabilidad y creatividad'
                }
            ]
        }
    ]
};

// ==================== LOCAL STORAGE MANAGEMENT ====================

function saveProgress() {
    const progress = {
        completedUnits: Array.from(document.querySelectorAll('.unit-card.completed')).map(card => parseInt(card.dataset.unitId)),
        exerciseScores: JSON.parse(localStorage.getItem('exerciseScores') || '{}'),
        lastUpdated: new Date().toISOString()
    };
    localStorage.setItem('spanishProgress', JSON.stringify(progress));
}

function loadProgress() {
    const saved = localStorage.getItem('spanishProgress');
    if (saved) {
        return JSON.parse(saved);
    }
    return { completedUnits: [], exerciseScores: {} };
}

function markUnitComplete(unitId) {
    const progress = loadProgress();
    if (!progress.completedUnits.includes(unitId)) {
        progress.completedUnits.push(unitId);
        localStorage.setItem('spanishProgress', JSON.stringify(progress));
    }
}

function saveExerciseScore(unitId, score, total) {
    const scores = JSON.parse(localStorage.getItem('exerciseScores') || '{}');
    if (!scores[unitId]) {
        scores[unitId] = [];
    }
    scores[unitId].push({ score, total, date: new Date().toISOString() });
    localStorage.setItem('exerciseScores', JSON.stringify(scores));
}

// ==================== NAVIGATION ====================

function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });

    // Show selected section
    document.getElementById(sectionId).classList.add('active');

    // Update nav buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    // Load content based on section
    if (sectionId === 'units') {
        loadUnits();
    } else if (sectionId === 'exercises') {
        loadExerciseSelector();
    } else if (sectionId === 'reading') {
        loadReadings();
    } else if (sectionId === 'vocabulary') {
        loadVocabularySelector();
    } else if (sectionId === 'progress') {
        updateProgressDisplay();
    }
}

// ==================== UNITS SECTION ====================

function loadSemester(semester) {
    showSection('units');
    const startUnit = (semester - 1) * 15 + 1;
    const endUnit = semester * 15;

    // Filter units by semester
    const semesterUnits = units.filter(u => u.id >= startUnit && u.id <= endUnit);
    displayUnits(semesterUnits);
}

function filterUnits(level) {
    // Update active filter button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    // Filter and display units
    const filtered = level === 'all' ? units : units.filter(u => u.level === level);
    displayUnits(filtered);
}

function displayUnits(unitsToShow) {
    const container = document.getElementById('unitsList');
    const progress = loadProgress();

    container.innerHTML = unitsToShow.map(unit => `
        <div class="unit-card ${progress.completedUnits.includes(unit.id) ? 'completed' : ''}"
             data-unit-id="${unit.id}"
             onclick="showUnitDetail(${unit.id})">
            <div class="unit-level">${unit.level}</div>
            <div class="unit-title">Unit ${unit.id}: ${unit.title}</div>
            <div class="unit-description">${unit.description}</div>
        </div>
    `).join('');
}

function loadUnits() {
    displayUnits(units);
}

function showUnitDetail(unitId) {
    const unit = units.find(u => u.id === unitId);
    const modal = document.getElementById('unitModal');
    const detail = document.getElementById('unitDetail');

    // Check if lesson content exists
    const lesson = lessonsContent[unitId];

    if (lesson) {
        // Display full lesson content
        let sectionsHTML = lesson.sections.map(section => `
            <div class="lesson-section">
                <h3>${section.heading}</h3>
                ${section.content}
            </div>
        `).join('');

        detail.innerHTML = `
            <h2>${lesson.title}</h2>
            <p class="unit-level">${lesson.level} Level</p>

            ${sectionsHTML}

            <div style="margin-top: 40px; padding-top: 20px; border-top: 2px solid #dee2e6;">
                <button class="submit-btn" onclick="goToExercises(${unitId})">📝 Practice with Exercises</button>
                <button class="submit-btn" style="margin-left: 10px; background: #6c757d;" onclick="closeUnitModal()">Close</button>
            </div>
        `;
    } else {
        // Display placeholder if lesson content not yet available
        detail.innerHTML = `
            <h2>Unit ${unit.id}: ${unit.title}</h2>
            <p class="unit-level">${unit.level} Level</p>
            <p><strong>Description:</strong> ${unit.description}</p>

            <div class="info-box" style="background: #fff3cd; border-left: 5px solid #ffc107; padding: 20px; margin: 20px 0;">
                <h3>📚 Lesson Content Coming Soon!</h3>
                <p>The full teaching materials for this unit are being prepared. Currently available:</p>
                <ul>
                    <li>✅ Units 1, 2, and 3 have complete lesson content</li>
                    <li>✅ All units have exercises available</li>
                    <li>✅ Reading passages available for all levels</li>
                </ul>
                <p>You can still practice with exercises for this unit!</p>
            </div>

            <h3>What You'll Learn</h3>
            <p>${unit.description}</p>

            <div style="margin-top: 30px;">
                <button class="submit-btn" onclick="goToExercises(${unitId})">📝 Start Exercises</button>
                <button class="submit-btn" style="margin-left: 10px; background: #6c757d;" onclick="closeUnitModal()">Close</button>
            </div>
        `;
    }

    modal.classList.add('show');
}

function closeUnitModal() {
    document.getElementById('unitModal').classList.remove('show');
}

function goToExercises(unitId) {
    closeUnitModal();
    showSection('exercises');
    document.getElementById('exerciseUnit').value = unitId;
    loadExercises();
}

function viewUnit(unitId) {
    showSection('units');
    // Small delay to ensure section is shown before opening modal
    setTimeout(() => openUnitDetail(unitId), 100);
}

// ==================== EXERCISES SECTION ====================

function loadExerciseSelector() {
    const select = document.getElementById('exerciseUnit');
    select.innerHTML = '<option value="">Choose a unit...</option>' +
        units.map(u => `<option value="${u.id}">Unit ${u.id}: ${u.title}</option>`).join('');
}

function loadExercises() {
    const unitId = parseInt(document.getElementById('exerciseUnit').value);
    const container = document.getElementById('exerciseContent');

    if (!unitId) {
        container.innerHTML = '<p style="color: #666; padding: 20px;">Please select a unit to see exercises.</p>';
        return;
    }

    const unitExercises = exercisesData[unitId];

    if (!unitExercises) {
        container.innerHTML = `
            <div style="background: #fff3cd; padding: 20px; border-radius: 8px; border-left: 5px solid #ffc107; margin-bottom: 20px;">
                <h3>📝 Practice Exercises for Unit ${unitId}</h3>
                <p><strong>Sample exercises are available for Units 1-3.</strong> You can use these as templates to create your own practice exercises.</p>
                <p>For this unit, you can practice by:</p>
                <ul>
                    <li>✍️ Writing your own sentences using the vocabulary from the lesson</li>
                    <li>🗣️ Speaking practice: Read the lesson content aloud</li>
                    <li>📖 Review the lesson content in the Units section</li>
                    <li>🎯 Create flashcards from the vocabulary tables</li>
                    <li>💬 Practice with a language partner using the lesson topics</li>
                </ul>
            </div>

            <div style="background: #e7f3ff; padding: 20px; border-radius: 8px; border-left: 5px solid #2196F3;">
                <h3>💡 Study Tips for Unit ${unitId}</h3>
                <p><strong>Active Learning Strategies:</strong></p>
                <ol>
                    <li><strong>Review the lesson:</strong> Go back to Unit ${unitId} and read through all sections carefully</li>
                    <li><strong>Take notes:</strong> Write down key vocabulary and grammar points</li>
                    <li><strong>Practice writing:</strong> Create 5-10 sentences using new vocabulary</li>
                    <li><strong>Use the accent helper:</strong> Practice typing Spanish with the backtick shortcuts (e.g., a\` → á)</li>
                    <li><strong>Self-test:</strong> Cover the English translations and test yourself</li>
                </ol>
                <button class="submit-btn" onclick="viewUnit(${unitId})" style="margin-top: 15px;">📖 View Unit ${unitId} Lesson</button>
            </div>
        `;
        return;
    }

    container.innerHTML = `<h2>${unitExercises.title}</h2>`;

    unitExercises.exercises.forEach((exercise, exIdx) => {
        const exerciseId = `ex-${unitId}-${exIdx}`;
        container.innerHTML += renderExercise(exercise, exerciseId, unitId);
    });
}

function renderExercise(exercise, exerciseId, unitId) {
    if (exercise.type === 'fillBlank') {
        return `
            <div class="exercise" id="${exerciseId}">
                <h3>${exercise.title}</h3>
                ${exercise.questions.map((q, qIdx) => `
                    <div class="question">
                        <div class="question-text">${qIdx + 1}. ${q.question}</div>
                        <input type="text"
                               id="${exerciseId}-q${qIdx}"
                               data-answer="${q.answer}"
                               ${q.alt ? `data-alt="${q.alt}"` : ''}
                               data-case="${q.caseSensitive || false}"
                               placeholder="Type your answer here...">
                        <div id="${exerciseId}-q${qIdx}-feedback" class="feedback" style="display: none;"></div>
                    </div>
                `).join('')}
                <button class="submit-btn" onclick="checkFillBlank('${exerciseId}', ${unitId})">Check Answers</button>
                <div id="${exerciseId}-score" style="display: none;"></div>
            </div>
        `;
    } else if (exercise.type === 'multipleChoice') {
        return `
            <div class="exercise" id="${exerciseId}">
                <h3>${exercise.title}</h3>
                ${exercise.questions.map((q, qIdx) => `
                    <div class="question">
                        <div class="question-text">${qIdx + 1}. ${q.question}</div>
                        ${q.options.map((opt, optIdx) => `
                            <label class="radio-option">
                                <input type="radio"
                                       name="${exerciseId}-q${qIdx}"
                                       value="${opt}"
                                       data-answer="${q.answer}">
                                ${opt}
                            </label>
                        `).join('')}
                        <div id="${exerciseId}-q${qIdx}-feedback" class="feedback" style="display: none;"></div>
                    </div>
                `).join('')}
                <button class="submit-btn" onclick="checkMultipleChoice('${exerciseId}', ${unitId})">Check Answers</button>
                <div id="${exerciseId}-score" style="display: none;"></div>
            </div>
        `;
    }
}

function checkFillBlank(exerciseId, unitId) {
    const exercise = document.getElementById(exerciseId);
    const inputs = exercise.querySelectorAll('input[type="text"]');
    let correct = 0;
    let total = inputs.length;

    inputs.forEach(input => {
        const userAnswer = input.value.trim();
        const correctAnswer = input.dataset.answer;
        const altAnswer = input.dataset.alt;
        const caseSensitive = input.dataset.case === 'true';
        const feedbackDiv = document.getElementById(input.id + '-feedback');

        const normalizedUser = caseSensitive ? userAnswer : userAnswer.toLowerCase();
        const normalizedCorrect = caseSensitive ? correctAnswer : correctAnswer.toLowerCase();
        const normalizedAlt = altAnswer ? (caseSensitive ? altAnswer : altAnswer.toLowerCase()) : null;

        const isCorrect = normalizedUser === normalizedCorrect ||
                         (normalizedAlt && normalizedUser === normalizedAlt);

        if (isCorrect) {
            correct++;
            feedbackDiv.className = 'feedback correct';
            feedbackDiv.textContent = '✓ Correct!';
            feedbackDiv.style.display = 'block';
        } else {
            feedbackDiv.className = 'feedback incorrect';
            feedbackDiv.textContent = `✗ Incorrect. The correct answer is: ${correctAnswer}`;
            feedbackDiv.style.display = 'block';
        }
    });

    const percentage = Math.round((correct / total) * 100);
    const scoreDiv = document.getElementById(exerciseId + '-score');
    scoreDiv.className = 'score-display';
    scoreDiv.innerHTML = `Score: ${correct}/${total} (${percentage}%)`;
    scoreDiv.style.display = 'block';

    saveExerciseScore(unitId, correct, total);

    if (percentage >= 80) {
        markUnitComplete(unitId);
        scoreDiv.innerHTML += '<br>🎉 Great job! Unit marked as complete!';
    }

    updateProgressBar();
}

function checkMultipleChoice(exerciseId, unitId) {
    const exercise = document.getElementById(exerciseId);
    const questions = exercise.querySelectorAll('.question');
    let correct = 0;
    let total = questions.length;

    questions.forEach((question, qIdx) => {
        const selected = question.querySelector('input[type="radio"]:checked');
        const feedbackDiv = document.getElementById(`${exerciseId}-q${qIdx}-feedback`);

        if (!selected) {
            feedbackDiv.className = 'feedback incorrect';
            feedbackDiv.textContent = '✗ Please select an answer';
            feedbackDiv.style.display = 'block';
            return;
        }

        const userAnswer = selected.value;
        const correctAnswer = selected.dataset.answer;

        if (userAnswer === correctAnswer) {
            correct++;
            feedbackDiv.className = 'feedback correct';
            feedbackDiv.textContent = '✓ Correct!';
            feedbackDiv.style.display = 'block';
        } else {
            feedbackDiv.className = 'feedback incorrect';
            feedbackDiv.textContent = `✗ Incorrect. The correct answer is: ${correctAnswer}`;
            feedbackDiv.style.display = 'block';
        }
    });

    const percentage = Math.round((correct / total) * 100);
    const scoreDiv = document.getElementById(exerciseId + '-score');
    scoreDiv.className = 'score-display';
    scoreDiv.innerHTML = `Score: ${correct}/${total} (${percentage}%)`;
    scoreDiv.style.display = 'block';

    saveExerciseScore(unitId, correct, total);

    if (percentage >= 80) {
        markUnitComplete(unitId);
        scoreDiv.innerHTML += '<br>🎉 Excellent work! Unit marked as complete!';
    }

    updateProgressBar();
}

// ==================== READING SECTION ====================

function loadReadings() {
    const level = document.getElementById('readingLevel').value;
    const container = document.getElementById('readingContent');

    const readings = readingData[level] || [];

    if (readings.length === 0) {
        container.innerHTML = '<p style="color: #666; padding: 20px;">No readings available for this level yet. Try A1, A2, B1, B2, C1, or C2.</p>';
        return;
    }

    container.innerHTML = readings.map((reading, idx) => renderReading(reading, `${level}-${idx}`)).join('');
}

function renderReading(reading, readingId) {
    return `
        <div class="reading-passage">
            <h2 class="reading-title">${reading.title}</h2>
            <div class="reading-meta">${reading.meta}</div>

            <div class="reading-text">${reading.text}</div>

            <div class="vocabulary-help">
                <h4>📚 Vocabulary Help</h4>
                ${reading.vocabulary.map(v => `
                    <div class="vocab-item">
                        <span class="vocab-word">${v.word}</span> = ${v.meaning}
                    </div>
                `).join('')}
            </div>

            <div class="comprehension-questions">
                <h3>Comprehension Questions</h3>
                ${reading.questions.map((q, qIdx) => `
                    <div class="question">
                        <div class="question-text">${qIdx + 1}. ${q.question}</div>
                        ${q.options.map((opt, optIdx) => `
                            <label class="radio-option">
                                <input type="radio"
                                       name="${readingId}-q${qIdx}"
                                       value="${opt}"
                                       data-answer="${q.answer}">
                                ${opt}
                            </label>
                        `).join('')}
                        <div id="${readingId}-q${qIdx}-feedback" class="feedback" style="display: none;"></div>
                    </div>
                `).join('')}
                <button class="submit-btn" onclick="checkReading('${readingId}')">Check Answers</button>
                <div id="${readingId}-score" style="display: none;"></div>
            </div>
        </div>
    `;
}

function checkReading(readingId) {
    const passage = document.querySelector(`#readingContent .reading-passage`);
    const questions = passage.querySelectorAll('.comprehension-questions .question');
    let correct = 0;
    let total = questions.length;

    questions.forEach((question, qIdx) => {
        const selected = question.querySelector('input[type="radio"]:checked');
        const feedbackDiv = document.getElementById(`${readingId}-q${qIdx}-feedback`);

        if (!selected) {
            feedbackDiv.className = 'feedback incorrect';
            feedbackDiv.textContent = '✗ Please select an answer';
            feedbackDiv.style.display = 'block';
            return;
        }

        const userAnswer = selected.value;
        const correctAnswer = selected.dataset.answer;

        if (userAnswer === correctAnswer) {
            correct++;
            feedbackDiv.className = 'feedback correct';
            feedbackDiv.textContent = '✓ Correct!';
            feedbackDiv.style.display = 'block';
        } else {
            feedbackDiv.className = 'feedback incorrect';
            feedbackDiv.textContent = `✗ Incorrect. The correct answer is: ${correctAnswer}`;
            feedbackDiv.style.display = 'block';
        }
    });

    const percentage = Math.round((correct / total) * 100);
    const scoreDiv = document.getElementById(readingId + '-score');
    scoreDiv.className = 'score-display';
    scoreDiv.innerHTML = `Reading Comprehension Score: ${correct}/${total} (${percentage}%)`;
    scoreDiv.style.display = 'block';
}

// ==================== VOCABULARY SECTION ====================

function loadVocabularySelector() {
    const select = document.getElementById('vocabUnit');
    select.innerHTML = '<option value="">Choose a unit...</option>' +
        units.map(u => `<option value="${u.id}">Unit ${u.id}: ${u.title}</option>`).join('');
}

function loadVocabulary() {
    const unitId = parseInt(document.getElementById('vocabUnit').value);
    const container = document.getElementById('vocabularyContent');

    if (!unitId) {
        container.innerHTML = '<p style="color: #666; padding: 20px;">Please select a unit to see vocabulary.</p>';
        return;
    }

    // Sample vocabulary data (would be expanded)
    const sampleVocab = {
        1: [
            { category: 'Alphabet Letters', words: [
                { spanish: 'a', ipa: '/a/', english: 'letter A' },
                { spanish: 'be', ipa: '/be/', english: 'letter B' },
                { spanish: 'ce', ipa: '/se/ or /θe/', english: 'letter C' }
            ]},
            { category: 'Common Words', words: [
                { spanish: 'hola', ipa: '/ˈo.la/', english: 'hello' },
                { spanish: 'adiós', ipa: '/a.ˈðjos/', english: 'goodbye' },
                { spanish: 'gracias', ipa: '/ˈgɾa.sjas/', english: 'thank you' }
            ]}
        ],
        2: [
            { category: 'Subject Pronouns', words: [
                { spanish: 'yo', ipa: '/ʝo/', english: 'I' },
                { spanish: 'tú', ipa: '/tu/', english: 'you (informal)' },
                { spanish: 'él', ipa: '/el/', english: 'he' },
                { spanish: 'ella', ipa: '/ˈe.ʝa/', english: 'she' },
                { spanish: 'nosotros', ipa: '/no.ˈso.tɾos/', english: 'we (masculine)' }
            ]},
            { category: 'Verb Ser (to be)', words: [
                { spanish: 'soy', ipa: '/soi̯/', english: 'I am' },
                { spanish: 'eres', ipa: '/ˈe.ɾes/', english: 'you are' },
                { spanish: 'es', ipa: '/es/', english: 'he/she/you(formal) is/are' },
                { spanish: 'somos', ipa: '/ˈso.mos/', english: 'we are' },
                { spanish: 'son', ipa: '/son/', english: 'they/you(plural) are' }
            ]}
        ]
    };

    const vocab = sampleVocab[unitId];

    if (!vocab) {
        container.innerHTML = `
            <div style="background: #fff3cd; padding: 20px; border-radius: 8px; border-left: 5px solid #ffc107;">
                <h3>Vocabulary List Coming Soon!</h3>
                <p>The vocabulary list for this unit is being prepared. Please check back later.</p>
                <p>Available units: 1, 2</p>
            </div>
        `;
        return;
    }

    container.innerHTML = vocab.map(cat => `
        <div class="vocab-category">
            <h3>${cat.category}</h3>
            <table class="vocab-table">
                <thead>
                    <tr>
                        <th>Spanish</th>
                        <th>IPA</th>
                        <th>English</th>
                    </tr>
                </thead>
                <tbody>
                    ${cat.words.map(w => `
                        <tr>
                            <td><strong>${w.spanish}</strong></td>
                            <td class="ipa">${w.ipa}</td>
                            <td>${w.english}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `).join('');
}

// ==================== PROGRESS TRACKING ====================

function updateProgressBar() {
    const progress = loadProgress();
    const percentage = (progress.completedUnits.length / 90) * 100;

    document.getElementById('overallProgress').style.width = percentage + '%';
    document.getElementById('progressPercent').textContent = Math.round(percentage) + '%';
}

function updateProgressDisplay() {
    const progress = loadProgress();
    const scores = JSON.parse(localStorage.getItem('exerciseScores') || '{}');

    // Update stats
    document.getElementById('unitsCompleted').textContent = `${progress.completedUnits.length}/90`;

    // Calculate total exercises done
    const totalExercises = Object.values(scores).reduce((sum, arr) => sum + arr.length, 0);
    document.getElementById('exercisesDone').textContent = totalExercises;

    // Calculate average score
    let totalScore = 0;
    let totalQuestions = 0;
    Object.values(scores).forEach(unitScores => {
        unitScores.forEach(s => {
            totalScore += s.score;
            totalQuestions += s.total;
        });
    });
    const avgScore = totalQuestions > 0 ? Math.round((totalScore / totalQuestions) * 100) : 0;
    document.getElementById('avgScore').textContent = avgScore + '%';

    // Study time (placeholder - would need actual tracking)
    document.getElementById('studyTime').textContent = Math.round(totalExercises * 0.5) + 'h';

    // Update level progress bars
    const levels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
    levels.forEach((level, idx) => {
        const startUnit = idx * 15 + 1;
        const endUnit = (idx + 1) * 15;
        const completed = progress.completedUnits.filter(u => u >= startUnit && u <= endUnit).length;
        const percentage = (completed / 15) * 100;

        document.getElementById('progress' + level).style.width = percentage + '%';
        document.getElementById('percent' + level).textContent = Math.round(percentage) + '%';
    });
}

function resetProgress() {
    if (confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
        localStorage.removeItem('spanishProgress');
        localStorage.removeItem('exerciseScores');
        alert('Progress has been reset.');
        updateProgressDisplay();
        updateProgressBar();
        location.reload();
    }
}

// ==================== SPANISH ACCENT HELPER ====================

let lastFocusedInput = null;

// Mapping for backtick accent shortcuts
const accentMap = {
    'a`': 'á',
    'e`': 'é',
    'i`': 'í',
    'o`': 'ó',
    'u`': 'ú',
    'A`': 'Á',
    'E`': 'É',
    'I`': 'Í',
    'O`': 'Ó',
    'U`': 'Ú',
    'n`': 'ñ',
    'N`': 'Ñ',
    'u``': 'ü',
    'U``': 'Ü',
    '?`': '¿',
    '!`': '¡'
};

// Track the last focused input field
document.addEventListener('focusin', function(e) {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
        lastFocusedInput = e.target;
    }
});

// Auto-replace backtick combinations with Spanish characters
document.addEventListener('input', function(e) {
    const input = e.target;
    if (input.tagName !== 'INPUT' && input.tagName !== 'TEXTAREA') return;

    const value = input.value;
    const cursorPos = input.selectionStart;

    // Check for double backtick patterns first (u``, U``)
    for (let pattern in accentMap) {
        if (pattern.length === 3 && value.endsWith(pattern)) {
            const newValue = value.slice(0, -3) + accentMap[pattern];
            input.value = newValue;
            input.selectionStart = input.selectionEnd = cursorPos - 2; // Move cursor back
            return;
        }
    }

    // Check for single backtick patterns
    for (let pattern in accentMap) {
        if (pattern.length === 2 && value.endsWith(pattern)) {
            const newValue = value.slice(0, -2) + accentMap[pattern];
            input.value = newValue;
            input.selectionStart = input.selectionEnd = cursorPos - 1; // Move cursor back
            return;
        }
    }
});

function toggleAccentHelper() {
    const panel = document.getElementById('accentPanel');
    if (panel.style.display === 'none') {
        panel.style.display = 'block';
    } else {
        panel.style.display = 'none';
    }
}

function insertChar(char) {
    // Get the currently focused input, or the last focused one
    const input = document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA'
                  ? document.activeElement
                  : lastFocusedInput;

    if (!input) {
        alert('Please click in a text field first, then click the character to insert.');
        return;
    }

    // Insert character at cursor position
    const startPos = input.selectionStart;
    const endPos = input.selectionEnd;
    const textBefore = input.value.substring(0, startPos);
    const textAfter = input.value.substring(endPos);

    input.value = textBefore + char + textAfter;

    // Move cursor after inserted character
    input.selectionStart = input.selectionEnd = startPos + char.length;

    // Refocus the input
    input.focus();
}

// Close accent panel when clicking outside
document.addEventListener('click', function(e) {
    const accentHelper = document.getElementById('accentHelper');
    if (accentHelper && !accentHelper.contains(e.target)) {
        document.getElementById('accentPanel').style.display = 'none';
    }
});

// ==================== INITIALIZATION ====================

document.addEventListener('DOMContentLoaded', function() {
    // Initialize progress bar
    updateProgressBar();

    // Load home page content
    loadUnits();
});
