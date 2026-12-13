/* =========================================================
   THE QUANTUM ODYSSEY — 14-STATION REFINED STORY & CUES
   Shared by index.html (projector) and presenter.html (2nd screen)
   ========================================================= */
window.QUANTUM_STATIONS = [
  {
    id: 0,
    num: '01',
    short: 'The Question',
    telemetry: 'CRYOGENIC CORE · 15 mK',
    accent: '#E8B86D',
    particleColor: '#F5D08A',
    layout: 'cover',
    chord: [130.81, 196.0, 261.63, 329.63],
    kicker: 'STATION 01 · PROLOGUE',
    title: 'THOUSANDS OF YEARS<br>SOLVED IN <em>MINUTES</em>?',
    lead: 'Some scientific problems are so complex that classical supercomputers would need millennia to crack them. <strong>Quantum Computing</strong> rewrites the rules of how information itself is processed.',
    demoAction: null,
    cues: [
      { tag: 'HOOK', text: 'ابدأ بسؤال مباشر للجمهور ببطء: «هل يمكن لكمبيوتر يحل مشكلة تحتاج آلاف السنين في دقائق؟»' },
      { tag: 'PAUSE 2s', text: '«تخيلوا مشكلة علمية معقدة لدرجة إن الكمبيوتر العادي يحتاج وقت غير عملي تمامًا لحلها… ماذا لو ظهر نوع جديد من الكمبيوتر بيتعامل مع المشكلات بطريقة مختلفة تمامًا؟»' },
      { tag: 'DELIVER', text: '«هنا ظهرت الحوسبة الكمومية (Quantum Computing) — والنهارده هنطير في رحلة داخلها لنعرف كيف تغيّر مستقبل الطب والذكاء الاصطناعي والأمن السيبراني.»' }
    ]
  },
  {
    id: 1,
    num: '02',
    short: 'Atomic Realm',
    telemetry: 'SUBATOMIC SCALE · 10⁻¹⁰ m',
    accent: '#60A5FA',
    particleColor: '#93C5FD',
    layout: 'left',
    chord: [146.83, 220.0, 293.66],
    kicker: 'STATION 02 · WHAT IS IT?',
    title: 'HARNESSING THE <em>ATOMIC</em> UNIVERSE',
    lead: 'A quantum computer is not just a faster classical PC — it operates on the laws of quantum physics governing atoms and electrons.',
    beats: [
      { tag: 'PHYSICS', copy: '<strong>Quantum Mechanics</strong> replaces classical electrical switches with subatomic quantum states.' },
      { tag: 'QUBITS', copy: '<strong>Quantum Bits</strong> unlock interference, superposition, and entanglement unavailable to silicon chips.' },
      { tag: 'PARADIGM', copy: '<strong>Different, Not Just Faster</strong> — engineered for problems classical computers cannot efficiently scale.' }
    ],
    cues: [
      { tag: 'DEFINE', text: '«ببساطة، الكمبيوتر الكمومي بيستخدم قوانين الفيزياء اللي بتحكم العالم الصغير جدًا: الذرات والإلكترونات.»' },
      { tag: 'KEY POINT', text: '«الكمبيوتر العادي بيعتمد على أصفار وواحدات، أما الكمومي فبيستخدم وحدات اسمها Qubits ليها خصائص فريدة هنشوفها عمليًا دلوقتي.»' },
      { tag: 'EMPHASIS', text: '«المهم نفهم إنه مش مجرد كمبيوتر عادي أسرع — لكنه طريقة مختلفة تمامًا لمعالجة المعلومات.»' }
    ]
  },
  {
    id: 2,
    num: '03',
    short: 'Bit vs Qubit',
    telemetry: 'BLOCH SPHERE · |ψ⟩ = α|0⟩ + β|1⟩',
    accent: '#E8B86D',
    particleColor: '#7DD3FC',
    layout: 'left',
    chord: [164.81, 246.94, 329.63],
    kicker: 'STATION 03 · INFORMATION REDEFINED',
    title: 'CLASSICAL <em>BIT</em> VS. QUANTUM <em>QUBIT</em>',
    lead: 'Every image, video, and app today is built from classical bits — fixed strictly to 0 or 1. A Qubit inhabits an entire 3D sphere of quantum states.',
    equation: '|ψ⟩ = α|0⟩ + β|1⟩     (|α|² + |β|² = 1)',
    beats: [
      { tag: 'BIT', copy: '<strong>Binary Switch</strong> — strictly 0 (Off) or 1 (On), unbeatable for everyday tasks.' },
      { tag: 'QUBIT', copy: '<strong>Quantum State</strong> — exists in a mathematical combination (Superposition) of |0⟩ and |1⟩.' },
      { tag: 'TRUTH', copy: '<strong>Complementary Power</strong> — classical PCs remain far better for browsing, media, and daily apps.' }
    ],
    demoAction: { id: 'flipBit', label: 'Flip Classical Bit / Tilt Qubit' },
    cues: [
      { tag: 'COMPARE', text: '«الكمبيوتر التقليدي بيعتمد على الـ Bit: يا صفر يا واحد زي مفتاح النور — أي صورة أو فيديو بتتحول لملايين الأصفار والواحدات.»' },
      { tag: 'EQUATION', text: '«أما الـ Qubit فبيكون في حالة تراكب كمومي (Superposition) بتوصفها المعادلة اللي قدامكم؛ مش مطلوب نحفظ رموزها، المهم نعرف إن الـ Qubit ليه قدرات غير موجودة في الـ Bit.»' },
      { tag: 'BALANCE', text: '«خلي بالكم: الكمبيوتر العادي لسه أفضل في الاستخدامات اليومية، والكمومي مخصص لمشكلات نوعية معقدة.»' }
    ]
  },
  {
    id: 3,
    num: '04',
    short: 'Superposition',
    telemetry: 'STATE · SPINNING SUPERPOSITION',
    accent: '#F5D08A',
    particleColor: '#FDE68A',
    layout: 'left',
    chord: [174.61, 261.63, 349.23],
    kicker: 'STATION 04 · PROPERTY I',
    title: '<em>SUPERPOSITION</em> — THE SPINNING COIN',
    lead: 'Imagine a golden coin spinning rapidly in mid-air: until you catch and observe it, it embodies both possibilities simultaneously.',
    beats: [
      { tag: 'BEFORE', copy: '<strong>Multiple Possibilities</strong> — an unmeasured Qubit exists in a fluid quantum blend of 0 and 1.' },
      { tag: 'COLLAPSE', copy: '<strong>Measurement</strong> immediately collapses the Qubit into a single definite outcome: 0 or 1.' },
      { tag: 'IMPACT', copy: '<strong>Exponential State Space</strong> — <em>n</em> Qubits represent 2ⁿ combined amplitudes at once.' }
    ],
    demoAction: { id: 'measureCoin', label: 'Measure Qubit (Collapse Coin)' },
    cues: [
      { tag: 'ANALOGY', text: '«أول خاصية هي Superposition. تخيلوا العملة الذهبية اللي بتلف قدامكم في الهواء: طول ما هي بتلف بنقدر نتخيل وجود الاحتمالين معًا.»' },
      { tag: 'LIVE DEMO', text: 'اضغط [Measure Qubit] قدام الجمهور! «أول ما نقيس الـ Qubit — الحالة بتنهار فورًا لنتيجة واحدة فقط: إما 0 أو 1! جربها تاني لتوريهم الطبيعة الاحتمالية.»' }
    ]
  },
  {
    id: 4,
    num: '05',
    short: 'Entanglement',
    telemetry: 'BELL PAIR · CORRELATED LINK',
    accent: '#38BDF8',
    particleColor: '#7DD3FC',
    layout: 'left',
    chord: [196.0, 293.66, 392.0],
    kicker: 'STATION 05 · PROPERTY II',
    title: '<em>ENTANGLEMENT</em> — QUANTUM CONNECTION',
    lead: 'Two entangled particles share a single unified quantum state — even when separated across vast distances.',
    beats: [
      { tag: 'LINKED', copy: '<strong>Instant Correlation</strong> — measuring Particle A immediately determines the measurement outcome of Particle B.' },
      { tag: 'POWER', copy: '<strong>Algorithmic Engine</strong> — unlocks quantum circuits, teleportation protocols, and error correction.' },
      { tag: 'REALITY', copy: '<strong>No FTL Messaging</strong> — entanglement reveals correlation, not faster-than-light communication.' }
    ],
    demoAction: { id: 'measureEntangle', label: 'Measure Particle A (Watch B)' },
    cues: [
      { tag: 'EXPLAIN', text: '«تاني خاصية هي التشابك الكمومي (Entanglement): جسيمين بينهم رابط كمومي قوي جدًا حتى لو اتباعدوا عن بعض.»' },
      { tag: 'LIVE DEMO', text: 'اضغط [Measure Particle A]: «لما نقيس الجسيم الأول، نتيجة الجسيم التاني بترتبط بيه فورًا بشكل مذهل!»' },
      { tag: 'SCIENCE FACT', text: '«لكن معلومة علمية مهمة: التشابك مش معناه إننا نقدر نبعت رسائل أسرع من سرعة الضوء.»' }
    ]
  },
  {
    id: 5,
    num: '06',
    short: 'Interference',
    telemetry: 'WAVE PHASE · CONSTRUCTIVE',
    accent: '#38B2AC',
    particleColor: '#5EEAD4',
    layout: 'left',
    chord: [174.61, 261.63, 392.0],
    kicker: 'STATION 06 · PROPERTY III',
    title: 'QUANTUM <em>INTERFERENCE</em>',
    lead: 'Like ripples colliding across water, quantum probability waves can reinforce each other — or erase each other completely.',
    beats: [
      { tag: 'AMPLIFY', copy: '<strong>Constructive Interference</strong> — aligned waves stack up, boosting the probability of the right answer.' },
      { tag: 'CANCEL', copy: '<strong>Destructive Interference</strong> — opposing waves cancel out, wiping away wrong answers.' },
      { tag: 'DESIGN', copy: '<strong>How Algorithms Win</strong> — quantum algorithms sculpt wave phases so correct solutions dominate.' }
    ],
    demoAction: { id: 'toggleInterference', label: 'Switch: Destructive Cancellation' },
    cues: [
      { tag: 'ANALOGY', text: '«تالت خاصية هي التداخل الكمومي (Quantum Interference) — زي موجتين في المياه قدامكم.»' },
      { tag: 'LIVE DEMO', text: '«لو الموجتين متوافقتين بيقوّوا بعض (Constructive) لرفع احتمال الإجابة الصح — واضغط الزر لتريهم التعاكس (Destructive) اللي بيمسح الإجابات الغلط!»' }
    ]
  },
  {
    id: 6,
    num: '07',
    short: 'How It Works',
    telemetry: 'CIRCUIT · H → CNOT → MEASURE',
    accent: '#E8B86D',
    particleColor: '#60A5FA',
    layout: 'left',
    chord: [220.0, 329.63, 440.0],
    kicker: 'STATION 07 · THE PIPELINE',
    title: 'INSIDE A <em>QUANTUM CIRCUIT</em>',
    lead: 'Quantum processors work hand-in-hand with classical computers across four tightly orchestrated stages.',
    beats: [
      { tag: '01 PREPARE', copy: '<strong>Initialize Qubits</strong> into clean quantum states to encode the problem.' },
      { tag: '02 GATES', copy: '<strong>Quantum Circuit</strong> applies precise gates (Hadamard, CNOT) to entangle and interfere states.' },
      { tag: '03 MEASURE', copy: '<strong>Repeated Shots</strong> collapse outputs into 0s & 1s, sampled thousands of times for statistical precision.' },
      { tag: '04 HYBRID', copy: '<strong>Classical Control</strong> orchestrates the cryostat and decodes the final probability distribution.' }
    ],
    demoAction: { id: 'runCircuit', label: 'Fire Pulse Through 3D Circuit' },
    cues: [
      { tag: 'PIPELINE', text: '«تعالوا نشوف الجهاز بيشتغل إزاي خطوة بخطوة: نبدأ بالـ Qubits، وبعدين نمررها على بوابات كمومية (Quantum Gates) مرتبة في دائرة (Quantum Circuit).»' },
      { tag: 'LIVE DEMO', text: 'اضغط [Fire Pulse]: «شوفوا النبضة وهي بتمر عبر البوابات وتوصل للقياس (Measurement) — وبنكرر التجربة آلاف المرات بمساعدة الكمبيوتر التقليدي لتحليل النتائج.»' }
    ]
  },
  {
    id: 7,
    num: '08',
    short: 'Breakthroughs',
    telemetry: 'SIMULATION · MOLECULAR SCALE',
    accent: '#34D399',
    particleColor: '#6EE7B7',
    layout: 'left',
    chord: [196.0, 293.66, 440.0],
    kicker: 'STATION 08 · REAL-WORLD IMPACT',
    title: 'WHERE QUANTUM <em>CHANGES LIVES</em>',
    lead: 'Because nature itself is quantum, quantum computers are uniquely suited to simulate molecules, materials, and complex optimization.',
    beats: [
      { tag: 'MEDICINE', copy: '<strong>Drug Discovery</strong> — simulating molecular reactions atom-by-atom to accelerate new treatments.' },
      { tag: 'ENERGY', copy: '<strong>Next-Gen Materials</strong> — designing higher-density batteries, catalysts, and clean-energy compounds.' },
      { tag: 'AI & SCIENCE', copy: '<strong>Quantum ML & Physics</strong> — exploring quantum-assisted machine learning and fundamental chemistry.' }
    ],
    quote: '“Most of these applications are still in active research — not yet in everyday commercial deployment.”',
    demoAction: null,
    cues: [
      { tag: 'APPLICATIONS', text: '«نستفيد من التكنولوجيا دي في إيه؟ أولًا: اكتشاف الأدوية بمحاكاة الجزيئات. ثانيًا: مواد جديدة للبطاريات والطاقة. ثالثًا: أبحاث الذكاء الاصطناعي والفيزياء والكيمياء — والتشفير هنشرحه في المحطة الجاية.»' },
      { tag: 'HONESTY', text: '«لكن لازم نكون دقيقين: معظم التطبيقات دي لسه في مراحل البحث والتطوير وموصلتش كلها للاستخدام التجاري الواسع.»' }
    ]
  },
  {
    id: 8,
    num: '09',
    short: 'Cryptography',
    telemetry: 'SECURITY · SHOR vs PQC SHIELD',
    accent: '#F59E0B',
    particleColor: '#60A5FA',
    layout: 'left',
    chord: [146.83, 220.0, 311.13],
    kicker: 'STATION 09 · CYBER SECURITY',
    title: 'CAN IT BREAK EVERY <em>PASSWORD</em>?',
    lead: 'Short answer: <strong>No.</strong> Quantum computing challenges specific legacy encryption — and is already inspiring stronger global defenses.',
    beats: [
      { tag: 'SHOR’S', copy: '<strong>RSA Risk (Theoretical)</strong> — a large, fault-tolerant quantum computer could break RSA public-key encryption.' },
      { tag: 'GROVER’S', copy: '<strong>Search Speedup</strong> — accelerates brute-force search quadratically, mitigated by doubling key sizes.' },
      { tag: 'PQC SHIELD', copy: '<strong>Post-Quantum Cryptography</strong> — new math-based encryption already designed to resist quantum attacks.' }
    ],
    demoAction: { id: 'testCrypto', label: 'Test Shor’s Pulse vs. PQC Shield' },
    cues: [
      { tag: 'QUESTION', text: '«السؤال الأكثر إثارة: هل الكمبيوتر الكمومي هيخترق كل كلمات المرور؟ الإجابة: لا!»' },
      { tag: 'LIVE DEMO', text: 'اضغط [Test Shor’s Pulse]: «خوارزمية Shor تهدد نظريًا تشفير RSA القديم (لاحظوا الحلقة الخارجية)، وخوارزمية Grover بتسرّع البحث — لكن العلماء طوّروا درع التشفير ما بعد الكمومي (Post-Quantum Cryptography) اللي بيصد الهجمات دي!»' }
    ]
  },
  {
    id: 9,
    num: '10',
    short: 'Global Race',
    telemetry: 'FRONTIER HARDWARE · 2024–2025',
    accent: '#E8B86D',
    particleColor: '#F5D08A',
    layout: 'left',
    chord: [164.81, 246.94, 369.99],
    kicker: 'STATION 10 · INDUSTRY LEADERS',
    title: 'THE GLOBAL <em>QUANTUM RACE</em>',
    lead: 'The world’s leading technology labs are pursuing distinct architectures to achieve reliable, large-scale quantum computation.',
    beats: [
      { tag: 'GOOGLE', copy: '<strong>Willow (2024)</strong> — demonstrated a milestone breakthrough in exponential quantum error suppression.' },
      { tag: 'IBM', copy: '<strong>Utility-Scale Processors</strong> — pioneering superconducting quantum chips, cloud access, and modular scaling.' },
      { tag: 'MICROSOFT', copy: '<strong>Majorana 1 (2025)</strong> — advancing Topological Qubits engineered for hardware-level noise protection.' }
    ],
    demoAction: { id: 'cycleChip', label: 'Spotlight Next Processor (Google / IBM / MS)' },
    cues: [
      { tag: 'RACE', text: '«أكبر شركات العالم بتتنافس دلوقتي على تطوير المعالجات الكمومية:»' },
      { tag: 'PLAYERS', text: '«Google أعلنت عن معالج Willow في 2024 وتقدم كبير في تصحيح الأخطاء؛ IBM رائدة في تطوير المعالجات الكمومية وتوسيع قدراتها؛ وMicrosoft أعلنت عن Majorana 1 في 2025 بتقنية Topological Qubits.»' },
      { tag: 'DEMO TIP', text: 'اضغط [Spotlight Next Processor] للتقريب على كل معالج ثلاثي الأبعاد أثناء ذكره.' }
    ]
  },
  {
    id: 10,
    num: '11',
    short: 'Challenges',
    telemetry: 'NOISE HAZARD · THERMAL DRIFT',
    accent: '#F87171',
    particleColor: '#7DD3FC',
    layout: 'left',
    chord: [138.59, 207.65, 293.66],
    kicker: 'STATION 11 · THE ENGINEERING WALL',
    title: 'WHY IT’S NOT ON YOUR <em>DESK</em> YET',
    lead: 'Quantum states are extraordinarily fragile — even a stray vibration or fraction of a degree of heat can destroy a calculation.',
    beats: [
      { tag: 'DECOHERENCE', copy: '<strong>Fragile States</strong> — interaction with the environment rapidly erases quantum superposition.' },
      { tag: 'NOISE & QEC', copy: '<strong>Error Correction</strong> — hardware noise demands massive extra Qubits solely to detect and fix errors.' },
      { tag: '15 mK COLD', copy: '<strong>Extreme Cryogenics & Cost</strong> — superconducting chips run colder than deep space and are costly to build.' }
    ],
    demoAction: { id: 'toggleCryo', label: 'Engage 15 mK Cryo Stabilization' },
    cues: [
      { tag: 'CHALLENGES', text: '«رغم الانبهار، فيه تحديات ضخمة: أولًا الـ Decoherence (فقدان الحالة الكمومية بسبب البيئة)، ثانيًا الضوضاء (Noise) وصعوبة تصحيح الأخطاء (Error Correction).»' },
      { tag: 'LIVE DEMO', text: 'اضغط [Engage 15 mK Cryo Stabilization] لترى كيف تهدأ النواة المهتزة! «وكمان الحاجة لتبريد فائق جدًا وتكلفة تصنيع عالية — وده سبب إننا لسه بنعتمد على الكمبيوتر العادي يوميًا.»' }
    ]
  },
  {
    id: 11,
    num: '12',
    short: 'Hybrid Future',
    telemetry: 'HORIZON · QUANTUM + CLASSICAL + AI',
    accent: '#F2C97D',
    particleColor: '#F5D08A',
    layout: 'left',
    chord: [220.0, 329.63, 493.88],
    kicker: 'STATION 12 · THE HYBRID HORIZON',
    title: 'QUANTUM + CLASSICAL + <em>AI</em>',
    lead: 'The future is not Quantum replacing Classical — it is hybrid cloud supercomputers uniting quantum physics with artificial intelligence.',
    beats: [
      { tag: 'CO-PROCESSOR', copy: '<strong>Hybrid Supercomputing</strong> — classical GPUs handle data & AI while QPUs solve quantum bottlenecks.' },
      { tag: 'NEW SCIENCE', copy: '<strong>Unlocking Complexity</strong> — accelerating breakthroughs in clean energy, medicine, and quantum-safe networks.' },
      { tag: 'REALISTIC', copy: '<strong>Long-Term Journey</strong> — turning these possibilities into reality demands years of research and engineering.' }
    ],
    cues: [
      { tag: 'VISION', text: '«تخيلوا العالم لو وصلت الحواسيب الكمومية لمستوى ناضج: هتتكامل مع الكمبيوتر التقليدي والذكاء الاصطناعي لحل مشكلات الطاقة والأدوية وحماية البيانات.»' },
      { tag: 'GROUNDING', text: '«وكل دي توقعات مستقبلية واعدة لسه محتاجة سنين من البحث والتجارب علشان تتحقق على أرض الواقع.»' }
    ]
  },
  {
    id: 12,
    num: '13',
    short: 'Myths vs Facts',
    telemetry: 'REALITY CHECK · CLEAR SCIENCE',
    accent: '#E8B86D',
    particleColor: '#E8B86D',
    layout: 'clash',
    chord: [164.81, 246.94, 311.13],
    kicker: 'STATION 13 · SETTING THE RECORD STRAIGHT',
    title: '<em>MYTHS</em> VS. REALITY',
    myths: [
      { t: '✕ Faster at Everything', d: 'False — everyday apps, video, and browsing run far better on classical CPUs & GPUs.' },
      { t: '✕ Solves Any Problem in Seconds', d: 'False — speedups apply only to specific mathematical structures with quantum algorithms.' },
      { t: '✕ Hacks Every Password Instantly', d: 'False — today’s devices cannot break RSA, and Post-Quantum Cryptography already counters it.' },
      { t: '✕ Replaces Classical Computers', d: 'False — classical machines control quantum hardware and remain essential forever.' }
    ],
    facts: [
      { t: '✓ Specialized Scientific Power', d: 'Shines at simulating quantum molecules, materials, and niche optimization problems.' },
      { t: '✓ Targeted Algorithmic Speedups', d: 'Uses superposition, entanglement, and interference only where quantum structure fits.' },
      { t: '✓ Drives Stronger Cyber Security', d: 'Spurs the global transition to quantum-resistant Post-Quantum Cryptography.' },
      { t: '✓ Complements Classical Systems', d: 'A powerful new co-processor working alongside classical supercomputers.' }
    ],
    cues: [
      { tag: 'MYTH BUST', text: '«قبل ما نختم، لازم نصحح 4 أفكار مغلوطة منتشرة: مش أسرع في كل حاجة، ومش بيحل أي مشكلة في ثواني، ومش بيخترق كل كلمات المرور، ومش هيستبدل الكمبيوتر العادي.»' },
      { tag: 'KEY LINE', text: '«إحنا مش بنتكلم عن نهاية الكمبيوتر التقليدي — إحنا بنتكلم عن نوع جديد من الحوسبة بيكمّله.»' }
    ]
  },
  {
    id: 13,
    num: '14',
    short: 'New Doors',
    telemetry: 'PORTAL · END OF JOURNEY',
    accent: '#F5D08A',
    particleColor: '#F5D08A',
    layout: 'finale',
    chord: [130.81, 196.0, 261.63, 392.0],
    kicker: 'STATION 14 · CONCLUSION',
    title: 'OPENING DOORS WE COULD <em>NEVER REACH</em> BEFORE',
    lead: 'We began with a question about solving millennia-long problems in minutes. Today we saw that Quantum Computing is not science fiction — it is a real, rapidly evolving frontier powered by Qubits, Superposition, Entanglement, and Interference.',
    finaleQuote: '“Perhaps the greatest achievement of Quantum Computing is not solving problems faster — it is opening doors we could never reach before.”',
    thankYou: 'THANK YOU FOR YOUR ATTENTION',
    cues: [
      { tag: 'CALLBACK', text: '«في بداية الرحلة سألتكم: هل ممكن كمبيوتر يحل مشكلة تحتاج آلاف السنين في دقائق؟ دلوقتي عرفنا إن الحوسبة الكمومية حقيقة علمية بتتطور كل يوم.»' },
      { tag: 'FINALE', text: 'بصوت هادئ وواثق: «ربما أعظم إنجاز في الحوسبة الكمومية مش إنها تحل المشكلات أسرع، بل إنها تفتح لنا أبوابًا لم نكن نستطيع الوصول إليها من قبل.»' },
      { tag: 'CLOSE', text: '«Thank you for your attention!» — ابتسم وانتظر الأسئلة.' }
    ]
  }
];
