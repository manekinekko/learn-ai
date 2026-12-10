// Diccionario español (internacional neutro). Refleja exactamente en.tsx: mismas claves,
// mismas firmas de funciones. Los datos del modelo (prompts, tokens, palabras de las
// historias, system prompts) y los nombres `tech` del glosario se quedan en inglés.
import { MathLink, Term } from '../components/Term'
import type { Term as GlossaryEntry, TermId } from '../glossary'
import type { MathCtx } from '../mathFns'
import type { Messages } from './en'

const glossary: Record<TermId, GlossaryEntry> = {
  llm: {
    plain: 'Programa que predice texto',
    tech: 'LLM (Large Language Model)',
    short: 'Un programa que ha aprendido, a partir de enormes cantidades de texto, a adivinar qué trozo de texto viene después. Repetir esa adivinanza es su manera de escribir.',
    analogy: 'Las sugerencias de la siguiente palabra del teclado de tu teléfono, pero a una escala enorme.',
    real: 'GPT, Claude, Gemini y Llama son todos LLM. Los abiertos, como Llama, publican una versión mucho más grande de la receta transformer que se muestra aquí; GPT, Claude y Gemini no revelan todos sus detalles.',
  },
  transformer: {
    plain: 'El plano del modelo',
    tech: 'Transformer (decoder-only)',
    short: 'El diseño que hay detrás de la mayoría de los LLM conocidos: los tokens se convierten en números, pasan por una pila de bloques con el mismo diseño (atención + red feed-forward) y salen como puntuaciones para el siguiente token.',
    real: 'Se presentó en 2017 en el artículo “Attention Is All You Need”. “Decoder-only” significa que cada token solo puede mirar los tokens anteriores. El entrenamiento y la lectura del prompt siguen procesando muchos tokens en paralelo; al escribir, se añade un token a la vez.',
  },
  token: {
    plain: 'Trozo de texto',
    tech: 'Token',
    short: 'La unidad que un LLM lee y escribe. A menudo es una palabra entera, a veces parte de una palabra o un signo de puntuación.',
    analogy: 'Como piezas de LEGO de texto: las palabras comunes son una sola pieza; las raras se construyen con varias.',
    real: 'Con los tokenizadores de OpenAI, un token equivale en promedio a unos ¾ de palabra en inglés. Otros idiomas y tokenizadores dan cifras distintas.',
  },
  tokenizer: {
    plain: 'Cortador de texto',
    tech: 'Tokenizer',
    short: 'El paso que corta tu texto en tokens y cambia cada uno por su número de identificación (ID). El modelo solo recibe estos números de identificación, no letras. Un ID es solo una etiqueta, no un significado.',
  },
  bpe: {
    plain: 'Método de pegar los pares frecuentes',
    tech: 'BPE (Byte-Pair Encoding)',
    short: 'Cómo aprende el tokenizador sus trozos: empieza con caracteres sueltos y pega una y otra vez el par que aparece más a menudo en el texto de entrenamiento.',
    real: 'Los modelos GPT y Llama 3 usan BPE a nivel de bytes, que parte de bytes para poder codificar cualquier texto (emojis, código, chino). Otros, como Gemma, usan SentencePiece. El nuestro también es BPE, pero parte de letras en lugar de bytes, así que simplemente descarta los caracteres que no conoce.',
  },
  vocabulary: {
    plain: 'Diccionario de trozos',
    tech: 'Vocabulary',
    short: 'La lista fija de todos los tokens que conoce el modelo. Cada uno tiene un número de identificación.',
    real: 'El nuestro tiene 136 tokens. GPT-2 (2019): 50 257. Qwen3 (2025): 151 669. DeepSeek-V4 (2026): 129 280.',
  },
  specialToken: {
    plain: 'Acotaciones',
    tech: 'Special tokens',
    short: 'Tokens reservados que no son palabras, como “aquí empieza a hablar alguien nuevo” o “alto”. Le dan al texto una estructura que el modelo puede aprender.',
    real: 'Ejemplos reales: <|im_start|> (Qwen), <start_of_turn> (Gemma), <|eot_id|> (Llama 3). Los nuestros son <sys>, <user>, <bot> y <end>.',
  },
  embedding: {
    plain: 'Números de significado',
    tech: 'Embedding',
    short: 'Una lista de números aprendidos guardada para cada token. Los tokens que se usan de forma parecida tienden a acabar con números parecidos, así que “cat” (gato) suele quedar cerca de “dog” (perro). Las capas posteriores mezclan el contexto, así que la misma palabra puede llevar números distintos en frases distintas.',
    analogy: 'Como coordenadas en un mapa de cómo se usan las palabras: estar cerca suele significar ser parecido. Es solo una analogía: hay muchas más de 2 direcciones.',
    real: 'El nuestro usa 16 números por token; DeepSeek-V4-Pro (2026) usa 7168.',
  },
  vector: {
    plain: 'Lista de números',
    tech: 'Vector',
    short: 'Simplemente una lista ordenada de números. Cada token recorre el modelo en forma de una de estas listas.',
  },
  parameter: {
    plain: 'Números aprendidos (perillas)',
    tech: 'Parameters / weights',
    short: 'Los números dentro del modelo que el entrenamiento ajusta. Todo lo que el modelo aprendió en el entrenamiento está guardado en ellos. Para funcionar también necesita su código y su tokenizador, y un prompt puede aportar información nueva sin cambiarlos.',
    analogy: 'Miles de perillas diminutas. El entrenamiento gira cada perilla un poquito cada vez, hasta que las adivinanzas salen bien.',
    real: 'El nuestro tiene 9552. GPT-3 (2020) tenía 175 000 millones. DeepSeek-V4-Pro (2026), uno de los modelos abiertos más grandes, tiene 1,6 billones, de los que usa 49 000 millones para cada token. La mayoría de los laboratorios punteros no publican sus tamaños.',
  },
  position: {
    plain: 'Señal del orden de las palabras',
    tech: 'Positional encoding (RoPE)',
    short: 'La atención por sí sola no distingue “el perro muerde al hombre” de “el hombre muerde al perro”, así que los modelos añaden una señal de posición. RoPE, el método que se usa aquí, gira los números de pregunta y etiqueta (query y key) de cada token un ángulo que depende de su posición. Otros modelos usan otros métodos.',
    analogy: 'Como las agujas de un reloj: cada posición gira la aguja un poco más.',
    real: 'RoPE (Rotary Position Embedding) lo usan Llama, Gemma, Mistral, Qwen y muchos otros.',
  },
  attention: {
    plain: 'Mirar atrás a las palabras anteriores',
    tech: 'Self-attention',
    short: 'Cada token pondera a sí mismo y a los tokens anteriores según lo relevantes que parecen, y mezcla su información. Así “ate the …” (comió el …) puede tener en cuenta que era el pájaro el que comía.',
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
    real: 'El nuestro: 2 cabezas por capa. DeepSeek-V4-Pro (2026): 128 cabezas por capa. Muchos modelos más nuevos hacen que varias cabezas compartan keys y values para ahorrar memoria (grouped-query attention).',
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
    short: 'Después de mirar alrededor, cada token pasa por su cuenta por una pequeña red de “neuronas”. Las investigaciones sugieren que mucho de lo aprendido se guarda aquí.',
    real: 'SwiGLU (una versión con compuerta) lo usan Llama, Mistral, Qwen3 y DeepSeek-V4; Gemma usa GeGLU, un pariente cercano. En los modelos densos grandes esta parte suele contener cerca de dos tercios de los parámetros de cada capa.',
  },
  moe: {
    plain: 'Equipo de especialistas',
    tech: 'Mixture of Experts (MoE)',
    short: 'En lugar de un solo paso de pensar grande, cada capa tiene varias subredes “expertas” y un enrutador que hace pasar cada token solo por unas pocas. La atención y otras partes compartidas siguen ejecutándose para cada token.',
    analogy: 'Un hospital con muchos departamentos: cada paciente solo visita un par de ellos. A diferencia de los médicos reales, los expertos no suelen tener especialidades claras y comprensibles para una persona.',
    real: 'Lo usan modelos como Mixtral, Qwen3 (235 000 millones en total, 22 000 millones usados por token) y DeepSeek-V4-Pro (1,6 billones en total, 49 000 millones usados por token), para poder tener muchos parámetros haciendo menos trabajo por token.',
  },
  neuron: {
    plain: 'Detector de rasgos',
    tech: 'Neuron / activation',
    short: 'Un número de la capa feed-forward. Se hace grande cuando la entrada coincide con algo a lo que ha aprendido a responder. En la práctica, muchas neuronas responden a una mezcla de patrones.',
  },
  layer: {
    plain: 'Piso del edificio',
    tech: 'Layer / transformer block',
    short: 'Un paso de atención seguido de un paso feed-forward. Los modelos apilan muchas capas con el mismo diseño, pero cada una tiene sus propias perillas y refina el resultado de la anterior.',
    real: 'El nuestro: 2 capas. GPT-3 (2020): 96. Qwen3-235B (2025): 94. DeepSeek-V4-Pro (2026): 61.',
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
    plain: 'Control de aleatoriedad',
    tech: 'Temperature',
    short: 'Divide las puntuaciones antes del softmax. Baja = probabilidades más marcadas, así que la opción favorita gana más a menudo (predecible). Alta = probabilidades más planas, así que los trozos improbables se eligen más a menudo (más variado, más elecciones raras). No hace que las respuestas sean más o menos verdaderas.',
  },
  topK: {
    plain: 'Tamaño de la lista corta',
    tech: 'Top-k sampling',
    short: 'Solo se permiten los k tokens más probables; el resto queda en 0 % y los supervivientes se reescalan para sumar 100 %.',
  },
  topP: {
    plain: 'Lista corta por probabilidad total',
    tech: 'Top-p (nucleus) sampling',
    short: 'Conserva los tokens más probables hasta que sus probabilidades sumen p (p. ej., 90 %); descarta la larga cola de los improbables y reescala el resto hasta el 100 %.',
  },
  sampling: {
    plain: 'Elegir el siguiente trozo',
    tech: 'Sampling / decoding',
    short: 'Decodificar es escoger el siguiente token a partir de las probabilidades. El muestreo lo hace como girar una ruleta en la que los tokens más probables tienen porciones más grandes; por eso la misma pregunta puede recibir respuestas distintas. La decodificación greedy es otra manera.',
  },
  greedy: {
    plain: 'Siempre el favorito',
    tech: 'Greedy decoding (temperature 0)',
    short: 'Olvidarse de la ruleta y tomar siempre el token más probable. Repetible con las mismas puntuaciones (como en esta app), pero puede sonar soso o entrar en bucle. En servidores grandes aún puede variar un poco por diminutas diferencias numéricas.',
  },
  autoregressive: {
    plain: 'Un trozo a la vez, una y otra vez',
    tech: 'Autoregressive generation',
    short: 'El token elegido se añade al texto y vuelve a entrar en el modelo para elegir el siguiente. Una respuesta de 100 tokens supone 100 vueltas.',
  },
  kvCache: {
    plain: 'Memoria del trabajo anterior',
    tech: 'KV cache',
    short: 'Mientras el texto anterior y los pesos no cambien, las keys y los values de los tokens anteriores tampoco cambian, así que se guardan y se reutilizan. Cada nueva vuelta calcula solo el token más reciente, que sigue mirando atrás a los guardados.',
    real: 'La usan ampliamente los sistemas que sirven LLM: evita recalcular todo el texto en cada paso.',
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
    real: 'El nuestro: 32 tokens. Qwen3 (2025): 128 000. DeepSeek-V4 (2026): cerca de 1 000 000.',
  },
  stopToken: {
    plain: 'Señal de “ya terminé”',
    tech: 'End-of-sequence / stop token',
    short: 'Un token especial que el modelo aprende a producir cuando la respuesta está completa. La app se detiene cuando aparece, o antes si llega a un límite de longitud.',
  },
  inference: {
    plain: 'Usar el modelo',
    tech: 'Inference',
    short: 'Ejecutar un modelo ya entrenado para obtener respuestas. Los números están congelados; no se aprende nada.',
  },
  training: {
    plain: 'Aprender de ejemplos',
    tech: 'Training',
    short: 'Mostrarle texto al modelo, dejar que adivine cada siguiente token, medir cuánto se equivocó y empujar los parámetros para que se equivoquen un poco menos. Repetir muchas veces.',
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
    short: 'La regla que convierte los gradientes en empujoncitos. AdamW mantiene promedios móviles de los gradientes anteriores de cada perilla y de sus cuadrados, así cada perilla tiene su propio tamaño de paso suave, y además encoge suavemente los pesos grandes (weight decay).',
    real: 'AdamW es el optimizador más usado para entrenar LLM.',
  },
  learningRate: {
    plain: 'Tamaño del paso',
    tech: 'Learning rate (+ schedule)',
    short: 'Lo grande que es cada empujoncito. Muchos entrenamientos hacen un “calentamiento” subiéndolo durante los primeros pasos y luego lo bajan poco a poco, a menudo siguiendo una curva coseno.',
  },
  batch: {
    plain: 'Tanda de práctica',
    tech: 'Batch / training step',
    short: 'Un batch es un puñado de fragmentos de texto que se califican juntos. Un paso de entrenamiento = una actualización de las perillas usando un batch.',
  },
  pretraining: {
    plain: 'Leerlo todo',
    tech: 'Pre-training',
    short: 'Normalmente la primera etapa: predecir el siguiente token en una montaña enorme de texto corriente. El modelo capta patrones del idioma y muchos datos (no siempre correctos), pero no a comportarse como un asistente.',
    real: 'Por ejemplo, DeepSeek-V4-Pro (2026) se preentrenó con 33 billones de tokens.',
  },
  baseModel: {
    plain: 'Continuador de texto en bruto',
    tech: 'Base (pre-trained) model',
    short: 'El modelo tras el preentrenamiento. Continúa texto al estilo de sus datos de entrenamiento, pero no se entrenó específicamente para responder preguntas.',
  },
  sft: {
    plain: 'Aprender a ser un asistente',
    tech: 'Instruction tuning / SFT (supervised fine-tuning)',
    short: 'Normalmente la siguiente etapa: seguir entrenando el modelo base con conversaciones de ejemplo para que aprenda el formato de chat y a responder de forma útil.',
  },
  lossMask: {
    plain: 'Calificar solo la respuesta',
    tech: 'Loss masking',
    short: 'En muchas recetas de entrenamiento de chat, incluida la de esta app, solo se califica la respuesta del asistente; la pregunta del usuario es contexto, no algo que imitar.',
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
    short: 'A menudo la siguiente etapa: se muestran dos respuestas, una persona (o a veces un juez de IA) elige la mejor y se empuja al modelo para que el tipo elegido sea más probable y el rechazado, menos.',
    real: 'El RLHF clásico (Reinforcement Learning from Human Feedback) primero entrena un modelo de recompensa y luego usa aprendizaje por refuerzo; InstructGPT lo usó. DPO (Direct Preference Optimization) aprende directamente de los pares sin ese bucle adicional; Llama 3 lo usó.',
  },
  referenceModel: {
    plain: 'Copia congelada del “antes”',
    tech: 'Reference model',
    short: 'Una copia del modelo antes del ajuste por preferencias. Los cambios se miden respecto a ella, lo que disuade al modelo de alejarse demasiado (no garantiza que los cambios sean pequeños).',
  },
  hallucination: {
    plain: 'Disparates dichos con seguridad',
    tech: 'Hallucination',
    short: 'El modelo está entrenado para producir continuaciones probables, no para comprobar datos, así que puede afirmar con soltura cosas sin fundamento. Los modelos pueden aprender a decir “no lo sé”, pero no de forma fiable. Sonar probable no es lo mismo que ser verdad.',
  },
  quantization: {
    plain: 'Redondear las perillas para ahorrar memoria',
    tech: 'Quantization (FP32 → INT8 / INT4)',
    short: 'Guardar los parámetros con menos bits (menos precisión). Frente a 32 bits, los pesos de 8 bits ocupan unas 4× menos y los de 4 bits unas 8× menos (más un poco extra para los factores de escala), así un modelo grande cabe en equipos más pequeños. Cuánta calidad se pierde depende del modelo y del método.',
    analogy: 'Guardar una foto como un JPEG comprimido en lugar de un archivo RAW gigante: a menudo cuesta distinguirlos y el archivo es mucho menor, pero si aprietas demasiado se ve pixelado.',
    real: 'Versiones de 8 y 4 bits de muchos modelos abiertos corren en portátiles y GPU de escritorio. Bajar a 2 bits suele perjudicar notablemente la calidad sin técnicas especiales.',
  },
  rag: {
    plain: 'Buscar primero, responder después',
    tech: 'RAG (Retrieval-Augmented Generation)',
    short: 'Buscar en notas externas (por palabras clave, por similitud de embeddings o ambas), pegar las mejores coincidencias en el prompt y dejar que el modelo responda con ese contexto nuevo.',
    analogy: 'Un examen a libro abierto: en vez de memorizar cada documento, buscas la página correcta antes de responder.',
    real: 'Se usa mucho en búsqueda empresarial, bots de soporte y asistentes de código para aprovechar datos privados o recientes sin reentrenar. Aun así puede fallar si la búsqueda encuentra la nota equivocada o el modelo la ignora.',
  },
  toolCalling: {
    plain: 'Dejar que el modelo use herramientas',
    tech: 'Tool calling / AI agents',
    short: 'El modelo produce una petición estructurada (un nombre de herramienta más argumentos, a menudo en JSON). La app, o los servidores del proveedor, ejecutan esa herramienta y devuelven el resultado, y el modelo continúa.',
    analogy: 'Un colega brillante sin teclado: escribe “calcula 17 × 24”, tú pegas “408” y él termina el correo.',
    real: 'Los agentes de código y de navegación web ejecutan este bucle —pensar, llamar a una herramienta, leer el resultado, repetir— hasta terminar la tarea o hasta que un límite los detiene.',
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
    brandAria: 'Learn AI, inicio',
    brandName: 'Learn AI',
    chaptersAria: 'Capítulos',
    chapters: {
      basics: { label: 'Lo básico', hint: 'empieza aquí' },
      play: { label: 'El tablero', hint: 'una vuelta por token' },
      chat: { label: 'Modelos de chat', hint: 'como ChatGPT, Claude' },
      train: { label: 'Laboratorio', hint: 'entrénalo tú' },
      inside: { label: 'Dentro de la caja', hint: 'cada perilla' },
      math: { label: 'Lab de mates', hint: 'las funciones, a mano' },
      glossary: { label: 'Glosario', hint: 'todas las palabras' },
    },
    docTitle: (chapter: string) => `${chapter} · Learn AI`,
    langAria: 'Idioma',
    footPitch: (params: string) => <>Un modelo de lenguaje real de {params} parámetros, ejecutándose en tu navegador. Construido como modelos abiertos tipo Llama, pero diminuto: DeepSeek-V4-Pro, uno de los modelos abiertos más grandes de 2026, tiene unos 170 millones de veces más parámetros.</>,
    footCode: 'Qué se calcula en directo, qué no, y nuestras fuentes',
    footChapters: 'Capítulos',
    footProject: 'Proyecto',
    footIssue: 'Informar de un error',
    footLicense: 'Licencia MIT',
    footBuild: 'Build',
    fix: {
      label: 'Proponer una corrección',
      title: '¿Has visto un error? Edita el texto de esta página en GitHub: se abre en tu propia copia del proyecto (un fork) y puedes proponer el cambio con una pull request.',
    },
    footMeta: () => (
      <>
        Hecho por{' '}
        <a href="https://wassim.dev" target="_blank" rel="noopener noreferrer">
          Wassim Chegham
        </a>
      </>
    ),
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
        ChatGPT, Claude, Gemini y Copilot son apps construidas sobre <Term id="llm">programas que predicen texto</Term>.
        Quita la ventana de chat y queda una habilidad central: dado un texto, adivinar qué viene después.
        <span className="lede-cta">
          Pruébalo. <a href="/code">Es un modelo real, ejecutándose en tu navegador</a>.
        </span>
      </>
    ),
    dialsTitle: 'Un modelo de lenguaje diminuto: tres perillas',
    dialsIntro: () => (
      <>
        Antes de la gran máquina, construyamos una muy sencilla. Tiene exactamente tres{' '}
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
    rulesIntro:
      'Estas cinco ideas describen el modelo de esta app y el núcleo de cómo escriben los LLM de texto como GPT, Claude o Gemini. Los sistemas grandes añaden mucho más a su alrededor.',
    rules: [
      {
        title: 'El texto se convierte en números',
        body: () => (
          <>
            El texto se corta en <Term id="token">trozos de texto</Term>, y cada trozo se cambia por una lista de{' '}
            <Term id="embedding">números de significado</Term>. El modelo solo recibe números, nunca letras.
          </>
        ),
      },
      {
        title: 'El modelo es un gran cálculo lleno de perillas',
        body: () => (
          <>
            Multiplicar, sumar, comparar, repetir: <Term id="layer">pisos</Term> de{' '}
            <Term id="attention">mirar atrás</Term> y <Term id="ffn">pensar</Term>, y cada paso usa perillas aprendidas.
            Su comportamiento sale de esas perillas, no de reglas escritas a mano ni de una base de datos de hechos.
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
            <Term id="autoregressive">un trozo a la vez</Term>, hasta una <Term id="stopToken">señal de “terminé”</Term> o un
            límite de longitud.
          </>
        ),
      },
      {
        title: 'Aprender es empujar perillas, una y otra vez',
        body: () => (
          <>
            El <Term id="training">entrenamiento</Term> le muestra al modelo texto real, mide cuánto se{' '}
            <Term id="loss">equivocó</Term> en cada adivinanza y empuja las perillas para que se equivoque un poco menos.
            Usar el modelo después (<Term id="inference">inferencia</Term>) no cambia las perillas.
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
        Haz clic en una adivinanza para aceptarla y mira las nuevas. Ese ciclo, adivinar y añadir, es como escriben los
        LLM de texto. El <b>·</b> significa “empieza una palabra nueva”.
      </>
    ),
    dialsExamples: () => (
      <>
        Los ejemplos de <Term id="training" tech={false}>entrenamiento</Term>: 7 frases
      </>
    ),
    dialsPerfect: 'Lo mejor que puede hacer este modelo: darle a “sat” una probabilidad de 4 entre 7, a “ate” 2 entre 7 y a “ran” 1 entre 7, las mismas proporciones que en los ejemplos.',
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
    dialsOutro:
      'Esa es toda la idea del entrenamiento. Entrenar un LLM real sigue el mismo principio, con miles de millones de perillas y billones de trozos de ejemplo.',
    scaleLabel: 'Número de perillas (parámetros). Cada línea de la cuadrícula es 10× más que la anterior.',
    scaleThree: 'Modelo de tres perillas',
    scaleOurs: 'Nuestro LLM pequeñito',
    scaleOutro: () => (
      <>
        GPT-4 y posteriores, Claude y Gemini no publican su tamaño, así que cualquier cifra que veas sobre ellos es una
        estimación externa. Los modelos abiertos dan una idea de la escala: DeepSeek-V4-Pro (2026) tiene 1,6 billones de perillas, de las que usa 49 000 millones para cada trozo. La idea central es la misma con la que puedes jugar aquí:{' '}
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
        <Term id="llm">modelo de lenguaje</Term> real de {params}{' '}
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
    inReal: 'En los LLM grandes:',
    squareAria: (n: number, name: string) => `Casilla ${n}: ${name}`,
    decodeNote: (lap: number) => (
      <>
        Vuelta {lap}: solo el trozo <b>más reciente</b> recibe trabajo nuevo. Las keys y los values de los trozos
        anteriores ya se calcularon en vueltas previas y se reutilizan desde la <Term id="kvCache">memoria del trabajo anterior</Term>. Las filas atenuadas son
        las reutilizadas.
      </>
    ),
    prompt: {
      title: 'Entra tu texto',
      real: 'el paso central es el mismo: el modelo recibe tokens y devuelve puntuaciones para el siguiente. Algunos modelos también aceptan imágenes o audio, y la app que los rodea añade mucho más.',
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
          Se quitaron caracteres que este tokenizador pequeñito no sabe leer: <b>{chars}</b>. Los tokenizadores a nivel
          de bytes (como el de GPT) pueden codificar cualquier texto.
        </>
      ),
    },
    tokens: {
      title: 'Cortar el texto en trozos',
      real: 'tokenizadores de subpalabras (a menudo tipo BPE) con diccionarios mucho más grandes (GPT-2: 50 257 trozos; DeepSeek-V4: 129 280). Los de nivel de bytes pueden codificar cualquier idioma, emoji o código.',
      body: () => (
        <>
          <p>
            El modelo no sabe leer letras. Un <Term id="tokenizer">cortador de texto</Term> corta el texto en{' '}
            <Term id="token">trozos</Term> y reemplaza cada uno por su número de ID en el{' '}
            <Term id="vocabulary">diccionario de trozos</Term>. El ID es solo una etiqueta.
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
        `la misma búsqueda, pero con miles de números por trozo (DeepSeek-V4-Pro: 7168). El nuestro usa ${d}.`,
      body: (d: number) => (
        <>
          <p>
            Cada trozo del diccionario tiene una fila de {d} números aprendidos, sus{' '}
            <Term id="embedding">números de significado</Term>. El modelo simplemente busca la fila de cada trozo.
          </p>
          <p>
            Nadie escribió estos números a mano. El entrenamiento los fue empujando, y los trozos que se usan de la misma
            forma tienden a acabar con filas parecidas. Por eso los animales quedan casi todos cerca unos de otros en el
            mapa (comprimir {d} números en 2 para dibujarlos distorsiona algunas distancias).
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
      real: 'los mismos pasos, con muchos más observadores en paralelo y pisos (DeepSeek-V4-Pro: 128 observadores en cada uno de sus 61 pisos). Muchos modelos más nuevos hacen que los observadores compartan keys y values para ahorrar memoria.',
      body: () => (
        <>
          <p>
            Cada trozo se pregunta: “¿qué trozos hasta ahora me importan?”. Lanza una{' '}
            <Term id="qkv">pregunta (query)</Term>, la compara con la etiqueta (key) de cada trozo anterior y con la
            suya propia, y mezcla el contenido (value) de los que mejor coinciden.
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
      real: 'en los modelos densos grandes este paso suele contener cerca de dos tercios de las perillas de cada piso. GPT-3 (2020) tiene 49 152 neuronas por piso; el nuestro, 32.',
      body: (hidden: number) => (
        <>
          <p>
            Ahora cada trozo se procesa por su cuenta en una pequeña red de {hidden}{' '}
            <Term id="neuron">detectores de rasgos</Term>. Cada uno responde a patrones que captó en el
            entrenamiento, aunque a menudo es difícil ponerle nombre a una neurona suelta.
          </p>
          <p>
            Las neuronas encendidas escriben sus hallazgos en las <Term id="residual">notas acumuladas</Term>. Una{' '}
            <em>compuerta</em> decide cuánto de cada neurona pasa (esa es la “GLU” de <MathLink fn="silu">SwiGLU</MathLink>).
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
      real: 'GPT-3 (2020) apila 96 pisos; DeepSeek-V4-Pro (2026) tiene 61. Cada piso tiene sus propias perillas.',
      body: (layers: number) => (
        <>
          <p>
            “Mirar atrás” + “pensar” forman juntos un <Term id="layer">piso del edificio</Term>. Los modelos apilan pisos
            con el mismo diseño pero con sus propias perillas; cada uno lee las notas que dejó el piso de abajo y añade más. El nuestro tiene {layers}.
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
        'Este truco de echar un vistazo se llama “logit lens”; los investigadores lo usan para estudiar qué predicen los modelos reales a mitad de camino.',
    },
    logits: {
      title: 'Puntuar cada posible trozo siguiente',
      real: 'lo mismo, pero para cada trozo de un diccionario mucho más grande (DeepSeek-V4: 129 280), en cada paso.',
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
      real: 'las mismas matemáticas. Muchas apps y API permiten ajustar la temperatura; los valores por defecto varían.',
      body: () => (
        <>
          <p>
            <Term id="softmax">Puntuaciones → porcentajes</Term> hace que todas las puntuaciones sean positivas y que
            sumen exactamente 100 %. Las puntuaciones más altas se llevan una parte <em>mucho</em> mayor.
          </p>
          <p>
            El <Term id="temperature">control de aleatoriedad</Term> divide antes las puntuaciones. Deslízalo y mira cómo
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
      knob: 'Control de aleatoriedad',
      low: '0 · siempre el favorito',
      high: '2 · desatado',
      diagram: {
        aria: 'Softmax, paso a paso, con las puntuaciones reales del modelo',
        curveAria: 'Los cinco primeros trozos colocados sobre la curva de e elevado a x',
        xAxis: '(puntuación − la mejor) ÷ control',
        yAxis: 'eˣ',
        offChart: 'más a la izquierda',
        curveCaption: () => (
          <>
            Cada trozo se coloca sobre la curva <b>eˣ</b>, según cuánto se queda su puntuación por detrás de la del
            favorito (después de dividir por el control). El favorito siempre cae en 0, altura 1. Las diferencias
            pequeñas se convierten en grandes diferencias de altura: por eso las puntuaciones más altas se llevan una
            parte <em>mucho</em> mayor. Pasa el ratón o toca un trozo para seguir sus números.
          </>
        ),
        tableAria: 'Pasos del softmax para los cinco primeros trozos',
        colPiece: 'Trozo',
        colScore: 'Puntuación',
        colScaled: '− mejor, ÷ control',
        colExp: 'eˣ',
        colShare: 'Parte',
        others: (n: number) => `+ ${n} trozos más`,
        total: 'Total',
        worked: (v: {
          piece: string
          score: string
          top: string
          temp: string
          scaled: string
          exp: string
          total: string
          share: string
        }) => (
          <>
            “{v.piece}”: (<span className="num">{v.score}</span> − <span className="num">{v.top}</span>) ÷{' '}
            <span className="num">{v.temp}</span> = <span className="num">{v.scaled}</span>, luego e
            <sup className="num">{v.scaled}</sup> = <span className="num">{v.exp}</span>, luego{' '}
            <span className="num">{v.exp}</span> ÷ <span className="num">{v.total}</span> ={' '}
            <b className="num">{v.share}</b>. Restar primero la mejor puntuación solo mantiene los números pequeños; las
            partes salen iguales.
          </>
        ),
        greedy: (piece: string) => (
          <>
            Control en 0: no se puede dividir entre cero, así que el modelo se salta el cálculo y da <b>100 %</b> al
            favorito, “{piece}”. Todos los demás trozos reciben 0 %.
          </>
        ),
      },
    },
    sample: {
      title: 'Girar la ruleta y elegir un trozo',
      real: 'cuando el muestreo está activado, el mismo tipo de elección ponderada es la razón por la que preguntar dos veces puede dar dos respuestas distintas.',
      body: () => (
        <>
          <p>
            Cada trozo recibe una porción de la ruleta tan grande como su probabilidad. Un giro al azar elige uno: los
            trozos probables ganan a menudo; los improbables, a veces. Esto es{' '}
            <Term id="sampling">elegir el siguiente trozo</Term>.
          </p>
          <p>
            Antes, dos listas cortas recortan la larga cola: <Term id="topK">top-k</Term> conserva los k favoritos y{' '}
            <Term id="topP">top-p</Term> conserva favoritos hasta que sus probabilidades suman p; los supervivientes se
            reescalan al 100 %. Pon el control en 0 para <Term id="greedy">siempre el favorito</Term>.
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
      real: 'una respuesta de 500 palabras en inglés son unas 650–700 vueltas. La KV cache ahorra rehacer los trozos anteriores en cada vuelta.',
      body: (context: number) => (
        <>
          <p>
            El trozo elegido se pega al texto y la ficha vuelve a la casilla 2. Solo el trozo nuevo necesita trabajo nuevo: la{' '}
            <Term id="kvCache">memoria del trabajo anterior</Term> guarda la key y el value de cada trozo anterior.
          </p>
          <p>
            La primera vuelta leyó todo el prompt de una vez (<Term id="prefill">prefill</Term>); cada vuelta posterior
            maneja un trozo (decode). El juego termina cuando el modelo elige una{' '}
            <Term id="stopToken">señal de “terminé”</Term> o llega a un límite de longitud. Cuando la{' '}
            <Term id="context">memoria a corto plazo</Term> ({context} trozos aquí) se llena, esta app descarta los
            trozos más antiguos y reconstruye la caché.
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
        ChatGPT, Claude, Gemini y Copilot son aplicaciones construidas alrededor de LLM: adivinadores del siguiente trozo
        mucho más grandes, del mismo tipo básico que conociste en el tablero. Dos ingredientes clave lo convierten en un asistente: la conversación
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
    stagesIntro:
      'Una receta habitual para los asistentes de chat tiene estas tres etapas. Los detalles varían entre laboratorios, y muchos no son públicos.',
    prefTitle: 'Enséñale tus gustos: ajuste por preferencias, en directo',
    prefIntro: () => (
      <>
        La etapa 3 en acción. El modelo muestra dos respuestas, tú eliges la que prefieres, y el modelo se empuja hacia
        ella con <Term id="preference">DPO</Term>, un método que se usa para entrenar modelos de chat abiertos como Llama 3. La
        respuesta A es la del propio modelo; la B es su respuesta sobre otro animal, con el animal cambiado.
      </>
    ),
    extrasTitle: 'Lo que añaden encima los grandes asistentes',
    extrasIntro:
      'Las ideas anteriores se trasladan a los sistemas grandes, que añaden más cosas encima. Muchos detalles no son públicos, así que estos son ejemplos habituales y documentados.',
    extras: {
      scale: {
        title: 'Muchísimo más de todo',
        body: (stories: number) => (
          <>
            Billones de trozos de entrenamiento (DeepSeek-V4-Pro: 33 billones) en lugar de {stories} frases, muchos más{' '}
            <Term id="layer">pisos</Term> y una <Term id="context">memoria a corto plazo</Term> de 128 000 trozos o más,
            suficiente para un libro largo.
          </>
        ),
      },
      moe: {
        title: 'Despertar solo a los expertos necesarios',
        body: () => (
          <>
            Algunos modelos, como Mixtral, Qwen3 y DeepSeek-V4, usan un <Term id="moe">equipo de especialistas</Term>:
            un enrutador hace pasar cada trozo solo por unas pocas subredes expertas en cada piso, así que solo una parte
            de las perillas trabaja en cada trozo. Eso ahorra cálculo por trozo.
          </>
        ),
      },
      reasoning: {
        title: 'Pensar antes de responder',
        body: () => (
          <>
            Los modelos de “razonamiento” se entrenan para resolver un problema en trozos extra antes de responder. Se
            generan vuelta a vuelta como cualquier otro trozo y le dan al modelo más vueltas para resolver las cosas.
            Algunas apps los muestran, otras los ocultan o los resumen, y no son un registro completo del cálculo del
            modelo.
          </>
        ),
      },
      tools: {
        title: 'Usar herramientas',
        body: () => (
          <>
            Para buscar en la web o ejecutar código, el modelo produce una petición estructurada (un nombre de
            herramienta más argumentos) en lugar de una respuesta normal. La app, o los servidores del proveedor, la
            ejecutan y devuelven el resultado, y el modelo continúa desde ahí.
          </>
        ),
      },
      media: {
        title: 'Imágenes y sonido',
        body: () => (
          <>
            Los modelos multimodales también convierten imágenes o audio en listas de números, a menudo con un
            codificador aparte (por ejemplo, cortando una imagen en pequeños parches), para que el modelo pueda
            atender a ellos junto con el texto. El método exacto varía entre modelos.
          </>
        ),
      },
      safety: {
        title: 'Medidas de seguridad',
        body: () => (
          <>
            Los laboratorios combinan entrenamiento extra como el{' '}
            <Term id="preference">ajuste por preferencias</Term>,{' '}
            <Term id="systemPrompt">instrucciones entre bastidores</Term>, filtros de seguridad aparte y límites a lo
            que pueden hacer las herramientas. Esto ayuda a los modelos a rechazar peticiones dañinas y a admitir la
            incertidumbre, pero no hace imposibles los errores, así que todavía pueden aparecer{' '}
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
      preBody: 'Adivinar el siguiente trozo de texto corriente, una y otra vez. El modelo capta palabras, gramática y muchos datos.',
      preOurs: (n: number, example: string) => (
        <>
          <b>El nuestro:</b> {n} frases sobre mascotas, como “{example}”
        </>
      ),
      preReal: () => (
        <>
          <b>Real:</b> por ejemplo, DeepSeek-V4-Pro (2026) leyó 33 billones de trozos de texto.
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
          <b>El nuestro:</b> {n} conversaciones. <b>Real:</b> normalmente muchas más, mezclando ejemplos escritos o
          revisados por personas con ejemplos generados por otros modelos.
        </>
      ),
      prefTerm: 'Aprender lo que prefiere la gente',
      prefBody: () => (
        <>
          Las personas comparan dos respuestas y eligen la mejor. El modelo se empuja hacia las ganadoras, medido respecto
          a una <Term id="referenceModel">copia congelada del “antes”</Term> que lo disuade de alejarse demasiado.
        </>
      ),
      prefData: () => (
        <>
          <b>El nuestro:</b> tus clics, justo abajo. <b>Real:</b> muchas comparaciones de personas o de jueces de IA,
          usadas con RLHF (un modelo de recompensa más aprendizaje por refuerzo), DPO o métodos similares.
        </>
      ),
    },
    pref: {
      question: 'Pregunta',
      which: '¿Qué respuesta prefieres? Prueba a elegir la “incorrecta” para ver hasta dónde puede la gente dirigir un modelo.',
      nudging: (step: number) => (
        <>
          Empujando: paso <b className="num">{step}</b> de 16. Cada paso empuja hacia arriba tu elección y hacia abajo la
          otra, en comparación con la copia congelada.
        </>
      ),
      undo: 'Deshacer el ajuste',
      chanceLabel: 'Probabilidad de que el modelo escriba exactamente cada respuesta y luego se detenga',
      aBefore: 'A antes',
      aNow: 'A ahora',
      bBefore: 'B antes',
      bNow: 'B ahora',
      askNow: 'Pregúntale ahora y responde:',
      realNote:
        'En los modelos reales, el ajuste por preferencias usa muchas comparaciones y apunta sobre todo al estilo, la utilidad y la seguridad, aunque también puede cambiar qué hechos afirma un modelo.',
    },
    hallucTitle: 'Por qué alucinan los LLM, en directo',
    hallucIntro: () => (
      <>
        Pregúntale al modelo de chat algo que nunca vio al entrenarse. Solo se entrenó para continuar texto de forma
        verosímil, y ninguno de sus ejemplos decía nunca “no lo sé”, así que responde de todos modos con una mascota que
        sí conoce: <Term id="hallucination">disparates dichos con seguridad</Term>.
      </>
    ),
    halluc: {
      pickLabel: 'Pregunta por un animal que nunca estuvo en sus datos',
      inputAria: 'Pregunta desconocida',
      splitLabel: (n: number) => `Cómo trocea el tokenizer tu pregunta (${n} trozos · amarillo = roto en letras sueltas)`,
      splitNote:
        'Aquí, las palabras fuera de sus historias de mascotas se parten en trocitos que nunca aprendió a conectar. Los modelos grandes también parten las palabras raras, pero a menudo aun así saben manejarlas.',
      replyLabel: 'Lo que el modelo de chat real responde de todos modos',
      probsLabel: 'Sus 5 probabilidades reales más altas para el primer token de la respuesta',
      whyNote: () => (
        <>
          El <MathLink fn="softmax">softmax</MathLink> solo hace que las probabilidades sumen 100 %; no impide que un modelo diga “no lo sé”. Los modelos
          más grandes pueden aprender a decirlo, aunque no de forma fiable. Una probabilidad alta significa “lo más
          probable según mi entrenamiento”, nunca “hecho verificado”.
        </>
      ),
    },
    ctxTitle: 'La ventana de contexto: por qué los chats largos “olvidan”',
    ctxIntro: (max: number) => (
      <>
        Un modelo solo puede mirar su <Term id="context">memoria a corto plazo</Term> ({max} trozos aquí). Añade turnos a
        esta conversación: cuando hay más de {max} trozos, esta demo corta los más antiguos por la izquierda y el modelo
        ya no puede verlos. Las apps reales pueden, en cambio, negarse, recortar, resumir o buscar en los mensajes
        antiguos, e incluso dentro de la ventana un modelo no siempre usa todos los detalles.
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
        No hace falta reentrenar un modelo para darle notas nuevas. <Term id="rag">RAG</Term> busca en un montón de
        notas, pega la mejor coincidencia en el prompt y deja que el modelo continúe. Esta demo busca promediando los{' '}
        <Term id="embedding">números de significado</Term> de cada palabra y comparando su dirección, así que sobre todo
        encuentra palabras compartidas; los sistemas reales usan modelos de embeddings específicos, búsqueda por
        palabras clave o ambos.
      </>
    ),
    ragLab: {
      queryLabel: 'Consulta de búsqueda (codificada con los pesos reales del modelo)',
      scoresLabel: () => <><MathLink fn="dot">Similitud coseno</MathLink> real entre tu consulta y cada nota</>,
      topMatch: 'mejor coincidencia → pegada en el prompt',
      injectedLabel: 'El prompt aumentado (azul = nota recuperada, amarillo = continuación en directo del modelo base)',
      howNote: () => (
        <>
          Como la nota encontrada está ahora dentro de la <Term id="context">ventana de contexto</Term>, la atención
          puede usarla sin cambiar ningún peso. Una nota parecida no es necesariamente verdadera ni pertinente, y un
          modelo aún puede ignorarla.
        </>
      ),
    },
    toolTitle: 'Llamada a herramientas: cómo actúan los agentes de IA',
    toolIntro: () => (
      <>
        Un LLM no puede ejecutar código ni buscar en la web por sí solo. Con la{' '}
        <Term id="toolCalling">llamada a herramientas</Term>, el modelo produce una petición estructurada, la app ejecuta
        la herramienta y el resultado se añade a la conversación para que el modelo pueda continuar. Este recorrido
        está guionizado, porque nuestro modelo pequeñito nunca se entrenó para usar herramientas.
      </>
    ),
    toolLab: {
      scenarioAria: 'Escenario de agente',
      scenarios: { pet: 'Buscar un dato de mascota', calc: 'Usar una calculadora' },
      nextStep: 'Siguiente paso',
      steps: ['Usuario pregunta', 'Llama herramienta', 'La app ejecuta', 'Modelo responde'],
      stepNotes: [
        () => <>El usuario pregunta algo que el modelo no debería adivinar de memoria.</>,
        () => (
          <>
            En lugar de adivinar, el modelo produce una petición estructurada. Se sigue generando como tokens, pero la app
            la recibe como una llamada a herramienta y no como texto de respuesta.
          </>
        ),
        () => <>La app detecta <code>&lt;tool_call&gt;</code>, ejecuta la herramienta y añade el resultado al flujo.</>,
        () => <>Ahora la respuesta está en el contexto: el modelo puede leerla y escribir una contestación basada en ella.</>,
      ],
      streamTokens: (n: number) => `${n} trozos en el flujo hasta ahora`,
      note: 'Los agentes repiten este bucle —llamar a una herramienta, leer el resultado, decidir el siguiente paso— hasta terminar la tarea o hasta que un límite los detiene.',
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
          <b>Tomar un puñado</b> de 8 fragmentos de las frases (<Term id="batch">un batch</Term>).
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
          <b>Empujar las {params} perillas</b> un poquito (<Term id="optimizer">AdamW</Term>): eso es un paso de
          entrenamiento. Repetir.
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
      `Adivinar a ciegas entre ${vocab} trozos daría una puntuación de unos ${value}; unas perillas aleatorias empiezan todavía peor. No puede llegar a 0 con estas frases, porque a menudo las mismas palabras van seguidas de palabras distintas.`,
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
        <span className="key-dot g-v" /> acciones <span className="key-dot g-p" /> lugares. Las palabras que se usan de
        forma parecida tienden a acercarse a medida que avanza el entrenamiento, aunque nadie le dijo al modelo que eran
        parecidas. Comprimir a 2D distorsiona algunas distancias.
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
        Muchos entrenamientos reales de LLM hacen algo parecido: pasos más pequeños para calentar, los pasos más grandes
        y luego pasos cada vez más pequeños para asentarse. Tamaño del gradiente ahora mismo: <span className="num">{grad}</span>.
      </>
    ),
  },

  inside: {
    title: 'Dentro de la caja: todas y cada una de las perillas',
    lede: (total: string) => (
      <>
        Estos son los {total} números aprendidos del modelo. Para funcionar también necesitan el diccionario de trozos
        del tokenizador y el código de cada paso, pero no hay ninguna lista de reglas escritas a mano ni base de datos
        de hechos. Cada cuadrado de abajo es un <Term id="parameter">número aprendido</Term>; el magenta es positivo y el
        turquesa, negativo. Todo lo que el modelo aprendió en el entrenamiento está en estos patrones.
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
        Prueba a <Term id="quantization">redondear las perillas</Term> a menos bits. Esta demo redondea cada tabla a unos
        pocos niveles y hace las cuentas habituales con los valores redondeados: es una simulación, porque los formatos
        reales de pocos bits además empaquetan los bits y usan código especial. Observa cómo los tonos suaves pasan a
        franjas gruesas y comprueba si la predicción sobrevive.
      </>
    ),
    quantAria: 'Precisión de pesos',
    quantBits: (b: number) => (b === 32 ? '32 bits (completo)' : `${b} bits`),
    quantMemLabel: 'Almacenamiento de los pesos si se empaquetan (teórico)',
    quant70b: (gb: string) => `Pesos de un modelo de 70 000 millones de parámetros: ~${gb} GB, más factores de escala y memoria de ejecución`,
    quantTestLabel: (prompt: string) => `Prueba en directo: “${prompt} …” (esperado: bone)`,
    quantOk: 'Esta prueba sigue prediciendo la misma palabra.',
    quantBroken: 'Demasiado tosco para este modelo pequeñito: la predicción cambió. Los resultados reales dependen del modelo y del método.',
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

  math: {
    title: 'Lab de mates',
    lede: 'Las pocas funciones matemáticas con las que se construye un LLM, una a una. Arrastra, desliza y mira cómo cambia cada número.',
    honesty: () => (
      <>
        Las entradas son números de juguete que eliges tú (la excepción son los pesos de cuantización: vienen del modelo
        real). Las funciones son el mismo TypeScript que ejecuta el modelo, importado de <code>src/model</code>. Todo lo que
        se muestra solo para comparar lo indica.
      </>
    ),
    listAria: 'Funciones matemáticas',
    formula: 'La fórmula',
    how: 'Cómo funciona',
    where: 'Dónde lo usa este modelo',
    tryIt: 'Prueba esto',
    runs: 'Ejecuta el código del propio modelo:',
    prev: 'Anterior',
    next: 'Siguiente',
    reset: 'Reiniciar',
    copyLink: 'Copiar enlace',
    copied: 'Enlace copiado',
    learnMore: 'Para saber más',
    learnSection: 'Sección',
    learnNote: 'Libro de texto gratuito en línea, usado en cientos de cursos universitarios. En inglés.',
    map: {
      title: 'Dónde actúa cada función',
      aria: 'Mapa de dónde actúa cada función matemática en el modelo',
      /** `n` is the number of layers. */
      note: (n: number) => `Una vuelta por el modelo y luego el entrenamiento. Los pasos de atención y feed-forward se repiten en cada una de las ${n} capas.`,
      rows: {
        attend: 'Paso de atención',
        think: 'Paso feed-forward',
        choose: 'Elegir el siguiente trozo',
        train: 'Entrenamiento',
        smaller: 'Hacerlo más pequeño',
      },
    },
    groups: {
      vectors: 'Mezclar números',
      attention: 'Atención',
      layer: 'Dentro de una capa',
      training: 'Entrenamiento',
      smaller: 'Hacerlo más pequeño',
    },
    link: {
      /** `name` es el nombre de la función, p. ej. “Softmax”. */
      open: (name: string) => `Abrir “${name}” en el lab de mates`,
    },
    fns: {
      dot: {
        name: 'Producto escalar',
        short: 'Multiplica dos listas número a número y súmalo todo. Grande cuando apuntan en la misma dirección, negativo cuando apuntan en direcciones opuestas.',
        where: (c: MathCtx) => (
          <>
            Cada puntuación de coincidencia de la <Term id="attention">atención</Term> es un producto escalar de una Query y
            una Key. Cada una de las {c.vocab} <Term id="logits">puntuaciones brutas</Term> es un producto escalar del vector
            final de {c.d} números con los pesos de salida propios de ese trozo. El laboratorio de RAG compara{' '}
            <Term id="embedding">números de significado</Term> con la similitud coseno.
          </>
        ),
        how: () => (
          <>
            <p>
              Toma dos vectores de la misma longitud. Multiplica los primeros números entre sí, luego los segundos, y así
              sucesivamente; después suma los productos. Ese único número es el producto escalar.
            </p>
            <p>
              Mezcla dos cosas: lo largas que son las flechas y cuánto apuntan en la misma dirección. La similitud coseno
              divide entre las longitudes y se queda solo con la dirección: +1 para la misma dirección, 0 en ángulo recto,
              −1 para direcciones opuestas.
            </p>
          </>
        ),
        tips: [
          'Apunta las flechas en la misma dirección, luego en ángulo recto y luego en sentido opuesto. Mira el signo del producto escalar.',
          'Haz una flecha el doble de larga: el producto escalar se duplica, la similitud coseno no se mueve.',
        ],
        ui: {
          planeAria: 'Dos flechas arrastrables, a y b',
          drag: 'Arrastra las puntas de las flechas, o selecciona una y usa las teclas de flecha.',
          dot: 'Producto escalar a · b',
          cos: 'Similitud coseno',
          angle: 'Ángulo entre ellas',
          len: (v: string) => `Longitud de ${v}`,
          presets: { same: 'Misma dirección', right: 'Ángulo recto', opposite: 'Opuestas' },
        },
      },
      matmul: {
        name: 'Multiplicación de matrices',
        short: 'Cada número de salida es una suma ponderada de todos los números de entrada. Los pesos son parámetros aprendidos.',
        where: (c: MathCtx) => (
          <>
            Las proyecciones de Query, Key y Value ({c.d} → {c.d} números), el paso feed-forward ({c.d} → {c.hidden} →{' '}
            {c.d}) y la tabla de salida final ({c.d} → {c.vocab} puntuaciones). La mayoría de los {c.params}{' '}
            <Term id="parameter">números aprendidos</Term> del modelo son pesos en tablas como esta; casi todos los demás
            están en la tabla de embeddings.
          </>
        ),
        how: () => (
          <>
            <p>
              Cada salida es un producto escalar entre el vector de entrada y una columna de la tabla de pesos. Con 3 entradas
              y 2 salidas, la tabla guarda 3 × 2 = 6 números aprendidos.
            </p>
            <p>
              La salida puede tener una longitud distinta de la entrada, así que una matriz puede ensanchar un vector,
              encogerlo o simplemente mezclar sus números. El entrenamiento solo cambia los pesos; la multiplicación en sí
              nunca cambia.
            </p>
          </>
        ),
        tips: [
          'Elige “Copiar”: las salidas simplemente repiten las dos primeras entradas.',
          'Edita un peso: solo cambia su propia salida.',
          'Pon una entrada a 0: toda su fila de pesos deja de importar.',
        ],
        ui: {
          input: 'Entrada x',
          weights: 'Pesos W (aprendidos)',
          output: 'Salida y = x · W',
          presets: { copy: 'Copiar', mix: 'Mezclar', random: 'Aleatorio' },
          cellAria: (i: number, j: number) => `Peso de la entrada ${i} a la salida ${j}`,
        },
      },
      softmax: {
        name: 'Softmax',
        short: 'Convierte cualquier lista de puntuaciones en probabilidades positivas que suman 100 %. La temperatura decide lo marcadas que son.',
        where: (c: MathCtx) => (
          <>
            Convierte las {c.vocab} <Term id="logits">puntuaciones brutas</Term> en probabilidades del siguiente trozo en
            cada vuelta. Dentro de la <Term id="attention">atención</Term>, convierte las puntuaciones de coincidencia en
            pesos de atención que suman 100 %.
          </>
        ),
        how: () => (
          <>
            <p>
              <b>1.</b> Resta la puntuación más alta, así la mayor pasa a ser 0. Esto evita que e<sup>x</sup> se desborde y
              no cambia el resultado. <b>2.</b> Divide entre la temperatura. <b>3.</b> Eleva e (≈ 2,718) a cada número: todo
              se vuelve positivo, y cada punto extra de puntuación multiplica el peso por unos 2,7. <b>4.</b> Divide entre el
              total para que las partes sumen 100 %.
            </p>
            <p>Solo importan las diferencias entre puntuaciones, nunca sus valores absolutos.</p>
          </>
        ),
        tips: [
          'Pulsa “+1 a todas”: las probabilidades no cambian nada.',
          'Desliza la temperatura a 0: la puntuación más alta se lleva el 100 % (greedy). Deslízala a 2: las probabilidades se aplanan.',
          'Pulsa “×2 a todas”: el mismo efecto que dividir la temperatura a la mitad.',
        ],
        ui: {
          scores: 'Puntuaciones',
          scoreAria: (l: string) => `Puntuación de ${l}`,
          temperature: 'Temperatura T',
          shift: '+1 a todas',
          double: '×2 a todas',
          colItem: 'Elemento',
          colScore: 'Puntuación',
          colShifted: '(punt. − máx.) ÷ T',
          colExp: 'e elevado a eso',
          colShare: 'Probabilidad',
          total: 'Total',
          greedy: 'Temperatura 0: la puntuación más alta se lleva el 100 % (decodificación greedy).',
        },
      },
      attention: {
        name: 'Pesos de atención',
        short: 'Compara una Query con cada Key, escala, aplica softmax y luego mezcla los Values con esos pesos.',
        where: (c: MathCtx) => (
          <>
            En cada una de las {c.layers} capas, cada una de las {c.heads} <Term id="head">cabezas</Term> hace esto para
            cada token con Queries y Keys de {c.headDim} números, así que divide entre √{c.headDim}. Este panel usa 2
            números, así que √2.
          </>
        ),
        how: () => (
          <>
            <p>
              Puntuación = Query · Key ÷ √d. Dividir entre √d evita que las puntuaciones crezcan solo porque los vectores
              tienen más números, lo que haría el softmax demasiado marcado.
            </p>
            <p>
              La <Term id="causalMask">máscara causal</Term> descarta cada token posterior antes del softmax, así que un token
              solo puede mirarse a sí mismo y a los anteriores. La salida es la media ponderada de los Values.
            </p>
          </>
        ),
        tips: [
          'Gira la query hacia “cat”: su peso crece y la salida se acerca al value de cat.',
          'Desactiva la máscara para dejar que “sat” mire “on”, que viene después. Al modelo nunca se le permite hacer esto.',
          'Haz la query más larga: los pesos se vuelven más marcados, como con una temperatura más baja.',
        ],
        ui: {
          planeAria: 'Una flecha de query arrastrable y cuatro flechas de key',
          drag: 'Arrastra la punta de cualquier flecha, o selecciona una y usa las teclas de flecha.',
          query: 'query',
          mask: 'Máscara causal (sin mirar adelante)',
          colToken: 'Token',
          colScore: 'q · k',
          colScaled: '÷ √2',
          colWeight: 'Peso',
          colValue: 'Value',
          masked: 'oculto: viene después',
          output: 'Salida = Σ peso × value',
        },
      },
      rope: {
        name: 'Posiciones rotatorias',
        short: 'Gira cada par de números de una Query o una Key un ángulo que crece con la posición del token.',
        where: (c: MathCtx) => (
          <>
            En cada capa, justo antes de que la atención compare Queries y Keys. Los {c.headDim} números de cada cabeza
            forman {c.headDim / 2} pares, y cada uno gira a su propia velocidad.
          </>
        ),
        how: () => (
          <>
            <p>
              El par i gira posición ÷ 10000<sup>2i/d</sup> radianes. El primer par gira rápido (1 radián por posición), los
              siguientes cada vez más despacio. La rotación nunca cambia la longitud de un par.
            </p>
            <p>
              Como se giran tanto la Query como la Key, su producto escalar depende de lo lejos que están entre sí (m − n),
              no de dónde se sitúan en el texto. Solo se giran las Queries y las Keys, nunca los Values ni los embeddings.
            </p>
          </>
        ),
        tips: [
          'Pulsa “Mover ambas +5”: los ángulos cambian, pero el producto escalar sigue igual porque la distancia no cambió.',
          'Mueve solo la key: el producto escalar cambia, así que la atención distingue lo cercano de lo lejano.',
          'Elige el par más lento: las posiciones 0 a 31 apenas lo giran.',
        ],
        ui: {
          planeAria: 'Flechas de query y key, antes y después de la rotación',
          qPos: 'Posición de la query m',
          kPos: 'Posición de la key n',
          pair: 'Par',
          speed: (r: string) => `${r} rad por posición`,
          before: 'antes',
          distance: 'Distancia m − n',
          angle: (v: string) => `Rotación de ${v}`,
          dot: 'q girada · k girada',
          shift: 'Mover ambas +5',
        },
      },
      rmsnorm: {
        name: 'RMSNorm',
        short: 'Divide un vector entre su tamaño cuadrático medio para que salga a una escala estable y luego aplica ganancias aprendidas.',
        where: (c: MathCtx) => (
          <>
            Antes de cada paso de atención y de cada paso feed-forward, y una vez más antes de las puntuaciones finales:{' '}
            {c.layers * 2 + 1} veces por token en este modelo.
          </>
        ),
        how: () => (
          <>
            <p>
              RMS (raíz cuadrática media) = la raíz cuadrada de la media de los cuadrados. Dividir entre ella hace que el RMS
              de la salida sea de aproximadamente 1, sea cual sea el tamaño de la entrada. Un ε = 0,00001 diminuto evita
              dividir entre cero.
            </p>
            <p>
              Después, cada número se multiplica por su propia ganancia aprendida. LayerNorm, usado por GPT-2, además resta
              primero la media.
            </p>
          </>
        ),
        tips: [
          'Pulsa “×2 a todo”: la entrada se duplica, la salida no se mueve.',
          'Haz un número mucho más grande: los demás encogen en la salida, porque comparten el mismo divisor.',
          'Cambia la ganancia: permite al modelo elegir el tamaño final.',
        ],
        ui: {
          input: 'Entrada x',
          output: 'Salida',
          meanSq: 'Media de los cuadrados',
          rms: 'RMS',
          gain: 'Ganancia g (aprendida; aquí un valor compartido)',
          double: '×2 a todo',
          shrink: '÷10 a todo',
        },
      },
      sigmoid: {
        name: 'Sigmoide',
        short: 'Aplasta cualquier número al rango de 0 a 1: muy positivo → cerca de 1, muy negativo → cerca de 0, y 0 → exactamente 0,5.',
        where: () => (
          <>
            Dentro de SiLU, en cada <Term id="ffn">paso feed-forward</Term>. El{' '}
            <Term id="preference">ajuste por preferencias</Term> (DPO) usa su logaritmo, log σ, sobre la diferencia entre la
            respuesta elegida y la rechazada.
          </>
        ),
        how: () => (
          <>
            <p>
              σ(x) = 1 ÷ (1 + e<sup>−x</sup>). Es simétrica: σ(−x) = 1 − σ(x). Con dos puntuaciones, el softmax le da a la
              primera exactamente σ(primera − segunda).
            </p>
            <p>
              log σ(x) siempre es negativo y se acerca a 0 a medida que x crece. El entrenamiento DPO aumenta la diferencia
              para que este valor suba hacia 0.
            </p>
          </>
        ),
        tips: ['Desliza x a 0: exactamente 0,5.', 'Compara +4 y −4: unos 0,98 y 0,02, imágenes especulares.', 'Muestra log σ: la curva que sube DPO.'],
        ui: {
          showLog: 'Mostrar log σ(x), usado por DPO',
          value: 'σ(x)',
          logValue: 'log σ(x)',
        },
      },
      silu: {
        name: 'SiLU y SwiGLU',
        short: 'SiLU(x) = x · σ(x) deja pasar los valores positivos y bloquea casi todos los negativos, con una curva suave. SwiGLU lo multiplica por un segundo valor.',
        where: (c: MathCtx) => (
          <>
            En cada <Term id="ffn">paso feed-forward</Term>: los {c.d} números se convierten en {c.hidden} números “gate” y{' '}
            {c.hidden} “up”, cada <Term id="neuron">neurona</Term> produce SiLU(gate) × up, y el resultado se vuelve a mezclar
            hasta {c.d}.
          </>
        ),
        how: () => (
          <>
            <p>
              Sin una curva así, varias multiplicaciones de matrices apiladas se reducirían a una sola. Las funciones de
              activación permiten a una red representar patrones curvos, del tipo “si… entonces…”.
            </p>
            <p>
              ReLU (cortar los negativos a 0) era la opción clásica; GPT-2 usaba GELU; Llama y Mistral usan SiLU dentro de
              SwiGLU. En SwiGLU, la compuerta (gate) decide cuánto de “up” pasa.
            </p>
          </>
        ),
        tips: [
          'Desliza x a −1: SiLU da unos −0,27, una pequeña bajada por debajo de 0 que ReLU no tiene.',
          'Pon la compuerta a −4: casi nada de “up” pasa, sea cual sea su valor.',
          'Pon la compuerta a 3 e invierte el signo de up: la salida también se invierte.',
        ],
        ui: {
          compare: 'Comparar con',
          note: 'ReLU y GELU se muestran solo para comparar: este modelo usa SiLU.',
          neuron: 'Una neurona SwiGLU',
          gate: 'Gate',
          up: 'Up',
          out: 'SiLU(gate) × up',
        },
      },
      crossEntropy: {
        name: 'Pérdida de entropía cruzada',
        short: 'La pérdida de un token es −log(la probabilidad que el modelo dio al siguiente trozo correcto). Seguro y acierta → 0. Seguro y falla → grande.',
        where: (c: MathCtx) => (
          <>
            Es el número que el <Term id="training">entrenamiento</Term> empuja hacia abajo, promediado sobre cada token
            predicho (solo los tokens de la respuesta en el ajuste de chat). Adivinar por igual entre los {c.vocab} trozos
            da ln {c.vocab} ≈ {Math.log(c.vocab).toFixed(2)}.
          </>
        ),
        how: () => (
          <>
            <p>
              El logaritmo convierte las probabilidades en una puntuación que se suma: reducir la probabilidad a la mitad
              siempre añade ln 2 ≈ 0,69, empieces donde empieces. Cerca del 100 % la pérdida apenas se mueve; cerca del 0 % se
              dispara, así que los errores cometidos con seguridad son los que más cuestan.
            </p>
            <p>e elevado a la pérdida (perplejidad) se lee como “tan inseguro como elegir entre este número de trozos igual de probables”.</p>
          </>
        ),
        tips: [
          'Pon la probabilidad en 50 %: pérdida 0,69, como lanzar una moneda.',
          'Arrastra hacia 0 %: la pérdida sigue subiendo sin límite.',
          'Compara con la línea de adivinar al azar: un modelo entrenado debería quedar bastante por debajo.',
        ],
        ui: {
          p: 'Probabilidad dada al trozo correcto',
          loss: 'Pérdida',
          ppl: 'Perplejidad (e^pérdida)',
          random: (v: number) => `adivinar al azar entre ${v} trozos`,
        },
      },
      gradient: {
        name: 'Descenso de gradiente',
        short: 'La pendiente indica hacia dónde sube la pérdida. Da un pequeño paso en sentido contrario, del tamaño que marca la tasa de aprendizaje.',
        where: (c: MathCtx) => (
          <>
            El entrenamiento calcula la pendiente de los {c.params} parámetros a la vez con{' '}
            <Term id="backprop">retropropagación</Term>, y luego el <Term id="optimizer">optimizador</Term> convierte las
            pendientes en pasos. Aquí hay una sola perilla, así que puedes ver cada paso.
          </>
        ),
        how: () => (
          <>
            <p>
              La pendiente en w es lo rápido que cambia la pérdida cuando w se mueve un poquito. Nuevo w = w − η × pendiente,
              donde η (eta) es la tasa de aprendizaje, así que una pendiente más empinada significa un paso más grande.
            </p>
            <p>
              Con una tasa de aprendizaje demasiado pequeña, avanza a paso de tortuga. Con una demasiado grande, se pasa del
              fondo y puede caer más lejos cada vez.
            </p>
          </>
        ),
        tips: [
          'Da unos cuantos pasos con 0,1: los pasos se acortan a medida que la pendiente se aplana.',
          'Prueba 0,9: se pasa y va en zigzag, pero aun así se asienta.',
          'Prueba más de 1: cada paso cae más lejos y la pérdida se dispara.',
        ],
        ui: {
          toy: 'Pérdida de juguete f(w) = (w − 2)² + 0,5, no la del modelo. La pendiente sale del código real de retropropagación del modelo.',
          w: 'Perilla w',
          loss: 'Pérdida f(w)',
          slope: 'Pendiente f′(w)',
          lr: 'Tasa de aprendizaje',
          step: 'Paso',
          run: '10 pasos',
          next: 'Siguiente w',
        },
      },
      schedule: {
        name: 'Calendario de la tasa de aprendizaje',
        short: 'Sube el tamaño del paso en línea recta durante el calentamiento y luego desciende siguiendo media onda coseno hasta el 10 % del pico.',
        where: () => <>El Laboratorio de entrenamiento usa exactamente este calendario, con 30 pasos de calentamiento.</>,
        how: () => (
          <>
            <p>
              Al principio las perillas son aleatorias y las pendientes son ruidosas, así que los pasos pequeños son más
              seguros (calentamiento). Cerca del final, los pasos pequeños ayudan a asentarse en un punto bajo en vez de rebotar
              a su alrededor.
            </p>
            <p>
              En la fórmula, t es el paso, t<sub>w</sub> el número de pasos de calentamiento, N el número total de pasos y η
              la tasa de aprendizaje. La curva coseno baja despacio al principio, más rápido en el medio y de nuevo despacio
              al final.
            </p>
          </>
        ),
        tips: [
          'Pon el calentamiento a 0: el calendario empieza en el pico.',
          'Desliza el paso más allá del calentamiento: ahí empieza el descenso coseno.',
          'Mira el final: se detiene en el 10 % del pico, no en 0.',
        ],
        ui: {
          warmup: 'Pasos de calentamiento',
          total: 'Pasos totales',
          step: 'Paso',
          lr: 'Tasa de aprendizaje',
          ofPeak: (p: string) => `${p} del pico`,
        },
      },
      quantize: {
        name: 'Cuantización',
        short: 'Guarda cada peso como un número entero pequeño multiplicado por una escala compartida: menos bits, menos memoria, un poco de error de redondeo.',
        where: () => (
          <>
            El capítulo Dentro de la caja <Term id="quantization">cuantiza</Term> así cada tabla del modelo real y muestra lo
            que les pasa a sus predicciones.
          </>
        ),
        how: () => (
          <>
            <p>
              Con b bits, L = 2<sup>b − 1</sup> − 1 (127 con 8 bits, 7 con 4 bits, 1 con 2 bits), y la escala s es el mayor
              |peso| ÷ L. Cada peso w se guarda como round(w ÷ s), un número entero entre −L y L, y se vuelve a leer como ese
              número × s.
            </p>
            <p>Menos bits significa menos niveles, así que los errores de redondeo crecen.</p>
          </>
        ),
        tips: [
          'Cambia a 2 bits: cada peso salta a −escala, 0 o +escala.',
          'Compara el error medio con 8 bits y con 4 bits.',
          'El peso más grande siempre se guarda exacto: es el que fija la escala.',
        ],
        ui: {
          source: (name: string) => `8 pesos reales del modelo base (${name}), tratados como una tabla diminuta`,
          bits: 'Bits por peso',
          lineAria: 'Cada peso y el valor al que se redondea',
          colW: 'Peso',
          colQ: 'Entero guardado',
          colBack: 'Leído de vuelta',
          colErr: 'Error',
          scale: 'Escala',
          avgErr: 'Error medio',
          memory: 'Memoria',
          smaller: (x: number) => `${x}× más pequeño que en 32 bits`,
        },
      },
    },
  },

  glossaryPage: {
    title: 'Glosario',
    lede: 'Cada palabra que se usa en esta app, primero en lenguaje sencillo y con el término que usan los ingenieros al lado. Te encontrarás estos términos en artículos sobre GPT, Claude, Gemini o Llama.',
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
        Las demos en vivo de esta app las calcula un verdadero{' '}
        <Term id="transformer">transformer solo-decodificador</Term> estilo Llama de {params} parámetros, escrito desde
        cero en TypeScript: sin servidor, sin claves API, sin librerías de ML. Aquí tienes su arquitectura y su código
        real.
      </>
    ),
    archTitle: 'Arquitectura de un vistazo',
    archIntro: () => (
      <>
        La misma tubería básica que los modelos abiertos como Llama, encogida para que cada matriz quepa en pantalla.
        GPT, Claude y Gemini no publican todos sus detalles.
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
        desc: (h: number, hd: number) => (
          <><MathLink fn="rmsnorm">RMSNorm</MathLink>, <MathLink fn="rope">RoPE</MathLink> en Q/K, {h} cabezas causales (dim {hd}), caché KV + residual.</>
        ),
      },
      ffn: {
        title: '4. Feed-Forward SwiGLU',
        desc: (d: number, h: number) => (
          <><MathLink fn="rmsnorm">RMSNorm</MathLink>, <MathLink fn="silu">MLP con compuerta</MathLink> ({d} → {h} → {d}) + residual.</>
        ),
      },
      out: {
        title: '5. Cabeza LM y muestreo',
        desc: (v: number) => (
          <><MathLink fn="rmsnorm">RMSNorm</MathLink> final, puntúa los {v} trozos, <MathLink fn="softmax">softmax</MathLink> + elección top-k/top-p.</>
        ),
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
      model: () => <>Paso hacia adelante del transformer, caché KV, inicialización y serialización de pesos.</>,
      tokenizer: () => <>Tokenizer BPE aprendido del corpus de ejemplo, con tokens especiales.</>,
      autograd: () => <>Motor de diferenciación automática escrito a mano (Tensor + retropropagación).</>,
      generate: () => <>Inferencia: prefill, decodificación con caché KV, temperatura, top-k y top-p.</>,
      training: () => <>Optimizador AdamW, <MathLink fn="schedule">calendario coseno</MathLink>, pre-entrenamiento, SFT con máscara y DPO.</>,
      labs: () => <><MathLink fn="quantize">Cuantización simétrica</MathLink> por tensor simulada (32/8/4/2 bits) y <MathLink fn="dot">similitud coseno</MathLink> de embeddings promediados para RAG.</>,
    },
    limitsTitle: 'Qué es esta demo y qué no es',
    limits: [
      'Un modelo diminuto, solo de texto y estilo Llama, entrenado con unas pocas docenas de frases en inglés sobre mascotas. Muestra ideas muy extendidas, no una copia de ningún sistema comercial.',
      'En directo desde el modelo: el autocompletado, el tablero, las respuestas del chat, la alucinación, las continuaciones de la ventana de contexto y de RAG, el entrenamiento, el ajuste por preferencias y la prueba de cuantización.',
      'No sale del modelo: el ejercicio de las tres perillas (su propio modelo de 3 números), las cifras del mundo real (de artículos publicados) y el recorrido de llamadas a herramientas (guionizado).',
      'Los sistemas grandes difieren en tamaño, datos, recetas de entrenamiento, modalidades y forma de servirse, y muchos de sus detalles no son públicos.',
    ],
    sourcesTitle: 'Fuentes de las cifras del mundo real',
  },

  glossary,
}
