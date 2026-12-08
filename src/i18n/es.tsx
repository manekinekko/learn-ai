// Diccionario español (internacional neutro). Refleja exactamente en.tsx: mismas claves,
// mismas firmas de funciones. Los datos del modelo (prompts, tokens, palabras de las
// historias, system prompts) y los nombres `tech` del glosario se quedan en inglés.
import { Term } from '../components/Term'
import type { Term as GlossaryEntry, TermId } from '../glossary'
import type { Messages } from './en'

const glossary: Record<TermId, GlossaryEntry> = {
  llm: {
    plain: 'Programa que predice texto',
    tech: 'LLM (Large Language Model)',
    short: 'Un programa que ha aprendido, a partir de enormes cantidades de texto, a adivinar qué trozo de texto viene después. Repetir esa adivinanza es su manera de escribir.',
    analogy: 'Las sugerencias de la siguiente palabra del teclado de tu teléfono, pero a una escala enorme.',
    real: 'GPT, Claude, Gemini y Llama son todos LLM construidos con la misma receta que el pequeñito de esta app.',
  },
  transformer: {
    plain: 'El plano del modelo',
    tech: 'Transformer (decoder-only)',
    short: 'El diseño que usa casi todo LLM moderno: los tokens se convierten en números, pasan por una pila de bloques idénticos (atención + red feed-forward) y salen como puntuaciones para el siguiente token.',
    real: 'Se presentó en 2017 en el artículo “Attention Is All You Need”. “Decoder-only” significa que solo predice hacia adelante, un token a la vez.',
  },
  token: {
    plain: 'Trozo de texto',
    tech: 'Token',
    short: 'La unidad que un LLM lee y escribe. A menudo es una palabra entera, a veces parte de una palabra o un signo de puntuación.',
    analogy: 'Como piezas de LEGO de texto: las palabras comunes son una sola pieza; las raras se construyen con varias.',
    real: 'En inglés, un token equivale en promedio a unos ¾ de palabra.',
  },
  tokenizer: {
    plain: 'Cortador de texto',
    tech: 'Tokenizer',
    short: 'El paso que corta tu texto en tokens y cambia cada uno por su número de identificación (ID). El modelo nunca ve letras, solo estos números.',
  },
  bpe: {
    plain: 'Método de pegar los pares frecuentes',
    tech: 'BPE (Byte-Pair Encoding)',
    short: 'Cómo aprende el tokenizador sus trozos: empieza con letras sueltas y pega una y otra vez el par que aparece más a menudo en el texto de entrenamiento.',
    real: 'GPT, Llama, Claude y Gemini usan tokenizadores tipo BPE que parten de bytes en lugar de letras, así que funcionan con cualquier texto (emojis, código, chino).',
  },
  vocabulary: {
    plain: 'Diccionario de trozos',
    tech: 'Vocabulary',
    short: 'La lista fija de todos los tokens que conoce el modelo. Cada uno tiene un número de identificación.',
    real: 'El nuestro tiene 136 tokens. Los modelos grandes tienen entre 50 000 y 250 000.',
  },
  specialToken: {
    plain: 'Acotaciones',
    tech: 'Special tokens',
    short: 'Tokens reservados que no son palabras, como “aquí empieza a hablar alguien nuevo” o “alto”. Le dan al texto una estructura que el modelo puede aprender.',
    real: 'Los nombres reales se parecen a <|im_start|>, <start_of_turn> o <|eot_id|>; los nuestros son <sys>, <user>, <bot> y <end>.',
  },
  embedding: {
    plain: 'Números de significado',
    tech: 'Embedding',
    short: 'Una lista de números guardada para cada token. Los tokens que se usan de forma parecida acaban con números parecidos, así que “cat” (gato) queda cerca de “dog” (perro).',
    analogy: 'Coordenadas GPS de las palabras en un “mapa del significado”: estar cerca significa ser parecido.',
    real: 'El nuestro usa 16 números por token; GPT-3 usaba 12 288.',
  },
  vector: {
    plain: 'Lista de números',
    tech: 'Vector',
    short: 'Simplemente una lista ordenada de números. Cada token recorre el modelo en forma de una de estas listas.',
  },
  parameter: {
    plain: 'Números aprendidos (perillas)',
    tech: 'Parameters / weights',
    short: 'Los números dentro del modelo que el entrenamiento ajusta. Todo el “conocimiento” del modelo está guardado en ellos y en nada más.',
    analogy: 'Miles de perillas diminutas. El entrenamiento gira cada perilla un poquito cada vez, hasta que las adivinanzas salen bien.',
    real: 'El nuestro tiene 9552. GPT-3 tiene 175 000 millones. Los modelos punteros actuales probablemente tienen desde cientos de miles de millones hasta billones.',
  },
  position: {
    plain: 'Señal del orden de las palabras',
    tech: 'Positional encoding (RoPE)',
    short: 'La atención por sí sola no distingue “el perro muerde al hombre” de “el hombre muerde al perro”. RoPE gira los números de pregunta y etiqueta (query y key) de cada token un ángulo que depende de su posición, así el orden cuenta.',
    analogy: 'Como las agujas de un reloj: cada posición gira la aguja un poco más.',
    real: 'RoPE (Rotary Position Embedding) lo usan Llama, Gemma, Mistral, Qwen y muchos otros.',
  },
  attention: {
    plain: 'Mirar atrás a las palabras anteriores',
    tech: 'Self-attention',
    short: 'Cada token decide qué tokens anteriores le importan y mezcla su información. Así “ate the …” (comió el …) puede recordar que era el pájaro el que comía.',
    analogy: 'Leer una frase y echar un vistazo atrás a las palabras importantes.',
  },
  qkv: {
    plain: 'Pregunta, etiqueta, contenido',
    tech: 'Query, Key, Value',
    short: 'Cada token crea tres listas de números: una Query (“¿qué estoy buscando?”), una Key (“¿qué contengo?”) y un Value (“lo que voy a compartir”). Query·Key da una puntuación de coincidencia.',
    analogy: 'Buscar en una biblioteca: tu pregunta (query) se compara con las etiquetas de los libros (keys), y lees los libros que mejor coinciden (values).',
  },
  head: {
    plain: 'Observadores en paralelo',
    tech: 'Attention heads (multi-head)',
    short: 'La atención se ejecuta varias veces una al lado de otra, y cada “cabeza” es libre de fijarse en algo distinto (p. ej., el sujeto frente a la palabra anterior).',
    real: 'El nuestro: 2 cabezas por capa. GPT-3: 96 cabezas por capa.',
  },
  causalMask: {
    plain: 'Prohibido mirar adelante',
    tech: 'Causal mask',
    short: 'Un token solo puede mirarse a sí mismo y a los tokens anteriores, nunca al futuro. Eso es lo que permite al modelo escribir de izquierda a derecha.',
  },
  norm: {
    plain: 'Nivelador de volumen',
    tech: 'Normalization (RMSNorm)',
    short: 'Reajusta cada lista de números a un tamaño estable antes de cada paso, para que los valores no se disparen ni se desvanezcan al atravesar muchas capas.',
    real: 'RMSNorm lo usan Llama, Gemma y Mistral; GPT-2 usaba LayerNorm, un pariente cercano.',
  },
  residual: {
    plain: 'Notas acumuladas',
    tech: 'Residual stream / connection',
    short: 'Cada bloque suma sus hallazgos a la lista de números del token en lugar de reemplazarla. La lista es como un bloc de notas en el que escribe cada capa.',
  },
  ffn: {
    plain: 'Paso de pensar',
    tech: 'Feed-forward network (SwiGLU MLP)',
    short: 'Después de mirar alrededor, cada token pasa por su cuenta por una pequeña red de “neuronas”. Gran parte del conocimiento guardado en el modelo vive aquí.',
    real: 'SwiGLU (una versión con compuerta) lo usan Llama, Gemma, Mistral y PaLM. En los modelos grandes esta parte contiene cerca de dos tercios de todos los parámetros.',
  },
  moe: {
    plain: 'Equipo de especialistas',
    tech: 'Mixture of Experts (MoE)',
    short: 'En lugar de un solo paso de pensar gigante, el modelo tiene varias subredes “expertas” más pequeñas y un enrutador que despierta solo a las pocas relevantes para cada token.',
    analogy: 'Un hospital con muchos especialistas: cada paciente solo ve a los dos médicos que necesita, no a todo el edificio.',
    real: 'Lo usan muchos modelos punteros para seguir siendo rápidos aun teniendo cientos de miles de millones o billones de parámetros.',
  },
  neuron: {
    plain: 'Detector de rasgos',
    tech: 'Neuron / activation',
    short: 'Un número de la capa feed-forward. Se “enciende” (se hace grande) cuando la entrada coincide con un patrón que ha aprendido.',
  },
  layer: {
    plain: 'Piso del edificio',
    tech: 'Layer / transformer block',
    short: 'Un paso de atención seguido de un paso feed-forward. Los modelos apilan muchas capas idénticas, y cada una refina el resultado de la anterior.',
    real: 'El nuestro: 2 capas. GPT-3: 96. Los grandes modelos modernos: entre 60 y 130 aproximadamente.',
  },
  logits: {
    plain: 'Puntuaciones brutas',
    tech: 'Logits (LM head output)',
    short: 'Una puntuación para cada token del vocabulario: más alta significa “más probable que venga después”. Pueden ser cualquier número, incluso negativo.',
  },
  softmax: {
    plain: 'Puntuaciones → porcentajes',
    tech: 'Softmax',
    short: 'Convierte las puntuaciones brutas en probabilidades, todas positivas y que suman 100 %. Las puntuaciones más altas se llevan una parte mucho mayor.',
  },
  temperature: {
    plain: 'Control de creatividad',
    tech: 'Temperature',
    short: 'Divide las puntuaciones antes del softmax. Baja = la opción favorita gana casi siempre (predecible). Alta = las probabilidades se igualan (sorprendente, más errores).',
  },
  topK: {
    plain: 'Tamaño de la lista corta',
    tech: 'Top-k sampling',
    short: 'Solo se permiten los k tokens más probables; el resto queda en 0 %.',
  },
  topP: {
    plain: 'Lista corta por probabilidad total',
    tech: 'Top-p (nucleus) sampling',
    short: 'Conserva los tokens más probables hasta que sus probabilidades sumen p (p. ej., 90 %); descarta la larga cola de los improbables.',
  },
  sampling: {
    plain: 'Elegir el siguiente trozo',
    tech: 'Sampling / decoding',
    short: 'Escoger un token según las probabilidades, como girar una ruleta en la que los tokens más probables tienen porciones más grandes. Por eso la misma pregunta puede recibir respuestas distintas.',
  },
  greedy: {
    plain: 'Siempre el favorito',
    tech: 'Greedy decoding (temperature 0)',
    short: 'Olvidarse de la ruleta y tomar siempre el token más probable. Totalmente repetible, pero puede sonar soso o entrar en bucle.',
  },
  autoregressive: {
    plain: 'Un trozo a la vez, una y otra vez',
    tech: 'Autoregressive generation',
    short: 'El token elegido se añade al texto y todo vuelve a entrar en el modelo para elegir el siguiente. Una respuesta de 100 tokens supone 100 vueltas.',
  },
  kvCache: {
    plain: 'Memoria del trabajo anterior',
    tech: 'KV cache',
    short: 'Las Keys y los Values de los tokens anteriores nunca cambian, así que se guardan y se reutilizan. Cada nueva vuelta solo calcula el token más reciente.',
    real: 'Todo servidor de LLM en producción usa una KV cache; por eso las respuestas fluyen rápido después del primer token.',
  },
  prefill: {
    plain: 'Leer el prompt',
    tech: 'Prefill vs. decode',
    short: 'Prefill: todo el prompt se procesa de una sola vez (y se llena la KV cache). Decode: después, un token nuevo por paso.',
  },
  context: {
    plain: 'Tamaño de la memoria a corto plazo',
    tech: 'Context window',
    short: 'El número máximo de tokens que el modelo puede mirar a la vez. Lo que queda más allá simplemente no se ve.',
    real: 'El nuestro: 32 tokens. Los modelos modernos: de 128 000 a más de 1 000 000.',
  },
  stopToken: {
    plain: 'Señal de “ya terminé”',
    tech: 'End-of-sequence / stop token',
    short: 'Un token especial que el modelo aprende a producir cuando la respuesta está completa. La generación se detiene cuando aparece.',
  },
  inference: {
    plain: 'Usar el modelo',
    tech: 'Inference',
    short: 'Ejecutar un modelo ya entrenado para obtener respuestas. Los números están congelados; no se aprende nada.',
  },
  training: {
    plain: 'Aprender de ejemplos',
    tech: 'Training',
    short: 'Mostrarle texto al modelo, dejar que adivine cada siguiente token, medir cuánto se equivocó y empujar cada parámetro para que se equivoque un poco menos. Repetir muchas veces.',
  },
  loss: {
    plain: 'Puntuación de error',
    tech: 'Loss (cross-entropy)',
    short: 'Cuánto le sorprendió al modelo el siguiente token real. 0 = estaba seguro y acertó. El entrenamiento intenta bajarla.',
  },
  gradient: {
    plain: 'Hacia dónde girar cada perilla',
    tech: 'Gradient',
    short: 'Para cada parámetro: “si subes un poquito este número, ¿la pérdida sube o baja, y cuánto?”',
  },
  backprop: {
    plain: 'Repartir la culpa',
    tech: 'Backpropagation',
    short: 'El método que calcula todos los gradientes a la vez pasando la “culpa” hacia atrás, desde la pérdida y a través de cada paso del modelo.',
  },
  gradientDescent: {
    plain: 'Bajar la cuesta',
    tech: 'Gradient descent',
    short: 'Empujar una y otra vez cada parámetro un pequeño paso en la dirección que reduce la pérdida.',
    analogy: 'Encontrar el fondo de un valle entre la niebla dando siempre el paso cuesta abajo.',
  },
  optimizer: {
    plain: 'Empujador inteligente',
    tech: 'Optimizer (AdamW)',
    short: 'La regla que decide el tamaño de cada empujoncito. AdamW mantiene un promedio móvil de los gradientes anteriores para que los pasos sean suaves y de buen tamaño.',
    real: 'AdamW es el optimizador estándar para entrenar LLM.',
  },
  learningRate: {
    plain: 'Tamaño del paso',
    tech: 'Learning rate (+ schedule)',
    short: 'Lo grande que es cada empujoncito. El entrenamiento real arranca con pasos pequeños (calentamiento) y luego va reduciendo poco a poco el tamaño del paso (un “cosine schedule”).',
  },
  batch: {
    plain: 'Tanda de práctica',
    tech: 'Batch / training step',
    short: 'Un puñado de fragmentos de texto que se califican juntos; una actualización de todos los parámetros es un “paso”.',
  },
  pretraining: {
    plain: 'Leerlo todo',
    tech: 'Pre-training',
    short: 'Etapa 1: predecir el siguiente token en una montaña enorme de texto corriente. El modelo aprende el idioma y datos sobre el mundo, pero no a ser un asistente.',
    real: 'Los modelos punteros se preentrenan con billones de tokens durante semanas en miles de GPU.',
  },
  baseModel: {
    plain: 'Continuador de texto en bruto',
    tech: 'Base (pre-trained) model',
    short: 'El modelo tras la etapa 1. Continúa cualquier texto al estilo de sus datos de entrenamiento, pero no responde preguntas a propósito.',
  },
  sft: {
    plain: 'Aprender a ser un asistente',
    tech: 'Instruction tuning / SFT (supervised fine-tuning)',
    short: 'Etapa 2: seguir entrenando el modelo base con conversaciones de ejemplo para que aprenda el formato de chat y a responder de forma útil.',
  },
  lossMask: {
    plain: 'Calificar solo la respuesta',
    tech: 'Loss masking',
    short: 'Durante el entrenamiento de chat solo se califica la respuesta del asistente; la pregunta del usuario es contexto, no algo que imitar.',
  },
  chatTemplate: {
    plain: 'Formato de guion',
    tech: 'Chat template',
    short: 'Un chat se aplana en un único texto largo con tokens especiales que marcan quién habla. El modelo solo continúa ese texto, y la app se detiene cuando escribe “<end>”.',
  },
  systemPrompt: {
    plain: 'Instrucciones entre bastidores',
    tech: 'System prompt',
    short: 'Texto que quien hace la app coloca al principio de la conversación para guiar el estilo y las reglas. El modelo lo ve como parte del texto.',
  },
  preference: {
    plain: 'Aprender lo que prefiere la gente',
    tech: 'Preference tuning (RLHF / DPO)',
    short: 'Etapa 3: se muestran dos respuestas, una persona elige la mejor y se empuja al modelo para que el tipo elegido sea más probable y el rechazado, menos.',
    real: 'RLHF (Reinforcement Learning from Human Feedback) y DPO (Direct Preference Optimization) se usan ambos en los modelos de chat punteros.',
  },
  referenceModel: {
    plain: 'Copia congelada del “antes”',
    tech: 'Reference model',
    short: 'Una copia del modelo antes del ajuste por preferencias. Los cambios se miden respecto a ella para que el modelo se desplace con suavidad en lugar de olvidarlo todo.',
  },
  hallucination: {
    plain: 'Disparates dichos con seguridad',
    tech: 'Hallucination',
    short: 'El modelo siempre produce tokens que suenan probables, incluso cuando no tiene ningún conocimiento real. Sonar probable no es lo mismo que ser verdad.',
  },
  quantization: {
    plain: 'Redondear las perillas para ahorrar memoria',
    tech: 'Quantization (FP32 → INT8 / INT4)',
    short: 'Guardar cada parámetro con menos bits (menos precisión) para que un modelo gigante se reduzca de 4× a 8× y quepa en equipos más pequeños con casi las mismas respuestas.',
    analogy: 'Guardar una foto como un JPEG nítido en lugar de un archivo RAW gigante: diferencias invisibles al ojo, archivo mucho menor.',
    real: 'La mayoría de los modelos abiertos corren en portátiles o móviles en 4 u 8 bits; bajar a 2 bits suele romper la calidad.',
  },
  rag: {
    plain: 'Buscar primero, responder después',
    tech: 'RAG (Retrieval-Augmented Generation)',
    short: 'Buscar en notas externas usando similitud de embeddings, pegar la mejor coincidencia en el prompt y dejar que el modelo responda con ese contexto nuevo.',
    analogy: 'Un examen a libro abierto: en vez de memorizar cada documento, buscas la página correcta antes de responder.',
    real: 'Se usa en búsqueda empresarial, soporte y asistentes de código para aprovechar datos privados o recientes sin reentrenar.',
  },
  toolCalling: {
    plain: 'Dejar que el modelo use herramientas',
    tech: 'Tool calling / AI agents',
    short: 'El modelo escribe una petición estructurada (buscar, calcular…) como texto normal. La app ejecuta la herramienta, pega el resultado en la conversación y el modelo sigue.',
    analogy: 'Un colega brillante sin teclado: escribe “calcula 17 × 24”, tú pegas “408” y él termina el correo.',
    real: 'Este bucle —pensar, llamar a una herramienta, leer el resultado, repetir— es como funcionan los agentes de código y navegación.',
  },
  probability: {
    plain: 'Probabilidad',
    tech: 'Probability',
    short: 'Un número de 0 % (nunca) a 100 % (seguro).',
  },
}

export const es: Messages = {
  common: {
    englishOnly: 'El modelo pequeñito solo conoce frases en inglés sobre mascotas, así que los prompts se quedan en inglés.',
    models: { base: 'Modelo base', chat: 'Modelo de chat', yours: 'Tu modelo' },
    modelsInSentence: { base: 'el modelo base', chat: 'el modelo de chat', yours: 'tu modelo' },
    floor: (n: number) => `Piso ${n}`,
    thinkOfIt: 'Piénsalo así:',
    inRealLLMs: 'En los LLM reales:',
  },

  app: {
    skip: 'Saltar al contenido',
    brandAria: 'Learn AI with Wassim, inicio',
    brandName: 'Learn AI with Wassim',
    chaptersAria: 'Capítulos',
    chapters: {
      basics: { label: 'Lo básico', hint: 'empieza aquí' },
      play: { label: 'El tablero', hint: 'una vuelta por token' },
      chat: { label: 'Modelos de chat', hint: 'como ChatGPT, Claude' },
      train: { label: 'Laboratorio', hint: 'entrénalo tú' },
      inside: { label: 'Dentro de la caja', hint: 'cada perilla' },
      glossary: { label: 'Glosario', hint: 'todas las palabras' },
    },
    docTitle: (chapter: string) => `${chapter} · Learn AI with Wassim`,
    langAria: 'Idioma',
    footer: (params: string) => (
      <>
        Cada número de esta app sale de un transformer real de {params} parámetros que se ejecuta en tu navegador: tokens
        BPE, RoPE, atención multi-head, RMSNorm, SwiGLU, KV cache. La misma receta que GPT, Claude y Gemini; solo GPT-3
        es unas 18 millones de veces más grande.
      </>
    ),
    footMeta: 'Hecho por Opus 5.5, Gemini Neon y Wassim Chegham · MIT',
    sourceCode: 'Código fuente en GitHub',
  },

  basics: {
    heroTitle: () => (
      <>
        Los LLM explicados <span className="hl-word">visualmente</span>.
      </>
    ),
    heroLede: () => (
      <>
        ChatGPT, Claude, Gemini y Copilot funcionan todos con un <Term id="llm">programa que predice texto</Term>. Quita
        la ventana de chat y queda una sola habilidad: dado un texto, adivinar qué viene después.
        <span className="lede-cta">
          Pruébalo. <a href="#code">Es un modelo real, ejecutándose en tu navegador</a>.
        </span>
      </>
    ),
    dialsTitle: 'El modelo de lenguaje más pequeño: tres perillas',
    dialsIntro: () => (
      <>
        Antes de la gran máquina, construyamos la más diminuta posible. Tiene exactamente tres{' '}
        <Term id="parameter">números aprendidos (perillas)</Term>, una puntuación para cada palabra que podría seguir a
        “the cat”. Aprender significa girar las perillas hasta que las adivinanzas del modelo coincidan con los ejemplos
        que se le mostraron.
      </>
    ),
    scaleTitle: 'De 3 perillas a miles de millones',
    scaleIntro: () => (
      <>
        El modelo de tres perillas tiene un defecto fatal: solo puede responder “¿qué viene después de{' '}
        <em>the cat</em>?”. Un LLM real debe manejar <em>cualquier</em> texto. Así que, en lugar de guardar una
        puntuación por palabra, <b>calcula</b> las puntuaciones a partir del texto, con una cadena de pasos llamada{' '}
        <Term id="transformer">transformer</Term>. Esos pasos también están llenos de perillas: muchísimas.
      </>
    ),
    rulesTitle: 'Cinco reglas del juego',
    rulesIntro: 'Todo en esta app, y dentro de GPT, Claude o Gemini, se deriva de estas cinco reglas.',
    rules: [
      {
        title: 'El texto se convierte en números',
        body: () => (
          <>
            El texto se corta en <Term id="token">trozos de texto</Term>, y cada trozo se cambia por una lista de{' '}
            <Term id="embedding">números de significado</Term>. Los modelos nunca ven letras.
          </>
        ),
      },
      {
        title: 'El modelo es un gran cálculo lleno de perillas',
        body: () => (
          <>
            Multiplicar, sumar, comparar, repetir: <Term id="layer">pisos</Term> de{' '}
            <Term id="attention">mirar atrás</Term> y <Term id="ffn">pensar</Term>, y cada paso usa perillas aprendidas.
            Dentro no hay reglas escritas a mano ni bases de datos.
          </>
        ),
      },
      {
        title: 'Sale una probabilidad para cada posible trozo siguiente',
        body: () => (
          <>
            No una respuesta: una <Term id="probability">probabilidad</Term> para cada trozo de su{' '}
            <Term id="vocabulary">diccionario</Term>. Luego se <Term id="sampling">elige</Term> un trozo.
          </>
        ),
      },
      {
        title: 'Escribir es adivinar una y otra vez',
        body: () => (
          <>
            El trozo elegido se añade al texto y todo el juego vuelve a empezar,{' '}
            <Term id="autoregressive">un trozo a la vez</Term>, hasta una <Term id="stopToken">señal de “terminé”</Term>.
          </>
        ),
      },
      {
        title: 'Aprender es empujar perillas, una y otra vez',
        body: () => (
          <>
            El <Term id="training">entrenamiento</Term> le muestra al modelo texto real, mide cuánto se{' '}
            <Term id="loss">equivocó</Term> en cada adivinanza y empuja cada perilla para que se equivoque un poco menos.
            Usar el modelo después (<Term id="inference">inferencia</Term>) no cambia nada en su interior.
          </>
        ),
      },
    ],
    nextPlay: 'Mira jugar a uno de verdad, paso a paso',
    nextChat: 'O salta a cómo funcionan los asistentes de chat',
    acLabel: 'Escribe lo que quieras. Solo ha leído frases cortas en inglés sobre mascotas, así que conoce mejor las palabras de mascotas.',
    acGuesses: 'Sus adivinanzas para el siguiente trozo:',
    acHint: () => (
      <>
        Haz clic en una adivinanza para aceptarla y mira las nuevas. Ese ciclo, adivinar y añadir, es como escribe todo
        LLM. El <b>·</b> significa “empieza una palabra nueva”.
      </>
    ),
    dialsExamples: () => (
      <>
        Los ejemplos de <Term id="training" tech={false}>entrenamiento</Term>: 7 frases
      </>
    ),
    dialsPerfect: 'Un modelo perfecto diría: “sat” 4 veces de 7, “ate” 2 de 7, “ran” 1 de 7.',
    dialsMachine: () => (
      <>
        El modelo: 3 perillas → <Term id="softmax">puntuaciones → porcentajes</Term>
      </>
    ),
    dialAria: (word: string) => `perilla de “${word}”`,
    justRight: 'justo bien',
    turnDown: 'bájala',
    turnUp: 'súbela',
    dragHint: 'Arrastra una perilla hacia arriba o hacia abajo (o selecciónala y usa las flechas del teclado).',
    target: (p: string) => `objetivo ${p}`,
    lossLabel: 'Puntuación de error',
    lowest: (value: string) => `mínimo posible: ${value}`,
    trainHint: () => (
      <>
        Gira tú las perillas, o deja que lo haga <Term id="gradientDescent">bajar la cuesta</Term>: cada empujoncito lee
        la <Term id="gradient">pista de hacia dónde girar</Term> bajo cada perilla y la gira un poco en esa dirección.
      </>
    ),
    oneNudge: 'Un empujoncito',
    train60: 'Entrenar (60 empujoncitos)',
    scramble: 'Desordenar',
    reset: 'Reiniciar',
    chartY: 'error a lo largo de los empujoncitos',
    chartX: 'empujoncitos →',
    dialsOutro: 'Esa es toda la idea del entrenamiento. Un LLM real hace exactamente esto con miles de millones de perillas y billones de ejemplos.',
    scaleLabel: 'Número de perillas (parámetros). Cada línea de la cuadrícula es 10× más que la anterior.',
    scaleThree: 'Modelo de tres perillas',
    scaleOurs: 'Nuestro LLM pequeñito',
    scaleOutro: () => (
      <>
        Los modelos punteros más nuevos (GPT-4 y posteriores, Claude, Gemini) no publican su tamaño; las estimaciones
        públicas van de cientos de miles de millones a billones de perillas. La receta es la misma con la que puedes
        jugar en esta app:{' '}
        <Term id="token" tech={false}>
          trozos
        </Term>{' '}
        → <Term id="embedding" tech={false}>números de significado</Term> → <Term id="layer" tech={false}>pisos</Term>{' '}
        → <Term id="logits" tech={false}>puntuaciones</Term> → <Term id="sampling" tech={false}>elegir</Term>.
      </>
    ),
  },

  play: {
    stageNames: {
      prompt: 'Tu texto',
      tokens: 'Cortar en trozos',
      embed: 'Trozos → números',
      attention: 'Mirar atrás',
      ffn: 'Pensar',
      layers: 'Repetir pisos',
      logits: 'Puntuar cada trozo',
      softmax: 'Puntuaciones → probabilidades',
      sample: 'Girar y elegir',
      append: 'Añadir y otra vez',
    },
    title: 'Una vuelta por token',
    sub: (params: string) => (
      <>
        Cada vuelta a este tablero escribe un nuevo <Term id="token">trozo de texto</Term>, calculado en directo por un{' '}
        <Term id="llm">LLM</Term> real de {params}{' '}
        <Term id="parameter" tech={false}>
          perillas
        </Term>{' '}
        en tu navegador.
      </>
    ),
    modelAria: 'Qué modelo juega',
    promptLabel: () => (
      <>
        Tu texto (<Term id="llm" tech={false}>prompt</Term>)
      </>
    ),
    start: 'Empezar',
    tryLabel: 'Prueba',
    back: 'Atrás',
    prevAria: 'Casilla anterior',
    nextLap: 'Siguiente vuelta',
    nextSquare: 'Siguiente casilla',
    playLap: 'Jugar la vuelta',
    playLapTitle: 'Mueve la ficha por toda esta vuelta',
    writeAll: 'Escribirlo todo',
    writeAllTitle: 'Seguir dando vueltas hasta que el texto esté terminado',
    pause: 'Pausa',
    restart: 'Reiniciar desde el prompt',
    textSoFar: 'Texto hasta ahora',
    pickedNotAdded: 'elegido, aún no añadido',
    inView: (n: number, max: number) => `${n}/${max} tokens a la vista`,
    startBadge: 'inicio',
    nextLapArrow: 'siguiente vuelta',
    moreBelow: 'Más abajo',
    lap: 'Vuelta',
    lapReading: 'leyendo tu texto',
    piecesWritten: (count: number) =>
      count === 1 ? `${count} trozo escrito` : `${count} trozos escritos`,
  },

  stages: {
    inReal: 'En GPT, Claude, Gemini…',
    squareAria: (n: number, name: string) => `Casilla ${n}: ${name}`,
    decodeNote: (lap: number) => (
      <>
        Vuelta {lap}: solo se procesa el trozo <b>más reciente</b>. Los trozos anteriores ya se calcularon en vueltas
        previas y se reutilizan desde la <Term id="kvCache">memoria del trabajo anterior</Term>. Las filas atenuadas son
        las reutilizadas.
      </>
    ),
    prompt: {
      title: 'Entra tu texto',
      real: 'exactamente igual: el modelo recibe texto y devuelve puntuaciones para el siguiente trozo. Nada más.',
      body: () => (
        <>
          <p>
            Un modelo de lenguaje solo hace <b>una</b> cosa: mirar un texto y adivinar qué trozo viene después.
          </p>
          <p>
            Para escribir una respuesta entera juega en este tablero una vez por trozo, añade cada adivinanza al texto y
            vuelve a empezar. Ese ciclo se llama <Term id="autoregressive">un trozo a la vez, una y otra vez</Term>.
          </p>
        </>
      ),
      receives: (model: string, lap: number) => `Lo que recibe ${model} · vuelta ${lap}`,
      chatNote: () => (
        <>
          Esto es un chat: la app lo aplanó en un único texto usando un <Term id="chatTemplate">formato de guion</Term>.
          Las fichas oscuras son <Term id="specialToken">acotaciones</Term>. El modelo simplemente continúa el texto
          después de <code>&lt;bot&gt;</code>.
        </>
      ),
      loop: ['texto', 'adivinar el siguiente trozo', 'añadirlo', 'repetir'],
      dropped: (chars: string) => (
        <>
          Se quitaron caracteres que este tokenizador pequeñito no sabe leer: <b>{chars}</b>. Los tokenizadores reales
          trabajan con bytes en bruto, así que pueden leer cualquier cosa.
        </>
      ),
    },
    tokens: {
      title: 'Cortar el texto en trozos',
      real: 'usan la misma idea (BPE) con 50 000–250 000 trozos aprendidos a partir de bytes, así que pueden leer cualquier idioma, emoji o código.',
      body: () => (
        <>
          <p>
            El modelo no sabe leer letras. Un <Term id="tokenizer">cortador de texto</Term> corta el texto en{' '}
            <Term id="token">trozos</Term> y reemplaza cada uno por su número en el{' '}
            <Term id="vocabulary">diccionario de trozos</Term>.
          </p>
          <p>
            El diccionario se construyó <Term id="bpe">pegando los pares frecuentes</Term>: se empieza con letras
            sueltas, se pega el par más frecuente y se repite. Las palabras comunes acaban siendo un solo trozo; las raras
            se deletrean.
          </p>
        </>
      ),
      label: 'Los trozos y sus números de ID · haz clic en uno para ver cómo se pegó',
      built: (word: string) => `Cómo se construye “${word}”, fusión a fusión`,
      glued: (a: string, b: string, count: number) =>
        `se pegó “${a}”+“${b}” (visto ${count}× en el texto de entrenamiento)`,
      hint: () => (
        <>
          El <b>·</b> marca “aquí empieza una palabra nueva” (el espacio forma parte del trozo). Prueba en la caja del
          prompt una palabra que el modelo nunca vio, como “hamster”: se parte en trozos más pequeños.
        </>
      ),
      shelf: (n: number) => (
        <>
          El diccionario completo: <b className="num">{n}</b> trozos (resaltados = están en tu texto)
        </>
      ),
    },
    embed: {
      title: 'Cambiar cada trozo por sus números de significado',
      real: (d: number) =>
        `la misma búsqueda, pero con miles de números por trozo (GPT-3: 12 288). El nuestro usa ${d}.`,
      body: (d: number) => (
        <>
          <p>
            Cada trozo del diccionario tiene una fila de {d} números aprendidos, sus{' '}
            <Term id="embedding">números de significado</Term>. El modelo simplemente busca la fila de cada trozo.
          </p>
          <p>
            Nadie escribió estos números a mano. El entrenamiento los fue empujando hasta que los trozos que se usan de
            la misma forma tuvieron filas parecidas. Por eso los animales se agrupan en el mapa.
          </p>
        </>
      ),
      label: (d: number) => (
        <>
          Cada trozo se convierte en una <Term id="vector">lista de {d} números</Term> · magenta = positivo, turquesa =
          negativo
        </>
      ),
      mapLabel: (d: number) =>
        `El mapa del significado: cada palabra de las historias, comprimida de ${d} números a 2 para poder dibujarla`,
      mapAria: 'Mapa 2D de los embeddings de palabras',
    },
    attention: {
      title: 'Mirar atrás a los trozos importantes',
      real: 'los mismos pasos, pero con decenas de observadores en paralelo por piso (GPT-3: 96) y de 30 a 130 pisos.',
      body: () => (
        <>
          <p>
            Cada trozo se pregunta: “¿qué trozos anteriores me importan?”. Lanza una{' '}
            <Term id="qkv">pregunta (query)</Term>, la compara con la etiqueta (key) de cada trozo anterior y mezcla el
            contenido (value) de los que mejor coinciden.
          </p>
          <ol className="substeps">
            <li>
              Primero, <Term id="norm">nivelar los números</Term>.
            </li>
            <li>
              <Term id="position">Añadir el orden de las palabras</Term> girando la query y la key.
            </li>
            <li>
              Puntuar cada pareja, <Term id="causalMask">sin mirar nunca adelante</Term>.
            </li>
            <li>
              <Term id="softmax">Convertir las puntuaciones en partes</Term> que suman 100 %.
            </li>
            <li>
              Mezclar los contenidos y <Term id="residual">sumarlos a las notas acumuladas</Term>.
            </li>
          </ol>
        </>
      ),
      layerAria: 'Capa',
      headAria: 'Cabeza',
      looker: (n: number) => `Observador ${n}`,
      headsTerm: 'observadores en paralelo',
      where: (word: string) => `Adónde mira “${word}” · haz clic en cualquier trozo para cambiar quién mira`,
      arcsAria: 'arcos de atención',
      futureTitle: 'trozo futuro: oculto por la máscara causal',
      insight: (from: string, p: string, to: string) => (
        <>
          “{from}” le dedica <b>{p}</b> de su atención a “{to}”.
        </>
      ),
      noPeek: ' Los trozos de la derecha están ocultos: prohibido mirar adelante.',
      fullTable: (floor: number, looker: number) =>
        `Ver la tabla completa: cada trozo × cada trozo (piso ${floor}, observador ${looker})`,
      tableNote: () => (
        <>
          Filas = quién mira, columnas = a quién se mira, números = % de atención. Las celdas rayadas son el futuro,
          bloqueado por la regla de <Term id="causalMask">prohibido mirar adelante</Term>.
        </>
      ),
      rawScores: (word: string) => (
        <>
          Ver las puntuaciones de coincidencia brutas de “{word}” (<Term id="qkv" tech={false}>query · key</Term>)
        </>
      ),
      afterSoftmax: (p: string) => `→ ${p} tras el softmax`,
    },
    ffn: {
      title: 'Pensarlo bien',
      real: 'este paso contiene cerca de dos tercios de todas las perillas. GPT-3 tiene 49 152 neuronas por piso; el nuestro, 32.',
      body: (hidden: number) => (
        <>
          <p>
            Ahora cada trozo se procesa por su cuenta en una pequeña red de {hidden}{' '}
            <Term id="neuron">detectores de rasgos</Term>. Cada uno se enciende cuando reconoce un patrón que aprendió
            en el entrenamiento, como “estamos dentro de una frase sobre un pájaro”.
          </p>
          <p>
            Las neuronas encendidas escriben sus hallazgos en las <Term id="residual">notas acumuladas</Term>. Una{' '}
            <em>compuerta</em> decide cuánto de cada neurona pasa (esa es la “GLU” de SwiGLU).
          </p>
        </>
      ),
      showingLast: (word: string) =>
        `Se muestra el último trozo, “${word}”, aquel cuyas notas predicen el siguiente trozo.`,
      neuronsLabel: (n: number) => `${n} neuronas · tamaño = con cuánta fuerza se activa cada una`,
      neuronTitle: (i: number, value: string) => `neurona ${i}: ${value}`,
      before: 'notas antes',
      findings: '+ hallazgos',
      after: '= notas después',
    },
    layers: {
      title: 'Repetir en cada piso',
      real: 'GPT-3 apila 96 pisos; los grandes modelos actuales usan entre 60 y 130 aproximadamente. Cada piso tiene sus propias perillas.',
      body: (layers: number) => (
        <>
          <p>
            “Mirar atrás” + “pensar” forman juntos un <Term id="layer">piso del edificio</Term>. Los modelos apilan pisos
            idénticos; cada uno lee las notas que dejó el piso de abajo y añade más. El nuestro tiene {layers}.
          </p>
          <p>
            Echa un vistazo a las notas después de cada paso: si forzáramos una adivinanza justo ahí, ¿cuál sería? Mira
            cómo la adivinanza se afina a medida que sube.
          </p>
        </>
      ),
      rowStart: 'Inicio: números de significado',
      rowAfterAttn: (floor: number) => `Piso ${floor} · tras mirar atrás`,
      rowAfterFfn: (floor: number) => `Piso ${floor} · tras pensar`,
      label: (word: string) => (
        <>
          Las <Term id="residual">notas acumuladas</Term> de “{word}”, piso a piso, con la adivinanza que darían
        </>
      ),
      lensNote:
        'Este truco de echar un vistazo se llama “logit lens”; los investigadores lo usan para estudiar qué piensan los modelos reales a mitad de camino.',
    },
    logits: {
      title: 'Puntuar cada posible trozo siguiente',
      real: 'lo mismo, pero para cada uno de 50 000–250 000 trozos, en todos y cada uno de los pasos.',
      body: (vocab: number) => (
        <>
          <p>
            Las notas finales pasan por una última <Term id="norm">nivelación</Term> y se comparan con una fila aprendida
            para cada uno de los {vocab} trozos del diccionario. Cada comparación da una{' '}
            <Term id="logits">puntuación bruta</Term>.
          </p>
          <p>
            Más alta = “más probable que venga después”. Las puntuaciones pueden ser negativas; todavía no son
            porcentajes.
          </p>
        </>
      ),
      top: (vocab: number) => `Las 12 mejores de ${vocab} puntuaciones brutas`,
      more: (rest: number, lowest: string, score: string) => (
        <>
          …y {rest} trozos más con puntuaciones más bajas. La más baja es la de “{lowest}”, con{' '}
          <span className="num">{score}</span>.
        </>
      ),
    },
    softmax: {
      title: 'Convertir las puntuaciones en probabilidades',
      real: 'idéntico. Las apps de chat suelen poner el control de creatividad entre 0,2 y 1.',
      body: () => (
        <>
          <p>
            <Term id="softmax">Puntuaciones → porcentajes</Term> hace que todas las puntuaciones sean positivas y que
            sumen exactamente 100 %. Las puntuaciones más altas se llevan una parte <em>mucho</em> mayor.
          </p>
          <p>
            El <Term id="temperature">control de creatividad</Term> divide antes las puntuaciones. Deslízalo y mira cómo
            las probabilidades se agudizan (bajo) o se aplanan (alto).
          </p>
        </>
      ),
      total: (vocab: number, top10: string) => (
        <>
          Las {vocab} probabilidades suman <b>100 %</b>. Las 10 primeras que se ven aquí reúnen{' '}
          <b className="num">{top10}</b>.
        </>
      ),
      knob: 'Control de creatividad',
      low: '0 · siempre el favorito',
      high: '2 · desatado',
    },
    sample: {
      title: 'Girar la ruleta y elegir un trozo',
      real: 'la misma elección ponderada. Por eso preguntar dos veces puede dar dos respuestas distintas.',
      body: () => (
        <>
          <p>
            Cada trozo recibe una porción de la ruleta tan grande como su probabilidad. Un giro al azar elige uno: los
            trozos probables ganan a menudo; los improbables, a veces. Esto es{' '}
            <Term id="sampling">elegir el siguiente trozo</Term>.
          </p>
          <p>
            Antes, dos listas cortas recortan la larga cola: <Term id="topK">top-k</Term> conserva los k favoritos y{' '}
            <Term id="topP">top-p</Term> conserva favoritos hasta que sus probabilidades suman p. Pon el control en 0
            para <Term id="greedy">siempre el favorito</Term>.
          </p>
        </>
      ),
      wheelAria: 'ruleta de muestreo',
      spin: 'Girar',
      spinAgain: 'Girar otra vez',
      picked: 'Elegido',
      chance: (p: string) => `${p} de probabilidad`,
      spinPrompt: 'Gira la ruleta (o pulsa Siguiente casilla) para elegir.',
      topK: 'Tamaño de la lista corta',
      topP: 'Lista corta por probabilidad total',
      off: 'apagado',
      greedy: 'Control en 0: la ruleta tiene una sola porción. Mismo texto de entrada → mismo texto de salida, siempre.',
      slices: (visible: number, thin: number) =>
        `${visible} ${visible === 1 ? 'trozo tiene' : 'trozos tienen'} una porción visible; ${
          thin === 1 ? 'el otro recibe una tajada' : `los otros ${thin} reciben tajadas`
        } demasiado fina${thin === 1 ? '' : 's'} para verse (pero aún ${thin === 1 ? 'podría' : 'podrían'} ganar).`,
    },
    append: {
      title: 'Añadir el trozo y volver a empezar',
      real: 'una respuesta de 500 palabras son unas 650 vueltas. La KV cache es la razón por la que luego las palabras fluyen rápido.',
      body: (context: number) => (
        <>
          <p>
            El trozo elegido se pega al texto y la ficha vuelve a la casilla 2. Solo el trozo nuevo necesita trabajo: la{' '}
            <Term id="kvCache">memoria del trabajo anterior</Term> guarda la key y el value de cada trozo anterior.
          </p>
          <p>
            La primera vuelta leyó todo el prompt de una vez (<Term id="prefill">prefill</Term>); cada vuelta posterior
            maneja un trozo (decode). El juego termina cuando el modelo elige una{' '}
            <Term id="stopToken">señal de “terminé”</Term> o se queda sin{' '}
            <Term id="context">memoria a corto plazo</Term> ({context} trozos aquí).
          </p>
        </>
      ),
      added: 'Añadido al texto',
      endInsight: 'Esa es la señal de “terminé”: la app se detiene y muestra la respuesta.',
      nothing: 'Aún no se ha elegido nada: vuelve a la casilla 9 y gira.',
      kvLabel: () => (
        <>
          La <Term id="kvCache">KV cache</Term> tras esta vuelta: una fila por trozo, con las keys (K) y los values (V)
          guardados de cada piso
        </>
      ),
      kvK: (floor: number) => `piso ${floor} K`,
      kvV: (floor: number) => `piso ${floor} V`,
      startLap: (n: number) => `Empezar la vuelta ${n}`,
    },
  },

  chat: {
    title: 'Cómo se hacen los asistentes de chat',
    lede: () => (
      <>
        ChatGPT, Claude, Gemini y Copilot son aplicaciones construidas alrededor de un LLM: el mismo tipo de adivinador
        del siguiente trozo que conociste en el tablero. Dos ingredientes lo convierten en un asistente: la conversación
        se <b>formatea como un único texto largo</b>, y el modelo recibe <b>entrenamiento extra</b> para interpretar el
        papel del asistente. Aquí tienes cada ingrediente, en directo.
      </>
    ),
    templateTitle: 'En secreto, el chat es un único texto largo',
    templateIntro: () => (
      <>
        Las burbujas son para los humanos. Antes de que el modelo vea nada, la app pega la conversación en un único texto
        usando un <Term id="chatTemplate">formato de guion</Term> con <Term id="specialToken">acotaciones</Term>.
      </>
    ),
    versusTitle: 'Mismo cerebro, distinta crianza',
    versusIntro: (chats: number) => (
      <>
        Los dos modelos comparten el mismo plano. El <Term id="baseModel">continuador de texto en bruto</Term> solo leyó
        historias. El modelo de chat estudió después {chats} conversaciones de ejemplo (
        <Term id="sft">aprender a ser un asistente</Term>). Los dos reciben exactamente el texto de arriba. Cambia la
        pregunta o las instrucciones y mira cómo cambian las respuestas.
      </>
    ),
    stagesTitle: 'Tres etapas de entrenamiento',
    stagesIntro: 'Todo asistente de chat moderno se entrena aproximadamente en estas tres etapas.',
    prefTitle: 'Enséñale tus gustos: ajuste por preferencias, en directo',
    prefIntro: () => (
      <>
        La etapa 3 en acción. El modelo muestra dos respuestas, tú eliges la que prefieres, y el modelo se empuja hacia
        ella con <Term id="preference">DPO</Term>, un método que se usa en modelos de chat reales.
      </>
    ),
    extrasTitle: 'Lo que añaden encima los grandes asistentes',
    extrasIntro:
      'Todo lo anterior funciona igual a gran escala. Los asistentes punteros añaden algunas capas más, todas construidas con el mismo juego del siguiente trozo.',
    extras: {
      scale: {
        title: 'Muchísimo más de todo',
        body: (stories: number) => (
          <>
            Billones de trozos de entrenamiento en lugar de {stories} frases, muchos más{' '}
            <Term id="layer">pisos</Term> y una <Term id="context">memoria a corto plazo</Term> de cientos de miles de
            trozos, así que caben libros enteros en una conversación.
          </>
        ),
      },
      moe: {
        title: 'Despertar solo a los especialistas necesarios',
        body: () => (
          <>
            Muchos modelos punteros usan un <Term id="moe">equipo de especialistas</Term>: un pequeño enrutador envía
            cada trozo solo a unas pocas subredes en vez de activar todas las perillas, manteniendo rápidos a los modelos
            gigantes.
          </>
        ),
      },
      reasoning: {
        title: 'Pensar antes de responder',
        body: () => (
          <>
            Los modelos de “razonamiento” escriben primero notas de borrador y luego la respuesta. Las notas son trozos
            normales, generados vuelta a vuelta; simplemente le dan al modelo más vueltas para resolver las cosas.
          </>
        ),
      },
      tools: {
        title: 'Usar herramientas',
        body: () => (
          <>
            Para buscar en la web o ejecutar código, el modelo escribe en su respuesta una petición con un formato
            especial. La app la ejecuta, pega el resultado de vuelta en el texto y el modelo continúa desde ahí.
          </>
        ),
      },
      media: {
        title: 'Imágenes y sonido',
        body: () => (
          <>
            Las imágenes y el audio se cortan en parches, se convierten también en{' '}
            <Term id="embedding">números de significado</Term> y se colocan en el mismo flujo que los trozos de texto.
          </>
        ),
      },
      safety: {
        title: 'Entrenamiento de seguridad',
        body: () => (
          <>
            Más <Term id="preference">ajuste por preferencias</Term> y reglas en las{' '}
            <Term id="systemPrompt">instrucciones entre bastidores</Term> enseñan al modelo a rechazar peticiones dañinas
            y a admitir la incertidumbre. Aun así, solo está desplazando probabilidades; por eso todavía pueden aparecer{' '}
            <Term id="hallucination">disparates dichos con seguridad</Term>.
          </>
        ),
      },
    },
    trainCta: 'Entrena un modelo tú mismo',
    sysLabel: () => (
      <>
        <Term id="systemPrompt">Instrucciones entre bastidores</Term>, escritas por quien hizo la app
      </>
    ),
    sysAria: 'System prompt',
    yourQuestion: 'Tu pregunta',
    animals: { cat: 'gato', dog: 'perro', bird: 'pájaro', fish: 'pez' },
    whatYouSee: 'Lo que ves tú',
    appInstructions: (system: string) => `Instrucciones de la app: “${system}”`,
    typingAria: 'el asistente está escribiendo',
    modelSees: (n: number) => `Lo que ve el modelo: ${n} ${n === 1 ? 'trozo' : 'trozos'}`,
    continueNote: () => (
      <>
        La única tarea del modelo: continuar este texto. Lo que escriba después de <code>&lt;bot&gt;</code> se convierte
        en la respuesta, y la app se detiene en cuanto escribe <code>&lt;end&gt;</code>.
      </>
    ),
    replay: 'Repetir',
    baseSub: 'preentrenado solo con historias',
    chatSub: 'preentrenado y luego ajustado con chats',
    answered: () => (
      <>
        Respondió y luego escribió <code>&lt;end&gt;</code>, así que la app se detuvo.
      </>
    ),
    cutOff: (n: number) =>
      `Nunca aprendió el formato de chat, así que continúa el texto como si fuera una historia y nunca dice que ha terminado. La app lo cortó tras ${n} ${n === 1 ? 'trozo' : 'trozos'}.`,
    stages: {
      preTerm: 'Leerlo todo',
      preBody: 'Adivinar el siguiente trozo de texto corriente, una y otra vez. El modelo aprende palabras, gramática y datos.',
      preOurs: (n: number, example: string) => (
        <>
          <b>El nuestro:</b> {n} frases sobre mascotas, como “{example}”
        </>
      ),
      preReal: () => (
        <>
          <b>Real:</b> billones de trozos de páginas web, libros y código, durante semanas en miles de GPU.
        </>
      ),
      sftTerm: 'Aprender a ser un asistente',
      sftBody: () => (
        <>
          El mismo entrenamiento, pero con conversaciones de ejemplo, y{' '}
          <Term id="lossMask">solo se califica la respuesta</Term> (resaltada):
        </>
      ),
      sftData: (n: number) => (
        <>
          <b>El nuestro:</b> {n} conversaciones. <b>Real:</b> cientos de miles o más, muchas escritas o revisadas por
          personas.
        </>
      ),
      prefTerm: 'Aprender lo que prefiere la gente',
      prefBody: () => (
        <>
          Las personas comparan dos respuestas y eligen la mejor. El modelo se empuja hacia las ganadoras, medido respecto
          a una <Term id="referenceModel">copia congelada del “antes”</Term> para que no se aleje demasiado.
        </>
      ),
      prefData: () => (
        <>
          <b>El nuestro:</b> tus clics, justo abajo. <b>Real:</b> enormes cantidades de comparaciones (RLHF, DPO y
          similares).
        </>
      ),
    },
    pref: {
      question: 'Pregunta',
      which: '¿Qué respuesta prefieres? Prueba a elegir la “incorrecta” para ver hasta dónde puede la gente dirigir un modelo.',
      nudging: (step: number) => (
        <>
          Empujando: paso <b className="num">{step}</b> de 16. Cada paso hace más probable tu elección y menos probable
          la otra, en comparación con la copia congelada.
        </>
      ),
      undo: 'Deshacer el ajuste',
      chanceLabel: 'Probabilidad de que el modelo escriba exactamente cada respuesta',
      aBefore: 'A antes',
      aNow: 'A ahora',
      bBefore: 'B antes',
      bNow: 'B ahora',
      askNow: 'Pregúntale ahora y responde:',
      realNote:
        'En los modelos reales, el ajuste por preferencias usa miles de comparaciones para moldear el estilo, la utilidad y la seguridad, no para cambiar hechos.',
    },
    hallucTitle: 'Por qué alucinan los LLM, en directo',
    hallucIntro: () => (
      <>
        Pregúntale al modelo de chat algo que nunca vio al entrenarse. Como <Term id="softmax">softmax</Term> obliga
        siempre a que todas las probabilidades sumen 100 %, el modelo no tiene un botón de “no lo sé”: aun así elige los
        trozos con mayor puntuación y escribe <Term id="hallucination">disparates dichos con seguridad</Term>.
      </>
    ),
    halluc: {
      pickLabel: 'Pregunta por un animal que nunca estuvo en sus datos',
      inputAria: 'Pregunta desconocida',
      splitLabel: (n: number) => `Cómo trocea el tokenizer tu pregunta (${n} trozos · amarillo = roto en letras sueltas)`,
      splitNote: 'Las palabras fuera de sus historias de mascotas se parten en trocitos que apenas sabe conectar.',
      replyLabel: 'Lo que el modelo de chat real responde de todos modos',
      probsLabel: 'Sus 5 probabilidades reales más altas para el primer token de la respuesta',
      whyNote: () => (
        <>
          Cada vuelta tiene que elegir <em>algún</em> trozo del diccionario. Alta probabilidad significa “lo más probable
          según los patrones que vi”, nunca “hecho verificado”.
        </>
      ),
    },
    ctxTitle: 'La ventana de contexto: por qué los chats largos “olvidan”',
    ctxIntro: (max: number) => (
      <>
        Un modelo solo puede mirar su <Term id="context">memoria a corto plazo</Term> ({max} trozos aquí). Añade turnos a
        esta conversación y mira cómo los primeros mensajes se salen por la izquierda: una vez fuera de vista, el modelo
        literalmente ya no puede verlos.
      </>
    ),
    ctxLab: {
      fewer: 'Menos turnos',
      addTurn: 'Añadir turno',
      count: (total: number, max: number, dropped: number) =>
        `${total} / ${max} tokens${dropped > 0 ? ` · ${dropped} fuera` : ' · todos visibles'}`,
      droppedTitle: 'fuera de la ventana de contexto: invisible para el modelo',
      overflowNote: (dropped: number) =>
        `Los primeros ${dropped} trozos (tachados) quedaron fuera de la ventana de 32 tokens, incluidas las instrucciones del sistema y los primeros turnos.`,
      fitsNote: (max: number) => `Todo cabe en la ventana de ${max} tokens, así que el modelo ve todo el historial.`,
      replyLabel: 'Respuesta en directo del modelo (viendo solo las fichas visibles):',
    },
    ragTitle: 'Memoria externa: buscar primero, responder después',
    ragIntro: () => (
      <>
        No hace falta reentrenar un modelo para darle notas nuevas. <Term id="rag">RAG</Term> convierte tu consulta en{' '}
        <Term id="embedding">números de significado</Term>, encuentra la nota más parecida, la pega en el prompt y deja
        que el modelo continúe.
      </>
    ),
    ragLab: {
      queryLabel: 'Consulta de búsqueda (codificada con los pesos reales del modelo)',
      scoresLabel: 'Similitud coseno real entre tu consulta y cada nota',
      topMatch: 'mejor coincidencia → pegada en el prompt',
      injectedLabel: 'El prompt aumentado (azul = nota recuperada, amarillo = continuación real del modelo)',
      howNote: () => (
        <>
          Como la nota correcta está ahora dentro de la <Term id="context">ventana de contexto</Term>, la atención puede
          leerla directamente sin cambiar ningún peso.
        </>
      ),
    },
    toolTitle: 'Llamada a herramientas: cómo actúan los agentes de IA',
    toolIntro: () => (
      <>
        Un LLM no puede ejecutar código ni buscar en la web por sí solo. En su lugar, la{' '}
        <Term id="toolCalling">llamada a herramientas</Term> convierte las acciones en texto: el modelo escribe una
        petición, la app la ejecuta y pega el resultado en el mismo flujo, y el modelo sigue escribiendo.
      </>
    ),
    toolLab: {
      scenarioAria: 'Escenario de agente',
      scenarios: { pet: 'Buscar un dato de mascota', calc: 'Usar una calculadora' },
      nextStep: 'Siguiente paso',
      steps: ['Usuario pregunta', 'Llama herramienta', 'La app ejecuta', 'Modelo responde'],
      stepNotes: [
        () => <>El usuario pregunta algo que el modelo no debería adivinar de memoria.</>,
        () => <>En lugar de adivinar, el modelo escribe una petición estructurada: solo tokens normales en el flujo.</>,
        () => <>La app detecta <code>&lt;tool_call&gt;</code>, ejecuta la herramienta real y pega el resultado.</>,
        () => <>Ahora la respuesta está en el contexto: el modelo la lee y escribe una contestación fundamentada.</>,
      ],
      streamTokens: (n: number) => `${n} trozos en el flujo hasta ahora`,
      note: 'Los agentes simplemente repiten este bucle —llamar a una herramienta, leer el resultado, decidir el siguiente paso— hasta terminar.',
    },
  },

  train: {
    title: 'Laboratorio de entrenamiento: haz crecer un modelo desde cero',
    lede: (params: string, stories: number) => (
      <>
        Empieza con {params} <Term id="parameter">perillas</Term> aleatorias que no saben nada, muéstrales {stories}{' '}
        frases sobre mascotas una y otra vez, y mira cómo se convierten en un modelo que escribe. Esto es{' '}
        <Term id="training">entrenamiento</Term> real, sucediendo ahora mismo en tu navegador.
      </>
    ),
    settings: 'Ajustes',
    steps: 'Pasos de entrenamiento',
    stepSize: 'Tamaño del paso',
    lrLow: 'diminuto: lento',
    lrHigh: 'enorme: caótico',
    seed: 'Perillas iniciales aleatorias (semilla)',
    pause: 'Pausa',
    resume: 'Reanudar',
    trainNew: 'Entrenar uno nuevo',
    start: 'Empezar el entrenamiento',
    stop: 'Detener',
    progressAria: 'progreso del entrenamiento',
    step: (step: number, total: number) => `paso ${step} / ${total}`,
    done: () => (
      <>
        ¡Listo! Tu modelo ya está disponible como <b>“Tu modelo”</b> en el tablero.
      </>
    ),
    playCta: 'Juega con tu modelo',
    cycle: (params: string) => (
      <>
        <li>
          <b>Tomar un puñado</b> de 8 fragmentos de las frases (<Term id="batch">tanda de práctica</Term>).
        </li>
        <li>
          <b>Adivinar</b> cada siguiente trozo en ellos, exactamente como en el tablero.
        </li>
        <li>
          <b>Puntuar el error</b> de cada adivinanza (<Term id="loss">pérdida</Term>).
        </li>
        <li>
          <b>Pasar la culpa hacia atrás</b> por cada paso para saber hacia dónde girar cada perilla (
          <Term id="backprop">retropropagación</Term>).
        </li>
        <li>
          <b>Empujar las {params} perillas</b> un poquito (<Term id="optimizer">AdamW</Term>). Repetir.
        </li>
      </>
    ),
    chartTitle: () => (
      <>
        El <Term id="loss">error</Term> bajando
      </>
    ),
    legend: () => (
      <>
        <i style={{ background: 'var(--read)' }} /> tu modelo <i style={{ background: 'var(--board-line)' }} /> el
        modelo base incluido
      </>
    ),
    chartY: 'pérdida',
    chartX: 'pasos de entrenamiento →',
    blind: (vocab: number, value: string) =>
      `Adivinar a ciegas entre ${vocab} trozos daría una puntuación de unos ${value}; unas perillas aleatorias empiezan todavía peor. Nunca llega a 0, porque muchas frases tienen de verdad varias palabras siguientes posibles.`,
    watchTitle: 'Míralo aprender: sus adivinanzas favoritas ahora mismo',
    watchEmpty: 'Pulsa “Empezar el entrenamiento”. Antes del primer paso, las adivinanzas son ruido aleatorio.',
    mapTitle: () => (
      <>
        El <Term id="embedding">mapa del significado</Term> organizándose solo
      </>
    ),
    mapLegend: () => (
      <>
        <span className="key-dot g-a" /> animales <span className="key-dot g-f" /> comida{' '}
        <span className="key-dot g-v" /> acciones <span className="key-dot g-p" /> lugares. Las palabras parecidas se
        van acercando a medida que avanza el entrenamiento, aunque nadie le dijo al modelo que eran parecidas.
      </>
    ),
    mapEmpty: 'El mapa aparece cuando empieza el entrenamiento.',
    mapAria: 'mapa de embeddings',
    lrTitle: () => (
      <>
        El <Term id="learningRate">calendario del tamaño del paso</Term>
      </>
    ),
    lrX: 'pasos →',
    lrNote: (grad: string) => (
      <>
        El entrenamiento real de los LLM también lo hace: pasos pequeños para calentar, pasos grandes y luego pasos cada
        vez más pequeños para asentarse. Tamaño del gradiente ahora mismo: <span className="num">{grad}</span>.
      </>
    ),
  },

  inside: {
    title: 'Dentro de la caja: todas y cada una de las perillas',
    lede: (total: string) => (
      <>
        Este es el modelo entero. {total} números, nada más: ni listas de palabras, ni reglas, ni base de datos. Cada
        cuadrado de abajo es un <Term id="parameter">número aprendido</Term>; el magenta es positivo y el turquesa,
        negativo. Todo lo que el modelo “sabe” está en estos patrones.
      </>
    ),
    modelAria: 'Modelo',
    whereTitle: 'Dónde viven las perillas',
    stackAria: 'proporción de parámetros por parte',
    groups: {
      emb: 'Números de significado',
      attn: 'Mirar atrás',
      ffn: 'Pensar',
      norm: 'Niveladores',
      head: 'Puntuador',
    },
    legendNote:
      'En un modelo pequeñito, las tablas del diccionario (números de significado y puntuador) ocupan una gran parte. En los modelos grandes es al revés: las partes de pensar y mirar atrás contienen la inmensa mayoría de las perillas.',
    quantTitle: 'Encoger el modelo: cuantización, en directo',
    quantIntro: () => (
      <>
        Prueba a <Term id="quantization">redondear las perillas</Term> a menos bits. Cada cuadrícula de abajo se actualiza
        al instante: observa cómo los tonos suaves pasan a franjas gruesas mientras la predicción aguanta… hasta 2 bits.
      </>
    ),
    quantAria: 'Precisión de pesos',
    quantBits: (b: number) => (b === 32 ? '32 bits (completo)' : `${b} bits`),
    quantMemLabel: 'Memoria para todos los pesos',
    quant70b: (gb: string) => `A escala 70B: ~${gb} GB`,
    quantTestLabel: (prompt: string) => `Prueba en directo: “${prompt} …” (esperado: bone)`,
    quantOk: 'Sigue prediciendo la palabra correcta: modelo más pequeño, misma respuesta.',
    quantBroken: 'Demasiado tosco: el redondeo destruyó los patrones sutiles y rompió la predicción.',
    sectionIn: 'Entrada: el diccionario de números de significado',
    sectionFloor: (floor: number) => `Piso ${floor}: mirar atrás y luego pensar`,
    sectionOut: 'Salida: nivelador final y puntuador',
    tensors: {
      tok_emb: 'Números de significado: una columna por trozo',
      attn_norm: 'Nivelador antes de mirar atrás',
      wq: 'Creador de preguntas',
      wk: 'Creador de etiquetas',
      wv: 'Creador de contenido',
      wo: 'Mezclador tras mirar atrás',
      ffn_norm: 'Nivelador antes de pensar',
      w_gate: 'Compuertas de las neuronas',
      w_up: 'Entradas de las neuronas',
      w_down: 'Salidas de las neuronas',
      final_norm: 'Nivelador final',
      lm_head: 'Puntuador: una columna por trozo',
    },
    sideways: ' · mostrado de lado',
    hover: (row: number, col: number, piece: string | null, value: string) =>
      `fila ${row}, columna ${col}${piece !== null ? ` · trozo “${piece}”` : ''}: ${value}`,
    tensorAria: (plain: string, rows: number, cols: number) => `${plain}: ${rows} por ${cols} números`,
    hoverHint: 'Pasa el cursor por la cuadrícula para leer una perilla.',
  },

  glossaryPage: {
    title: 'Glosario',
    lede: 'Cada palabra que se usa en esta app, primero en lenguaje sencillo y con el término que usan los ingenieros al lado. Te encontrarás exactamente estos términos en artículos sobre GPT, Claude, Gemini o Llama.',
    find: 'Busca una palabra',
    placeholder: 'p. ej., atención, token, temperatura',
    none: (q: string) => `Ninguna palabra coincide con “${q}”. Prueba con una búsqueda más corta.`,
  },

  viz: {
    listOf: (n: number) => `lista de ${n} ${n === 1 ? 'número' : 'números'}`,
    futureCell: 'oculto: token futuro',
  },

  store: {
    base: 'Modelo base (preentrenado con historias)',
    chat: 'Modelo de chat (ajustado para responder)',
    yours: 'Tu modelo (entrenado en esta pestaña)',
  },

  codePage: {
    navTitle: 'Por dentro: el código',
    back: 'Volver a lo básico',
    title: 'El LLM real que corre en tu navegador',
    lede: (params: string) => (
      <>
        Cada número de esta app lo calcula en directo un verdadero{' '}
        <Term id="transformer">transformer solo-decodificador</Term> estilo Llama de {params} parámetros, escrito desde
        cero en TypeScript: sin servidor, sin claves API, sin librerías de ML. Aquí tienes su arquitectura y su código
        real.
      </>
    ),
    archTitle: 'Arquitectura de un vistazo',
    archIntro: () => (
      <>
        La misma tubería que GPT, Claude, Gemini y Llama, encogida para que cada matriz quepa en pantalla:
      </>
    ),
    steps: {
      tok: {
        title: '1. Tokenizer BPE',
        desc: (v: number, ctx: number) => `Parte el texto en ${v} trozos aprendidos (máx. ${ctx} en contexto).`,
      },
      emb: {
        title: '2. Embeddings de tokens',
        desc: (d: number) => `Busca un vector de ${d} números de significado por cada ID.`,
      },
      attn: {
        title: (l: number) => `3. Atención (×${l} capas)`,
        desc: (h: number, hd: number) => `RMSNorm, RoPE en Q/K, ${h} cabezas causales (dim ${hd}), caché KV + residual.`,
      },
      ffn: {
        title: '4. Feed-Forward SwiGLU',
        desc: (d: number, h: number) => `RMSNorm, MLP con compuerta (${d} → ${h} → ${d}) + residual.`,
      },
      out: {
        title: '5. Cabeza LM y muestreo',
        desc: (v: number) => `RMSNorm final, puntúa los ${v} trozos, softmax + elección top-k/top-p.`,
      },
    },
    specParams: 'Parámetros',
    specVocab: 'Vocabulario',
    specLayers: 'Capas × cabezas',
    specDim: 'Dim modelo / FFN',
    specCtx: 'Ventana de contexto',
    sourceTitle: 'Lee el código TypeScript real',
    openGithub: 'Abrir en GitHub',
    filesAria: 'Archivos fuente del modelo',
    files: {
      model: 'Paso hacia adelante del transformer, caché KV, inicialización y serialización de pesos.',
      tokenizer: 'Tokenizer BPE aprendido del corpus de ejemplo, con tokens especiales.',
      autograd: 'Motor de diferenciación automática escrito a mano (Tensor + retropropagación).',
      generate: 'Inferencia: prefill, decodificación con caché KV, temperatura, top-k y top-p.',
      training: 'Optimizador AdamW, calendario coseno, pre-entrenamiento, SFT con máscara y DPO.',
      labs: 'Cuantización simétrica por tensor (32/8/4/2 bits) y similitud coseno para RAG.',
    },
  },

  glossary,
}
