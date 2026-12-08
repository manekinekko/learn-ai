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
    real: 'GPT, Claude, Gemini und Llama sind alles LLMs, gebaut nach demselben Rezept wie das winzige Modell in dieser App.',
  },
  transformer: {
    plain: 'Der Bauplan des Modells',
    tech: 'Transformer (decoder-only)',
    short: 'Die Bauweise fast aller modernen LLMs: Tokens werden zu Zahlen, laufen durch einen Stapel gleicher Blöcke (Attention + Feed-forward) und kommen als Punktzahlen für das nächste Token heraus.',
    real: 'Vorgestellt 2017 im Paper „Attention Is All You Need“. „Decoder-only“ heißt: Es sagt immer nur vorwärts voraus, ein Token nach dem anderen.',
  },
  token: {
    plain: 'Textstück',
    tech: 'Token',
    short: 'Die Einheit, die ein LLM liest und schreibt. Oft ein ganzes Wort, manchmal ein Wortteil oder ein Satzzeichen.',
    analogy: 'Wie LEGO-Steine aus Text: Häufige Wörter sind ein Stein, seltene Wörter werden aus mehreren gebaut.',
    real: 'Im Englischen ist ein Token im Schnitt etwa ¾ eines Wortes.',
  },
  tokenizer: {
    plain: 'Textzerleger',
    tech: 'Tokenizer',
    short: 'Der Schritt, der deinen Text in Tokens schneidet und jedes durch seine ID-Nummer ersetzt. Das Modell sieht nie Buchstaben, nur diese Zahlen.',
  },
  bpe: {
    plain: 'Häufige-Paare-verkleben-Methode',
    tech: 'BPE (Byte-Pair Encoding)',
    short: 'So lernt der Tokenizer seine Stücke: Er beginnt mit einzelnen Buchstaben und verklebt immer wieder das Paar, das im Trainingstext am häufigsten vorkommt.',
    real: 'GPT, Llama, Claude und Gemini nutzen alle BPE-artige Tokenizer. Sie starten mit Bytes statt Buchstaben, damit jeder Text funktioniert (Emoji, Code, Chinesisch).',
  },
  vocabulary: {
    plain: 'Wörterbuch der Stücke',
    tech: 'Vocabulary',
    short: 'Die feste Liste aller Tokens, die das Modell kennt. Jedes hat eine ID-Nummer.',
    real: 'Unseres hat 136 Tokens. Große Modelle haben 50.000 bis 250.000.',
  },
  specialToken: {
    plain: 'Regieanweisungen',
    tech: 'Special tokens',
    short: 'Reservierte Tokens, die keine Wörter sind, etwa „hier beginnt ein neuer Sprecher“ oder „Stopp“. Sie geben dem Text eine Struktur, die das Modell lernen kann.',
    real: 'Echte Namen sehen aus wie <|im_start|>, <start_of_turn> oder <|eot_id|>; unsere heißen <sys>, <user>, <bot> und <end>.',
  },
  embedding: {
    plain: 'Bedeutungszahlen',
    tech: 'Embedding',
    short: 'Eine Liste von Zahlen, die für jedes Token gespeichert ist. Tokens, die ähnlich verwendet werden, bekommen ähnliche Zahlen, also landet „cat“ nahe bei „dog“.',
    analogy: 'GPS-Koordinaten für Wörter auf einer „Bedeutungskarte“: nah heißt ähnlich.',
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
    short: 'Die Zahlen im Modell, die das Training anpasst. Das gesamte „Wissen“ des Modells steckt in ihnen, sonst nirgends.',
    analogy: 'Tausende winzige Drehregler. Das Training dreht jeden ein kleines Stück, bis die Vermutungen gut werden.',
    real: 'Unseres hat 9.552. GPT-3 hat 175 Milliarden. Die heutigen Spitzenmodelle haben vermutlich Hunderte Milliarden bis Billionen.',
  },
  position: {
    plain: 'Wortreihenfolge-Signal',
    tech: 'Positional encoding (RoPE)',
    short: 'Attention allein kann „Hund beißt Mann“ nicht von „Mann beißt Hund“ unterscheiden. RoPE dreht die Frage- und Etikett-Zahlen (Query und Key) jedes Tokens um einen Winkel, der von seiner Position abhängt, damit die Reihenfolge zählt.',
    analogy: 'Wie die Zeiger einer Uhr: Jede Position dreht den Zeiger ein Stück weiter.',
    real: 'RoPE (Rotary Position Embedding) wird von Llama, Gemma, Mistral, Qwen und vielen anderen genutzt.',
  },
  attention: {
    plain: 'Zurückblicken auf frühere Wörter',
    tech: 'Self-attention',
    short: 'Jedes Token entscheidet, welche früheren Tokens für es wichtig sind, und mischt deren Information ein. So kann sich „ate the …“ merken, dass es der Vogel war, der gegessen hat.',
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
    real: 'Unseres: 2 Heads pro Schicht. GPT-3: 96 Heads pro Schicht.',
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
    short: 'Nach dem Umschauen läuft jedes Token für sich durch ein kleines Netz aus „Neuronen“. Ein großer Teil des gespeicherten Wissens des Modells steckt hier.',
    real: 'SwiGLU (eine Version mit Tor) wird von Llama, Gemma, Mistral und PaLM genutzt. In großen Modellen steckt in diesem Teil etwa zwei Drittel aller Parameter.',
  },
  moe: {
    plain: 'Team aus Spezialisten',
    tech: 'Mixture of Experts (MoE)',
    short: 'Statt eines riesigen Denkschritts hält das Modell viele kleinere „Experten“-Teilnetze bereit, und ein Router weckt pro Token nur die wenigen passenden auf.',
    analogy: 'Ein Krankenhaus voller Spezialisten: Jeder Patient sieht nur die zwei Ärztinnen, die er braucht, nicht das ganze Haus.',
    real: 'Viele moderne Spitzenmodelle nutzen MoE, um trotz Hunderten Milliarden bis Billionen Parametern schnell zu bleiben.',
  },
  neuron: {
    plain: 'Mustererkenner',
    tech: 'Neuron / activation',
    short: 'Eine Zahl in der Feed-forward-Schicht. Sie „leuchtet auf“ (wird groß), wenn die Eingabe zu einem gelernten Muster passt.',
  },
  layer: {
    plain: 'Stockwerk des Gebäudes',
    tech: 'Layer / transformer block',
    short: 'Ein Attention-Schritt, gefolgt von einem Feed-forward-Schritt. Modelle stapeln viele gleiche Schichten, und jede verfeinert das Ergebnis der vorigen.',
    real: 'Unseres: 2 Schichten. GPT-3: 96. Große moderne Modelle: etwa 60–130.',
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
    plain: 'Kreativitätsregler',
    tech: 'Temperature',
    short: 'Teilt die Punktzahlen vor Softmax. Niedrig = die beste Wahl gewinnt fast immer (vorhersehbar). Hoch = die Chancen gleichen sich an (überraschend, mehr Fehler).',
  },
  topK: {
    plain: 'Größe der Auswahlliste',
    tech: 'Top-k sampling',
    short: 'Nur die k wahrscheinlichsten Tokens sind erlaubt; der Rest bekommt 0 %.',
  },
  topP: {
    plain: 'Auswahlliste nach Gesamtchance',
    tech: 'Top-p (nucleus) sampling',
    short: 'Behalte die wahrscheinlichsten Tokens, bis ihre Chancen zusammen p ergeben (z. B. 90 %); den langen Schwanz der unwahrscheinlichen wirf weg.',
  },
  sampling: {
    plain: 'Das nächste Stück wählen',
    tech: 'Sampling / decoding',
    short: 'Ein Token anhand der Chancen auswählen, wie beim Drehen eines Glücksrads, auf dem wahrscheinlichere Tokens größere Felder haben. Deshalb kann dieselbe Frage verschiedene Antworten bekommen.',
  },
  greedy: {
    plain: 'Immer der Favorit',
    tech: 'Greedy decoding (temperature 0)',
    short: 'Das Rad weglassen und immer das wahrscheinlichste Token nehmen. Komplett wiederholbar, kann aber langweilig klingen oder sich im Kreis drehen.',
  },
  autoregressive: {
    plain: 'Stück für Stück, immer wieder',
    tech: 'Autoregressive generation',
    short: 'Das gewählte Token wird an den Text angehängt, und das Ganze wird erneut eingespeist, um das nächste zu wählen. Eine Antwort aus 100 Tokens bedeutet 100 Runden.',
  },
  kvCache: {
    plain: 'Gedächtnis früherer Arbeit',
    tech: 'KV cache',
    short: 'Keys und Values früherer Tokens ändern sich nie, also werden sie gespeichert und wiederverwendet. Jede neue Runde berechnet nur das neueste Token.',
    real: 'Jeder LLM-Server im echten Betrieb nutzt einen KV cache; deshalb strömen die Antworten nach dem ersten Token so schnell heraus.',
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
    real: 'Unseres: 32 Tokens. Moderne Modelle: 128.000 bis über 1.000.000.',
  },
  stopToken: {
    plain: '„Fertig“-Signal',
    tech: 'End-of-sequence / stop token',
    short: 'Ein besonderes Token, das das Modell zu erzeugen lernt, wenn die Antwort vollständig ist. Sobald es erscheint, stoppt die Erzeugung.',
  },
  inference: {
    plain: 'Das Modell benutzen',
    tech: 'Inference',
    short: 'Ein trainiertes Modell laufen lassen, um Antworten zu bekommen. Die Zahlen sind eingefroren; nichts wird gelernt.',
  },
  training: {
    plain: 'Lernen aus Beispielen',
    tech: 'Training',
    short: 'Dem Modell Text zeigen, es jedes nächste Token raten lassen, messen, wie falsch es lag, und jeden Parameter ein bisschen in Richtung „weniger falsch“ schubsen. Sehr oft wiederholen.',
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
    short: 'Die Regel, die bestimmt, wie groß jeder Schubs ist. AdamW führt einen laufenden Durchschnitt früherer Gradienten, damit die Schritte gleichmäßig und gut bemessen sind.',
    real: 'AdamW ist der Standard-Optimizer zum Trainieren von LLMs.',
  },
  learningRate: {
    plain: 'Schrittgröße',
    tech: 'Learning rate (+ schedule)',
    short: 'Wie groß jeder Schubs ist. Echtes Training wärmt sich mit kleinen Schritten auf und senkt die Schrittgröße dann langsam (ein „Cosinus-Zeitplan“).',
  },
  batch: {
    plain: 'Übungsset',
    tech: 'Batch / training step',
    short: 'Eine Handvoll Textschnipsel, die zusammen bewertet werden; ein Update aller Parameter ist ein „Schritt“.',
  },
  pretraining: {
    plain: 'Alles lesen',
    tech: 'Pre-training',
    short: 'Stufe 1: das nächste Token in einem riesigen Berg gewöhnlicher Texte vorhersagen. Das Modell lernt Sprache und Fakten, aber nicht, wie man ein Assistent ist.',
    real: 'Spitzenmodelle werden wochenlang auf Tausenden GPUs mit Billionen von Tokens vortrainiert.',
  },
  baseModel: {
    plain: 'Roher Textfortsetzer',
    tech: 'Base (pre-trained) model',
    short: 'Das Modell nach Stufe 1. Es setzt jeden Text im Stil seiner Trainingsdaten fort, beantwortet Fragen aber nicht gezielt.',
  },
  sft: {
    plain: 'Lernen, ein Assistent zu sein',
    tech: 'Instruction tuning / SFT (supervised fine-tuning)',
    short: 'Stufe 2: Das Basismodell wird mit Beispielgesprächen weitertrainiert, damit es das Chatformat lernt und hilfreich antwortet.',
  },
  lossMask: {
    plain: 'Nur die Antwort bewerten',
    tech: 'Loss masking',
    short: 'Beim Chat-Training wird nur die Antwort des Assistenten bewertet; die Frage des Nutzers ist Kontext, nichts zum Nachahmen.',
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
    short: 'Stufe 3: Zwei Antworten werden gezeigt, ein Mensch wählt die bessere, und das Modell wird so geschubst, dass die gewählte Art wahrscheinlicher und die abgelehnte unwahrscheinlicher wird.',
    real: 'RLHF (Reinforcement Learning from Human Feedback) und DPO (Direct Preference Optimization) werden beide für Spitzen-Chatmodelle genutzt.',
  },
  referenceModel: {
    plain: 'Eingefrorene „Vorher“-Kopie',
    tech: 'Reference model',
    short: 'Eine Kopie des Modells vor dem Preference Tuning. Änderungen werden an ihr gemessen, damit sich das Modell sanft verschiebt, statt alles zu vergessen.',
  },
  hallucination: {
    plain: 'Selbstbewusster Unsinn',
    tech: 'Hallucination',
    short: 'Das Modell erzeugt immer plausibel klingende Tokens, auch wenn es kein echtes Wissen hat. Plausibel klingend ist nicht dasselbe wie wahr.',
  },
  quantization: {
    plain: 'Regler runden, um Speicher zu sparen',
    tech: 'Quantization (FP32 → INT8 / INT4)',
    short: 'Jeden Parameter mit weniger Bits (geringerer Genauigkeit) speichern, sodass ein riesiges Modell 4× bis 8× kleiner wird und mit fast gleichen Antworten auf kleinere Hardware passt.',
    analogy: 'Ein Foto als scharfes JPEG statt als riesige Rohdatei speichern: kaum sichtbar, viel kleiner.',
    real: 'Die meisten offenen Modelle laufen auf Laptops oder Handys mit 4- oder 8-Bit-Quantisierung; 2 Bit zerstört meist die Qualität.',
  },
  rag: {
    plain: 'Erst nachschlagen, dann antworten',
    tech: 'RAG (Retrieval-Augmented Generation)',
    short: 'Per Embedding-Ähnlichkeit in externen Notizen suchen, den besten Treffer in den Prompt einfügen und das Modell mit diesem frischen Kontext antworten lassen.',
    analogy: 'Eine Prüfung mit offenem Buch: Statt alles auswendig zu lernen, schlägst du die passende Seite auf.',
    real: 'Überall in Firmensuche, Support-Bots und Coding-Assistenten genutzt, um private oder aktuelle Infos ohne Neutraining einzubinden.',
  },
  toolCalling: {
    plain: 'Das Modell Apps benutzen lassen',
    tech: 'Tool calling / AI agents',
    short: 'Das Modell schreibt eine strukturierte Anfrage (z. B. Suche oder Rechnung) als normalen Text. Die App führt das Werkzeug aus, fügt das Ergebnis wieder ein und das Modell schreibt weiter.',
    analogy: 'Ein kluger Kollege ohne Tastatur: Er schreibt „rechne bitte 17 × 24“, du fügst „408“ ein, und er beendet die Mail.',
    real: 'Diese Schleife – denken, Werkzeug aufrufen, Ergebnis lesen, wiederholen – steckt hinter Coding- und Web-Agenten.',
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
    brandName: 'Learn AI with Wassim',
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
    footer: (params: string) => (
      <>
        Jede Zahl in dieser App stammt von einem echten Transformer mit {params} Parametern, der in deinem Browser läuft:
        BPE-Tokens, RoPE, Multi-Head-Attention, RMSNorm, SwiGLU, KV cache. Dasselbe Rezept wie bei GPT, Claude und
        Gemini; allein GPT-3 ist etwa 18 Millionen Mal größer.
      </>
    ),
    footMeta: 'Erstellt von Opus 5.5, Gemini Neon und Wassim Chegham · MIT',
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
        ChatGPT, Claude, Gemini und Copilot laufen alle auf einem <Term id="llm">Textvorhersage-Programm</Term>. Nimm das
        Chatfenster weg, und es bleibt eine einzige Fähigkeit: Zu einem Text raten, was als Nächstes kommt.
        <span className="lede-cta">
          Probier es aus. <a href="#code">Das ist ein echtes Modell, das in deinem Browser läuft</a>.
        </span>
      </>
    ),
    dialsTitle: 'Das kleinste Sprachmodell: drei Drehregler',
    dialsIntro: () => (
      <>
        Bevor wir zur großen Maschine kommen, bauen wir die kleinstmögliche. Sie hat genau drei{' '}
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
    rulesIntro: 'Alles in dieser App, und in GPT, Claude oder Gemini, folgt aus diesen fünf Regeln.',
    rules: [
      {
        title: 'Text wird zu Zahlen',
        body: () => (
          <>
            Der Text wird in <Term id="token">Textstücke</Term> geschnitten, und jedes Stück wird gegen eine Liste von{' '}
            <Term id="embedding">Bedeutungszahlen</Term> getauscht. Modelle sehen nie Buchstaben.
          </>
        ),
      },
      {
        title: 'Das Modell ist eine große Rechnung voller Regler',
        body: () => (
          <>
            Multiplizieren, addieren, vergleichen, wiederholen: <Term id="layer">Stockwerke</Term> aus{' '}
            <Term id="attention">Zurückblicken</Term> und <Term id="ffn">Nachdenken</Term>, jeder Schritt mit gelernten
            Reglern. Darin gibt es keine handgeschriebenen Regeln und keine Datenbanken.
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
            <Term id="autoregressive">Stück für Stück</Term>, bis ein <Term id="stopToken">„Fertig“-Signal</Term> kommt.
          </>
        ),
      },
      {
        title: 'Lernen heißt Regler schubsen, immer wieder',
        body: () => (
          <>
            Das <Term id="training">Training</Term> zeigt dem Modell echten Text, misst, wie <Term id="loss">falsch</Term>{' '}
            jede Vermutung war, und schubst jeden Regler ein bisschen in Richtung „weniger falsch“. Das spätere Benutzen
            des Modells (<Term id="inference">Inferenz</Term>) ändert nichts in seinem Inneren.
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
        und Anhängen ist die Art, wie jedes LLM schreibt. Der <b>·</b> bedeutet „beginnt ein neues Wort“.
      </>
    ),
    dialsExamples: () => (
      <>
        Die Beispiele fürs <Term id="training" tech={false}>Training</Term>: 7 Sätze
      </>
    ),
    dialsPerfect: 'Ein perfektes Modell würde sagen: „sat“ 4-mal von 7, „ate“ 2 von 7, „ran“ 1 von 7.',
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
    dialsOutro: 'Das ist die ganze Idee des Trainings. Ein echtes LLM macht genau das, mit Milliarden Reglern und Billionen Beispielen.',
    scaleLabel: 'Anzahl der Regler (Parameter). Jede Gitterlinie ist 10× mehr als die vorige.',
    scaleThree: 'Drei-Regler-Modell',
    scaleOurs: 'Unser winziges LLM',
    scaleOutro: () => (
      <>
        Neuere Spitzenmodelle (GPT-4 und neuer, Claude, Gemini) veröffentlichen ihre Größe nicht; öffentliche Schätzungen
        reichen von Hunderten Milliarden bis zu Billionen Reglern. Das Rezept ist dasselbe, mit dem du in dieser App
        spielen kannst:{' '}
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
        <Term id="llm">LLM</Term> mit {params}{' '}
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
    inReal: 'In GPT, Claude, Gemini…',
    squareAria: (n: number, name: string) => `Feld ${n}: ${name}`,
    decodeNote: (lap: number) => (
      <>
        Runde {lap}: Nur das <b>neueste</b> Stück wird verarbeitet. Frühere Stücke wurden schon in vorigen Runden
        berechnet und werden aus dem <Term id="kvCache">Gedächtnis früherer Arbeit</Term> wiederverwendet. Blasse Zeilen
        sind wiederverwendet.
      </>
    ),
    prompt: {
      title: 'Dein Text kommt hinein',
      real: 'genau dasselbe: Das Modell bekommt Text und liefert Punktzahlen für das nächste Stück. Sonst nichts.',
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
          Entfernte Zeichen, die dieser winzige Tokenizer nicht lesen kann: <b>{chars}</b>. Echte Tokenizer arbeiten mit
          rohen Bytes und können daher alles lesen.
        </>
      ),
    },
    tokens: {
      title: 'Den Text in Stücke schneiden',
      real: 'nutzen dieselbe Idee (BPE) mit 50.000–250.000 aus Bytes gelernten Stücken, damit sie jede Sprache, Emoji oder Code lesen können.',
      body: () => (
        <>
          <p>
            Das Modell kann keine Buchstaben lesen. Ein <Term id="tokenizer">Textzerleger</Term> schneidet den Text in{' '}
            <Term id="token">Stücke</Term> und ersetzt jedes durch seine Nummer im{' '}
            <Term id="vocabulary">Wörterbuch der Stücke</Term>.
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
            Niemand hat diese Zahlen von Hand geschrieben. Das Training hat sie so lange geschubst, bis gleich verwendete
            Stücke ähnliche Zeilen bekamen. Deshalb liegen Tiere auf der Karte beieinander.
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
      real: 'dieselben Schritte, aber mit Dutzenden parallelen Hinguckern pro Stockwerk (GPT-3: 96) und 30–130 Stockwerken.',
      body: () => (
        <>
          <p>
            Jedes Stück fragt: „Welche früheren Stücke sind für mich wichtig?“ Es schickt eine{' '}
            <Term id="qkv">Frage (Query)</Term> los, vergleicht sie mit dem Etikett (Key) jedes früheren Stücks und mischt
            den Inhalt (Value) der besten Treffer ein.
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
      real: 'in diesem Schritt stecken etwa zwei Drittel aller Regler. GPT-3 hat 49.152 Neuronen pro Stockwerk; unseres hat 32.',
      body: (hidden: number) => (
        <>
          <p>
            Jetzt wird jedes Stück für sich von einem kleinen Netz aus {hidden}{' '}
            <Term id="neuron">Mustererkennern</Term> verarbeitet. Jeder leuchtet auf, wenn er ein im Training gelerntes
            Muster erkennt, etwa „wir sind in einem Satz über Vögel“.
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
      real: 'GPT-3 stapelt 96 Stockwerke; heutige große Modelle nutzen etwa 60–130. Jedes Stockwerk hat eigene Regler.',
      body: (layers: number) => (
        <>
          <p>
            „Zurückblicken“ + „Nachdenken“ ergeben zusammen ein <Term id="layer">Stockwerk des Gebäudes</Term>. Modelle
            stapeln gleiche Stockwerke; jedes liest die Notizen des Stockwerks darunter und ergänzt sie. Unseres hat{' '}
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
        'Dieser Trick zum Hineinspähen heißt „Logit Lens“; Forschende nutzen ihn, um zu untersuchen, was echte Modelle auf halbem Weg denken.',
    },
    logits: {
      title: 'Jedes mögliche nächste Stück bewerten',
      real: 'dasselbe, aber für jedes von 50.000–250.000 Stücken, bei jedem einzelnen Schritt.',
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
      real: 'identisch. Chat-Apps stellen den Kreativitätsregler meist zwischen 0,2 und 1 ein.',
      body: () => (
        <>
          <p>
            <Term id="softmax">Punkte → Prozente</Term> macht jede Punktzahl positiv und sorgt dafür, dass alle zusammen
            genau 100 % ergeben. Größere Punktzahlen bekommen einen <em>viel</em> größeren Anteil.
          </p>
          <p>
            Der <Term id="temperature">Kreativitätsregler</Term> teilt die Punktzahlen vorher. Schieb ihn und sieh zu, wie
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
      knob: 'Kreativitätsregler',
      low: '0 · immer der Favorit',
      high: '2 · wild',
    },
    sample: {
      title: 'Das Rad drehen, ein Stück wählen',
      real: 'dieselbe gewichtete Auswahl. Deshalb kann zweimal Fragen zwei verschiedene Antworten geben.',
      body: () => (
        <>
          <p>
            Jedes Stück bekommt ein Feld auf dem Rad, so groß wie seine Chance. Ein zufälliger Dreh wählt eines:
            Wahrscheinliche Stücke gewinnen oft, unwahrscheinliche manchmal. Das ist{' '}
            <Term id="sampling">das nächste Stück wählen</Term>.
          </p>
          <p>
            Zwei Auswahllisten schneiden vorher den langen Schwanz ab: <Term id="topK">Top-k</Term> behält die k
            Favoriten, <Term id="topP">Top-p</Term> behält Favoriten, bis ihre Chancen zusammen p ergeben. Stell den
            Regler auf 0 für <Term id="greedy">immer der Favorit</Term>.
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
      real: 'eine Antwort mit 500 Wörtern sind grob 650 Runden. Dank KV cache strömen die Wörter dann schnell heraus.',
      body: (context: number) => (
        <>
          <p>
            Das gewählte Stück wird an den Text geklebt, und die Spielfigur geht zurück auf Feld 2. Nur das neue Stück
            macht Arbeit: Das <Term id="kvCache">Gedächtnis früherer Arbeit</Term> bewahrt Key und Value jedes früheren
            Stücks auf.
          </p>
          <p>
            Die erste Runde hat den ganzen Prompt auf einmal gelesen (<Term id="prefill">Prefill</Term>); jede spätere
            Runde verarbeitet ein Stück (Decode). Das Spiel endet, wenn das Modell ein{' '}
            <Term id="stopToken">„Fertig“-Signal</Term> wählt oder das <Term id="context">Kurzzeitgedächtnis</Term> voll
            ist (hier {context} Stücke).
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
        ChatGPT, Claude, Gemini und Copilot sind Apps, die um ein LLM herum gebaut sind: dieselbe Art
        Nächstes-Stück-Rater, die du auf dem Brett kennengelernt hast. Zwei Zutaten machen daraus einen Assistenten: Das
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
    stagesIntro: 'Jeder moderne Chat-Assistent wird ungefähr in diesen drei Stufen trainiert.',
    prefTitle: 'Bring ihm deinen Geschmack bei: Preference Tuning, live',
    prefIntro: () => (
      <>
        Stufe 3 in Aktion. Das Modell zeigt zwei Antworten, du wählst die, die dir lieber ist, und das Modell wird mit{' '}
        <Term id="preference">DPO</Term>, einer Methode für echte Chatmodelle, in diese Richtung geschubst.
      </>
    ),
    extrasTitle: 'Was große Assistenten noch obendrauf packen',
    extrasIntro:
      'Alles oben funktioniert im großen Maßstab genauso. Spitzen-Assistenten fügen ein paar weitere Ebenen hinzu, alle aus demselben Nächstes-Stück-Spiel gebaut.',
    extras: {
      scale: {
        title: 'Von allem viel mehr',
        body: (stories: number) => (
          <>
            Billionen Trainingsstücke statt {stories} Sätzen, viel mehr <Term id="layer">Stockwerke</Term> und ein{' '}
            <Term id="context">Kurzzeitgedächtnis</Term> von Hunderttausenden Stücken, sodass ganze Bücher in ein Gespräch
            passen.
          </>
        ),
      },
      moe: {
        title: 'Nur die nötigen Spezialisten wecken',
        body: () => (
          <>
            Viele Spitzenmodelle nutzen ein <Term id="moe">Team aus Spezialisten</Term>: Ein kleiner Router schickt jedes
            Stück nur an wenige Teilnetze statt durch alle Regler, sodass selbst riesige Modelle schnell bleiben.
          </>
        ),
      },
      reasoning: {
        title: 'Denken vor dem Antworten',
        body: () => (
          <>
            „Reasoning“-Modelle schreiben erst Notizen auf einen Schmierzettel, dann die Antwort. Die Notizen sind ganz
            normale Stücke, Runde für Runde erzeugt; sie geben dem Modell einfach mehr Runden, um Dinge zu durchdenken.
          </>
        ),
      },
      tools: {
        title: 'Werkzeuge benutzen',
        body: () => (
          <>
            Um im Web zu suchen oder Code auszuführen, schreibt das Modell eine speziell formatierte Anfrage in seine
            Antwort. Die App führt sie aus, fügt das Ergebnis wieder in den Text ein, und das Modell macht von dort aus
            weiter.
          </>
        ),
      },
      media: {
        title: 'Bilder und Ton',
        body: () => (
          <>
            Bilder und Audio werden in kleine Stücke geschnitten, ebenfalls in{' '}
            <Term id="embedding">Bedeutungszahlen</Term> verwandelt und in denselben Strom wie die Textstücke gesetzt.
          </>
        ),
      },
      safety: {
        title: 'Sicherheitstraining',
        body: () => (
          <>
            Mehr <Term id="preference">Preference Tuning</Term> und Regeln in den{' '}
            <Term id="systemPrompt">Anweisungen hinter den Kulissen</Term> bringen dem Modell bei, schädliche Anfragen
            abzulehnen und Unsicherheit zuzugeben. Es verschiebt dabei trotzdem nur Chancen, deshalb kann{' '}
            <Term id="hallucination">selbstbewusster Unsinn</Term> weiterhin passieren.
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
      preBody: 'Immer wieder das nächste Stück gewöhnlichen Textes raten. Das Modell lernt Wörter, Grammatik und Fakten.',
      preOurs: (n: number, example: string) => (
        <>
          <b>Bei uns:</b> {n} Haustiersätze, wie „{example}“
        </>
      ),
      preReal: () => (
        <>
          <b>In echt:</b> Billionen Stücke aus Webseiten, Büchern und Code, wochenlang auf Tausenden GPUs.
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
          <b>Bei uns:</b> {n} Gespräche. <b>In echt:</b> Hunderttausende oder mehr, viele von Menschen geschrieben oder
          geprüft.
        </>
      ),
      prefTerm: 'Lernen, was Menschen mögen',
      prefBody: () => (
        <>
          Menschen vergleichen zwei Antworten und wählen die bessere. Das Modell wird zu den Gewinnern hin geschubst,
          gemessen an einer <Term id="referenceModel">eingefrorenen „Vorher“-Kopie</Term>, damit es nicht zu weit abdriftet.
        </>
      ),
      prefData: () => (
        <>
          <b>Bei uns:</b> deine Klicks, gleich hier unten. <b>In echt:</b> sehr viele Vergleiche (RLHF, DPO und Ähnliches).
        </>
      ),
    },
    pref: {
      question: 'Frage',
      which: 'Welche Antwort ist dir lieber? Wähl ruhig mal die „falsche“, um zu sehen, wie weit Menschen ein Modell lenken können.',
      nudging: (step: number) => (
        <>
          Schubsen: Schritt <b className="num">{step}</b> von 16. Jeder Schritt macht deine Wahl wahrscheinlicher und die
          andere unwahrscheinlicher, verglichen mit der eingefrorenen Kopie.
        </>
      ),
      undo: 'Tuning rückgängig',
      chanceLabel: 'Chance, dass das Modell genau diese Antwort schreibt',
      aBefore: 'A vorher',
      aNow: 'A jetzt',
      bBefore: 'B vorher',
      bNow: 'B jetzt',
      askNow: 'Frag es jetzt, und es antwortet:',
      realNote:
        'Bei echten Modellen läuft Preference Tuning über Tausende Vergleiche, um Stil, Hilfsbereitschaft und Sicherheit zu formen – nicht um Fakten umzuschreiben.',
    },
    hallucTitle: 'Warum LLMs halluzinieren, live',
    hallucIntro: () => (
      <>
        Frag das Chatmodell nach etwas, das es im Training nie gesehen hat. Weil <Term id="softmax">Softmax</Term> alle
        Chancen immer auf 100 % zwingt, hat das Modell keinen „Ich weiß es nicht“-Knopf – es wählt trotzdem die höchsten
        Stücke und schreibt <Term id="hallucination">selbstbewussten Unsinn</Term>.
      </>
    ),
    halluc: {
      pickLabel: 'Frag nach einem Tier, das nie im Training vorkam',
      inputAria: 'Unbekannte Frage',
      splitLabel: (n: number) => `Wie der Tokenizer deine Frage zerteilt (${n} Stücke · gelb = in einzelne Buchstaben zerlegt)`,
      splitNote: 'Wörter außerhalb der Haustier-Sätze zerfallen in winzige Stücke, die es kaum verknüpfen kann.',
      replyLabel: 'Was das echte Chatmodell trotzdem antwortet',
      probsLabel: 'Seine echten Top-5-Chancen für das allererste Token der Antwort',
      whyNote: () => (
        <>
          Jede Runde muss <em>irgendein</em> Stück aus dem Wörterbuch wählen. Hohe Wahrscheinlichkeit heißt „am
          plausibelsten laut meinen Mustern“, niemals „geprüfte Tatsache“.
        </>
      ),
    },
    ctxTitle: 'Das Kontextfenster: warum lange Chats „vergessen“',
    ctxIntro: (max: number) => (
      <>
        Ein Modell sieht immer nur sein <Term id="context">Kurzzeitgedächtnis</Term> ({max} Stücke hier). Füge diesem
        Gespräch weitere Runden hinzu und beobachte, wie die ältesten Nachrichten links herausrutschen – danach kann das
        Modell sie buchstäblich nicht mehr sehen.
      </>
    ),
    ctxLab: {
      fewer: 'Weniger Runden',
      addTurn: 'Runde hinzufügen',
      count: (total: number, max: number, dropped: number) =>
        `${total} / ${max} Tokens${dropped > 0 ? ` · ${dropped} herausgefallen` : ' · alle sichtbar'}`,
      droppedTitle: 'außerhalb des Kontextfensters: fürs Modell unsichtbar',
      overflowNote: (dropped: number) =>
        `Die ersten ${dropped} Stücke (durchgestrichen) sind aus dem 32-Token-Fenster gefallen – inklusive System-Prompt und früherer Fragen.`,
      fitsNote: (max: number) => `Alles passt ins ${max}-Token-Fenster; das Modell sieht den gesamten Verlauf.`,
      replyLabel: 'Live-Antwort des Modells (nur mit den sichtbaren Kacheln):',
    },
    ragTitle: 'Externes Gedächtnis: erst suchen, dann antworten',
    ragIntro: () => (
      <>
        Man muss ein Modell nicht neu trainieren, um ihm neue Notizen zu geben. <Term id="rag">RAG</Term> verwandelt
        deine Anfrage in <Term id="embedding">Bedeutungszahlen</Term>, findet die ähnlichste Notiz, fügt sie in den
        Prompt ein und lässt das Modell weiterschreiben.
      </>
    ),
    ragLab: {
      queryLabel: 'Suchanfrage (mit den echten Modellgewichten kodiert)',
      scoresLabel: 'Echte Kosinus-Ähnlichkeit zwischen deiner Anfrage und jeder Notiz',
      topMatch: 'bester Treffer → in den Prompt eingefügt',
      injectedLabel: 'Der erweiterte Prompt (blau = gefundene Notiz, gelb = Live-Fortsetzung des Modells)',
      howNote: () => (
        <>
          Weil die passende Notiz jetzt direkt im <Term id="context">Kontextfenster</Term> steht, kann Attention sie
          einfach ablesen – ohne ein einziges Gewicht zu ändern.
        </>
      ),
    },
    toolTitle: 'Tool Calling: wie KI-Agenten handeln',
    toolIntro: () => (
      <>
        Ein LLM kann von sich aus weder Code ausführen noch im Web suchen. Stattdessen macht{' '}
        <Term id="toolCalling">Tool Calling</Term> Handlungen zu Text: Das Modell schreibt eine Anfrage, die App führt
        sie aus, fügt das Ergebnis in denselben Strom ein und das Modell schreibt weiter.
      </>
    ),
    toolLab: {
      scenarioAria: 'Agenten-Szenario',
      scenarios: { pet: 'Haustier-Fakt nachschlagen', calc: 'Taschenrechner nutzen' },
      nextStep: 'Nächster Schritt',
      steps: ['Nutzer fragt', 'Tool-Aufruf', 'App führt aus', 'Modell antwortet'],
      stepNotes: [
        () => <>Der Nutzer fragt etwas, das das Modell nicht aus dem Gedächtnis raten sollte.</>,
        () => <>Statt zu raten, schreibt das Modell einen strukturierten Aufruf – ganz normale Tokens im Strom.</>,
        () => <>Die App erkennt <code>&lt;tool_call&gt;</code>, führt das echte Werkzeug aus und fügt das Ergebnis ein.</>,
        () => <>Jetzt steht die Antwort im Kontextfenster: Das Modell liest sie ab und antwortet fundiert.</>,
      ],
      streamTokens: (n: number) => `${n} Stücke im flachen Strom bisher`,
      note: 'Agenten wiederholen diese Schleife einfach – Werkzeug aufrufen, Ergebnis lesen, nächsten Schritt wählen – bis die Aufgabe erledigt ist.',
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
          <b>Eine Handvoll</b> von 8 Schnipseln aus den Sätzen nehmen (<Term id="batch">Übungsset</Term>).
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
          <b>Alle {params} Regler ein wenig schubsen</b> (<Term id="optimizer">AdamW</Term>). Wiederholen.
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
      `Blindes Raten unter ${vocab} Stücken käme auf etwa ${value}; zufällige Regler starten sogar noch schlechter. Der Fehlerwert erreicht nie 0, weil viele Sätze wirklich mehrere mögliche nächste Wörter haben.`,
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
        Handlungen <span className="key-dot g-p" /> Orte. Ähnliche Wörter wandern im Lauf des Trainings zusammen, obwohl
        niemand dem Modell gesagt hat, dass sie ähnlich sind.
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
        Echtes LLM-Training macht das auch: kleine Schritte zum Aufwärmen, große Schritte, dann allmählich kleinere
        Schritte zum Einpendeln. Größe des Gradienten gerade: <span className="num">{grad}</span>.
      </>
    ),
  },

  inside: {
    title: 'Blick ins Innere: jeder einzelne Regler',
    lede: (total: string) => (
      <>
        Das ist das gesamte Modell. {total} Zahlen, sonst nichts: keine Wortlisten, keine Regeln, keine Datenbank. Jedes
        Kästchen unten ist eine <Term id="parameter">gelernte Zahl</Term>; Magenta ist positiv, Türkis negativ. Alles,
        was das Modell „weiß“, steckt in diesen Mustern.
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
        Probier aus, die <Term id="quantization">Regler auf weniger Bits zu runden</Term>. Jedes Raster unten aktualisiert
        sich live – sieh zu, wie weiche Verläufe zu groben Streifen werden, während die Vorhersage stabil bleibt… bis 2
        Bit.
      </>
    ),
    quantAria: 'Gewichtsgenauigkeit',
    quantBits: (b: number) => (b === 32 ? '32 Bit (voll)' : `${b} Bit`),
    quantMemLabel: 'Speicher für alle Gewichte',
    quant70b: (gb: string) => `Bei 70B-Größe: ~${gb} GB`,
    quantTestLabel: (prompt: string) => `Live-Test: „${prompt} …“ (erwartet: bone)`,
    quantOk: 'Sagt immer noch das richtige Wort voraus – kleineres Modell, gleiche Antwort.',
    quantBroken: 'Zu grob: Das Runden hat die feinen Muster zerstört und die Vorhersage kaputtgemacht.',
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
    lede: 'Jedes Wort aus dieser App, zuerst in einfacher Sprache, daneben der Begriff, den Fachleute verwenden. Genau diesen Begriffen begegnest du in Artikeln über GPT, Claude, Gemini oder Llama.',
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
        Jede Zahl in dieser App wird live von einem echten {params}-Parameter-
        <Term id="transformer">Decoder-only-Transformer</Term> im Llama-Stil berechnet, komplett von Grund auf in
        TypeScript geschrieben – kein Backend, kein API-Key, keine ML-Bibliothek. Hier sind Architektur und Quellcode.
      </>
    ),
    archTitle: 'Architektur auf einen Blick',
    archIntro: () => (
      <>
        Dieselbe Pipeline wie GPT, Claude, Gemini und Llama, nur so geschrumpft, dass jede Matrix auf den Bildschirm
        passt:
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
      labs: 'Symmetrische Quantisierung pro Tensor (32/8/4/2 Bit) und Kosinus-Ähnlichkeit für RAG.',
    },
  },

  glossary,
}
