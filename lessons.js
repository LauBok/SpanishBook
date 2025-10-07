// Teaching Content for Each Unit

const lessonsContent = {
    1: {
        title: 'Unit 1: The Spanish Alphabet and Sounds',
        level: 'A1',
        sections: [
            {
                heading: 'Learning Objectives',
                content: `
                    <ul>
                        <li>Master the Spanish alphabet and letter names</li>
                        <li>Recognize and produce Spanish sounds with IPA notation</li>
                        <li>Practice pronunciation of each sound</li>
                        <li>Learn basic spelling strategies</li>
                    </ul>
                `
            },
            {
                heading: 'The Spanish Alphabet',
                content: `
                    <p>Spanish has <strong>27 letters</strong>. The letter <strong>ñ</strong> is unique to Spanish.</p>

                    <table class="lesson-table">
                        <thead>
                            <tr>
                                <th>Letter</th>
                                <th>Name</th>
                                <th>IPA</th>
                                <th>Example</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr><td>A</td><td>a</td><td>/a/</td><td>agua (water)</td></tr>
                            <tr><td>B</td><td>be</td><td>/be/</td><td>bueno (good)</td></tr>
                            <tr><td>C</td><td>ce</td><td>/se/ or /θe/</td><td>casa (house), cero (zero)</td></tr>
                            <tr><td>D</td><td>de</td><td>/de/</td><td>día (day)</td></tr>
                            <tr><td>E</td><td>e</td><td>/e/</td><td>elefante (elephant)</td></tr>
                            <tr><td>F</td><td>efe</td><td>/ˈe.fe/</td><td>fácil (easy)</td></tr>
                            <tr><td>G</td><td>ge</td><td>/xe/</td><td>gato (cat), gente (people)</td></tr>
                            <tr><td>H</td><td>hache</td><td>/ˈa.tʃe/</td><td>hola (hello) - silent!</td></tr>
                            <tr><td>I</td><td>i</td><td>/i/</td><td>iglesia (church)</td></tr>
                            <tr><td>J</td><td>jota</td><td>/ˈxo.ta/</td><td>jamón (ham)</td></tr>
                            <tr><td>K</td><td>ka</td><td>/ka/</td><td>kilo (kilo)</td></tr>
                            <tr><td>L</td><td>ele</td><td>/ˈe.le/</td><td>libro (book)</td></tr>
                            <tr><td>M</td><td>eme</td><td>/ˈe.me/</td><td>madre (mother)</td></tr>
                            <tr><td>N</td><td>ene</td><td>/ˈe.ne/</td><td>noche (night)</td></tr>
                            <tr><td>Ñ</td><td>eñe</td><td>/ˈe.ɲe/</td><td>niño (boy)</td></tr>
                            <tr><td>O</td><td>o</td><td>/o/</td><td>oso (bear)</td></tr>
                            <tr><td>P</td><td>pe</td><td>/pe/</td><td>padre (father)</td></tr>
                            <tr><td>Q</td><td>cu</td><td>/ku/</td><td>queso (cheese)</td></tr>
                            <tr><td>R</td><td>ere</td><td>/ˈe.ɾe/</td><td>pero (but)</td></tr>
                            <tr><td>S</td><td>ese</td><td>/ˈe.se/</td><td>sol (sun)</td></tr>
                            <tr><td>T</td><td>te</td><td>/te/</td><td>tarde (afternoon)</td></tr>
                            <tr><td>U</td><td>u</td><td>/u/</td><td>uno (one)</td></tr>
                            <tr><td>V</td><td>uve</td><td>/ˈu.βe/</td><td>vaca (cow)</td></tr>
                            <tr><td>W</td><td>uve doble</td><td>/ˈu.βe ˈdo.βle/</td><td>web</td></tr>
                            <tr><td>X</td><td>equis</td><td>/ˈe.kis/</td><td>examen (exam)</td></tr>
                            <tr><td>Y</td><td>i griega/ye</td><td>/i ˈgɾje.ga/ /ʝe/</td><td>yo (I)</td></tr>
                            <tr><td>Z</td><td>zeta</td><td>/ˈse.ta/ or /ˈθe.ta/</td><td>zapato (shoe)</td></tr>
                        </tbody>
                    </table>
                `
            },
            {
                heading: 'Vowels',
                content: `
                    <p>Spanish has <strong>5 pure vowel sounds</strong> - they never change pronunciation:</p>

                    <table class="lesson-table">
                        <thead>
                            <tr>
                                <th>Letter</th>
                                <th>IPA</th>
                                <th>Sound Like</th>
                                <th>Example</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr><td><strong>a</strong></td><td>/a/</td><td>"a" in "father"</td><td>casa /ˈka.sa/</td></tr>
                            <tr><td><strong>e</strong></td><td>/e/</td><td>"e" in "they" (no glide)</td><td>mesa /ˈme.sa/</td></tr>
                            <tr><td><strong>i</strong></td><td>/i/</td><td>"ee" in "see"</td><td>sí /si/</td></tr>
                            <tr><td><strong>o</strong></td><td>/o/</td><td>"o" in "go" (no glide)</td><td>solo /ˈso.lo/</td></tr>
                            <tr><td><strong>u</strong></td><td>/u/</td><td>"oo" in "food"</td><td>tú /tu/</td></tr>
                        </tbody>
                    </table>

                    <div class="info-box">
                        <strong>Key Point:</strong> Spanish vowels are <strong>short and crisp</strong>. English vowels often glide, but Spanish vowels remain pure.
                    </div>
                `
            },
            {
                heading: 'Important Consonants',
                content: `
                    <h4>Special Sounds to Master:</h4>

                    <ul class="sound-list">
                        <li><strong>H</strong> is always <strong>silent</strong>: hola /ˈo.la/, hotel /o.ˈtel/</li>
                        <li><strong>J</strong> = /x/ like Scottish "loch": jamón /xa.ˈmon/, joven /ˈxo.βen/</li>
                        <li><strong>Ñ</strong> = /ɲ/ like "ny" in "canyon": niño /ˈni.ɲo/, mañana /ma.ˈɲa.na/</li>
                        <li><strong>LL</strong> = /ʝ/ like "y" in "yes": llama /ˈʝa.ma/, llamar /ʝa.ˈmaɾ/</li>
                        <li><strong>R</strong> = /ɾ/ single tap: pero /ˈpe.ɾo/, caro /ˈka.ɾo/</li>
                        <li><strong>RR</strong> = /r/ rolled/trilled: perro /ˈpe.ro/, carro /ˈka.ro/</li>
                        <li><strong>B and V</strong> are pronounced the same way!</li>
                    </ul>

                    <h4>Letter Combinations:</h4>
                    <table class="lesson-table">
                        <thead>
                            <tr>
                                <th>Combination</th>
                                <th>Sound</th>
                                <th>Example</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr><td><strong>ch</strong></td><td>/tʃ/ like "church"</td><td>chocolate /tʃo.ko.ˈla.te/</td></tr>
                            <tr><td><strong>qu</strong></td><td>/k/ (before e, i)</td><td>quiero /ˈkje.ɾo/</td></tr>
                            <tr><td><strong>gu</strong></td><td>/g/ (before e, i)</td><td>guitarra /gi.ˈta.ra/</td></tr>
                            <tr><td><strong>gü</strong></td><td>/gw/ (before e, i)</td><td>pingüino /pin.ˈgwi.no/</td></tr>
                        </tbody>
                    </table>
                `
            },
            {
                heading: 'Stress Rules',
                content: `
                    <h4>Where to Put the Emphasis:</h4>

                    <ol>
                        <li><strong>Words ending in vowel, -n, or -s:</strong> stress second-to-last syllable
                            <ul>
                                <li><strong>ca-sa</strong> (CA-sa) - house</li>
                                <li><strong>ha-blan</strong> (HA-blan) - they speak</li>
                                <li><strong>li-bros</strong> (LI-bros) - books</li>
                            </ul>
                        </li>
                        <li><strong>Words ending in other consonants:</strong> stress last syllable
                            <ul>
                                <li><strong>co-mer</strong> (co-MER) - to eat</li>
                                <li><strong>ciu-dad</strong> (ciu-DAD) - city</li>
                                <li><strong>re-loj</strong> (re-LOJ) - watch/clock</li>
                            </ul>
                        </li>
                        <li><strong>Written accents (´) override these rules:</strong>
                            <ul>
                                <li><strong>ca-fé</strong> (ca-FÉ) - coffee</li>
                                <li><strong>mú-si-ca</strong> (MÚ-si-ca) - music</li>
                                <li><strong>ja-món</strong> (ja-MÓN) - ham</li>
                            </ul>
                        </li>
                    </ol>
                `
            },
            {
                heading: 'Practice Words',
                content: `
                    <h4>Easy Words:</h4>
                    <ul>
                        <li><strong>hola</strong> /ˈo.la/ - hello</li>
                        <li><strong>adiós</strong> /a.ˈðjos/ - goodbye</li>
                        <li><strong>sí</strong> /si/ - yes</li>
                        <li><strong>no</strong> /no/ - no</li>
                        <li><strong>gracias</strong> /ˈgɾa.sjas/ - thank you</li>
                    </ul>

                    <h4>Medium Words:</h4>
                    <ul>
                        <li><strong>español</strong> /es.pa.ˈɲol/ - Spanish</li>
                        <li><strong>México</strong> /ˈme.xi.ko/ - Mexico</li>
                        <li><strong>señor</strong> /se.ˈɲoɾ/ - mister/sir</li>
                        <li><strong>mañana</strong> /ma.ˈɲa.na/ - tomorrow/morning</li>
                        <li><strong>niño</strong> /ˈni.ɲo/ - boy</li>
                    </ul>
                `
            },
            {
                heading: 'Cultural Note',
                content: `
                    <div class="cultural-note">
                        <h4>Regional Pronunciations</h4>
                        <p><strong>Spain (most regions):</strong> C (before e, i) and Z = /θ/ (like "th" in "think")</p>
                        <p><strong>Latin America:</strong> C (before e, i), Z, and S all = /s/</p>
                        <p>Example: <em>zapato</em> = /θa.ˈpa.to/ (Spain) vs. /sa.ˈpa.to/ (Latin America)</p>
                    </div>
                `
            }
        ]
    },
    2: {
        title: 'Unit 2: Subject Pronouns and Ser',
        level: 'A1',
        sections: [
            {
                heading: 'Learning Objectives',
                content: `
                    <ul>
                        <li>Master all subject pronouns</li>
                        <li>Conjugate and use the verb "ser"</li>
                        <li>Understand formal vs. informal address</li>
                        <li>Express identity, origin, and characteristics</li>
                    </ul>
                `
            },
            {
                heading: 'Subject Pronouns',
                content: `
                    <p>Subject pronouns tell us who is doing the action. In Spanish, they're often optional because the verb ending shows who's doing the action.</p>

                    <table class="lesson-table">
                        <thead>
                            <tr>
                                <th>Spanish</th>
                                <th>IPA</th>
                                <th>English</th>
                                <th>Usage</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr><td><strong>yo</strong></td><td>/ʝo/</td><td>I</td><td>First person singular</td></tr>
                            <tr><td><strong>tú</strong></td><td>/tu/</td><td>you</td><td>Informal singular</td></tr>
                            <tr><td><strong>usted (Ud.)</strong></td><td>/us.ˈteð/</td><td>you</td><td>Formal singular</td></tr>
                            <tr><td><strong>él</strong></td><td>/el/</td><td>he</td><td>Third person masculine</td></tr>
                            <tr><td><strong>ella</strong></td><td>/ˈe.ʝa/</td><td>she</td><td>Third person feminine</td></tr>
                            <tr><td><strong>nosotros/as</strong></td><td>/no.ˈso.tɾos/</td><td>we</td><td>First person plural</td></tr>
                            <tr><td><strong>vosotros/as</strong></td><td>/bo.ˈso.tɾos/</td><td>you all</td><td>Informal plural (Spain)</td></tr>
                            <tr><td><strong>ustedes (Uds.)</strong></td><td>/us.ˈte.ðes/</td><td>you all</td><td>Formal plural / all contexts (Latin America)</td></tr>
                            <tr><td><strong>ellos/as</strong></td><td>/ˈe.ʝos/</td><td>they</td><td>Third person plural</td></tr>
                        </tbody>
                    </table>

                    <div class="info-box">
                        <strong>Tú vs. Usted:</strong><br>
                        • <strong>Tú</strong>: Friends, family, children, peers<br>
                        • <strong>Usted</strong>: Strangers, elders, bosses, formal situations<br>
                        • When in doubt, use <em>usted</em>!
                    </div>
                `
            },
            {
                heading: 'The Verb SER (to be)',
                content: `
                    <p><strong>Ser</strong> is used for:</p>
                    <ul>
                        <li><strong>Identity:</strong> Soy estudiante. (I am a student.)</li>
                        <li><strong>Origin:</strong> Soy de México. (I'm from Mexico.)</li>
                        <li><strong>Characteristics:</strong> Es alto. (He is tall.)</li>
                        <li><strong>Profession:</strong> Es médico. (He is a doctor.)</li>
                        <li><strong>Time/Date:</strong> Son las tres. (It's three o'clock.)</li>
                    </ul>

                    <h4>Conjugation of Ser (Present Tense)</h4>
                    <table class="lesson-table">
                        <thead>
                            <tr>
                                <th>Pronoun</th>
                                <th>Conjugation</th>
                                <th>IPA</th>
                                <th>Example</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr><td>yo</td><td><strong>soy</strong></td><td>/soi̯/</td><td>Yo soy María.</td></tr>
                            <tr><td>tú</td><td><strong>eres</strong></td><td>/ˈe.ɾes/</td><td>Tú eres inteligente.</td></tr>
                            <tr><td>usted/él/ella</td><td><strong>es</strong></td><td>/es/</td><td>Él es alto.</td></tr>
                            <tr><td>nosotros/as</td><td><strong>somos</strong></td><td>/ˈso.mos/</td><td>Nosotros somos estudiantes.</td></tr>
                            <tr><td>vosotros/as</td><td><strong>sois</strong></td><td>/soi̯s/</td><td>Vosotros sois de España.</td></tr>
                            <tr><td>ustedes/ellos/ellas</td><td><strong>son</strong></td><td>/son/</td><td>Ellos son hermanos.</td></tr>
                        </tbody>
                    </table>

                    <div class="warning-box">
                        ⚠️ <strong>Ser is HIGHLY IRREGULAR</strong> - you must memorize these forms!
                    </div>
                `
            },
            {
                heading: 'Nationalities',
                content: `
                    <p>Nationalities are adjectives that must agree in gender and number. They are <strong>NOT capitalized</strong> in Spanish.</p>

                    <table class="lesson-table">
                        <thead>
                            <tr>
                                <th>Country</th>
                                <th>Masculine</th>
                                <th>Feminine</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr><td>España</td><td>español</td><td>española</td></tr>
                            <tr><td>México</td><td>mexicano</td><td>mexicana</td></tr>
                            <tr><td>Estados Unidos</td><td colspan="2">estadounidense</td></tr>
                            <tr><td>Francia</td><td>francés</td><td>francesa</td></tr>
                            <tr><td>Alemania</td><td>alemán</td><td>alemana</td></tr>
                            <tr><td>Italia</td><td>italiano</td><td>italiana</td></tr>
                            <tr><td>China</td><td>chino</td><td>china</td></tr>
                            <tr><td>Japón</td><td>japonés</td><td>japonesa</td></tr>
                            <tr><td>Canadá</td><td colspan="2">canadiense</td></tr>
                        </tbody>
                    </table>

                    <h4>Patterns:</h4>
                    <ul>
                        <li><strong>-o/-a:</strong> mexicano/mexicana, italiano/italiana</li>
                        <li><strong>-és/-esa:</strong> francés/francesa, inglés/inglesa</li>
                        <li><strong>-ense</strong> (invariable): canadiense, estadounidense</li>
                    </ul>
                `
            },
            {
                heading: 'Examples',
                content: `
                    <h4>Identity:</h4>
                    <ul>
                        <li><strong>Soy Juan.</strong> /soi̯ xwan/ = I am Juan.</li>
                        <li><strong>Ella es estudiante.</strong> = She is a student.</li>
                        <li><strong>Somos profesores.</strong> = We are teachers.</li>
                    </ul>

                    <h4>Origin:</h4>
                    <ul>
                        <li><strong>Soy de México.</strong> = I'm from Mexico.</li>
                        <li><strong>¿De dónde eres?</strong> = Where are you from?</li>
                        <li><strong>Ellos son de España.</strong> = They're from Spain.</li>
                    </ul>

                    <h4>Characteristics:</h4>
                    <ul>
                        <li><strong>Mi hermano es alto.</strong> = My brother is tall.</li>
                        <li><strong>Ustedes son inteligentes.</strong> = You all are intelligent.</li>
                        <li><strong>La profesora es simpática.</strong> = The teacher is nice.</li>
                    </ul>

                    <h4>Professions:</h4>
                    <ul>
                        <li><strong>Soy médico.</strong> = I am a doctor. (Note: no article!)</li>
                        <li><strong>¿Eres estudiante?</strong> = Are you a student?</li>
                    </ul>
                `
            },
            {
                heading: 'Cultural Note',
                content: `
                    <div class="cultural-note">
                        <h4>Formal vs. Informal Address</h4>

                        <p><strong>Use TÚ with:</strong></p>
                        <ul>
                            <li>Family members</li>
                            <li>Friends and peers</li>
                            <li>Children and teenagers</li>
                            <li>After someone says "tutéame" (use tú with me)</li>
                        </ul>

                        <p><strong>Use USTED with:</strong></p>
                        <ul>
                            <li>Strangers (especially older people)</li>
                            <li>Bosses and authority figures</li>
                            <li>Professional contexts</li>
                            <li>When showing respect</li>
                        </ul>

                        <p><strong>Regional Variations:</strong></p>
                        <ul>
                            <li><strong>Colombia:</strong> Very formal culture; usted even with family sometimes</li>
                            <li><strong>Argentina/Uruguay:</strong> Use "vos" instead of "tú"</li>
                            <li><strong>Spain:</strong> Stronger formal/informal distinction</li>
                        </ul>
                    </div>
                `
            },
            {
                heading: 'Sample Dialogues',
                content: `
                    <h4>Formal Meeting:</h4>
                    <div class="dialogue-box">
                        <p><strong>Sr. García:</strong> Buenos días. Soy el señor García. ¿Cómo se llama usted?</p>
                        <p><strong>Ana:</strong> Mucho gusto. Me llamo Ana López. Soy profesora.</p>
                        <p><strong>Sr. García:</strong> Encantado. ¿De dónde es usted?</p>
                        <p><strong>Ana:</strong> Soy de Colombia, de Bogotá.</p>
                    </div>

                    <h4>Informal Meeting:</h4>
                    <div class="dialogue-box">
                        <p><strong>Carlos:</strong> ¡Hola! Soy Carlos. ¿Cómo te llamas?</p>
                        <p><strong>María:</strong> Hola, Carlos. Me llamo María. Soy estudiante.</p>
                        <p><strong>Carlos:</strong> ¿De dónde eres?</p>
                        <p><strong>María:</strong> Soy de México. ¿Y tú?</p>
                        <p><strong>Carlos:</strong> Yo soy de España, de Madrid.</p>
                    </div>
                `
            }
        ]
    },
    3: {
        title: 'Unit 3: Greetings and Introductions',
        level: 'A1',
        sections: [
            {
                heading: 'Learning Objectives',
                content: `
                    <ul>
                        <li>Greet people appropriately in different contexts</li>
                        <li>Introduce yourself and others</li>
                        <li>Use time-appropriate greetings</li>
                        <li>Say goodbye in various ways</li>
                    </ul>
                `
            },
            {
                heading: 'Greetings (Los Saludos)',
                content: `
                    <table class="lesson-table">
                        <thead>
                            <tr>
                                <th>Spanish</th>
                                <th>IPA</th>
                                <th>English</th>
                                <th>When to Use</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr><td><strong>Hola</strong></td><td>/ˈo.la/</td><td>Hello</td><td>Any time</td></tr>
                            <tr><td><strong>Buenos días</strong></td><td>/ˈbwe.nos ˈdi.as/</td><td>Good morning</td><td>Until noon</td></tr>
                            <tr><td><strong>Buenas tardes</strong></td><td>/ˈbwe.nas ˈtaɾ.ðes/</td><td>Good afternoon</td><td>Noon to sunset (~8 PM)</td></tr>
                            <tr><td><strong>Buenas noches</strong></td><td>/ˈbwe.nas ˈno.tʃes/</td><td>Good evening/night</td><td>After dark</td></tr>
                            <tr><td><strong>¿Qué tal?</strong></td><td>/ke tal/</td><td>How's it going?</td><td>Informal</td></tr>
                            <tr><td><strong>¿Cómo estás?</strong></td><td>/ˈko.mo es.ˈtas/</td><td>How are you?</td><td>Informal</td></tr>
                            <tr><td><strong>¿Cómo está usted?</strong></td><td>/ˈko.mo es.ˈta us.ˈteð/</td><td>How are you?</td><td>Formal</td></tr>
                        </tbody>
                    </table>
                `
            },
            {
                heading: 'Responses',
                content: `
                    <table class="lesson-table">
                        <thead>
                            <tr>
                                <th>Spanish</th>
                                <th>IPA</th>
                                <th>English</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr><td><strong>Bien, gracias</strong></td><td>/bjen ˈgɾa.sjas/</td><td>Good, thanks</td></tr>
                            <tr><td><strong>Muy bien</strong></td><td>/mui̯ bjen/</td><td>Very well</td></tr>
                            <tr><td><strong>Fenomenal</strong></td><td>/fe.no.me.ˈnal/</td><td>Great/Phenomenal</td></tr>
                            <tr><td><strong>Regular</strong></td><td>/re.gu.ˈlaɾ/</td><td>So-so</td></tr>
                            <tr><td><strong>Más o menos</strong></td><td>/mas o ˈme.nos/</td><td>So-so</td></tr>
                            <tr><td><strong>Mal</strong></td><td>/mal/</td><td>Bad</td></tr>
                            <tr><td><strong>¿Y tú?</strong></td><td>/i tu/</td><td>And you? (informal)</td></tr>
                            <tr><td><strong>¿Y usted?</strong></td><td>/i us.ˈteð/</td><td>And you? (formal)</td></tr>
                        </tbody>
                    </table>
                `
            },
            {
                heading: 'Introductions',
                content: `
                    <h4>Introducing Yourself:</h4>
                    <ul>
                        <li><strong>Me llamo...</strong> /me ˈʝa.mo/ = My name is... (I call myself...)</li>
                        <li><strong>Soy...</strong> /soi̯/ = I am...</li>
                        <li><strong>Mi nombre es...</strong> /mi ˈnom.bɾe es/ = My name is...</li>
                    </ul>

                    <h4>Asking Someone's Name:</h4>
                    <ul>
                        <li><strong>¿Cómo te llamas?</strong> = What's your name? (informal)</li>
                        <li><strong>¿Cómo se llama usted?</strong> = What's your name? (formal)</li>
                    </ul>

                    <h4>Nice to Meet You:</h4>
                    <ul>
                        <li><strong>Mucho gusto</strong> /ˈmu.tʃo ˈgus.to/ = Nice to meet you</li>
                        <li><strong>Encantado/a</strong> /en.kan.ˈta.ðo/ = Pleased to meet you (m/f)</li>
                        <li><strong>El gusto es mío</strong> = The pleasure is mine</li>
                        <li><strong>Igualmente</strong> /i.gwal.ˈmen.te/ = Likewise</li>
                    </ul>

                    <h4>Introducing Others:</h4>
                    <ul>
                        <li><strong>Este/Esta es...</strong> = This is... (m/f)</li>
                        <li><strong>Te presento a...</strong> = I introduce you to... (informal)</li>
                        <li><strong>Le presento a...</strong> = I introduce you to... (formal)</li>
                    </ul>
                `
            },
            {
                heading: 'Farewells (Las Despedidas)',
                content: `
                    <table class="lesson-table">
                        <thead>
                            <tr>
                                <th>Spanish</th>
                                <th>IPA</th>
                                <th>English</th>
                                <th>Context</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr><td><strong>Adiós</strong></td><td>/a.ˈðjos/</td><td>Goodbye</td><td>Definitive</td></tr>
                            <tr><td><strong>Hasta luego</strong></td><td>/ˈas.ta ˈlwe.go/</td><td>See you later</td><td>Same day</td></tr>
                            <tr><td><strong>Hasta mañana</strong></td><td>/ˈas.ta ma.ˈɲa.na/</td><td>See you tomorrow</td><td>Next day</td></tr>
                            <tr><td><strong>Hasta pronto</strong></td><td>/ˈas.ta ˈpɾon.to/</td><td>See you soon</td><td>Soon</td></tr>
                            <tr><td><strong>Nos vemos</strong></td><td>/nos ˈbe.mos/</td><td>We'll see each other</td><td>Informal</td></tr>
                            <tr><td><strong>Chao/Chau</strong></td><td>/tʃao/</td><td>Bye</td><td>Informal</td></tr>
                        </tbody>
                    </table>
                `
            },
            {
                heading: 'Cultural Note',
                content: `
                    <div class="cultural-note">
                        <h4>Greeting Customs in Spanish-Speaking Countries</h4>

                        <p><strong>Physical Contact:</strong></p>
                        <ul>
                            <li><strong>Spain:</strong> Kiss on both cheeks (right, then left) for friends and family</li>
                            <li><strong>Latin America:</strong> Usually one kiss on the right cheek (varies by country)</li>
                            <li><strong>Men:</strong> Handshake or hug (abrazo) among friends</li>
                            <li><strong>Professional:</strong> Handshake is standard</li>
                        </ul>

                        <p><strong>Time-Based Greetings:</strong></p>
                        <ul>
                            <li><strong>Buenos días:</strong> Until approximately 2 PM</li>
                            <li><strong>Buenas tardes:</strong> 2 PM until sunset (8-9 PM)</li>
                            <li><strong>Buenas noches:</strong> After sunset</li>
                        </ul>
                    </div>
                `
            }
        ]
    }
};
