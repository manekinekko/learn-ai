// German dictionary. Mirrors en.tsx exactly (same keys, same function signatures).
// Model data (prompts, tokens, story words, system prompts) and glossary `tech` names stay English.
import { Term } from '../components/Term'
import type { Term as GlossaryEntry, TermId } from '../glossary'
import type { Messages } from './en'

const glossary: Record<TermId, GlossaryEntry> = {
  llm: {
    plain: 'Textvorhersage-Programm',
    tech: 'LLM (Large Language Model)',
    short: 'Ein Programm, das aus riesigen Textmengen gelernt hat zu raten, welches Textstück als Nächstes kommt. Indem es diese Vermutung immer wiederholt, schreibt es.',
    analogy: 'Die Wortvorschläge deiner Handytastatur, nur enorm vergrößert.',
    real: 'GPT, Claude, Gemini und Llama sind alles LLMs. Offene Modelle wie Llama veröffentlichen eine viel größere Version des hier gezeigten Transformer-Rezepts; GPT, Claude und Gemini legen nicht alle ihre Details offen.',
  },
  transformer: {
    plain: 'Der Bauplan des Modells',
    tech: 'Transformer (decoder-only)',
    short: 'Die Bauweise hinter den meisten bekannten LLMs: Tokens werden zu Zahlen, laufen durch einen Stapel von Blöcken gleicher Bauart (Attention + Feed-forward) und kommen als Punktzahlen für das nächste Token heraus.',
    real: 'Vorgestellt 2017 im Paper „Attention Is All You Need“. „Decoder-only“ heißt: Jedes Token kann nur auf frühere Tokens schauen. Training und das Lesen des Prompts verarbeiten trotzdem viele Tokens parallel; beim Schreiben kommt ein Token nach dem anderen hinzu.',
  },
  token: {
    plain: 'Textstück',
    tech: 'Token',
    short: 'Die Einheit, die ein LLM liest und schreibt. Oft ein ganzes Wort, manchmal ein Wortteil oder ein Satzzeichen.',
    analogy: 'Wie LEGO-Steine aus Text: Häufige Wörter sind ein Stein, seltene Wörter werden aus mehreren gebaut.',
    real: 'Mit den Tokenizern von OpenAI ist ein Token im Schnitt etwa ¾ eines englischen Wortes. Andere Sprachen und Tokenizer weichen davon ab.',
  },
  tokenizer: {
    plain: 'Textzerleger',
    tech: 'Tokenizer',
    short: 'Der Schritt, der deinen Text in Tokens schneidet und jedes durch seine ID-Nummer ersetzt. Das Modell bekommt nur diese ID-Nummern, keine Buchstaben. Eine ID ist nur ein Etikett, keine Bedeutung.',
  },
  bpe: {
    plain: 'Häufige-Paare-verkleben-Methode',
    tech: 'BPE (Byte-Pair Encoding)',
    short: 'So lernt der Tokenizer seine Stücke: Er beginnt mit einzelnen Zeichen und verklebt immer wieder das Paar, das im Trainingstext am häufigsten vorkommt.',
    real: 'GPT-Modelle und Llama 3 nutzen Byte-Level-BPE, das mit Bytes startet, sodass sich jeder Text kodieren lässt (Emoji, Code, Chinesisch). Andere, etwa Gemma, nutzen SentencePiece. Unserer ist ebenfalls BPE, startet aber mit Buchstaben statt Bytes und lässt Zeichen, die er nicht kennt, deshalb einfach weg.',
  },
  vocabulary: {
    plain: 'Wörterbuch der Stücke',
    tech: 'Vocabulary',
    short: 'Die feste Liste aller Tokens, die das Modell kennt. Jedes hat eine ID-Nummer.',
    real: 'Unseres hat 136 Tokens. GPT-2: 50.257. Llama 3: 128.256. Gemma: 256.000.',
  },
  specialToken: {
    plain: 'Regieanweisungen',
    tech: 'Special tokens',
    short: 'Reservierte Tokens, die keine Wörter sind, etwa „hier beginnt ein neuer Sprecher“ oder „Stopp“. Sie geben dem Text eine Struktur, die das Modell lernen kann.',
    real: 'Echte Beispiele: <|im_start|> (Qwen), <start_of_turn> (Gemma), <|eot_id|> (Llama 3). Unsere heißen <sys>, <user>, <bot> und <end>.',
  },
  embedding: {
    plain: 'Bedeutungszahlen',
    tech: 'Embedding',
    short: 'Eine Liste gelernter Zahlen, die für jedes Token gespeichert ist. Tokens, die ähnlich verwendet werden, bekommen meist ähnliche Zahlen, also landet „cat“ oft nahe bei „dog“. Spätere Schichten mischen Kontext hinzu, sodass dasselbe Wort in verschiedenen Sätzen verschiedene Zahlen tragen kann.',
    analogy: 'Wie Koordinaten auf einer Karte, die zeigt, wie Wörter verwendet werden: nah heißt oft ähnlich. Nur ein Vergleich: Es gibt viel mehr als 2 Richtungen.',
    real: 'Unseres nutzt 16 Zahlen pro Token; GPT-3 nutzte 12.288.',
  },
  vector: {
    plain: 'Zahlenliste',
    tech: 'Vector',
    short: 'Einfach eine geordnete Liste von Zahlen. Jedes Token reist als eine solche Liste durch das Modell.',
  },
  parameter: {
    plain: 'Gelernte Zahlen (Drehregler)',
    tech: 'Parameters / weights',
    short: 'Die Zahlen im Modell, die das Training anpasst. Alles, was das Modell im Training gelernt hat, steckt in ihnen. Zum Laufen braucht es außerdem seinen Code und seinen Tokenizer, und ein Prompt kann neue Informationen liefern, ohne sie zu verändern.',
    analogy: 'Tausende winzige Drehregler. Das Training dreht jeden ein kleines Stück, bis die Vermutungen gut werden.',
    real: 'Unseres hat 9.552. GPT-3 hat 175 Milliarden. Das größte Llama 3 hat 405 Milliarden. Die meisten Spitzenlabore veröffentlichen ihre Größen nicht.',
  },
  position: {
    plain: 'Wortreihenfolge-Signal',
    tech: 'Positional encoding (RoPE)',
    short: 'Attention allein kann „Hund beißt Mann“ nicht von „Mann beißt Hund“ unterscheiden, deshalb fügen Modelle ein Positionssignal hinzu. RoPE, die hier verwendete Methode, dreht die Frage- und Etikett-Zahlen (Query und Key) jedes Tokens um einen Winkel, der von seiner Position abhängt. Andere Modelle nutzen andere Methoden.',
    analogy: 'Wie die Zeiger einer Uhr: Jede Position dreht den Zeiger ein Stück weiter.',
    real: 'RoPE (Rotary Position Embedding) wird von Llama, Gemma, Mistral, Qwen und vielen anderen genutzt.',
  },
  attention: {
    plain: 'Zurückblicken auf frühere Wörter',
    tech: 'Self-attention',
    short: 'Jedes Token gewichtet sich selbst und die früheren Tokens danach, wie relevant sie wirken, und mischt deren Information ein. So kann „ate the …“ berücksichtigen, dass es der Vogel war, der gegessen hat.',
    analogy: 'Einen Satz lesen und dabei kurz zu den wichtigen Wörtern zurückschauen.',
  },
  qkv: {
    plain: 'Frage, Etikett, Inhalt',
    tech: 'Query, Key, Value',
    short: 'Jedes Token bildet drei Zahlenlisten: eine Query („Was suche ich?“), einen Key („Was enthalte ich?“) und einen Value („Was ich weitergebe“). Query·Key ergibt eine Übereinstimmungs-Punktzahl.',
    analogy: 'Suche in einer Bibliothek: Deine Frage (Query) wird mit den Buchetiketten (Keys) verglichen, und du liest die am besten passenden Bücher (Values).',
  },
  head: {
    plain: 'Parallele Hingucker',
    tech: 'Attention heads (multi-head)',
    short: 'Attention läuft mehrmals nebeneinander, und jeder „Head“ kann sich auf etwas anderes konzentrieren (z. B. auf das Subjekt oder auf das vorige Wort).',
    real: 'Unseres: 2 Heads pro Schicht. GPT-3: 96 Heads pro Schicht. Viele neuere Modelle lassen mehrere Heads Keys und Values teilen, um Speicher zu sparen (Grouped-Query Attention).',
  },
  causalMask: {
    plain: 'Kein Vorausspähen',
    tech: 'Causal mask',
    short: 'Ein Token darf nur auf sich selbst und die Tokens davor schauen, nie in die Zukunft. Genau das lässt das Modell von links nach rechts schreiben.',
  },
  norm: {
    plain: 'Pegelausgleich',
    tech: 'Normalization (RMSNorm)',
    short: 'Bringt jede Zahlenliste vor jedem Schritt auf eine gleichmäßige Größe, damit die Werte auf dem Weg durch viele Schichten nicht explodieren oder verschwinden.',
    real: 'RMSNorm wird von Llama, Gemma und Mistral genutzt; GPT-2 nutzte LayerNorm, einen nahen Verwandten.',
  },
  residual: {
    plain: 'Laufende Notizen',
    tech: 'Residual stream / connection',
    short: 'Jeder Block addiert seine Erkenntnisse auf die Zahlenliste des Tokens, statt sie zu ersetzen. Die Liste ist wie ein Notizblock, auf den jede Schicht schreibt.',
  },
  ffn: {
    plain: 'Denkschritt',
    tech: 'Feed-forward network (SwiGLU MLP)',
    short: 'Nach dem Umschauen läuft jedes Token für sich durch ein kleines Netz aus „Neuronen“. Forschungsergebnisse deuten darauf hin, dass hier viel gelerntes Wissen gespeichert ist.',
    real: 'SwiGLU (eine Version mit Tor) wird von Llama, Mistral und PaLM genutzt; Gemma nutzt den nahen Verwandten GeGLU. In großen dichten (dense) Modellen steckt in diesem Teil typischerweise etwa zwei Drittel der Parameter jeder Schicht.',
  },
  moe: {
    plain: 'Team aus Spezialisten',
    tech: 'Mixture of Experts (MoE)',
    short: 'Statt eines großen Denkschritts hält jede Schicht mehrere „Experten“-Teilnetze bereit, und ein Router schickt jedes Token nur durch wenige davon. Attention und andere gemeinsame Teile laufen trotzdem für jedes Token.',
    analogy: 'Ein Krankenhaus mit vielen Abteilungen: Jeder Patient besucht nur ein paar davon. Anders als echte Ärztinnen haben die Experten aber meist keine sauberen, für Menschen verständlichen Fachgebiete.',
    real: 'Genutzt von Modellen wie Mixtral, DeepSeek-V3 (671 Milliarden insgesamt, davon etwa 37 Milliarden pro Token) und Gemini 1.5, damit sie viele Parameter haben können und pro Token trotzdem weniger rechnen.',
  },
  neuron: {
    plain: 'Mustererkenner',
    tech: 'Neuron / activation',
    short: 'Eine Zahl in der Feed-forward-Schicht. Sie wird groß, wenn die Eingabe zu etwas passt, auf das sie gelernt hat zu reagieren. In der Praxis reagieren viele Neuronen auf eine Mischung von Mustern.',
  },
  layer: {
    plain: 'Stockwerk des Gebäudes',
    tech: 'Layer / transformer block',
    short: 'Ein Attention-Schritt, gefolgt von einem Feed-forward-Schritt. Modelle stapeln viele Schichten gleicher Bauart, aber jede hat ihre eigenen Regler und verfeinert das Ergebnis der vorigen.',
    real: 'Unseres: 2 Schichten. GPT-3: 96. Llama 3 405B: 126.',
  },
  logits: {
    plain: 'Rohe Punktzahlen',
    tech: 'Logits (LM head output)',
    short: 'Eine Punktzahl für jedes Token im Wörterbuch: höher heißt „kommt eher als Nächstes“. Sie können jede Zahl sein, auch negativ.',
  },
  softmax: {
    plain: 'Punkte → Prozente',
    tech: 'Softmax',
    short: 'Macht aus rohen Punktzahlen Chancen, die alle positiv sind und zusammen 100 % ergeben. Größere Punktzahlen bekommen einen viel größeren Anteil.',
  },
  temperature: {
    plain: 'Zufallsregler',
    tech: 'Temperature',
    short: 'Teilt die Punktzahlen vor Softmax. Niedrig = schärfere Chancen, die beste Wahl gewinnt öfter (vorhersehbar). Hoch = flachere Chancen, unwahrscheinliche Stücke werden öfter gewählt (abwechslungsreicher, mehr seltsame Treffer). Antworten werden dadurch weder wahrer noch falscher.',
  },
  topK: {
    plain: 'Größe der Auswahlliste',
    tech: 'Top-k sampling',
    short: 'Nur die k wahrscheinlichsten Tokens sind erlaubt; der Rest bekommt 0 %, und die übrigen werden so hochgerechnet, dass sie zusammen 100 % ergeben.',
  },
  topP: {
    plain: 'Auswahlliste nach Gesamtchance',
    tech: 'Top-p (nucleus) sampling',
    short: 'Behalte die wahrscheinlichsten Tokens, bis ihre Chancen zusammen p ergeben (z. B. 90 %), wirf den langen Schwanz der unwahrscheinlichen weg und rechne den Rest auf 100 % hoch.',
  },
  sampling: {
    plain: 'Das nächste Stück wählen',
    tech: 'Sampling / decoding',
    short: 'Decoding heißt, das nächste Token anhand der Chancen auszuwählen. Sampling macht das wie beim Drehen eines Glücksrads, auf dem wahrscheinlichere Tokens größere Felder haben; deshalb kann dieselbe Frage verschiedene Antworten bekommen. Greedy Decoding ist ein anderer Weg.',
  },
  greedy: {
    plain: 'Immer der Favorit',
    tech: 'Greedy decoding (temperature 0)',
    short: 'Das Rad weglassen und immer das wahrscheinlichste Token nehmen. Bei gleichen Punktzahlen wiederholbar (wie in dieser App), kann aber langweilig klingen oder sich im Kreis drehen. Auf großen Servern kann es wegen winziger Rechenunterschiede trotzdem leicht schwanken.',
  },
  autoregressive: {
    plain: 'Stück für Stück, immer wieder',
    tech: 'Autoregressive generation',
    short: 'Das gewählte Token wird an den Text angehängt und erneut eingespeist, um das nächste zu wählen. Eine Antwort aus 100 Tokens bedeutet 100 Runden.',
  },
  kvCache: {
    plain: 'Gedächtnis früherer Arbeit',
    tech: 'KV cache',
    short: 'Solange der frühere Text und die Gewichte gleich bleiben, ändern sich die Keys und Values früherer Tokens nicht, also werden sie gespeichert und wiederverwendet. Jede neue Runde berechnet nur das neueste Token, das trotzdem auf die gespeicherten zurückblickt.',
    real: 'Weit verbreitet in Systemen, die LLMs bereitstellen: So muss nicht bei jedem Schritt der ganze Text neu berechnet werden.',
  },
  prefill: {
    plain: 'Den Prompt lesen',
    tech: 'Prefill vs. decode',
    short: 'Prefill: Der ganze Prompt wird in einem Rutsch verarbeitet (und der KV cache gefüllt). Decode: danach ein neues Token pro Schritt.',
  },
  context: {
    plain: 'Größe des Kurzzeitgedächtnisses',
    tech: 'Context window',
    short: 'Die maximale Anzahl an Tokens, die das Modell auf einmal betrachten kann. Alles darüber hinaus ist schlicht nicht sichtbar.',
    real: 'Unseres: 32 Tokens. Llama 3.1: 128.000. Gemini 1.5: 1.000.000 oder mehr.',
  },
  stopToken: {
    plain: '„Fertig“-Signal',
    tech: 'End-of-sequence / stop token',
    short: 'Ein besonderes Token, das das Modell zu erzeugen lernt, wenn die Antwort vollständig ist. Die App stoppt, sobald es erscheint, oder früher, wenn ein Längenlimit erreicht ist.',
  },
  inference: {
    plain: 'Das Modell benutzen',
    tech: 'Inference',
    short: 'Ein trainiertes Modell laufen lassen, um Antworten zu bekommen. Die Zahlen sind eingefroren; nichts wird gelernt.',
  },
  training: {
    plain: 'Lernen aus Beispielen',
    tech: 'Training',
    short: 'Dem Modell Text zeigen, es jedes nächste Token raten lassen, messen, wie falsch es lag, und die Parameter ein bisschen in Richtung „weniger falsch“ schubsen. Sehr oft wiederholen.',
  },
  loss: {
    plain: 'Fehlerwert',
    tech: 'Loss (cross-entropy)',
    short: 'Wie überrascht das Modell vom echten nächsten Token war. 0 = es war sich sicher und lag richtig. Das Training versucht, diesen Wert zu senken.',
  },
  gradient: {
    plain: 'Drehrichtung für jeden Regler',
    tech: 'Gradient',
    short: 'Für jeden Parameter: „Wenn du diese Zahl ein bisschen erhöhst, steigt oder sinkt der Loss, und wie stark?“',
  },
  backprop: {
    plain: 'Schuld zurückreichen',
    tech: 'Backpropagation',
    short: 'Die Methode, die alle Gradienten auf einmal berechnet, indem sie die „Schuld“ vom Loss rückwärts durch jeden Schritt des Modells weiterreicht.',
  },
  gradientDescent: {
    plain: 'Bergab gehen',
    tech: 'Gradient descent',
    short: 'Jeden Parameter immer wieder einen kleinen Schritt in die Richtung schubsen, die den Loss senkt.',
    analogy: 'Im Nebel den Grund eines Tals finden, indem man immer bergab geht.',
  },
  optimizer: {
    plain: 'Schlauer Schubser',
    tech: 'Optimizer (AdamW)',
    short: 'Die Regel, die aus Gradienten Schubser macht. AdamW führt für jeden Regler laufende Durchschnitte seiner früheren Gradienten und ihrer Quadrate, sodass jeder Regler seine eigene, gleichmäßige Schrittgröße bekommt, und es verkleinert große Gewichte sanft (Weight Decay).',
    real: 'AdamW ist der am weitesten verbreitete Optimizer zum Trainieren von LLMs.',
  },
  learningRate: {
    plain: 'Schrittgröße',
    tech: 'Learning rate (+ schedule)',
    short: 'Wie groß jeder Schubs ist. Viele Trainingsläufe „wärmen sich auf“, indem sie sie in den ersten Schritten erhöhen, und senken sie dann allmählich, oft entlang einer Cosinuskurve.',
  },
  batch: {
    plain: 'Übungsset',
    tech: 'Batch / training step',
    short: 'Ein Batch ist eine Handvoll Textschnipsel, die zusammen bewertet werden. Ein Trainingsschritt = ein Update der Regler anhand eines Batches.',
  },
  pretraining: {
    plain: 'Alles lesen',
    tech: 'Pre-training',
    short: 'Meist die erste Stufe: das nächste Token in einem riesigen Berg gewöhnlicher Texte vorhersagen. Das Modell nimmt Sprachmuster und viele Fakten auf (nicht immer korrekt), aber nicht, wie man sich als Assistent verhält.',
    real: 'Llama 3 wurde zum Beispiel mit über 15 Billionen Tokens vortrainiert.',
  },
  baseModel: {
    plain: 'Roher Textfortsetzer',
    tech: 'Base (pre-trained) model',
    short: 'Das Modell nach dem Pre-Training. Es setzt Text im Stil seiner Trainingsdaten fort, wurde aber nicht speziell darauf trainiert, Fragen zu beantworten.',
  },
  sft: {
    plain: 'Lernen, ein Assistent zu sein',
    tech: 'Instruction tuning / SFT (supervised fine-tuning)',
    short: 'Meist die nächste Stufe: Das Basismodell wird mit Beispielgesprächen weitertrainiert, damit es das Chatformat lernt und hilfreich antwortet.',
  },
  lossMask: {
    plain: 'Nur die Antwort bewerten',
    tech: 'Loss masking',
    short: 'In vielen Chat-Trainingsrezepten, auch dem dieser App, wird nur die Antwort des Assistenten bewertet; die Frage des Nutzers ist Kontext, nichts zum Nachahmen.',
  },
  chatTemplate: {
    plain: 'Drehbuchformat',
    tech: 'Chat template',
    short: 'Ein Chat wird zu einem langen Text plattgemacht, in dem besondere Tokens markieren, wer spricht. Das Modell setzt diesen Text einfach fort, und die App stoppt, wenn es „<end>“ schreibt.',
  },
  systemPrompt: {
    plain: 'Anweisungen hinter den Kulissen',
    tech: 'System prompt',
    short: 'Text, den der App-Hersteller ganz an den Anfang des Gesprächs setzt, um Stil und Regeln zu steuern. Das Modell sieht ihn als Teil des Textes.',
  },
  preference: {
    plain: 'Lernen, was Menschen mögen',
    tech: 'Preference tuning (RLHF / DPO)',
    short: 'Oft die nächste Stufe: Zwei Antworten werden gezeigt, ein Mensch (oder manchmal ein KI-Bewerter) wählt die bessere, und das Modell wird so geschubst, dass die gewählte Art wahrscheinlicher und die abgelehnte unwahrscheinlicher wird.',
    real: 'Klassisches RLHF (Reinforcement Learning from Human Feedback) trainiert zuerst ein Belohnungsmodell und nutzt dann Reinforcement Learning; InstructGPT wurde so trainiert. DPO (Direct Preference Optimization) lernt direkt aus den Paaren, ohne diese zusätzliche Schleife; Llama 3 nutzte es.',
  },
  referenceModel: {
    plain: 'Eingefrorene „Vorher“-Kopie',
    tech: 'Reference model',
    short: 'Eine Kopie des Modells vor dem Preference Tuning. Änderungen werden an ihr gemessen, was das Modell davon abhält, sich zu weit zu entfernen (kleine Änderungen sind damit aber nicht garantiert).',
  },
  hallucination: {
    plain: 'Selbstbewusster Unsinn',
    tech: 'Hallucination',
    short: 'Das Modell ist darauf trainiert, wahrscheinliche Fortsetzungen zu erzeugen, nicht Fakten zu prüfen. Deshalb kann es Unbelegtes flüssig behaupten. Modelle können lernen, „Ich weiß es nicht“ zu sagen, aber nicht zuverlässig. Plausibel klingend ist nicht dasselbe wie wahr.',
  },
  quantization: {
    plain: 'Regler runden, um Speicher zu sparen',
    tech: 'Quantization (FP32 → INT8 / INT4)',
    short: 'Parameter mit weniger Bits (geringerer Genauigkeit) speichern. Im Vergleich zu 32 Bit sind 8-Bit-Gewichte etwa 4× kleiner und 4-Bit-Gewichte etwa 8× (plus etwas Extra für Skalierungsfaktoren), sodass ein großes Modell auf kleinere Hardware passt. Wie viel Qualität verloren geht, hängt vom Modell und von der Methode ab.',
    analogy: 'Ein Foto als komprimiertes JPEG statt als riesige Rohdatei speichern: oft kaum zu unterscheiden, viel kleiner, aber zu stark gequetscht wird es klötzchenhaft.',
    real: '8-Bit- und 4-Bit-Versionen vieler offener Modelle laufen auf Laptops und Desktop-GPUs. Mit 2 Bit leidet die Qualität ohne spezielle Techniken oft deutlich.',
  },
  rag: {
    plain: 'Erst nachschlagen, dann antworten',
    tech: 'RAG (Retrieval-Augmented Generation)',
    short: 'In externen Notizen suchen (nach Stichwörtern, per Embedding-Ähnlichkeit oder beidem), die besten Treffer in den Prompt einfügen und das Modell mit diesem frischen Kontext antworten lassen.',
    analogy: 'Eine Prüfung mit offenem Buch: Statt alles auswendig zu lernen, schlägst du die passende Seite auf.',
    real: 'Weit verbreitet in Firmensuche, Support-Bots und Coding-Assistenten, um private oder aktuelle Infos ohne Neutraining einzubinden. Es kann trotzdem schiefgehen, wenn die Suche die falsche Notiz findet oder das Modell sie ignoriert.',
  },
  toolCalling: {
    plain: 'Das Modell Apps benutzen lassen',
    tech: 'Tool calling / AI agents',
    short: 'Das Modell gibt eine strukturierte Anfrage aus (einen Werkzeugnamen plus Argumente, oft als JSON). Die App oder die Server des Anbieters führen das Werkzeug aus und schicken das Ergebnis zurück, und das Modell macht weiter.',
    analogy: 'Ein kluger Kollege ohne Tastatur: Er schreibt „rechne bitte 17 × 24“, du fügst „408“ ein, und er beendet die Mail.',
    real: 'Coding- und Web-Agenten durchlaufen diese Schleife – denken, Werkzeug aufrufen, Ergebnis lesen, wiederholen –, bis die Aufgabe erledigt ist oder ein Limit sie stoppt.',
  },
  probability: {
    plain: 'Chance',
    tech: 'Probability',
    short: 'Eine Zahl von 0 % (nie) bis 100 % (sicher).',
  },
}

export const de: Messages = {
  common: {
    englishOnly: 'Das winzige Modell kennt nur englische Sätze über Haustiere, daher bleiben die Prompts auf Englisch.',
    models: { base: 'Basismodell', chat: 'Chatmodell', yours: 'Dein Modell' },
    modelsInSentence: { base: 'das Basismodell', chat: 'das Chatmodell', yours: 'dein Modell' },
    floor: (n: number) => `Stockwerk ${n}`,
    thinkOfIt: 'Stell es dir so vor:',
    inRealLLMs: 'In echten LLMs:',
  },

  app: {
    skip: 'Zum Inhalt springen',
    brandAria: 'Learn AI with Wassim, Startseite',
    brandName: 'Learn AI',
    chaptersAria: 'Kapitel',
    chapters: {
      basics: { label: 'Grundlagen', hint: 'hier anfangen' },
      play: { label: 'Das Spielbrett', hint: 'eine Runde pro Token' },
      chat: { label: 'Chatmodelle', hint: 'wie ChatGPT, Claude' },
      train: { label: 'Trainingslabor', hint: 'selbst trainieren' },
      inside: { label: 'Blick ins Innere', hint: 'jeder Regler' },
      glossary: { label: 'Glossar', hint: 'alle Begriffe' },
    },
    docTitle: (chapter: string) => `${chapter} · Learn AI with Wassim`,
    langAria: 'Sprache',
    footPitch: (params: string) => <>Ein echtes Sprachmodell mit {params} Parametern, das in deinem Browser läuft. Gebaut wie offene Modelle, etwa Llama, nur winzig: GPT-3 hat rund 18 Millionen Mal mehr Parameter.</>,
    footCode: 'Was live ist, was nicht, und unsere Quellen',
    footChapters: 'Kapitel',
    footProject: 'Projekt',
    footIssue: 'Fehler melden',
    footLicense: 'MIT-Lizenz',
    footBuild: 'Build',
    footMeta: 'Gemacht von Opus 5.5, Gemini Neon und Wassim Chegham',
    sourceCode: 'Quellcode auf GitHub',
  },

  basics: {
    heroTitle: () => (
      <>
        LLMs <span className="hl-word">visuell</span> erklärt.
      </>
    ),
    heroLede: () => (
      <>
        ChatGPT, Claude, Gemini und Copilot sind Apps, die auf <Term id="llm">Textvorhersage-Programmen</Term> aufbauen.
        Nimm das Chatfenster weg, und es bleibt eine zentrale Fähigkeit: Zu einem Text raten, was als Nächstes kommt.
        <span className="lede-cta">
          Probier es aus. <a href="#code">Das ist ein echtes Modell, das in deinem Browser läuft</a>.
        </span>
      </>
    ),
    dialsTitle: 'Ein winziges Sprachmodell: drei Drehregler',
    dialsIntro: () => (
      <>
        Bevor wir zur großen Maschine kommen, bauen wir eine ganz einfache. Sie hat genau drei{' '}
        <Term id="parameter">gelernte Zahlen (Drehregler)</Term>, eine Punktzahl für jedes Wort, das auf „the cat“ folgen
        könnte. Lernen heißt: an den Reglern drehen, bis die Vermutungen des Modells zu den gezeigten Beispielen passen.
      </>
    ),
    scaleTitle: 'Von 3 Reglern zu Milliarden',
    scaleIntro: () => (
      <>
        Das Drei-Regler-Modell hat einen fatalen Fehler: Es kann immer nur beantworten, „was nach <em>the cat</em>{' '}
        kommt“. Ein echtes LLM muss mit <em>jedem</em> Text klarkommen. Statt also eine Punktzahl pro Wort zu speichern,{' '}
        <b>berechnet</b> es die Punktzahlen aus dem Text, mit einer Kette von Schritten namens{' '}
        <Term id="transformer">Transformer</Term>. Auch diese Schritte stecken voller Regler: sehr vieler.
      </>
    ),
    rulesTitle: 'Fünf Spielregeln',
    rulesIntro:
      'Diese fünf Ideen beschreiben das Modell dieser App und den Kern dessen, wie Text-LLMs wie GPT, Claude oder Gemini schreiben. Große Systeme packen noch viel mehr drumherum.',
    rules: [
      {
        title: 'Text wird zu Zahlen',
        body: () => (
          <>
            Der Text wird in <Term id="token">Textstücke</Term> geschnitten, und jedes Stück wird gegen eine Liste von{' '}
            <Term id="embedding">Bedeutungszahlen</Term> getauscht. Das Modell bekommt nur Zahlen, nie Buchstaben.
          </>
        ),
      },
      {
        title: 'Das Modell ist eine große Rechnung voller Regler',
        body: () => (
          <>
            Multiplizieren, addieren, vergleichen, wiederholen: <Term id="layer">Stockwerke</Term> aus{' '}
            <Term id="attention">Zurückblicken</Term> und <Term id="ffn">Nachdenken</Term>, jeder Schritt mit gelernten
            Reglern. Sein Verhalten kommt aus diesen Reglern, nicht aus handgeschriebenen Regeln oder einer
            Faktendatenbank.
          </>
        ),
      },
      {
        title: 'Heraus kommt eine Chance für jedes mögliche nächste Stück',
        body: () => (
          <>
            Nicht eine Antwort, sondern eine <Term id="probability">Chance</Term> für jedes Stück in seinem{' '}
            <Term id="vocabulary">Wörterbuch</Term>. Dann wird ein Stück <Term id="sampling">ausgewählt</Term>.
          </>
        ),
      },
      {
        title: 'Schreiben ist Raten in Dauerschleife',
        body: () => (
          <>
            Das gewählte Stück wird an den Text angehängt, und das ganze Spiel läuft erneut,{' '}
            <Term id="autoregressive">Stück für Stück</Term>, bis ein <Term id="stopToken">„Fertig“-Signal</Term> kommt oder
            ein Längenlimit erreicht ist.
          </>
        ),
      },
      {
        title: 'Lernen heißt Regler schubsen, immer wieder',
        body: () => (
          <>
            Das <Term id="training">Training</Term> zeigt dem Modell echten Text, misst, wie <Term id="loss">falsch</Term>{' '}
            jede Vermutung war, und schubst die Regler ein bisschen in Richtung „weniger falsch“. Das spätere Benutzen
            des Modells (<Term id="inference">Inferenz</Term>) verändert die Regler nicht.
          </>
        ),
      },
    ],
    nextPlay: 'Schau einem echten Modell Schritt für Schritt beim Spielen zu',
    nextChat: 'Oder spring dazu, wie Chat-Assistenten funktionieren',
    acLabel: 'Tipp irgendwas. Es hat nur kurze Sätze über Haustiere gelesen, daher kennt es Haustierwörter am besten.',
    acGuesses: 'Seine Vermutungen für das nächste Stück:',
    acHint: () => (
      <>
        Klick auf eine Vermutung, um sie zu übernehmen, und sieh dir die neuen Vermutungen an. Diese Schleife aus Raten
        und Anhängen ist die Art, wie Text-LLMs schreiben. Der <b>·</b> bedeutet „beginnt ein neues Wort“.
      </>
    ),
    dialsExamples: () => (
      <>
        Die Beispiele fürs <Term id="training" tech={false}>Training</Term>: 7 Sätze
      </>
    ),
    dialsPerfect:
      'Das Beste, was dieses Modell kann: „sat“ eine Chance von 4 zu 7 geben, „ate“ 2 zu 7 und „ran“ 1 zu 7, also dieselben Anteile wie in den Beispielen.',
    dialsMachine: () => (
      <>
        Das Modell: 3 Regler → <Term id="softmax">Punkte → Prozente</Term>
      </>
    ),
    dialAria: (word: string) => `Regler für „${word}“`,
    justRight: 'genau richtig',
    turnDown: 'runterdrehen',
    turnUp: 'hochdrehen',
    dragHint: 'Zieh einen Knopf nach oben oder unten (oder fokussiere ihn und nutze die Pfeiltasten).',
    target: (p: string) => `Ziel ${p}`,
    lossLabel: 'Fehlerwert',
    lowest: (value: string) => `niedrigstmöglich: ${value}`,
    trainHint: () => (
      <>
        Dreh die Regler selbst, oder lass <Term id="gradientDescent">Bergab gehen</Term> das erledigen: Jeder Schubs
        liest den <Term id="gradient">Richtungshinweis</Term> unter jedem Regler und dreht ihn ein wenig in diese
        Richtung.
      </>
    ),
    oneNudge: 'Ein Schubs',
    train60: 'Trainieren (60 Schubse)',
    scramble: 'Verwürfeln',
    reset: 'Zurücksetzen',
    chartY: 'Fehler über die Schubse',
    chartX: 'Schubse →',
    dialsOutro:
      'Das ist die ganze Idee des Trainings. Das Training eines echten LLM folgt demselben Prinzip, mit Milliarden Reglern und Billionen Beispielstücken.',
    scaleLabel: 'Anzahl der Regler (Parameter). Jede Gitterlinie ist 10× mehr als die vorige.',
    scaleThree: 'Drei-Regler-Modell',
    scaleOurs: 'Unser winziges LLM',
    scaleOutro: () => (
      <>
        GPT-4 und neuer, Claude und Gemini veröffentlichen ihre Größe nicht, daher ist jede Zahl, die du dazu liest, eine
        Schätzung von außen. Offene Modelle geben ein Gefühl für die Größenordnung: Das größte Llama 3 hat 405 Milliarden
        Regler. Die Grundidee ist die, mit der du hier spielen kannst:{' '}
        <Term id="token" tech={false}>
          Stücke
        </Term>{' '}
        → <Term id="embedding" tech={false}>Bedeutungszahlen</Term> → <Term id="layer" tech={false}>Stockwerke</Term> →{' '}
        <Term id="logits" tech={false}>Punktzahlen</Term> → <Term id="sampling" tech={false}>Auswahl</Term>.
      </>
    ),
  },

  play: {
    stageNames: {
      prompt: 'Dein Text',
      tokens: 'In Stücke schneiden',
      embed: 'Stücke → Zahlen',
      attention: 'Zurückblicken',
      ffn: 'Nachdenken',
      layers: 'Stockwerke wiederholen',
      logits: 'Jedes Stück bewerten',
      softmax: 'Punkte → Chancen',
      sample: 'Drehen & wählen',
      append: 'Anhängen, weiter',
    },
    title: 'Eine Runde pro Token',
    sub: (params: string) => (
      <>
        Jede Runde auf diesem Brett schreibt ein neues <Term id="token">Textstück</Term>, live berechnet von einem echten{' '}
        <Term id="llm">Sprachmodell</Term> mit {params}{' '}
        <Term id="parameter" tech={false}>
          Reglern
        </Term>{' '}
        in deinem Browser.
      </>
    ),
    modelAria: 'Welches Modell spielt',
    promptLabel: () => (
      <>
        Dein Text (<Term id="llm" tech={false}>Prompt</Term>)
      </>
    ),
    start: 'Start',
    tryLabel: 'Probier',
    back: 'Zurück',
    prevAria: 'Vorheriges Feld',
    nextLap: 'Nächste Runde',
    nextSquare: 'Nächstes Feld',
    playLap: 'Runde spielen',
    playLapTitle: 'Die Spielfigur durch diese Runde führen',
    writeAll: 'Alles schreiben',
    writeAllTitle: 'Weiterspielen, bis der Text fertig ist',
    pause: 'Pause',
    restart: 'Neu ab dem Prompt',
    textSoFar: 'Bisheriger Text',
    pickedNotAdded: 'gewählt, noch nicht angehängt',
    inView: (n: number, max: number) => `${n}/${max} Tokens im Blick`,
    startBadge: 'Start',
    nextLapArrow: 'nächste Runde',
    moreBelow: 'Weiter unten mehr',
    lap: 'Runde',
    lapReading: 'liest deinen Text',
    piecesWritten: (count: number) => `${count} ${count === 1 ? 'Stück' : 'Stücke'} geschrieben`,
  },

  stages: {
    inReal: 'In großen LLMs:',
    squareAria: (n: number, name: string) => `Feld ${n}: ${name}`,
    decodeNote: (lap: number) => (
      <>
        Runde {lap}: Nur das <b>neueste</b> Stück wird frisch berechnet. Die Keys und Values früherer Stücke wurden schon
        in vorigen Runden berechnet und werden aus dem <Term id="kvCache">Gedächtnis früherer Arbeit</Term> wiederverwendet. Blasse Zeilen
        sind wiederverwendet.
      </>
    ),
    prompt: {
      title: 'Dein Text kommt hinein',
      real: 'der Kernschritt ist derselbe: Das Modell bekommt Tokens und liefert Punktzahlen für das nächste. Manche Modelle nehmen auch Bilder oder Audio auf, und die App drumherum fügt noch viel mehr hinzu.',
      body: () => (
        <>
          <p>
            Ein Sprachmodell macht immer nur <b>eine</b> Sache: Es schaut sich einen Text an und rät, welches Stück als
            Nächstes kommt.
          </p>
          <p>
            Um eine ganze Antwort zu schreiben, spielt es dieses Brett einmal pro Stück durch, hängt jede Vermutung an den
            Text an und fängt von vorn an. Diese Schleife heißt <Term id="autoregressive">Stück für Stück, immer wieder</Term>.
          </p>
        </>
      ),
      receives: (model: string, lap: number) => `Was ${model} bekommt · Runde ${lap}`,
      chatNote: () => (
        <>
          Das ist ein Chat: Die App hat ihn mit einem <Term id="chatTemplate">Drehbuchformat</Term> zu einem einzigen Text
          plattgemacht. Die dunklen Kacheln sind <Term id="specialToken">Regieanweisungen</Term>. Das Modell setzt den
          Text nach <code>&lt;bot&gt;</code> einfach fort.
        </>
      ),
      loop: ['Text', 'nächstes Stück raten', 'anhängen', 'wiederholen'],
      dropped: (chars: string) => (
        <>
          Entfernte Zeichen, die dieser winzige Tokenizer nicht lesen kann: <b>{chars}</b>. Byte-Level-Tokenizer (wie der von
          GPT) können jeden Text kodieren.
        </>
      ),
    },
    tokens: {
      title: 'Den Text in Stücke schneiden',
      real: 'Subword-Tokenizer (oft BPE-artig) mit viel größeren Wörterbüchern (GPT-2: 50.257 Stücke; Llama 3: 128.256). Byte-Level-Tokenizer können jede Sprache, Emoji oder Code kodieren.',
      body: () => (
        <>
          <p>
            Das Modell kann keine Buchstaben lesen. Ein <Term id="tokenizer">Textzerleger</Term> schneidet den Text in{' '}
            <Term id="token">Stücke</Term> und ersetzt jedes durch seine ID-Nummer im{' '}
            <Term id="vocabulary">Wörterbuch der Stücke</Term>. Die ID ist nur ein Etikett.
          </p>
          <p>
            Das Wörterbuch wurde mit <Term id="bpe">Häufige-Paare-verkleben</Term> gebaut: mit einzelnen Buchstaben
            beginnen, das häufigste Paar verkleben, wiederholen. Häufige Wörter werden so zu einem Stück; seltene werden
            buchstabiert.
          </p>
        </>
      ),
      label: 'Stücke und ihre ID-Nummern · klick eines an, um zu sehen, wie es zusammengeklebt wurde',
      built: (word: string) => `Wie „${word}“ entsteht, Verklebung für Verklebung`,
      glued: (a: string, b: string, count: number) => `„${a}“+„${b}“ verklebt (${count}× im Trainingstext gesehen)`,
      hint: () => (
        <>
          Der <b>·</b> markiert „hier beginnt ein neues Wort“ (das Leerzeichen gehört zum Stück). Probier im Prompt-Feld
          ein Wort, das das Modell nie gesehen hat, etwa „hamster“: Es wird in kleinere Stücke zerlegt.
        </>
      ),
      shelf: (n: number) => (
        <>
          Das ganze Wörterbuch: <b className="num">{n}</b> Stücke (hervorgehoben = in deinem Text)
        </>
      ),
    },
    embed: {
      title: 'Jedes Stück gegen seine Bedeutungszahlen tauschen',
      real: (d: number) => `dasselbe Nachschlagen, aber mit Tausenden Zahlen pro Stück (GPT-3: 12.288). Unseres nutzt ${d}.`,
      body: (d: number) => (
        <>
          <p>
            Jedes Stück im Wörterbuch besitzt eine Zeile aus {d} gelernten Zahlen, seine{' '}
            <Term id="embedding">Bedeutungszahlen</Term>. Das Modell schlägt für jedes Stück einfach die Zeile nach.
          </p>
          <p>
            Niemand hat diese Zahlen von Hand geschrieben. Das Training hat sie geschubst, und gleich verwendete Stücke
            bekommen dabei meist ähnliche Zeilen. Deshalb liegen Tiere auf der Karte meist nah beieinander (wenn man {d}
            Zahlen zum Zeichnen auf 2 staucht, verzerren sich manche Abstände).
          </p>
        </>
      ),
      label: (d: number) => (
        <>
          Jedes Stück wird zu einer <Term id="vector">Liste aus {d} Zahlen</Term> · Magenta = positiv, Türkis = negativ
        </>
      ),
      mapLabel: (d: number) => `Die Bedeutungskarte: jedes Geschichtenwort, zum Zeichnen von ${d} Zahlen auf 2 gestaucht`,
      mapAria: '2D-Karte der Wort-Embeddings',
    },
    attention: {
      title: 'Auf die wichtigen Stücke zurückblicken',
      real: 'dieselben Schritte, mit viel mehr parallelen Hinguckern und Stockwerken (GPT-3: je 96). Viele neuere Modelle lassen Hingucker Keys und Values teilen, um Speicher zu sparen.',
      body: () => (
        <>
          <p>
            Jedes Stück fragt: „Welche Stücke bis hierher sind für mich wichtig?“ Es schickt eine{' '}
            <Term id="qkv">Frage (Query)</Term> los, vergleicht sie mit dem Etikett (Key) jedes früheren Stücks und mit
            seinem eigenen und mischt den Inhalt (Value) der besten Treffer ein.
          </p>
          <ol className="substeps">
            <li>
              Zuerst <Term id="norm">die Zahlen ausgleichen</Term>.
            </li>
            <li>
              <Term id="position">Wortreihenfolge hinzufügen</Term>, indem Query und Key gedreht werden.
            </li>
            <li>
              Jedes Paar bewerten, <Term id="causalMask">ohne vorauszuspähen</Term>.
            </li>
            <li>
              <Term id="softmax">Punktzahlen in Anteile umwandeln</Term>, die zusammen 100 % ergeben.
            </li>
            <li>
              Die Inhalte mischen und <Term id="residual">zu den laufenden Notizen addieren</Term>.
            </li>
          </ol>
        </>
      ),
      layerAria: 'Schicht',
      headAria: 'Head',
      looker: (n: number) => `Hingucker ${n}`,
      headsTerm: 'parallele Hingucker',
      where: (word: string) => `Wohin „${word}“ schaut · klick auf ein Stück, um zu ändern, wer schaut`,
      arcsAria: 'Attention-Bögen',
      futureTitle: 'zukünftiges Stück: durch die Causal mask verborgen',
      insight: (from: string, p: string, to: string) => (
        <>
          „{from}“ schenkt „{to}“ <b>{p}</b> seiner Aufmerksamkeit.
        </>
      ),
      noPeek: ' Stücke rechts davon sind verborgen: kein Vorausspähen.',
      fullTable: (floor: number, looker: number) =>
        `Ganze Tabelle zeigen: jedes Stück × jedes Stück (Stockwerk ${floor}, Hingucker ${looker})`,
      tableNote: () => (
        <>
          Zeilen = wer schaut, Spalten = wer angeschaut wird, Zahlen = % der Aufmerksamkeit. Gestreifte Zellen sind die
          Zukunft, gesperrt durch die Regel <Term id="causalMask">Kein Vorausspähen</Term>.
        </>
      ),
      rawScores: (word: string) => (
        <>
          Rohe Übereinstimmungs-Punktzahlen für „{word}“ zeigen (<Term id="qkv" tech={false}>Query · Key</Term>)
        </>
      ),
      afterSoftmax: (p: string) => `→ ${p} nach Softmax`,
    },
    ffn: {
      title: 'Darüber nachdenken',
      real: 'in großen dichten (dense) Modellen stecken in diesem Schritt typischerweise etwa zwei Drittel der Regler jedes Stockwerks. GPT-3 hat 49.152 Neuronen pro Stockwerk; unseres hat 32.',
      body: (hidden: number) => (
        <>
          <p>
            Jetzt wird jedes Stück für sich von einem kleinen Netz aus {hidden}{' '}
            <Term id="neuron">Mustererkennern</Term> verarbeitet. Jeder reagiert auf Muster, die er im Training aufgeschnappt
            hat, auch wenn sich einzelne Neuronen oft schwer benennen lassen.
          </p>
          <p>
            Die aufleuchtenden Neuronen schreiben ihre Erkenntnisse zurück in die{' '}
            <Term id="residual">laufenden Notizen</Term>. Ein <em>Tor</em> entscheidet, wie viel von jedem Neuron
            durchkommt (das ist das „GLU“ in SwiGLU).
          </p>
        </>
      ),
      showingLast: (word: string) =>
        `Gezeigt wird das letzte Stück, „${word}“: Seine Notizen sagen das nächste Stück voraus.`,
      neuronsLabel: (n: number) => `${n} Neuronen · Größe = wie stark jedes feuert`,
      neuronTitle: (i: number, value: string) => `Neuron ${i}: ${value}`,
      before: 'Notizen vorher',
      findings: '+ Erkenntnisse',
      after: '= Notizen nachher',
    },
    layers: {
      title: 'Auf jedem Stockwerk wiederholen',
      real: 'GPT-3 stapelt 96 Stockwerke; Llama 3 405B hat 126. Jedes Stockwerk hat eigene Regler.',
      body: (layers: number) => (
        <>
          <p>
            „Zurückblicken“ + „Nachdenken“ ergeben zusammen ein <Term id="layer">Stockwerk des Gebäudes</Term>. Modelle
            stapeln Stockwerke gleicher Bauart, aber mit eigenen Reglern; jedes liest die Notizen des Stockwerks darunter und ergänzt sie. Unseres hat{' '}
            {layers}.
          </p>
          <p>
            Wirf nach jedem Schritt einen Blick auf die Notizen: Wenn wir genau dort eine Vermutung erzwingen würden, wie
            sähe sie aus? Sieh zu, wie die Vermutung beim Aufstieg schärfer wird.
          </p>
        </>
      ),
      rowStart: 'Start: Bedeutungszahlen',
      rowAfterAttn: (floor: number) => `Stockwerk ${floor} · nach dem Zurückblicken`,
      rowAfterFfn: (floor: number) => `Stockwerk ${floor} · nach dem Nachdenken`,
      label: (word: string) => (
        <>
          Die <Term id="residual">laufenden Notizen</Term> für „{word}“, Stockwerk für Stockwerk, mit der Vermutung, die
          sie ergeben würden
        </>
      ),
      lensNote:
        'Dieser Trick zum Hineinspähen heißt „Logit Lens“; Forschende nutzen ihn, um zu untersuchen, was echte Modelle zwischendurch vorhersagen.',
    },
    logits: {
      title: 'Jedes mögliche nächste Stück bewerten',
      real: 'dasselbe, aber für jedes Stück eines viel größeren Wörterbuchs (Llama 3: 128.256), bei jedem Schritt.',
      body: (vocab: number) => (
        <>
          <p>
            Die finalen Notizen durchlaufen einen letzten <Term id="norm">Ausgleich</Term> und werden mit einer gelernten
            Zeile für jedes der {vocab} Stücke im Wörterbuch verglichen. Jeder Vergleich ergibt eine{' '}
            <Term id="logits">rohe Punktzahl</Term>.
          </p>
          <p>Höher = „kommt eher als Nächstes“. Punktzahlen können negativ sein; Prozente sind sie noch nicht.</p>
        </>
      ),
      top: (vocab: number) => `Top 12 von ${vocab} rohen Punktzahlen`,
      more: (rest: number, lowest: string, score: string) => (
        <>
          …plus {rest} weitere Stücke mit niedrigeren Punktzahlen. Das niedrigste ist „{lowest}“ mit{' '}
          <span className="num">{score}</span>.
        </>
      ),
    },
    softmax: {
      title: 'Punktzahlen in Chancen umwandeln',
      real: 'dieselbe Mathematik. Viele Apps und APIs lassen die Temperatur einstellen; die Standardwerte unterscheiden sich.',
      body: () => (
        <>
          <p>
            <Term id="softmax">Punkte → Prozente</Term> macht jede Punktzahl positiv und sorgt dafür, dass alle zusammen
            genau 100 % ergeben. Größere Punktzahlen bekommen einen <em>viel</em> größeren Anteil.
          </p>
          <p>
            Der <Term id="temperature">Zufallsregler</Term> teilt die Punktzahlen vorher. Schieb ihn und sieh zu, wie
            die Chancen spitzer (niedrig) oder flacher (hoch) werden.
          </p>
        </>
      ),
      total: (vocab: number, top10: string) => (
        <>
          Alle {vocab} Chancen ergeben zusammen <b>100 %</b>. Die hier gezeigten Top 10 halten{' '}
          <b className="num">{top10}</b>.
        </>
      ),
      knob: 'Zufallsregler',
      low: '0 · immer der Favorit',
      high: '2 · wild',
      diagram: {
        aria: 'Softmax Schritt für Schritt, mit den echten Punktzahlen des Modells',
        curveAria: 'Die fünf besten Stücke auf der Kurve e hoch x',
        xAxis: '(Punktzahl − beste) ÷ Regler',
        yAxis: 'eˣ',
        offChart: 'weiter links',
        curveCaption: () => (
          <>
            Jedes Stück sitzt auf der Kurve <b>eˣ</b>, je nachdem, wie weit seine Punktzahl hinter der des Favoriten
            liegt (nach dem Teilen durch den Regler). Der Favorit landet immer bei 0, Höhe 1. Kleine Abstände werden zu
            großen Höhenunterschieden: Deshalb bekommen größere Punktzahlen einen <em>viel</em> größeren Anteil. Fahr
            über ein Stück oder tippe es an, um seinen Zahlen zu folgen.
          </>
        ),
        tableAria: 'Softmax-Schritte für die fünf besten Stücke',
        colPiece: 'Stück',
        colScore: 'Punkte',
        colScaled: '− beste, ÷ Regler',
        colExp: 'eˣ',
        colShare: 'Anteil',
        others: (n: number) => `+ ${n} weitere Stücke`,
        total: 'Summe',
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
            „{v.piece}“: (<span className="num">{v.score}</span> − <span className="num">{v.top}</span>) ÷{' '}
            <span className="num">{v.temp}</span> = <span className="num">{v.scaled}</span>, dann e
            <sup className="num">{v.scaled}</sup> = <span className="num">{v.exp}</span>, dann{' '}
            <span className="num">{v.exp}</span> ÷ <span className="num">{v.total}</span> ={' '}
            <b className="num">{v.share}</b>. Die beste Punktzahl vorher abzuziehen hält die Zahlen nur klein; die
            Anteile bleiben gleich.
          </>
        ),
        greedy: (piece: string) => (
          <>
            Regler auf 0: Durch null kann man nicht teilen, also überspringt das Modell die Rechnung und gibt dem
            Favoriten „{piece}“ <b>100 %</b>. Alle anderen Stücke bekommen 0 %.
          </>
        ),
      },
    },
    sample: {
      title: 'Das Rad drehen, ein Stück wählen',
      real: 'wenn Sampling aktiv ist, sorgt dieselbe Art gewichteter Auswahl dafür, dass zweimal Fragen zwei verschiedene Antworten geben kann.',
      body: () => (
        <>
          <p>
            Jedes Stück bekommt ein Feld auf dem Rad, so groß wie seine Chance. Ein zufälliger Dreh wählt eines:
            Wahrscheinliche Stücke gewinnen oft, unwahrscheinliche manchmal. Das ist{' '}
            <Term id="sampling">das nächste Stück wählen</Term>.
          </p>
          <p>
            Zwei Auswahllisten schneiden vorher den langen Schwanz ab: <Term id="topK">Top-k</Term> behält die k
            Favoriten, <Term id="topP">Top-p</Term> behält Favoriten, bis ihre Chancen zusammen p ergeben; die übrigen werden
            auf 100 % hochgerechnet. Stell den Regler auf 0 für <Term id="greedy">immer der Favorit</Term>.
          </p>
        </>
      ),
      wheelAria: 'Glücksrad für die Auswahl',
      spin: 'Drehen',
      spinAgain: 'Nochmal drehen',
      picked: 'Gewählt',
      chance: (p: string) => `${p} Chance`,
      spinPrompt: 'Dreh das Rad (oder drück „Nächstes Feld“), um zu wählen.',
      topK: 'Listengröße',
      topP: 'Liste nach Gesamtchance',
      off: 'aus',
      greedy: 'Regler auf 0: Das Rad hat nur ein Feld. Gleicher Text rein → gleicher Text raus, jedes Mal.',
      slices: (visible: number, thin: number) =>
        `${visible} ${visible === 1 ? 'Stück hat' : 'Stücke haben'} ein sichtbares Feld; ${thin === 1 ? 'das übrige bekommt einen Streifen' : `die übrigen ${thin} bekommen Streifen`}, zu dünn zum Sehen (gewinnen können sie trotzdem).`,
    },
    append: {
      title: 'Stück anhängen und weiter',
      real: 'eine englische Antwort mit 500 Wörtern sind grob 650–700 Runden. Der KV cache erspart es, frühere Stücke in jeder Runde neu zu berechnen.',
      body: (context: number) => (
        <>
          <p>
            Das gewählte Stück wird an den Text geklebt, und die Spielfigur geht zurück auf Feld 2. Nur das neue Stück
            braucht frische Arbeit: Das <Term id="kvCache">Gedächtnis früherer Arbeit</Term> bewahrt Key und Value jedes früheren
            Stücks auf.
          </p>
          <p>
            Die erste Runde hat den ganzen Prompt auf einmal gelesen (<Term id="prefill">Prefill</Term>); jede spätere
            Runde verarbeitet ein Stück (Decode). Das Spiel endet, wenn das Modell ein{' '}
            <Term id="stopToken">„Fertig“-Signal</Term> wählt oder ein Längenlimit erreicht ist. Sobald das{' '}
            <Term id="context">Kurzzeitgedächtnis</Term> (hier {context} Stücke) voll ist, wirft diese App die ältesten
            Stücke hinaus und baut den Cache neu auf.
          </p>
        </>
      ),
      added: 'An den Text angehängt',
      endInsight: 'Das ist das „Fertig“-Signal: Die App stoppt und zeigt die Antwort.',
      nothing: 'Noch nichts gewählt: Geh zurück zu Feld 9 und dreh.',
      kvLabel: () => (
        <>
          Der <Term id="kvCache">KV cache</Term> nach dieser Runde: eine Zeile pro Stück, gespeicherte Keys (K) und Values
          (V) für jedes Stockwerk
        </>
      ),
      kvK: (floor: number) => `Stockwerk ${floor} K`,
      kvV: (floor: number) => `Stockwerk ${floor} V`,
      startLap: (n: number) => `Runde ${n} starten`,
    },
  },

  chat: {
    title: 'Wie Chat-Assistenten entstehen',
    lede: () => (
      <>
        ChatGPT, Claude, Gemini und Copilot sind Apps, die um LLMs herum gebaut sind: viel größere Nächstes-Stück-Rater
        derselben Grundart, die du auf dem Brett kennengelernt hast. Zwei zentrale Zutaten machen daraus einen
        Assistenten: Das
        Gespräch wird <b>als ein langer Text formatiert</b>, und das Modell bekommt <b>zusätzliches Training</b>, um die
        Rolle des Assistenten zu spielen. Hier ist jede Zutat, live.
      </>
    ),
    templateTitle: 'Der Chat ist heimlich ein langer Text',
    templateIntro: () => (
      <>
        Sprechblasen sind für Menschen. Bevor das Modell irgendetwas sieht, klebt die App das Gespräch mit einem{' '}
        <Term id="chatTemplate">Drehbuchformat</Term> und <Term id="specialToken">Regieanweisungen</Term> zu einem
        einzigen Text zusammen.
      </>
    ),
    versusTitle: 'Gleiches Gehirn, andere Erziehung',
    versusIntro: (chats: number) => (
      <>
        Beide Modelle haben denselben Bauplan. Der <Term id="baseModel">rohe Textfortsetzer</Term> hat nur Geschichten
        gelesen. Das Chatmodell hat danach {chats} Beispielgespräche studiert (
        <Term id="sft">Lernen, ein Assistent zu sein</Term>). Beide bekommen genau den Text oben. Ändere die Frage oder
        die Anweisungen und sieh zu, wie sich die Antworten ändern.
      </>
    ),
    stagesTitle: 'Drei Trainingsstufen',
    stagesIntro:
      'Ein verbreitetes Rezept für Chat-Assistenten hat diese drei Stufen. Die Details unterscheiden sich zwischen den Laboren, und vieles davon ist nicht öffentlich.',
    prefTitle: 'Bring ihm deinen Geschmack bei: Preference Tuning, live',
    prefIntro: () => (
      <>
        Stufe 3 in Aktion. Das Modell zeigt zwei Antworten, du wählst die, die dir lieber ist, und das Modell wird mit{' '}
        <Term id="preference">DPO</Term> in diese Richtung geschubst, einer Methode, mit der offene Chatmodelle wie Llama 3
        trainiert wurden. Antwort A ist die eigene Antwort des Modells; B ist seine Antwort über ein anderes Tier, in die
        das Tier ausgetauscht wurde.
      </>
    ),
    extrasTitle: 'Was große Assistenten noch obendrauf packen',
    extrasIntro:
      'Die Ideen von oben gelten auch für große Systeme, die noch mehr obendrauf packen. Viele Details sind nicht öffentlich, daher sind das verbreitete, dokumentierte Beispiele.',
    extras: {
      scale: {
        title: 'Von allem viel mehr',
        body: (stories: number) => (
          <>
            Billionen Trainingsstücke (Llama 3: über 15 Billionen) statt {stories} Sätzen, viel mehr{' '}
            <Term id="layer">Stockwerke</Term> und ein <Term id="context">Kurzzeitgedächtnis</Term> von 128.000 Stücken
            oder mehr, genug für ein langes Buch.
          </>
        ),
      },
      moe: {
        title: 'Nur die nötigen Experten wecken',
        body: () => (
          <>
            Manche Modelle, etwa Mixtral, DeepSeek-V3 und Gemini 1.5, nutzen ein <Term id="moe">Team aus Spezialisten</Term>:
            Ein Router schickt jedes Stück pro Stockwerk nur durch wenige Experten-Teilnetze, sodass bei jedem Stück nur ein
            Teil der Regler arbeitet. Das spart Rechenaufwand pro Stück.
          </>
        ),
      },
      reasoning: {
        title: 'Denken vor dem Antworten',
        body: () => (
          <>
            „Reasoning“-Modelle sind darauf trainiert, ein Problem vor dem Antworten in zusätzlichen Stücken
            durchzuarbeiten. Diese werden wie alle anderen Stücke Runde für Runde erzeugt und geben dem Modell mehr Runden,
            um Dinge zu durchdenken. Manche Apps zeigen sie, andere verstecken oder fassen sie zusammen, und sie sind keine
            vollständige Aufzeichnung dessen, was das Modell berechnet.
          </>
        ),
      },
      tools: {
        title: 'Werkzeuge benutzen',
        body: () => (
          <>
            Um im Web zu suchen oder Code auszuführen, gibt das Modell statt einer normalen Antwort eine strukturierte
            Anfrage aus (einen Werkzeugnamen plus Argumente). Die App oder die Server des Anbieters führen sie aus und
            schicken das Ergebnis zurück, und das Modell macht von dort aus weiter.
          </>
        ),
      },
      media: {
        title: 'Bilder und Ton',
        body: () => (
          <>
            Multimodale Modelle verwandeln Bilder oder Audio ebenfalls in Zahlenlisten, oft mit einem separaten Encoder
            (der zum Beispiel ein Bild in kleine Kacheln schneidet), damit das Modell sie zusammen mit dem Text beachten
            kann. Die genaue Methode unterscheidet sich von Modell zu Modell.
          </>
        ),
      },
      safety: {
        title: 'Sicherheitsmaßnahmen',
        body: () => (
          <>
            Labore kombinieren zusätzliches Training wie <Term id="preference">Preference Tuning</Term>,{' '}
            <Term id="systemPrompt">Anweisungen hinter den Kulissen</Term>, separate Sicherheitsfilter und Grenzen dafür,
            was Werkzeuge tun dürfen. Das hilft Modellen, schädliche Anfragen abzulehnen und Unsicherheit zuzugeben, macht
            Fehler aber nicht unmöglich, deshalb kann <Term id="hallucination">selbstbewusster Unsinn</Term> weiterhin
            passieren.
          </>
        ),
      },
    },
    trainCta: 'Trainiere selbst ein Modell',
    sysLabel: () => (
      <>
        <Term id="systemPrompt">Anweisungen hinter den Kulissen</Term>, vom App-Hersteller geschrieben
      </>
    ),
    sysAria: 'System prompt',
    yourQuestion: 'Deine Frage',
    animals: { cat: 'Katze', dog: 'Hund', bird: 'Vogel', fish: 'Fisch' },
    whatYouSee: 'Was du siehst',
    appInstructions: (system: string) => `App-Anweisungen: „${system}“`,
    typingAria: 'Assistent schreibt',
    modelSees: (n: number) => `Was das Modell sieht: ${n} ${n === 1 ? 'Stück' : 'Stücke'}`,
    continueNote: () => (
      <>
        Die einzige Aufgabe des Modells: diesen Text fortsetzen. Was es nach <code>&lt;bot&gt;</code> schreibt, wird zur
        Antwort, und die App stoppt, sobald es <code>&lt;end&gt;</code> schreibt.
      </>
    ),
    replay: 'Nochmal abspielen',
    baseSub: 'nur auf Geschichten vortrainiert',
    chatSub: 'vortrainiert, dann auf Chats feinjustiert',
    answered: () => (
      <>
        Hat geantwortet und dann <code>&lt;end&gt;</code> geschrieben, also hat die App gestoppt.
      </>
    ),
    cutOff: (n: number) =>
      `Es hat das Chatformat nie gelernt, also setzt es den Text wie eine Geschichte fort und sagt nie, dass es fertig ist. Die App hat es nach ${n} ${n === 1 ? 'Stück' : 'Stücken'} abgeschnitten.`,
    stages: {
      preTerm: 'Alles lesen',
      preBody: 'Immer wieder das nächste Stück gewöhnlichen Textes raten. Das Modell nimmt Wörter, Grammatik und viele Fakten auf.',
      preOurs: (n: number, example: string) => (
        <>
          <b>Bei uns:</b> {n} Haustiersätze, wie „{example}“
        </>
      ),
      preReal: () => (
        <>
          <b>In echt:</b> Llama 3 hat zum Beispiel über 15 Billionen Stücke aus Webseiten, Code und mehr gelesen, auf bis
          zu 16.000 GPUs.
        </>
      ),
      sftTerm: 'Lernen, ein Assistent zu sein',
      sftBody: () => (
        <>
          Dasselbe Training, aber mit Beispielgesprächen, und <Term id="lossMask">nur die Antwort wird bewertet</Term>{' '}
          (hervorgehoben):
        </>
      ),
      sftData: (n: number) => (
        <>
          <b>Bei uns:</b> {n} Gespräche. <b>In echt:</b> meist viel mehr, eine Mischung aus Beispielen, die Menschen
          geschrieben oder geprüft haben, und Beispielen, die andere Modelle erzeugt haben.
        </>
      ),
      prefTerm: 'Lernen, was Menschen mögen',
      prefBody: () => (
        <>
          Menschen vergleichen zwei Antworten und wählen die bessere. Das Modell wird zu den Gewinnern hin geschubst,
          gemessen an einer <Term id="referenceModel">eingefrorenen „Vorher“-Kopie</Term>, die es davon abhält, zu weit abzudriften.
        </>
      ),
      prefData: () => (
        <>
          <b>Bei uns:</b> deine Klicks, gleich hier unten. <b>In echt:</b> viele Vergleiche von Menschen oder KI-Bewertern,
          genutzt mit RLHF (Belohnungsmodell plus Reinforcement Learning), DPO oder ähnlichen Methoden.
        </>
      ),
    },
    pref: {
      question: 'Frage',
      which: 'Welche Antwort ist dir lieber? Wähl ruhig mal die „falsche“, um zu sehen, wie weit Menschen ein Modell lenken können.',
      nudging: (step: number) => (
        <>
          Schubsen: Schritt <b className="num">{step}</b> von 16. Jeder Schritt schiebt deine Wahl nach oben und die andere
          nach unten, verglichen mit der eingefrorenen Kopie.
        </>
      ),
      undo: 'Tuning rückgängig',
      chanceLabel: 'Chance, dass das Modell genau diese Antwort schreibt und dann stoppt',
      aBefore: 'A vorher',
      aNow: 'A jetzt',
      bBefore: 'B vorher',
      bNow: 'B jetzt',
      askNow: 'Frag es jetzt, und es antwortet:',
      realNote:
        'Bei echten Modellen nutzt Preference Tuning viele Vergleiche und zielt vor allem auf Stil, Hilfsbereitschaft und Sicherheit, kann aber auch verändern, welche Fakten ein Modell nennt.',
    },
    hallucTitle: 'Warum LLMs halluzinieren, live',
    hallucIntro: () => (
      <>
        Frag das Chatmodell nach etwas, das es im Training nie gesehen hat. Es wurde nur darauf trainiert, Text plausibel
        fortzusetzen, und in keinem seiner Beispiele stand je „Ich weiß es nicht“, also antwortet es trotzdem, mit einem
        Haustier, das es kennt: <Term id="hallucination">selbstbewusster Unsinn</Term>.
      </>
    ),
    halluc: {
      pickLabel: 'Frag nach einem Tier, das nie im Training vorkam',
      inputAria: 'Unbekannte Frage',
      splitLabel: (n: number) => `Wie der Tokenizer deine Frage zerteilt (${n} Stücke · gelb = in einzelne Buchstaben zerlegt)`,
      splitNote:
        'Hier zerfallen Wörter außerhalb der Haustier-Sätze in winzige Stücke, deren Verknüpfung es nie gelernt hat. Große Modelle zerlegen seltene Wörter auch, können aber oft trotzdem damit umgehen.',
      replyLabel: 'Was das echte Chatmodell trotzdem antwortet',
      probsLabel: 'Seine echten Top-5-Chancen für das allererste Token der Antwort',
      whyNote: () => (
        <>
          Softmax sorgt nur dafür, dass die Chancen zusammen 100 % ergeben; es hindert ein Modell nicht daran, „Ich weiß
          es nicht“ zu sagen. Größere Modelle können lernen, das zu sagen, aber nicht zuverlässig. Eine hohe Chance heißt
          „am wahrscheinlichsten laut meinem Training“, niemals „geprüfte Tatsache“.
        </>
      ),
    },
    ctxTitle: 'Das Kontextfenster: warum lange Chats „vergessen“',
    ctxIntro: (max: number) => (
      <>
        Ein Modell sieht immer nur sein <Term id="context">Kurzzeitgedächtnis</Term> ({max} Stücke hier). Füge diesem
        Gespräch weitere Runden hinzu: Sobald es mehr als {max} Stücke sind, schneidet diese Demo die ältesten am linken
        Rand ab, und das Modell kann sie nicht mehr sehen. Echte Apps lehnen stattdessen vielleicht ab, kürzen, fassen
        alte Nachrichten zusammen oder durchsuchen sie, und selbst innerhalb des Fensters nutzt ein Modell nicht immer
        jedes Detail.
      </>
    ),
    ctxLab: {
      fewer: 'Weniger Runden',
      addTurn: 'Runde hinzufügen',
      count: (total: number, max: number, dropped: number) =>
        `${total} / ${max} Tokens${dropped > 0 ? ` · ${dropped} herausgefallen` : ' · alle sichtbar'}`,
      droppedTitle: 'außerhalb des Kontextfensters: fürs Modell unsichtbar',
      overflowNote: (dropped: number) =>
        `Die ersten ${dropped} Stücke (durchgestrichen) sind aus dem 32-Token-Fenster gefallen, inklusive System-Prompt und früherer Fragen.`,
      fitsNote: (max: number) => `Alles passt ins ${max}-Token-Fenster; das Modell sieht den gesamten Verlauf.`,
      replyLabel: 'Live-Antwort des Modells (nur mit den sichtbaren Kacheln):',
    },
    ragTitle: 'Externes Gedächtnis: erst suchen, dann antworten',
    ragIntro: () => (
      <>
        Man muss ein Modell nicht neu trainieren, um ihm neue Notizen zu geben. <Term id="rag">RAG</Term> durchsucht
        einen Stapel Notizen, fügt den besten Treffer in den Prompt ein und lässt das Modell weiterschreiben. Diese Demo
        sucht, indem sie die <Term id="embedding">Bedeutungszahlen</Term> aller Wörter mittelt und ihre Richtung
        vergleicht, findet also vor allem gemeinsame Wörter; echte Systeme nutzen eigene Embedding-Modelle,
        Stichwortsuche oder beides.
      </>
    ),
    ragLab: {
      queryLabel: 'Suchanfrage (mit den echten Modellgewichten kodiert)',
      scoresLabel: 'Echte Kosinus-Ähnlichkeit zwischen deiner Anfrage und jeder Notiz',
      topMatch: 'bester Treffer → in den Prompt eingefügt',
      injectedLabel: 'Der erweiterte Prompt (blau = gefundene Notiz, gelb = Live-Fortsetzung des Basismodells)',
      howNote: () => (
        <>
          Weil die passende Notiz jetzt im <Term id="context">Kontextfenster</Term> steht, kann Attention sie nutzen,
          ohne dass sich ein Gewicht ändert. Eine ähnliche Notiz ist aber nicht unbedingt wahr oder relevant, und ein
          Modell kann sie trotzdem ignorieren.
        </>
      ),
    },
    toolTitle: 'Tool Calling: wie KI-Agenten handeln',
    toolIntro: () => (
      <>
        Ein LLM kann von sich aus weder Code ausführen noch im Web suchen. Mit <Term id="toolCalling">Tool Calling</Term>{' '}
        gibt das Modell eine strukturierte Anfrage aus, die App führt das Werkzeug aus, und das Ergebnis wird dem Gespräch
        hinzugefügt, damit das Modell weitermachen kann. Dieser Rundgang ist geskriptet, denn unser winziges Modell wurde
        nie auf Werkzeuge trainiert.
      </>
    ),
    toolLab: {
      scenarioAria: 'Agenten-Szenario',
      scenarios: { pet: 'Haustier-Fakt nachschlagen', calc: 'Taschenrechner nutzen' },
      nextStep: 'Nächster Schritt',
      steps: ['Nutzer fragt', 'Tool-Aufruf', 'App führt aus', 'Modell antwortet'],
      stepNotes: [
        () => <>Der Nutzer fragt etwas, das das Modell nicht aus dem Gedächtnis raten sollte.</>,
        () => (
          <>
            Statt zu raten, gibt das Modell eine strukturierte Werkzeug-Anfrage aus. Sie wird weiterhin als Tokens erzeugt,
            aber die App bekommt sie als Tool-Aufruf statt als Antworttext.
          </>
        ),
        () => <>Die App erkennt <code>&lt;tool_call&gt;</code>, führt das Werkzeug aus und fügt das Ergebnis dem Strom hinzu.</>,
        () => <>Jetzt steht die Antwort im Kontextfenster, also kann das Modell sie lesen und darauf gestützt antworten.</>,
      ],
      streamTokens: (n: number) => `${n} Stücke im flachen Strom bisher`,
      note: 'Agenten wiederholen diese Schleife – Werkzeug aufrufen, Ergebnis lesen, nächsten Schritt wählen –, bis die Aufgabe erledigt ist oder ein Limit sie stoppt.',
    },
  },

  train: {
    title: 'Trainingslabor: ein Modell aus dem Nichts wachsen lassen',
    lede: (params: string, stories: number) => (
      <>
        Beginne mit {params} zufälligen <Term id="parameter">Reglern</Term>, die nichts wissen, zeig ihnen immer wieder{' '}
        {stories} Haustiersätze und sieh zu, wie daraus ein Modell wird, das schreibt. Das ist echtes{' '}
        <Term id="training">Training</Term>, genau jetzt in deinem Browser.
      </>
    ),
    settings: 'Einstellungen',
    steps: 'Trainingsschritte',
    stepSize: 'Schrittgröße',
    lrLow: 'winzig: langsam',
    lrHigh: 'riesig: chaotisch',
    seed: 'Zufällige Startregler (Seed)',
    pause: 'Pause',
    resume: 'Weiter',
    trainNew: 'Neues trainieren',
    start: 'Training starten',
    stop: 'Stopp',
    progressAria: 'Trainingsfortschritt',
    step: (step: number, total: number) => `Schritt ${step} / ${total}`,
    done: () => (
      <>
        Fertig! Dein Modell ist jetzt als <b>„Dein Modell“</b> auf dem Brett verfügbar.
      </>
    ),
    playCta: 'Mit deinem Modell spielen',
    cycle: (params: string) => (
      <>
        <li>
          <b>Eine Handvoll</b> von 8 Schnipseln aus den Sätzen nehmen (<Term id="batch">ein Batch</Term>).
        </li>
        <li>
          Darin jedes nächste Stück <b>raten</b>, genau wie auf dem Brett.
        </li>
        <li>
          <b>Den Fehler bewerten</b>, den jede Vermutung hat (<Term id="loss">Loss</Term>).
        </li>
        <li>
          <b>Die Schuld zurückreichen</b>, durch jeden Schritt, um herauszufinden, in welche Richtung jeder Regler gedreht
          werden muss (<Term id="backprop">Backpropagation</Term>).
        </li>
        <li>
          <b>Die {params} Regler ein wenig schubsen</b> (<Term id="optimizer">AdamW</Term>): Das ist ein
          Trainingsschritt. Wiederholen.
        </li>
      </>
    ),
    chartTitle: () => (
      <>
        Der <Term id="loss">Fehler</Term> sinkt
      </>
    ),
    legend: () => (
      <>
        <i style={{ background: 'var(--read)' }} /> dein Modell <i style={{ background: 'var(--board-line)' }} /> das
        mitgelieferte Basismodell
      </>
    ),
    chartY: 'Loss',
    chartX: 'Trainingsschritte →',
    blind: (vocab: number, value: string) =>
      `Blindes Raten unter ${vocab} Stücken käme auf etwa ${value}; zufällige Regler starten sogar noch schlechter. Bei diesen Sätzen kann der Fehlerwert 0 nicht erreichen, weil auf dieselben Wörter oft verschiedene nächste Wörter folgen.`,
    watchTitle: 'Sieh ihm beim Lernen zu: seine aktuellen Top-Vermutungen',
    watchEmpty: 'Drück „Training starten“. Vor dem ersten Schritt sind die Vermutungen zufälliges Rauschen.',
    mapTitle: () => (
      <>
        Die <Term id="embedding">Bedeutungskarte</Term> ordnet sich selbst
      </>
    ),
    mapLegend: () => (
      <>
        <span className="key-dot g-a" /> Tiere <span className="key-dot g-f" /> Essen <span className="key-dot g-v" />{' '}
        Handlungen <span className="key-dot g-p" /> Orte. Ähnlich verwendete Wörter wandern im Lauf des Trainings meist
        zusammen, obwohl niemand dem Modell gesagt hat, dass sie ähnlich sind. Das Stauchen auf 2D verzerrt manche
        Abstände.
      </>
    ),
    mapEmpty: 'Die Karte erscheint, sobald das Training startet.',
    mapAria: 'Embedding-Karte',
    lrTitle: () => (
      <>
        Der <Term id="learningRate">Zeitplan der Schrittgröße</Term>
      </>
    ),
    lrX: 'Schritte →',
    lrNote: (grad: string) => (
      <>
        Viele echte LLM-Trainingsläufe machen etwas Ähnliches: kleinere Schritte zum Aufwärmen, die größten Schritte,
        dann allmählich kleinere Schritte zum Einpendeln. Größe des Gradienten gerade: <span className="num">{grad}</span>.
      </>
    ),
  },

  inside: {
    title: 'Blick ins Innere: jeder einzelne Regler',
    lede: (total: string) => (
      <>
        Das sind alle {total} gelernten Zahlen des Modells. Zum Laufen brauchen sie außerdem das Wörterbuch der Stücke
        des Tokenizers und den Code für jeden Schritt, aber es gibt keine handgeschriebene Regelliste und keine
        Faktendatenbank. Jedes Kästchen unten ist eine <Term id="parameter">gelernte Zahl</Term>; Magenta ist positiv,
        Türkis negativ. Alles, was das Modell im Training gelernt hat, steckt in diesen Mustern.
      </>
    ),
    modelAria: 'Modell',
    whereTitle: 'Wo die Regler wohnen',
    stackAria: 'Anteil der Parameter pro Teil',
    groups: { emb: 'Bedeutungszahlen', attn: 'Zurückblicken', ffn: 'Nachdenken', norm: 'Ausgleicher', head: 'Bewerter' },
    legendNote:
      'In einem winzigen Modell nehmen die Wörterbuchtabellen (Bedeutungszahlen und Bewerter) einen großen Anteil ein. In großen Modellen kehrt sich das um: Die Teile fürs Nachdenken und Zurückblicken halten die überwältigende Mehrheit der Regler.',
    quantTitle: 'Modell schrumpfen: Quantisierung, live',
    quantIntro: () => (
      <>
        Probier aus, die <Term id="quantization">Regler auf weniger Bits zu runden</Term>. Diese Demo rundet jede Tabelle
        auf wenige Stufen und rechnet dann ganz normal mit den gerundeten Werten: eine Simulation, denn echte
        Low-Bit-Formate packen die Bits zusätzlich und nutzen speziellen Code. Sieh zu, wie weiche Verläufe zu groben
        Streifen werden, und schau, ob die Vorhersage überlebt.
      </>
    ),
    quantAria: 'Gewichtsgenauigkeit',
    quantBits: (b: number) => (b === 32 ? '32 Bit (voll)' : `${b} Bit`),
    quantMemLabel: 'Speicherbedarf der Gewichte, gepackt (theoretisch)',
    quant70b: (gb: string) => `Gewichte eines Modells mit 70 Milliarden Parametern: ~${gb} GB, plus Skalierungsfaktoren und Laufzeitspeicher`,
    quantTestLabel: (prompt: string) => `Live-Test: „${prompt} …“ (erwartet: bone)`,
    quantOk: 'Dieser Test sagt immer noch dasselbe Wort voraus.',
    quantBroken: 'Zu grob für dieses winzige Modell: Die Vorhersage hat sich geändert. Echte Ergebnisse hängen vom Modell und von der Methode ab.',
    sectionIn: 'Einlesen: das Wörterbuch der Bedeutungszahlen',
    sectionFloor: (floor: number) => `Stockwerk ${floor}: zurückblicken, dann nachdenken`,
    sectionOut: 'Ausgeben: letzter Ausgleicher und der Bewerter',
    tensors: {
      tok_emb: 'Bedeutungszahlen: eine Spalte pro Stück',
      attn_norm: 'Ausgleicher vor dem Zurückblicken',
      wq: 'Fragen-Macher',
      wk: 'Etiketten-Macher',
      wv: 'Inhalts-Macher',
      wo: 'Mischer nach dem Zurückblicken',
      ffn_norm: 'Ausgleicher vor dem Nachdenken',
      w_gate: 'Neuronen-Tore',
      w_up: 'Neuronen-Eingänge',
      w_down: 'Neuronen-Ausgänge',
      final_norm: 'Letzter Ausgleicher',
      lm_head: 'Bewerter: eine Spalte pro Stück',
    },
    sideways: ' · seitlich gedreht',
    hover: (row: number, col: number, piece: string | null, value: string) =>
      `Zeile ${row}, Spalte ${col}${piece !== null ? ` · Stück „${piece}“` : ''}: ${value}`,
    tensorAria: (plain: string, rows: number, cols: number) => `${plain}: ${rows} mal ${cols} Zahlen`,
    hoverHint: 'Fahr mit der Maus über das Raster, um einen Regler abzulesen.',
  },

  glossaryPage: {
    title: 'Glossar',
    lede: 'Jedes Wort aus dieser App, zuerst in einfacher Sprache, daneben der Begriff, den Fachleute verwenden. Diesen Begriffen begegnest du in Artikeln über GPT, Claude, Gemini oder Llama.',
    find: 'Wort suchen',
    placeholder: 'z. B. Attention, Token, Temperature',
    none: (q: string) => `Kein Wort passt zu „${q}“. Versuch eine kürzere Suche.`,
  },

  viz: {
    listOf: (n: number) => `Liste aus ${n} Zahlen`,
    futureCell: 'verborgen: zukünftiges Token',
  },

  store: {
    base: 'Basismodell (auf Geschichten vortrainiert)',
    chat: 'Chatmodell (aufs Antworten feinjustiert)',
    yours: 'Dein Modell (in diesem Tab trainiert)',
  },

  codePage: {
    navTitle: 'Unter der Haube: der Code',
    back: 'Zurück zu den Grundlagen',
    title: 'Das echte LLM in deinem Browser',
    lede: (params: string) => (
      <>
        Die Live-Demos in dieser App werden von einem echten {params}-Parameter-
        <Term id="transformer">Decoder-only-Transformer</Term> im Llama-Stil berechnet, komplett von Grund auf in
        TypeScript geschrieben – kein Backend, kein API-Key, keine ML-Bibliothek. Hier sind Architektur und Quellcode.
      </>
    ),
    archTitle: 'Architektur auf einen Blick',
    archIntro: () => (
      <>
        Dieselbe Grund-Pipeline wie bei offenen Modellen wie Llama, nur so geschrumpft, dass jede Matrix auf den
        Bildschirm passt. GPT, Claude und Gemini veröffentlichen nicht alle ihre Details.
      </>
    ),
    steps: {
      tok: {
        title: '1. BPE-Tokenizer',
        desc: (v: number, ctx: number) => `Zerlegt Text in ${v} gelernte Stücke (max. ${ctx} im Kontext).`,
      },
      emb: {
        title: '2. Token-Embeddings',
        desc: (d: number) => `Schlägt für jede Token-ID einen Vektor aus ${d} Bedeutungszahlen nach.`,
      },
      attn: {
        title: (l: number) => `3. Attention (×${l} Schichten)`,
        desc: (h: number, hd: number) => `RMSNorm, RoPE auf Q/K, ${h} kausale Köpfe (Dim ${hd}), KV-Cache + Residual.`,
      },
      ffn: {
        title: '4. SwiGLU Feed-Forward',
        desc: (d: number, h: number) => `RMSNorm, gegatetes MLP (${d} → ${h} → ${d}) + Residual.`,
      },
      out: {
        title: '5. LM-Head & Sampling',
        desc: (v: number) => `Finale RMSNorm, bewertet alle ${v} Stücke, Softmax + Top-k/Top-p-Wahl.`,
      },
    },
    specParams: 'Parameter',
    specVocab: 'Wortschatz',
    specLayers: 'Schichten × Köpfe',
    specDim: 'Modell- / FFN-Dim',
    specCtx: 'Kontextfenster',
    sourceTitle: 'Echten TypeScript-Code lesen',
    openGithub: 'Auf GitHub öffnen',
    filesAria: 'Modell-Quelldateien',
    files: {
      model: 'Transformer-Vorwärtspass, KV-Cache, Gewichtsinitialisierung und Serialisierung.',
      tokenizer: 'Byte-Pair-Encoding-Tokenizer (BPE), gelernt aus dem Beispielkorpus, inkl. Spezial-Tokens.',
      autograd: 'Handgeschriebene Reverse-Mode-Autograd-Engine (Tensor + Backpropagation).',
      generate: 'Inferenz: Prefill, gecachter Decode, Temperature, Top-k- und Top-p-Sampling.',
      training: 'AdamW-Optimierer, Cosinus-Lernrate, Pre-Training, maskiertes SFT und DPO.',
      labs: 'Simulierte symmetrische Quantisierung pro Tensor (32/8/4/2 Bit) und Kosinus-Ähnlichkeit gemittelter Embeddings für RAG.',
    },
    limitsTitle: 'Was diese Demo ist und was nicht',
    limits: [
      'Ein winziges, reines Textmodell im Llama-Stil, trainiert auf ein paar Dutzend englischen Haustiersätzen. Es zeigt weit verbreitete Ideen, keine Kopie eines kommerziellen Systems.',
      'Live vom Modell: die Autovervollständigung, das Spielbrett, die Chat-Antworten, die Fortsetzungen in den Demos zu Halluzination, Kontextfenster und RAG, das Training, das Preference Tuning und der Quantisierungstest.',
      'Nicht vom Modell: die Drei-Regler-Übung (ein eigenes Modell aus 3 Zahlen), die Zahlen aus der echten Welt (aus veröffentlichten Papers) und der Tool-Calling-Rundgang (geskriptet).',
      'Große Systeme unterscheiden sich in Größe, Daten, Trainingsrezepten, Modalitäten und Bereitstellung, und viele ihrer Details sind nicht öffentlich.',
    ],
    sourcesTitle: 'Quellen für die Zahlen aus der echten Welt',
  },

  glossary,
}
