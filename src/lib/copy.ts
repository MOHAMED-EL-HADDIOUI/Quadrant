export type Lang = "fr" | "en" | "ar";
export type ChipId = "all" | "cpu" | "gpu" | "tpu" | "npu";
export type WorkId = "general" | "matmul" | "neural" | "image";
export type MetricId = "debit" | "reponse" | "energie" | "souplesse";

export type Copy = {
  kicker: string;
  title: string;
  langLabel: string;
  workLabel: string;
  dock: string;
  guidedOff: string;
  guidedOn: string;
  fallback: string;
  hint: string;
  works: Record<WorkId, string>;
  chips: Record<ChipId, string>;
  full: Record<ChipId, string>;
  heading: Record<ChipId, string>;
  role: Record<ChipId, string>;
  steps: Record<ChipId, { t: string; d: string }[]>;
  story: Record<WorkId, Record<ChipId, string>>;
  metric: Record<MetricId, string>;
};

const fr: Copy = {
  kicker: "Une tâche, quatre machines",
  title: "Quadrant",
  langLabel: "Langue",
  workLabel: "Type de tâche",
  dock: "Choisir une puce",
  guidedOff: "Parcours guidé",
  guidedOn: "Parcours en cours",
  fallback: "WebGL n'est pas disponible sur cet affichage. Le texte à côté explique quand même chaque puce.",
  hint: "Opérations utiles par cycle, dans cette maquette — pas un benchmark. Glissez pour tourner, molette pour zoomer.",
  works: { general: "Code", matmul: "Matrices", neural: "Neurones", image: "Image" },
  chips: { all: "Tous", cpu: "CPU", gpu: "GPU", tpu: "TPU", npu: "NPU" },
  full: {
    all: "Vue d'ensemble",
    cpu: "Central Processing Unit",
    gpu: "Graphics Processing Unit",
    tpu: "Tensor Processing Unit",
    npu: "Neural Processing Unit",
  },
  heading: { all: "Les quatre", cpu: "CPU", gpu: "GPU", tpu: "TPU", npu: "NPU" },
  role: {
    all: "Même tâche, quatre machines. Le cube clair est le travail en cours.",
    cpu: "Quelques cœurs complexes. Chacun mène une tâche jusqu'au bout.",
    gpu: "Une foule de petits cœurs. Une instruction, des centaines de données.",
    tpu: "Une grille systolique, née pour les produits de matrices.",
    npu: "L'inférence sur l'appareil, en entiers courts, à très basse énergie.",
  },
  steps: {
    all: [
      { t: "La tâche arrive", d: "Le même travail entre dans les quatre puces." },
      { t: "Elle est découpée", d: "File, tuile, pixel ou couche — selon la machine." },
      { t: "Exécution", d: "Chacun avance à sa façon, sur le même temps." },
      { t: "Le résultat", d: "Il sort vite, ou la file s'allonge." },
    ],
    cpu: [
      { t: "File", d: "Un cœur libre prend la tâche. Les autres gardent la leur." },
      { t: "Fetch · decode", d: "Lire l'instruction, puis la comprendre." },
      { t: "Execute", d: "Calcul, branchement, ou accès à la mémoire." },
      { t: "Write-back", d: "Écrire le résultat. Le cœur est libre." },
    ],
    gpu: [
      { t: "Diffusion", d: "La même instruction est envoyée à tout le groupe." },
      { t: "Lockstep", d: "Chaque cœur tient une donnée différente." },
      { t: "SIMT", d: "Le front avance ensemble, comme un chœur." },
      { t: "Divergence", d: "Si les if se séparent, une moitié attend." },
    ],
    tpu: [
      { t: "Poids en place", d: "La matrice reste dans les cellules." },
      { t: "Entrée à gauche", d: "Les activations entrent en file, sans à-coups." },
      { t: "MAC", d: "Chaque cellule : une multiplication-addition, puis le voisin." },
      { t: "Sortie en bas", d: "Le vecteur coule. Peu d'allers vers la mémoire." },
    ],
    npu: [
      { t: "INT8", d: "La valeur est arrondie. Moins de bits à déplacer." },
      { t: "Couches", d: "Le graphe du réseau, déjà compilé, s'enchaîne." },
      { t: "Énergie", d: "Le filament reste faible, même à plein régime." },
      { t: "Sur l'appareil", d: "La classe sort ici. Rien n'est envoyé au cloud." },
    ],
  },
  story: {
    general: {
      all: "Du code irrégulier : des conditions, des lectures mémoire, des décisions. Le CPU est chez lui. Le GPU se désynchronise dès que les fils ne font pas la même chose. Le TPU et le NPU restent éteints — ce n'est pas une matrice.",
      cpu: "Chaque cœur suit sa propre instruction : lire, décoder, exécuter, écrire. Huit tâches différentes en même temps, pas plus. La file reste courte, parce que ce travail est le sien.",
      gpu: "Les petits cœurs avancent ensemble ou pas du tout. Si une moitié prend le if et l'autre le else, les deux chemins passent l'un après l'autre. Le plancher clignote, le débit tombe.",
      tpu: "La grille n'exécute pas un programme. Elle attend des produits de matrices. Ici elle ne reçoit rien : zéro MAC utile sur ce cycle.",
      npu: "Le NPU ne lance pas du code arbitraire. Il déroule un réseau déjà quantifié. Sans graphe de neurones, il attend.",
    },
    matmul: {
      all: "Multiplier deux grandes matrices, ce sont des millions de produits identiques. Le TPU les fait défiler dans la grille. Le GPU les répartit sur tout le plancher. Le CPU les compte presque un par un.",
      cpu: "Un cœur calcule quelques produits, puis les suivants. La file de tuiles s'allonge devant la puce : elle sait le faire, elle n'est pas faite pour le volume.",
      gpu: "Chaque cœur calcule un élément, en même temps que ses voisins. Même instruction, donnée différente. C'est le cas où cette puce devient très forte.",
      tpu: "Les poids restent dans les cellules. À chaque horloge une activation avance d'une case, et chaque cellule fait un MAC avec ce que le voisin vient de lui passer. Le résultat sort en bas.",
      npu: "Il sait multiplier, mais en entiers courts et sur une petite grille. Utile pour un bloc de réseau quantifié, pas pour un grand calcul en nombres flottants.",
    },
    neural: {
      all: "Faire prédire un réseau, couche après couche. Derrière chaque couche, une matrice. Le GPU et le TPU l'avalent. Le NPU la fait en INT8, sur l'appareil, pour très peu d'énergie. Le CPU avance neurone par neurone.",
      cpu: "Il peut faire tourner le modèle : un neurone, puis le suivant. Le résultat est juste. La file, elle, ne finit pas quand le réseau grossit.",
      gpu: "Toute une couche s'allume d'un coup. La tâche se divise en centaines de calculs parallèles, la couche se termine, la suivante recommence.",
      tpu: "Le réseau est découpé en tuiles. La vague diagonale que vous voyez est le calcul : un MAC par cellule et par cycle, sans réécrire la mémoire à chaque pas.",
      npu: "Les poids sont déjà en INT8. Le cube se cale sur des paliers grossiers, traverse les couches, et une classe s'allume. Le filament d'énergie ne flambe pas.",
    },
    image: {
      all: "Des millions de pixels, le même geste sur chacun. Le GPU est né pour ça. Le CPU les prend à la queue leu leu. Le NPU s'en sort quand le geste est un petit réseau de vision, pas un filtre géant.",
      cpu: "Il balaie l'image comme une liste. Un pixel entre, sort, le suivant entre. Rien n'est faux — c'est une file.",
      gpu: "L'image est une nappe. L'instruction est diffusée, chaque cœur tient son pixel. La barre traverse la grille d'un seul mouvement.",
      tpu: "Une convolution peut se réécrire en matrice, donc la grille sait aider. Elle n'est qu'à moitié nourrie : ce n'est pas sa forme la plus pure.",
      npu: "Sur un téléphone, reconnaître une scène se fait ici. Pas toute l'image en pleine précision : une décision, quantifiée, locale, tout de suite.",
    },
  },
  metric: { debit: "Débit", reponse: "Réponse", energie: "Sobriété", souplesse: "Souplesse" },
};

const en: Copy = {
  kicker: "One task, four machines",
  title: "Quadrant",
  langLabel: "Language",
  workLabel: "Kind of task",
  dock: "Choose a chip",
  guidedOff: "Guided tour",
  guidedOn: "Tour running",
  fallback: "WebGL is not available on this display. The text beside the scene still explains each chip.",
  hint: "Useful operations per cycle in this model — not a benchmark. Drag to orbit, scroll to zoom.",
  works: { general: "Code", matmul: "Matrices", neural: "Neurons", image: "Image" },
  chips: { all: "All", cpu: "CPU", gpu: "GPU", tpu: "TPU", npu: "NPU" },
  full: {
    all: "Overview",
    cpu: "Central Processing Unit",
    gpu: "Graphics Processing Unit",
    tpu: "Tensor Processing Unit",
    npu: "Neural Processing Unit",
  },
  heading: { all: "All four", cpu: "CPU", gpu: "GPU", tpu: "TPU", npu: "NPU" },
  role: {
    all: "The same task, four machines. The pale cube is the work in progress.",
    cpu: "A few complex cores. Each one finishes a task before taking the next.",
    gpu: "A crowd of small cores. One instruction, hundreds of data items.",
    tpu: "A systolic array, built for matrix products.",
    npu: "On-device inference, in short integers, at very low energy.",
  },
  steps: {
    all: [
      { t: "The task arrives", d: "The same work enters all four chips." },
      { t: "It is split", d: "Queue, tile, pixel, or layer — depending on the machine." },
      { t: "Execution", d: "Each one advances in its own way, on the same clock." },
      { t: "The result", d: "It comes out fast, or the queue grows." },
    ],
    cpu: [
      { t: "Queue", d: "A free core takes the task. The others keep theirs." },
      { t: "Fetch · decode", d: "Read the instruction, then understand it." },
      { t: "Execute", d: "Math, a branch, or a memory access." },
      { t: "Write-back", d: "Store the result. The core is free." },
    ],
    gpu: [
      { t: "Broadcast", d: "The same instruction is sent to the whole group." },
      { t: "Lockstep", d: "Each core holds a different piece of data." },
      { t: "SIMT", d: "The wave moves together, like a chorus." },
      { t: "Divergence", d: "If the branches split, half the group waits." },
    ],
    tpu: [
      { t: "Weights stay", d: "The matrix remains inside the cells." },
      { t: "In from the left", d: "Activations stream in without a stall." },
      { t: "MAC", d: "Each cell: a multiply-add, then the neighbor." },
      { t: "Out the bottom", d: "The vector flows. Few trips back to memory." },
    ],
    npu: [
      { t: "INT8", d: "The value is rounded. Fewer bits to move." },
      { t: "Layers", d: "The network graph, already compiled, runs in order." },
      { t: "Energy", d: "The filament stays dim, even at full load." },
      { t: "On device", d: "The class comes out here. Nothing is sent to the cloud." },
    ],
  },
  story: {
    general: {
      all: "Irregular code: branches, memory reads, decisions. The CPU is at home. The GPU falls out of step as soon as threads disagree. The TPU and NPU stay dark — this is not a matrix.",
      cpu: "Each core follows its own instruction: fetch, decode, execute, write back. Eight different tasks at once, no more. The queue stays short, because this work belongs to it.",
      gpu: "The small cores move together or not at all. If half take the if and half the else, both paths run one after the other. The floor flickers and throughput collapses.",
      tpu: "The grid does not run a program. It waits for matrix products. Here it receives nothing: zero useful MACs this cycle.",
      npu: "The NPU does not launch arbitrary code. It runs a network that is already quantized. With no neural graph, it waits.",
    },
    matmul: {
      all: "Multiplying two large matrices is millions of identical products. The TPU streams them through the grid. The GPU spreads them across the floor. The CPU counts them almost one by one.",
      cpu: "A core computes a few products, then the next ones. The tile queue grows in front of the chip: it can do the work, it is not built for the volume.",
      gpu: "Each core computes one element, at the same time as its neighbors. Same instruction, different data. This is where the chip becomes very strong.",
      tpu: "Weights stay in the cells. Each clock, an activation steps one cell, and every cell does a MAC with what its neighbor just passed. The result leaves at the bottom.",
      npu: "It can multiply, but in short integers and on a small grid. Useful for a quantized network block, not a large floating-point calculation.",
    },
    neural: {
      all: "A network predicts, layer by layer. Behind each layer is a matrix. The GPU and TPU swallow it. The NPU does it in INT8, on the device, for very little energy. The CPU walks neuron by neuron.",
      cpu: "It can run the model: one neuron, then the next. The result is correct. The queue never ends once the network grows.",
      gpu: "A whole layer lights up at once. The task splits into hundreds of parallel calculations, the layer finishes, and the next one starts.",
      tpu: "The network is cut into tiles. The diagonal wave you see is the math: one MAC per cell per cycle, without writing memory at every step.",
      npu: "The weights are already INT8. The cube snaps to coarse steps, crosses the layers, and a class lights up. The energy filament does not flare.",
    },
    image: {
      all: "Millions of pixels, the same gesture on each one. The GPU was born for this. The CPU takes them one after another. The NPU copes when the gesture is a small vision network, not a giant filter.",
      cpu: "It scans the image like a list. A pixel goes in, comes out, the next goes in. Nothing is wrong — it is a queue.",
      gpu: "The image is a sheet. The instruction is broadcast, each core holds its pixel. The bar crosses the grid in one motion.",
      tpu: "A convolution can be rewritten as a matrix, so the grid can help. It is only half fed: this is not its purest shape.",
      npu: "On a phone, recognizing a scene happens here. Not the whole image at full precision: a decision, quantized, local, immediately.",
    },
  },
  metric: { debit: "Throughput", reponse: "Response", energie: "Efficiency", souplesse: "Flexibility" },
};

const ar: Copy = {
  kicker: "مهمة واحدة، أربع آلات",
  title: "Quadrant",
  langLabel: "اللغة",
  workLabel: "نوع المهمة",
  dock: "اختيار الرقاقة",
  guidedOff: "جولة موجهة",
  guidedOn: "الجولة جارية",
  fallback: "WebGL غير متاح على هذا العرض. النص بجانب المشهد يشرح كل رقاقة رغم ذلك.",
  hint: "عمليات مفيدة في كل دورة داخل هذا النموذج، وليس اختبار أداء. اسحب للتدوير، واستخدم العجلة للتقريب.",
  works: { general: "برنامج", matmul: "مصفوفات", neural: "عصبونات", image: "صورة" },
  chips: { all: "الكل", cpu: "CPU", gpu: "GPU", tpu: "TPU", npu: "NPU" },
  full: {
    all: "نظرة عامة",
    cpu: "وحدة المعالجة المركزية",
    gpu: "وحدة معالجة الرسوم",
    tpu: "وحدة معالجة الموترات",
    npu: "وحدة المعالجة العصبية",
  },
  heading: { all: "الأربعة", cpu: "CPU", gpu: "GPU", tpu: "TPU", npu: "NPU" },
  role: {
    all: "المهمة نفسها على أربع آلات. المكعب الفاتح هو العمل الجاري.",
    cpu: "بضع أنوية معقّدة. كل نواة تُنهي مهمتها قبل أن تأخذ التالية.",
    gpu: "حشد من الأنوية الصغيرة. تعليمة واحدة، ومئات البيانات.",
    tpu: "شبكة انقباضية صُممت لضرب المصفوفات.",
    npu: "استدلال على الجهاز، بأعداد صحيحة قصيرة، وطاقة ضئيلة.",
  },
  steps: {
    all: [
      { t: "وصول المهمة", d: "العمل نفسه يدخل الرقاقات الأربع." },
      { t: "تقطيعها", d: "طابور، أو بلاطة، أو بكسل، أو طبقة — حسب الآلة." },
      { t: "التنفيذ", d: "كل واحدة تتقدم بطريقتها، على الساعة نفسها." },
      { t: "النتيجة", d: "تخرج بسرعة، أو يطول الطابور." },
    ],
    cpu: [
      { t: "الطابور", d: "نواة فارغة تأخذ المهمة. الأخريات يُبقين على مهمتهن." },
      { t: "جلب · فك", d: "قراءة التعليمة، ثم فهمها." },
      { t: "تنفيذ", d: "حساب، أو تفرّع، أو وصول إلى الذاكرة." },
      { t: "كتابة", d: "تسجيل النتيجة. النواة تصبح فارغة." },
    ],
    gpu: [
      { t: "بث", d: "التعليمة نفسها تُرسل إلى المجموعة كلها." },
      { t: "خطوة واحدة", d: "كل نواة تمسك بيانًا مختلفًا." },
      { t: "SIMT", d: "الجبهة تتقدم معًا، مثل جوقة." },
      { t: "تفرّع", d: "إذا افترقت الشروط، نصف المجموعة ينتظر." },
    ],
    tpu: [
      { t: "الأوزان ثابتة", d: "المصفوفة تبقى داخل الخلايا." },
      { t: "دخول من اليسار", d: "التنشيطات تدخل في تدفق متّصل." },
      { t: "MAC", d: "كل خلية: ضرب وجمع، ثم تمر إلى الجار." },
      { t: "خروج من الأسفل", d: "المتجه ينساب. قليل من الرجوع إلى الذاكرة." },
    ],
    npu: [
      { t: "INT8", d: "القيمة تُقرَّب. بتّات أقل للنقل." },
      { t: "الطبقات", d: "مخطط الشبكة، مُترجَم مسبقًا، يتتابع." },
      { t: "الطاقة", d: "الفتيل يبقى ضعيفًا حتى في الذروة." },
      { t: "على الجهاز", d: "الصنف يخرج هنا. لا شيء يُرسل إلى السحابة." },
    ],
  },
  story: {
    general: {
      all: "شيفرة غير منتظمة: شروط، وقراءات من الذاكرة، وقرارات. المعالج المركزي في بيته. معالج الرسوم يفقد التزامن ما إن تختلف الخيوط. وحدة الموترات والوحدة العصبية تبقى مطفأة — هذه ليست مصفوفة.",
      cpu: "كل نواة تتبع تعليمة تخصّها: تجلب، وتفك، وتنفّذ، وتكتب. ثماني مهام مختلفة في الوقت نفسه، لا أكثر. الطابور يبقى قصيرًا لأن هذا العمل لها.",
      gpu: "الأنوية الصغيرة تتحرك معًا أو لا تتحرك. إذا أخذ نصفها فرعًا والنصف الآخر فرعًا ثانيًا، يمر المساران واحدًا بعد الآخر. الأرضية تومض والإنتاج يهبط.",
      tpu: "الشبكة لا تشغّل برنامجًا. تنتظر ضرب مصفوفات. هنا لا يصلها شيء: صفر عملية مفيدة في هذه الدورة.",
      npu: "الوحدة العصبية لا تطلق شيفرة اعتباطية. تشغّل شبكة مُكمَّمة مسبقًا. بلا مخطط عصبي، تنتظر.",
    },
    matmul: {
      all: "ضرب مصفوفتين كبيرتين هو ملايين العمليات المتشابهة. وحدة الموترات تمرّرها عبر الشبكة. معالج الرسوم يوزّعها على الأرضية. المركزي يعدّها تقريبًا واحدةً واحدة.",
      cpu: "نواة تحسب بضعة جداءات ثم التالية. طابور البلاطات يطول أمام الرقاقة: تعرف العمل، لكنها ليست مبنية لهذا الحجم.",
      gpu: "كل نواة تحسب عنصرًا في الوقت نفسه مع جاراتها. التعليمة نفسها، والبيان مختلف. هنا تصبح هذه الرقاقة قوية جدًا.",
      tpu: "الأوزان تبقى في الخلايا. في كل نبضة تتقدم قيمة خانةً واحدة، وكل خلية تنفّذ ضربًا وجمعًا بما مرّره الجار. النتيجة تخرج من الأسفل.",
      npu: "تعرف الضرب، لكن بأعداد صحيحة قصيرة وعلى شبكة صغيرة. مفيدة لكتلة شبكة مُكمَّمة، لا لحساب علمي كبير بالأعداد العشرية.",
    },
    neural: {
      all: "التنبؤ يمر طبقةً بعد طبقة. خلف كل طبقة مصفوفة. معالج الرسوم ووحدة الموترات يبتلعانها. الوحدة العصبية تنفّذها بـ INT8 على الجهاز وبطاقة ضئيلة. المركزي يتقدم عصبونًا فعصبونًا.",
      cpu: "يستطيع تشغيل النموذج: عصبون ثم الذي يليه. النتيجة صحيحة. الطابور لا ينتهي حين تكبر الشبكة.",
      gpu: "طبقة كاملة تضيء دفعة واحدة. المهمة تنقسم إلى مئات الحسابات المتوازية، تنتهي الطبقة، وتبدأ التالية.",
      tpu: "الشبكة تُقطَّع إلى بلاطات. الموجة القطرية التي تراها هي الحساب: ضرب وجمع في كل خلية وكل دورة، من غير إعادة الكتابة إلى الذاكرة في كل خطوة.",
      npu: "الأوزان أصلًا INT8. المكعب يثبت على درجات خشنة، يعبر الطبقات، ويضيء صنف. فتيل الطاقة لا يشتعل.",
    },
    image: {
      all: "ملايين البكسلات، والحركة نفسها على كل واحد. معالج الرسوم وُلد لهذا. المركزي يأخذها واحدًا بعد واحد. الوحدة العصبية تكفي حين تكون الحركة شبكة رؤية صغيرة لا مرشّحًا ضخمًا.",
      cpu: "يمسح الصورة كأنها قائمة. بكسل يدخل ثم يخرج، ثم التالي. لا خطأ في ذلك — إنه طابور.",
      gpu: "الصورة سطح واحد. التعليمة تُبث، وكل نواة تمسك بكسلها. الشريط يعبر الشبكة بحركة واحدة.",
      tpu: "الالتفاف يُعاد كتابته كمصفوفة، فالشبكة تستطيع المساعدة. هي نصف ممتلئة فقط: ليست هذه صورتها الأنقى.",
      npu: "على الهاتف، التعرّف على مشهد يتم هنا. ليست الصورة كلها بدقة كاملة: قرار مُكمَّم، محلي، وفوري.",
    },
  },
  metric: { debit: "الإنتاج", reponse: "الاستجابة", energie: "الاقتصاد", souplesse: "المرونة" },
};

export const COPY: Record<Lang, Copy> = { fr, en, ar };

export const LANGS: { id: Lang; label: string }[] = [
  { id: "fr", label: "FR" },
  { id: "en", label: "EN" },
  { id: "ar", label: "عر" },
];
