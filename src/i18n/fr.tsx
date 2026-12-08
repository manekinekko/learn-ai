// French dictionary. Mirrors en.tsx exactly (same keys, same function signatures).
// Model data (prompts, tokens, story words, system prompts) and glossary `tech` names stay English.
import { Term } from '../components/Term'
import type { Term as GlossaryEntry, TermId } from '../glossary'
import type { Messages } from './en'

const glossary: Record<TermId, GlossaryEntry> = {
  llm: {
    plain: 'Programme qui prédit du texte',
    tech: 'LLM (Large Language Model)',
    short: 'Un programme qui a appris, à partir d’énormes quantités de texte, à deviner quel morceau de texte vient ensuite. C’est en répétant cette devinette qu’il écrit.',
    analogy: 'Les suggestions de mot suivant du clavier de votre téléphone, en énormément plus grand.',
    real: 'GPT, Claude, Gemini et Llama sont tous des LLM construits selon la même recette que le tout petit modèle de cette appli.',
  },
  transformer: {
    plain: 'Le plan du modèle',
    tech: 'Transformer (decoder-only)',
    short: 'L’architecture utilisée par presque tous les LLM modernes : les tokens deviennent des nombres, traversent une pile de blocs identiques (attention + feed-forward) et ressortent sous forme de scores pour le token suivant.',
    real: 'Présentée en 2017 dans l’article « Attention Is All You Need ». « Decoder-only » signifie qu’il ne prédit que vers l’avant, un token à la fois.',
  },
  token: {
    plain: 'Morceau de texte',
    tech: 'Token',
    short: 'L’unité qu’un LLM lit et écrit. Souvent un mot entier, parfois un bout de mot ou un signe de ponctuation.',
    analogy: 'Comme des briques LEGO de texte : les mots courants font une seule brique, les mots rares sont assemblés à partir de plusieurs.',
    real: 'En anglais, un token vaut en moyenne environ ¾ de mot.',
  },
  tokenizer: {
    plain: 'Découpeur de texte',
    tech: 'Tokenizer',
    short: 'L’étape qui découpe votre texte en tokens et remplace chacun par son numéro. Le modèle ne voit jamais de lettres, seulement ces numéros.',
  },
  bpe: {
    plain: 'Méthode « coller les paires fréquentes »',
    tech: 'BPE (Byte-Pair Encoding)',
    short: 'La façon dont le découpeur apprend ses morceaux : partir des lettres seules, puis coller encore et encore la paire qui apparaît le plus souvent dans le texte d’entraînement.',
    real: 'GPT, Llama, Claude et Gemini utilisent tous des découpeurs de type BPE, qui partent des octets plutôt que des lettres pour que n’importe quel texte (emoji, code, chinois) fonctionne.',
  },
  vocabulary: {
    plain: 'Dictionnaire des morceaux',
    tech: 'Vocabulary',
    short: 'La liste fixe de tous les tokens que connaît le modèle. Chacun a un numéro.',
    real: 'Le nôtre compte 136 tokens. Les grands modèles en ont de 50 000 à 250 000.',
  },
  specialToken: {
    plain: 'Indications de mise en scène',
    tech: 'Special tokens',
    short: 'Des tokens réservés qui ne sont pas des mots, comme « un nouvel interlocuteur commence ici » ou « stop ». Ils donnent au texte une structure que le modèle peut apprendre.',
    real: 'Les vrais noms ressemblent à <|im_start|>, <start_of_turn> ou <|eot_id|> ; les nôtres sont <sys>, <user>, <bot> et <end>.',
  },
  embedding: {
    plain: 'Nombres de sens',
    tech: 'Embedding',
    short: 'Une liste de nombres stockée pour chaque token. Les tokens employés de façon semblable finissent avec des nombres semblables : « cat » (chat) se retrouve près de « dog » (chien).',
    analogy: 'Des coordonnées GPS pour les mots sur une « carte du sens » : proche veut dire semblable.',
    real: 'Le nôtre utilise 16 nombres par token ; GPT-3 en utilisait 12 288.',
  },
  vector: {
    plain: 'Liste de nombres',
    tech: 'Vector',
    short: 'Simplement une liste ordonnée de nombres. Chaque token traverse le modèle sous la forme d’une de ces listes.',
  },
  parameter: {
    plain: 'Nombres appris (molettes)',
    tech: 'Parameters / weights',
    short: 'Les nombres à l’intérieur du modèle que l’entraînement ajuste. Tout le « savoir » du modèle est stocké là, et nulle part ailleurs.',
    analogy: 'Des milliers de minuscules molettes. L’entraînement tourne chaque molette un petit peu à la fois, jusqu’à ce que les devinettes soient bonnes.',
    real: 'Le nôtre en a 9 552. GPT-3 en a 175 milliards. Les modèles de pointe actuels en ont probablement de plusieurs centaines de milliards à des milliers de milliards.',
  },
  position: {
    plain: 'Signal d’ordre des mots',
    tech: 'Positional encoding (RoPE)',
    short: 'L’attention seule ne sait pas distinguer « le chien mord l’homme » de « l’homme mord le chien ». RoPE fait tourner les nombres de question et d’étiquette (query et key) de chaque token d’un angle qui dépend de sa position, pour que l’ordre compte.',
    analogy: 'Comme les aiguilles d’une horloge : chaque position fait tourner l’aiguille un peu plus.',
    real: 'RoPE (Rotary Position Embedding) est utilisé par Llama, Gemma, Mistral, Qwen et bien d’autres.',
  },
  attention: {
    plain: 'Regarder les mots précédents',
    tech: 'Self-attention',
    short: 'Chaque token décide quels tokens précédents comptent pour lui et y puise leurs informations. C’est ainsi que « ate the … » (a mangé le …) peut se souvenir que c’était l’oiseau qui mangeait.',
    analogy: 'Lire une phrase en jetant un coup d’œil en arrière vers les mots importants.',
  },
  qkv: {
    plain: 'Question, étiquette, contenu',
    tech: 'Query, Key, Value',
    short: 'Chaque token fabrique trois listes de nombres : une Query (« qu’est-ce que je cherche ? »), une Key (« qu’est-ce que je contiens ? ») et une Value (« ce que je vais partager »). Query·Key donne un score de correspondance.',
    analogy: 'Chercher dans une bibliothèque : votre question (query) est comparée aux étiquettes des livres (keys), et vous lisez les livres qui correspondent le mieux (values).',
  },
  head: {
    plain: 'Observateurs parallèles',
    tech: 'Attention heads (multi-head)',
    short: 'L’attention tourne plusieurs fois côte à côte, chaque « tête » étant libre de se concentrer sur autre chose (par ex. le sujet ou le mot précédent).',
    real: 'Le nôtre : 2 têtes par couche. GPT-3 : 96 têtes par couche.',
  },
  causalMask: {
    plain: 'Interdit de regarder la suite',
    tech: 'Causal mask',
    short: 'Un token ne peut regarder que lui-même et les tokens qui le précèdent, jamais le futur. C’est ce qui permet au modèle d’écrire de gauche à droite.',
  },
  norm: {
    plain: 'Régulateur de volume',
    tech: 'Normalization (RMSNorm)',
    short: 'Remet chaque liste de nombres à une taille stable avant chaque étape, pour que les valeurs n’explosent pas et ne s’évanouissent pas en traversant de nombreuses couches.',
    real: 'RMSNorm est utilisé par Llama, Gemma et Mistral ; GPT-2 utilisait LayerNorm, un proche cousin.',
  },
  residual: {
    plain: 'Notes cumulées',
    tech: 'Residual stream / connection',
    short: 'Chaque bloc ajoute ses trouvailles à la liste de nombres du token au lieu de la remplacer. Cette liste est comme un bloc-notes sur lequel chaque couche écrit.',
  },
  ffn: {
    plain: 'Étape de réflexion',
    tech: 'Feed-forward network (SwiGLU MLP)',
    short: 'Après avoir regardé autour de lui, chaque token passe seul dans un petit réseau de « neurones ». Une grande partie du savoir stocké par le modèle se trouve ici.',
    real: 'SwiGLU (une version avec porte) est utilisé par Llama, Gemma, Mistral et PaLM. Dans les grands modèles, cette partie contient environ les deux tiers de tous les paramètres.',
  },
  moe: {
    plain: 'Équipe de spécialistes',
    tech: 'Mixture of Experts (MoE)',
    short: 'Au lieu d’une seule étape de réflexion géante, le modèle garde plusieurs petits sous-réseaux « experts » et un aiguilleur qui ne réveille que les quelques spécialistes utiles pour chaque token.',
    analogy: 'Un hôpital plein de spécialistes : chaque patient ne voit que les deux médecins dont il a besoin, pas tout le bâtiment.',
    real: 'Utilisé par de nombreux modèles de pointe pour rester rapides tout en contenant des centaines de milliards à des milliers de milliards de paramètres.',
  },
  neuron: {
    plain: 'Détecteur de motifs',
    tech: 'Neuron / activation',
    short: 'Un nombre dans la couche feed-forward. Il « s’allume » (devient grand) quand l’entrée correspond à un motif qu’il a appris.',
  },
  layer: {
    plain: 'Étage de l’immeuble',
    tech: 'Layer / transformer block',
    short: 'Une étape d’attention suivie d’une étape feed-forward. Les modèles empilent de nombreuses couches identiques, chacune affinant le résultat de la précédente.',
    real: 'Le nôtre : 2 couches. GPT-3 : 96. Les grands modèles modernes : environ 60 à 130.',
  },
  logits: {
    plain: 'Scores bruts',
    tech: 'Logits (LM head output)',
    short: 'Un score pour chaque token du vocabulaire : plus il est élevé, plus le token a de chances de venir ensuite. Ce peut être n’importe quel nombre, même négatif.',
  },
  softmax: {
    plain: 'Scores → pourcentages',
    tech: 'Softmax',
    short: 'Transforme les scores bruts en chances, toutes positives et dont la somme fait 100 %. Les plus grands scores obtiennent une part beaucoup plus grande.',
  },
  temperature: {
    plain: 'Bouton de créativité',
    tech: 'Temperature',
    short: 'Divise les scores avant le softmax. Bas = le premier choix gagne presque toujours (prévisible). Haut = les chances s’égalisent (surprenant, plus d’erreurs).',
  },
  topK: {
    plain: 'Taille de la présélection',
    tech: 'Top-k sampling',
    short: 'Seuls les k tokens les plus probables sont autorisés ; les autres reçoivent 0 %.',
  },
  topP: {
    plain: 'Présélection par chance cumulée',
    tech: 'Top-p (nucleus) sampling',
    short: 'Garder les tokens les plus probables jusqu’à ce que leurs chances additionnées atteignent p (par ex. 90 %) ; écarter la longue traîne des tokens improbables.',
  },
  sampling: {
    plain: 'Choisir le morceau suivant',
    tech: 'Sampling / decoding',
    short: 'Choisir un token en fonction des chances, comme en faisant tourner une roue où les tokens les plus probables ont les plus grandes parts. C’est pour cela qu’une même question peut obtenir des réponses différentes.',
  },
  greedy: {
    plain: 'Toujours le favori',
    tech: 'Greedy decoding (temperature 0)',
    short: 'Ne pas faire tourner la roue et prendre toujours le token le plus probable. Parfaitement reproductible, mais le texte peut sembler terne ou tourner en boucle.',
  },
  autoregressive: {
    plain: 'Un morceau à la fois, en boucle',
    tech: 'Autoregressive generation',
    short: 'Le token choisi est ajouté au texte, et le tout est redonné au modèle pour choisir le suivant. Une réponse de 100 tokens, c’est 100 tours.',
  },
  kvCache: {
    plain: 'Mémoire du travail déjà fait',
    tech: 'KV cache',
    short: 'Les Keys et Values des tokens précédents ne changent jamais, alors on les garde et on les réutilise. Chaque nouveau tour ne calcule que le token le plus récent.',
    real: 'Tous les serveurs de LLM en production utilisent un KV cache ; c’est pour cela que les réponses défilent vite après le premier token.',
  },
  prefill: {
    plain: 'Lecture du prompt',
    tech: 'Prefill vs. decode',
    short: 'Prefill : tout le prompt est traité d’un seul coup (et le KV cache est rempli). Decode : ensuite, un nouveau token par étape.',
  },
  context: {
    plain: 'Taille de la mémoire à court terme',
    tech: 'Context window',
    short: 'Le nombre maximal de tokens que le modèle peut regarder à la fois. Tout ce qui dépasse est tout simplement invisible.',
    real: 'Le nôtre : 32 tokens. Les modèles modernes : de 128 000 à plus de 1 000 000.',
  },
  stopToken: {
    plain: 'Signal « j’ai fini »',
    tech: 'End-of-sequence / stop token',
    short: 'Un token spécial que le modèle apprend à produire quand la réponse est complète. La génération s’arrête quand il apparaît.',
  },
  inference: {
    plain: 'Utiliser le modèle',
    tech: 'Inference',
    short: 'Faire tourner un modèle entraîné pour obtenir des réponses. Les nombres sont figés ; rien n’est appris.',
  },
  training: {
    plain: 'Apprendre à partir d’exemples',
    tech: 'Training',
    short: 'Montrer du texte au modèle, le laisser deviner chaque token suivant, mesurer à quel point il s’est trompé, et pousser chaque paramètre pour qu’il se trompe un peu moins. Recommencer de très nombreuses fois.',
  },
  loss: {
    plain: 'Score d’erreur',
    tech: 'Loss (cross-entropy)',
    short: 'À quel point le modèle a été surpris par le vrai token suivant. 0 = il était certain et avait raison. L’entraînement cherche à faire baisser ce score.',
  },
  gradient: {
    plain: 'Dans quel sens tourner chaque molette',
    tech: 'Gradient',
    short: 'Pour chaque paramètre : « si on augmente un peu ce nombre, le score d’erreur monte-t-il ou descend-il, et de combien ? »',
  },
  backprop: {
    plain: 'Faire remonter la faute',
    tech: 'Backpropagation',
    short: 'La méthode qui calcule tous les gradients d’un coup en faisant remonter la « faute » depuis le score d’erreur à travers chaque étape du modèle.',
  },
  gradientDescent: {
    plain: 'Descendre la pente',
    tech: 'Gradient descent',
    short: 'Pousser encore et encore chaque paramètre d’un petit pas dans la direction qui fait baisser le score d’erreur.',
    analogy: 'Trouver le fond d’une vallée dans le brouillard en faisant toujours un pas vers le bas.',
  },
  optimizer: {
    plain: 'Ajusteur malin',
    tech: 'Optimizer (AdamW)',
    short: 'La règle qui décide de la taille de chaque ajustement. AdamW garde une moyenne glissante des gradients passés pour que les pas soient réguliers et bien dosés.',
    real: 'AdamW est l’optimiseur standard pour entraîner les LLM.',
  },
  learningRate: {
    plain: 'Taille du pas',
    tech: 'Learning rate (+ schedule)',
    short: 'La taille de chaque ajustement. Un vrai entraînement commence par de petits pas pour s’échauffer, puis réduit lentement la taille du pas (un « calendrier cosinus »).',
  },
  batch: {
    plain: 'Série d’exercices',
    tech: 'Batch / training step',
    short: 'Une poignée d’extraits de texte notés ensemble ; une mise à jour de tous les paramètres constitue une « étape ».',
  },
  pretraining: {
    plain: 'Tout lire',
    tech: 'Pre-training',
    short: 'Étape 1 : prédire le token suivant sur une énorme masse de texte ordinaire. Le modèle apprend la langue et des faits, mais pas à se comporter en assistant.',
    real: 'Les modèles de pointe sont pré-entraînés sur des milliers de milliards de tokens, pendant des semaines, sur des milliers de GPU.',
  },
  baseModel: {
    plain: 'Simple continuateur de texte',
    tech: 'Base (pre-trained) model',
    short: 'Le modèle après l’étape 1. Il prolonge n’importe quel texte dans le style de ses données d’entraînement, mais ne répond pas aux questions exprès.',
  },
  sft: {
    plain: 'Apprendre à être un assistant',
    tech: 'Instruction tuning / SFT (supervised fine-tuning)',
    short: 'Étape 2 : continuer à entraîner le modèle de base sur des exemples de conversations pour qu’il apprenne le format de discussion et à répondre de façon utile.',
  },
  lossMask: {
    plain: 'Ne noter que la réponse',
    tech: 'Loss masking',
    short: 'Pendant l’entraînement aux conversations, seule la réponse de l’assistant est notée ; la question de l’utilisateur sert de contexte, pas de modèle à imiter.',
  },
  chatTemplate: {
    plain: 'Format de script',
    tech: 'Chat template',
    short: 'Une conversation est aplatie en un seul long texte, avec des tokens spéciaux qui indiquent qui parle. Le modèle se contente de prolonger ce texte, et l’appli s’arrête quand il écrit « <end> ».',
  },
  systemPrompt: {
    plain: 'Instructions en coulisses',
    tech: 'System prompt',
    short: 'Un texte placé tout au début de la conversation par le créateur de l’appli pour orienter le style et fixer des règles. Le modèle le voit comme une partie du texte.',
  },
  preference: {
    plain: 'Apprendre ce que les gens préfèrent',
    tech: 'Preference tuning (RLHF / DPO)',
    short: 'Étape 3 : on montre deux réponses, une personne choisit la meilleure, et le modèle est poussé à rendre le type de réponse choisi plus probable et le type rejeté moins probable.',
    real: 'RLHF (Reinforcement Learning from Human Feedback) et DPO (Direct Preference Optimization) sont tous deux utilisés pour les modèles de discussion de pointe.',
  },
  referenceModel: {
    plain: 'Copie « avant » figée',
    tech: 'Reference model',
    short: 'Une copie du modèle avant l’ajustement par préférences. Les changements sont mesurés par rapport à elle, pour que le modèle évolue en douceur au lieu de tout oublier.',
  },
  hallucination: {
    plain: 'Erreurs dites avec aplomb',
    tech: 'Hallucination',
    short: 'Le modèle produit toujours des tokens qui semblent plausibles, même quand il ne sait rien de réel. Plausible ne veut pas dire vrai.',
  },
  quantization: {
    plain: 'Arrondir les molettes pour gagner de la mémoire',
    tech: 'Quantization (FP32 → INT8 / INT4)',
    short: 'Stocker chaque paramètre avec moins de bits (moins de précision) pour réduire la taille d’un grand modèle de 4× à 8× et le faire tenir sur du matériel plus petit avec presque les mêmes réponses.',
    analogy: 'Enregistrer une photo en JPEG net plutôt qu’en fichier brut géant : des écarts invisibles à l’œil, un fichier bien plus léger.',
    real: 'La plupart des modèles ouverts tournent sur ordinateur portable ou téléphone en 4 ou 8 bits ; descendre à 2 bits casse souvent la qualité.',
  },
  rag: {
    plain: 'Chercher d’abord, puis répondre',
    tech: 'RAG (Retrieval-Augmented Generation)',
    short: 'Chercher dans des notes externes par similarité d’embeddings, coller le meilleur passage dans le prompt, et laisser le modèle répondre avec ce contexte frais.',
    analogy: 'Un examen à livre ouvert : au lieu de tout retenir par cœur, on ouvre la bonne page avant de répondre.',
    real: 'Utilisé partout en recherche d’entreprise, support client et assistants de code pour exploiter des données privées ou récentes sans réentraîner le modèle.',
  },
  toolCalling: {
    plain: 'Laisser le modèle utiliser des outils',
    tech: 'Tool calling / AI agents',
    short: 'Le modèle écrit une demande structurée (recherche, calcul…) comme du texte ordinaire. L’appli exécute l’outil, recolle le résultat dans la conversation, et le modèle continue.',
    analogy: 'Un collègue brillant sans clavier : il écrit « calcule 17 × 24 », vous collez « 408 », et il termine le message.',
    real: 'Cette boucle — réfléchir, appeler un outil, lire le résultat, recommencer — est le cœur des agents de code et de navigation.',
  },
  probability: {
    plain: 'Chance',
    tech: 'Probability',
    short: 'Un nombre de 0 % (jamais) à 100 % (certain).',
  },
}

export const fr: Messages = {
  common: {
    englishOnly: 'Le petit modèle ne connaît que des phrases anglaises sur les animaux de compagnie, donc les prompts restent en anglais.',
    models: { base: 'Modèle de base', chat: 'Modèle de discussion', yours: 'Votre modèle' },
    modelsInSentence: { base: 'le modèle de base', chat: 'le modèle de discussion', yours: 'votre modèle' },
    floor: (n: number) => `Étage ${n}`,
    thinkOfIt: 'Voyez-le comme :',
    inRealLLMs: 'Dans les vrais LLM :',
  },

  app: {
    skip: 'Aller au contenu',
    brandAria: 'Learn AI with Wassim, accueil',
    brandName: 'Learn AI with Wassim',
    chaptersAria: 'Chapitres',
    chapters: {
      basics: { label: 'Les bases', hint: 'commencez ici' },
      play: { label: 'Le plateau', hint: 'un tour par token' },
      chat: { label: 'Modèles de discussion', hint: 'comme ChatGPT, Claude' },
      train: { label: 'Labo d’entraînement', hint: 'entraînez-le vous-même' },
      inside: { label: 'Dans la boîte', hint: 'chaque molette' },
      glossary: { label: 'Glossaire', hint: 'tous les mots' },
    },
    docTitle: (chapter: string) => `${chapter} · Learn AI with Wassim`,
    langAria: 'Langue',
    footer: (params: string) => (
      <>
        Chaque nombre de cette appli provient d’un vrai transformer de {params} paramètres qui tourne dans votre
        navigateur : tokens BPE, RoPE, attention multi-têtes, RMSNorm, SwiGLU, KV cache. La même recette que GPT, Claude et
        Gemini ; GPT-3 à lui seul est environ 18 millions de fois plus grand.
      </>
    ),
    footMeta: 'Créé par Opus 5.5, Gemini Neon et Wassim Chegham · MIT',
    sourceCode: 'Code source sur GitHub',
  },

  basics: {
    heroTitle: () => (
      <>
        Les LLM expliqués <span className="hl-word">visuellement</span>.
      </>
    ),
    heroLede: () => (
      <>
        ChatGPT, Claude, Gemini et Copilot reposent tous sur un <Term id="llm">programme qui prédit du texte</Term>.
        Retirez la fenêtre de discussion et il ne reste qu’un seul talent : à partir d’un texte, deviner ce qui vient
        ensuite.
        <span className="lede-cta">
          Essayez. <a href="#code">C’est un vrai modèle, qui tourne dans votre navigateur</a>.
        </span>
      </>
    ),
    dialsTitle: 'Le plus petit modèle de langage : trois molettes',
    dialsIntro: () => (
      <>
        Avant la grande machine, construisons la plus petite possible. Elle a exactement trois{' '}
        <Term id="parameter">nombres appris (molettes)</Term>, un score pour chaque mot qui pourrait suivre « the cat ».
        Apprendre, c’est tourner les molettes jusqu’à ce que les devinettes du modèle correspondent aux exemples qu’on lui
        a montrés.
      </>
    ),
    scaleTitle: 'De 3 molettes à des milliards',
    scaleIntro: () => (
      <>
        Le modèle à trois molettes a un défaut fatal : il ne sait répondre qu’à « qu’est-ce qui vient après{' '}
        <em>the cat</em> ? ». Un vrai LLM doit gérer <em>n’importe quel</em> texte. Alors au lieu de stocker un score par
        mot, il <b>calcule</b> les scores à partir du texte, avec une chaîne d’étapes appelée{' '}
        <Term id="transformer">transformer</Term>. Ces étapes sont elles aussi pleines de molettes : énormément.
      </>
    ),
    rulesTitle: 'Les cinq règles du jeu',
    rulesIntro: 'Tout dans cette appli, et à l’intérieur de GPT, Claude ou Gemini, découle de ces cinq règles.',
    rules: [
      {
        title: 'Le texte devient des nombres',
        body: () => (
          <>
            Le texte est découpé en <Term id="token">morceaux de texte</Term>, et chaque morceau est remplacé par une liste
            de <Term id="embedding">nombres de sens</Term>. Les modèles ne voient jamais de lettres.
          </>
        ),
      },
      {
        title: 'Le modèle est un grand calcul plein de molettes',
        body: () => (
          <>
            Multiplier, additionner, comparer, recommencer : des <Term id="layer">étages</Term> où l’on{' '}
            <Term id="attention">regarde en arrière</Term> et où l’on <Term id="ffn">réfléchit</Term>, chaque étape
            utilisant des molettes apprises. Il n’y a à l’intérieur ni règles écrites à la main, ni bases de données.
          </>
        ),
      },
      {
        title: 'Il en sort une chance pour chaque morceau suivant possible',
        body: () => (
          <>
            Pas une seule réponse : une <Term id="probability">chance</Term> pour chaque morceau de son{' '}
            <Term id="vocabulary">dictionnaire</Term>. Ensuite, un morceau est <Term id="sampling">choisi</Term>.
          </>
        ),
      },
      {
        title: 'Écrire, c’est deviner en boucle',
        body: () => (
          <>
            Le morceau choisi est ajouté au texte et tout le jeu recommence,{' '}
            <Term id="autoregressive">un morceau à la fois</Term>, jusqu’à un <Term id="stopToken">signal « fini »</Term>.
          </>
        ),
      },
      {
        title: 'Apprendre, c’est ajuster les molettes, encore et encore',
        body: () => (
          <>
            L’<Term id="training">entraînement</Term> montre au modèle du vrai texte, mesure à quel point chaque devinette
            était <Term id="loss">fausse</Term>, et ajuste chaque molette pour qu’elle se trompe un peu moins. Utiliser le
            modèle ensuite (<Term id="inference">inférence</Term>) ne change rien à l’intérieur.
          </>
        ),
      },
    ],
    nextPlay: 'Regardez un vrai modèle jouer, étape par étape',
    nextChat: 'Ou passez directement au fonctionnement des assistants de discussion',
    acLabel:
      'Tapez ce que vous voulez (en anglais). Il n’a lu que de courtes phrases sur les animaux de compagnie, donc il connaît surtout ces mots-là.',
    acGuesses: 'Ses devinettes pour le morceau suivant :',
    acHint: () => (
      <>
        Cliquez sur une devinette pour l’accepter et voir les nouvelles devinettes. Cette boucle, deviner puis ajouter,
        c’est ainsi qu’écrit tout LLM. Le <b>·</b> signifie « début d’un nouveau mot ».
      </>
    ),
    dialsExamples: () => (
      <>
        Les exemples d’<Term id="training" tech={false}>entraînement</Term> : 7 phrases
      </>
    ),
    dialsPerfect: 'Un modèle parfait dirait : « sat » 4 fois sur 7, « ate » 2 sur 7, « ran » 1 sur 7.',
    dialsMachine: () => (
      <>
        Le modèle : 3 molettes → <Term id="softmax">scores → pourcentages</Term>
      </>
    ),
    dialAria: (word: string) => `molette pour « ${word} »`,
    justRight: 'juste bien',
    turnDown: 'baisser',
    turnUp: 'monter',
    dragHint: 'Faites glisser un bouton vers le haut ou le bas (ou sélectionnez-le et utilisez les flèches du clavier).',
    target: (p: string) => `cible ${p}`,
    lossLabel: 'Score d’erreur',
    lowest: (value: string) => `minimum possible : ${value}`,
    trainHint: () => (
      <>
        Tournez les molettes vous-même, ou laissez faire la <Term id="gradientDescent">descente de la pente</Term> :
        chaque ajustement lit l’<Term id="gradient">indication de sens</Term> sous chaque molette et la tourne un peu dans
        cette direction.
      </>
    ),
    oneNudge: 'Un ajustement',
    train60: 'Entraîner (60 ajustements)',
    scramble: 'Mélanger',
    reset: 'Réinitialiser',
    chartY: 'erreur au fil des ajustements',
    chartX: 'ajustements →',
    dialsOutro:
      'Voilà toute l’idée de l’entraînement. Un vrai LLM fait exactement cela avec des milliards de molettes et des milliers de milliards d’exemples.',
    scaleLabel: 'Nombre de molettes (paramètres). Chaque ligne de la grille vaut 10× plus que la précédente.',
    scaleThree: 'Modèle à trois molettes',
    scaleOurs: 'Notre petit LLM',
    scaleOutro: () => (
      <>
        Les modèles de pointe plus récents (GPT-4 et suivants, Claude, Gemini) ne publient pas leur taille ; les
        estimations publiques vont de centaines de milliards à des milliers de milliards de molettes. La recette est celle
        avec laquelle vous pouvez jouer dans cette appli :{' '}
        <Term id="token" tech={false}>
          morceaux
        </Term>{' '}
        → <Term id="embedding" tech={false}>nombres de sens</Term> → <Term id="layer" tech={false}>étages</Term> →{' '}
        <Term id="logits" tech={false}>scores</Term> → <Term id="sampling" tech={false}>choix</Term>.
      </>
    ),
  },

  play: {
    stageNames: {
      prompt: 'Votre texte',
      tokens: 'Découper en morceaux',
      embed: 'Morceaux → nombres',
      attention: 'Regarder en arrière',
      ffn: 'Réfléchir',
      layers: 'Répéter les étages',
      logits: 'Noter chaque morceau',
      softmax: 'Scores → chances',
      sample: 'Tourner et choisir',
      append: 'L’ajouter, recommencer',
    },
    title: 'Un tour par token',
    sub: (params: string) => (
      <>
        Chaque tour de ce plateau écrit un nouveau <Term id="token">morceau de texte</Term>, calculé en direct par un vrai{' '}
        <Term id="llm">LLM</Term> de {params} <Term id="parameter" tech={false}>molettes</Term> dans votre
        navigateur.
      </>
    ),
    modelAria: 'Quel modèle joue',
    promptLabel: () => (
      <>
        Votre texte (<Term id="llm" tech={false}>prompt</Term>)
      </>
    ),
    start: 'Démarrer',
    tryLabel: 'Essayez',
    back: 'Retour',
    prevAria: 'Case précédente',
    nextLap: 'Tour suivant',
    nextSquare: 'Case suivante',
    playLap: 'Jouer le tour',
    playLapTitle: 'Faire avancer le pion sur tout ce tour',
    writeAll: 'Tout écrire',
    writeAllTitle: 'Enchaîner les tours jusqu’à ce que le texte soit terminé',
    pause: 'Pause',
    restart: 'Recommencer depuis le prompt',
    textSoFar: 'Texte jusqu’ici',
    pickedNotAdded: 'choisi, pas encore ajouté',
    inView: (n: number, max: number) => `${n}/${max} tokens visibles`,
    startBadge: 'départ',
    nextLapArrow: 'tour suivant',
    moreBelow: 'Suite plus bas',
    lap: 'Tour',
    lapReading: 'lecture de votre texte',
    piecesWritten: (count: number) => (count === 1 ? '1 morceau écrit' : `${count} morceaux écrits`),
  },

  stages: {
    inReal: 'Dans GPT, Claude, Gemini…',
    squareAria: (n: number, name: string) => `Case ${n} : ${name}`,
    decodeNote: (lap: number) => (
      <>
        Tour {lap} : seul le morceau <b>le plus récent</b> est traité. Les morceaux précédents ont déjà été calculés lors
        des tours précédents et sont réutilisés depuis la <Term id="kvCache">mémoire du travail déjà fait</Term>. Les lignes
        estompées sont réutilisées.
      </>
    ),
    prompt: {
      title: 'Votre texte entre',
      real: 'exactement pareil : le modèle reçoit du texte et renvoie des scores pour le morceau suivant. Rien d’autre.',
      body: () => (
        <>
          <p>
            Un modèle de langage ne fait qu’<b>une seule</b> chose : regarder un texte et deviner quel morceau vient
            ensuite.
          </p>
          <p>
            Pour écrire une réponse entière, il joue ce plateau une fois par morceau, en ajoutant chaque devinette au texte
            et en recommençant. Cette boucle s’appelle <Term id="autoregressive">un morceau à la fois, en boucle</Term>.
          </p>
        </>
      ),
      receives: (model: string, lap: number) => `Ce que reçoit ${model} · tour ${lap}`,
      chatNote: () => (
        <>
          Ceci est une conversation : l’appli l’a aplatie en un seul texte grâce à un{' '}
          <Term id="chatTemplate">format de script</Term>. Les tuiles sombres sont des{' '}
          <Term id="specialToken">indications de mise en scène</Term>. Le modèle se contente de prolonger le texte après{' '}
          <code>&lt;bot&gt;</code>.
        </>
      ),
      loop: ['texte', 'deviner le morceau suivant', 'l’ajouter', 'recommencer'],
      dropped: (chars: string) => (
        <>
          Caractères retirés, que ce petit découpeur ne sait pas lire : <b>{chars}</b>. Les vrais découpeurs travaillent
          sur les octets bruts, donc ils peuvent tout lire.
        </>
      ),
    },
    tokens: {
      title: 'Découper le texte en morceaux',
      real: 'utilisent la même idée (BPE) avec 50 000 à 250 000 morceaux appris à partir des octets, ce qui leur permet de lire n’importe quelle langue, des emoji ou du code.',
      body: () => (
        <>
          <p>
            Le modèle ne sait pas lire les lettres. Un <Term id="tokenizer">découpeur de texte</Term> coupe le texte en{' '}
            <Term id="token">morceaux</Term> et remplace chacun par son numéro dans le{' '}
            <Term id="vocabulary">dictionnaire des morceaux</Term>.
          </p>
          <p>
            Le dictionnaire a été construit en <Term id="bpe">collant les paires fréquentes</Term> : partir des lettres
            seules, coller la paire la plus fréquente, recommencer. Les mots courants finissent en un seul morceau ; les
            mots rares sont épelés.
          </p>
        </>
      ),
      label: 'Les morceaux et leurs numéros · cliquez sur l’un d’eux pour voir comment il a été collé',
      built: (word: string) => `Comment « ${word} » est construit, fusion après fusion`,
      glued: (a: string, b: string, count: number) =>
        `« ${a} »+« ${b} » collés (vus ${count}× dans le texte d’entraînement)`,
      hint: () => (
        <>
          Le <b>·</b> signifie « un nouveau mot commence ici » (l’espace fait partie du morceau). Essayez dans la zone de
          prompt un mot que le modèle n’a jamais vu, comme « hamster » : il est découpé en morceaux plus petits.
        </>
      ),
      shelf: (n: number) => (
        <>
          Le dictionnaire entier : <b className="num">{n}</b> morceaux (en surbrillance = présents dans votre texte)
        </>
      ),
    },
    embed: {
      title: 'Remplacer chaque morceau par ses nombres de sens',
      real: (d: number) =>
        `la même consultation, mais avec des milliers de nombres par morceau (GPT-3 : 12 288). Le nôtre en utilise ${d}.`,
      body: (d: number) => (
        <>
          <p>
            Chaque morceau du dictionnaire possède une ligne de {d} nombres appris, ses{' '}
            <Term id="embedding">nombres de sens</Term>. Le modèle va simplement chercher la ligne de chaque morceau.
          </p>
          <p>
            Personne n’a écrit ces nombres à la main. L’entraînement les a ajustés jusqu’à ce que les morceaux employés de
            la même façon aient des lignes semblables. C’est pour cela que les animaux se regroupent sur la carte.
          </p>
        </>
      ),
      label: (d: number) => (
        <>
          Chaque morceau devient une <Term id="vector">liste de {d} nombres</Term> · magenta = positif, bleu-vert = négatif
        </>
      ),
      mapLabel: (d: number) =>
        `La carte du sens : chaque mot des histoires, ramené de ${d} nombres à 2 pour pouvoir le dessiner`,
      mapAria: 'Carte 2D des embeddings de mots',
    },
    attention: {
      title: 'Regarder en arrière les morceaux importants',
      real: 'les mêmes étapes, mais avec des dizaines d’observateurs parallèles par étage (GPT-3 : 96) et 30 à 130 étages.',
      body: () => (
        <>
          <p>
            Chaque morceau se demande : « quels morceaux précédents comptent pour moi ? » Il émet une{' '}
            <Term id="qkv">question (query)</Term>, la compare à l’étiquette (key) de chaque morceau précédent, et y mêle
            le contenu (value) de ceux qui correspondent le mieux.
          </p>
          <ol className="substeps">
            <li>
              D’abord, <Term id="norm">régler le volume des nombres</Term>.
            </li>
            <li>
              <Term id="position">Ajouter l’ordre des mots</Term> en faisant tourner la query et la key.
            </li>
            <li>
              Noter chaque paire, <Term id="causalMask">sans jamais regarder la suite</Term>.
            </li>
            <li>
              <Term id="softmax">Transformer les scores en parts</Term> dont la somme fait 100 %.
            </li>
            <li>
              Mélanger les contenus et <Term id="residual">les ajouter aux notes cumulées</Term>.
            </li>
          </ol>
        </>
      ),
      layerAria: 'Couche',
      headAria: 'Tête',
      looker: (n: number) => `Observateur ${n}`,
      headsTerm: 'observateurs parallèles',
      where: (word: string) =>
        `Où regarde « ${word} » · cliquez sur n’importe quel morceau pour changer celui qui regarde`,
      arcsAria: 'arcs d’attention',
      futureTitle: 'morceau futur : caché par le masque causal',
      insight: (from: string, p: string, to: string) => (
        <>
          « {from} » accorde <b>{p}</b> de son attention à « {to} ».
        </>
      ),
      noPeek: ' Les morceaux à droite sont cachés : interdit de regarder la suite.',
      fullTable: (floor: number, looker: number) =>
        `Voir le tableau complet : chaque morceau × chaque morceau (étage ${floor}, observateur ${looker})`,
      tableNote: () => (
        <>
          Lignes = qui regarde, colonnes = qui est regardé, nombres = % d’attention. Les cases hachurées sont le futur,
          bloqué par la règle <Term id="causalMask">interdit de regarder la suite</Term>.
        </>
      ),
      rawScores: (word: string) => (
        <>
          Voir les scores de correspondance bruts pour « {word} » (<Term id="qkv" tech={false}>query · key</Term>)
        </>
      ),
      afterSoftmax: (p: string) => `→ ${p} après softmax`,
    },
    ffn: {
      title: 'Réfléchir',
      real: 'cette étape contient environ les deux tiers de toutes les molettes. GPT-3 a 49 152 neurones par étage ; le nôtre en a 32.',
      body: (hidden: number) => (
        <>
          <p>
            Chaque morceau est maintenant traité seul par un petit réseau de {hidden}{' '}
            <Term id="neuron">détecteurs de motifs</Term>. Chacun s’allume quand il reconnaît un motif appris pendant
            l’entraînement, comme « on est dans une phrase sur un oiseau ».
          </p>
          <p>
            Les neurones allumés inscrivent leurs trouvailles dans les <Term id="residual">notes cumulées</Term>. Une{' '}
            <em>porte</em> décide quelle part de chaque neurone passe (c’est le « GLU » de SwiGLU).
          </p>
        </>
      ),
      showingLast: (word: string) =>
        `Affichage du dernier morceau, « ${word} », celui dont les notes prédisent le morceau suivant.`,
      neuronsLabel: (n: number) => `${n} neurones · taille = intensité d’activation de chacun`,
      neuronTitle: (i: number, value: string) => `neurone ${i} : ${value}`,
      before: 'notes avant',
      findings: '+ trouvailles',
      after: '= notes après',
    },
    layers: {
      title: 'Recommencer à chaque étage',
      real: 'GPT-3 empile 96 étages ; les grands modèles actuels en utilisent environ 60 à 130. Chaque étage a ses propres molettes.',
      body: (layers: number) => (
        <>
          <p>
            « Regarder en arrière » + « réfléchir » forment ensemble un <Term id="layer">étage de l’immeuble</Term>. Les
            modèles empilent des étages identiques ; chacun lit les notes laissées par l’étage du dessous et en ajoute. Le
            nôtre en a {layers}.
          </p>
          <p>
            Jetez un œil aux notes après chaque étape : si on forçait une devinette à cet endroit, quelle serait-elle ?
            Regardez la devinette s’affiner au fil de la montée.
          </p>
        </>
      ),
      rowStart: 'Départ : nombres de sens',
      rowAfterAttn: (floor: number) => `Étage ${floor} · après avoir regardé en arrière`,
      rowAfterFfn: (floor: number) => `Étage ${floor} · après avoir réfléchi`,
      label: (word: string) => (
        <>
          Les <Term id="residual">notes cumulées</Term> pour « {word} », étage par étage, avec la devinette qu’elles
          donneraient
        </>
      ),
      lensNote:
        'Cette astuce s’appelle la « logit lens » ; les chercheurs l’utilisent pour étudier ce que pensent les vrais modèles à mi-chemin.',
    },
    logits: {
      title: 'Noter chaque morceau suivant possible',
      real: 'pareil, mais pour chacun des 50 000 à 250 000 morceaux, à chaque étape.',
      body: (vocab: number) => (
        <>
          <p>
            Les notes finales passent par un dernier <Term id="norm">réglage du volume</Term>, puis sont comparées à une
            ligne apprise pour chacun des {vocab} morceaux du dictionnaire. Chaque comparaison donne un{' '}
            <Term id="logits">score brut</Term>.
          </p>
          <p>
            Plus élevé = « plus susceptible de venir ensuite ». Les scores peuvent être négatifs ; ce ne sont pas encore
            des pourcentages.
          </p>
        </>
      ),
      top: (vocab: number) => `Les 12 meilleurs des ${vocab} scores bruts`,
      more: (rest: number, lowest: string, score: string) => (
        <>
          …et {rest} autres morceaux aux scores plus bas. Le plus bas est « {lowest} », à{' '}
          <span className="num">{score}</span>.
        </>
      ),
    },
    softmax: {
      title: 'Transformer les scores en chances',
      real: 'identique. Les applis de discussion règlent en général le bouton de créativité entre 0,2 et 1.',
      body: () => (
        <>
          <p>
            <Term id="softmax">Scores → pourcentages</Term> rend chaque score positif et fait en sorte que leur somme soit
            exactement 100 %. Les plus grands scores obtiennent une part <em>beaucoup</em> plus grande.
          </p>
          <p>
            Le <Term id="temperature">bouton de créativité</Term> divise d’abord les scores. Faites-le glisser et regardez
            les chances se resserrer (bas) ou s’aplatir (haut).
          </p>
        </>
      ),
      total: (vocab: number, top10: string) => (
        <>
          Les {vocab} chances font au total <b>100 %</b>. Les 10 premières affichées ici en représentent{' '}
          <b className="num">{top10}</b>.
        </>
      ),
      knob: 'Bouton de créativité',
      low: '0 · toujours le favori',
      high: '2 · débridé',
    },
    sample: {
      title: 'Tourner la roue, choisir un morceau',
      real: 'le même tirage pondéré. C’est pour cela que poser deux fois la même question peut donner deux réponses différentes.',
      body: () => (
        <>
          <p>
            Chaque morceau obtient une part de la roue aussi grande que sa chance. Un tour de roue au hasard en choisit
            un : les morceaux probables gagnent souvent, les improbables parfois. C’est le{' '}
            <Term id="sampling">choix du morceau suivant</Term>.
          </p>
          <p>
            Deux présélections coupent d’abord la longue traîne : <Term id="topK">top-k</Term> garde les k favoris,{' '}
            <Term id="topP">top-p</Term> garde les favoris jusqu’à ce que leurs chances additionnées atteignent p. Mettez
            le bouton à 0 pour <Term id="greedy">toujours le favori</Term>.
          </p>
        </>
      ),
      wheelAria: 'roue de tirage',
      spin: 'Tourner',
      spinAgain: 'Tourner encore',
      picked: 'Choisi',
      chance: (p: string) => `${p} de chances`,
      spinPrompt: 'Tournez la roue (ou appuyez sur Case suivante) pour choisir.',
      topK: 'Taille de la présélection',
      topP: 'Présélection par chance cumulée',
      off: 'désactivé',
      greedy: 'Bouton à 0 : la roue n’a qu’une part. Même texte en entrée → même texte en sortie, à chaque fois.',
      slices: (visible: number, thin: number) =>
        `${visible} morceau${visible === 1 ? ' a' : 'x ont'} une part visible ; ${thin === 1 ? 'l’autre a une part trop fine pour être vue (mais pourrait quand même gagner)' : `les ${thin} autres ont des parts trop fines pour être vues (mais pourraient quand même gagner)`}.`,
    },
    append: {
      title: 'Ajouter le morceau et recommencer',
      real: 'une réponse de 500 mots représente environ 650 tours. Le KV cache explique pourquoi les mots défilent ensuite rapidement.',
      body: (context: number) => (
        <>
          <p>
            Le morceau choisi est collé au texte et le pion retourne à la case 2. Seul le nouveau morceau demande du
            travail : la <Term id="kvCache">mémoire du travail déjà fait</Term> conserve la key et la value de chaque
            morceau précédent.
          </p>
          <p>
            Le premier tour a lu tout le prompt d’un coup (<Term id="prefill">prefill</Term>) ; chaque tour suivant traite
            un seul morceau (decode). La partie se termine quand le modèle choisit un{' '}
            <Term id="stopToken">signal « fini »</Term> ou quand il n’a plus de place dans sa{' '}
            <Term id="context">mémoire à court terme</Term> ({context} morceaux ici).
          </p>
        </>
      ),
      added: 'Ajouté au texte',
      endInsight: 'C’est le signal « fini » : l’appli s’arrête et affiche la réponse.',
      nothing: 'Rien n’a encore été choisi : retournez à la case 9 et tournez la roue.',
      kvLabel: () => (
        <>
          Le <Term id="kvCache">KV cache</Term> après ce tour : une ligne par morceau, avec les keys (K) et values (V)
          sauvegardées pour chaque étage
        </>
      ),
      kvK: (floor: number) => `étage ${floor} K`,
      kvV: (floor: number) => `étage ${floor} V`,
      startLap: (n: number) => `Commencer le tour ${n}`,
    },
  },

  chat: {
    title: 'Comment sont conçus les assistants de discussion',
    lede: () => (
      <>
        ChatGPT, Claude, Gemini et Copilot sont des applications construites autour d’un LLM : le même genre de devineur
        de morceau suivant que vous avez rencontré sur le plateau. Deux ingrédients en font un assistant : la
        conversation est <b>mise en forme comme un seul long texte</b>, et le modèle reçoit un{' '}
        <b>entraînement supplémentaire</b> pour jouer le rôle de l’assistant. Voici chaque ingrédient, en direct.
      </>
    ),
    templateTitle: 'La conversation est en secret un seul long texte',
    templateIntro: () => (
      <>
        Les bulles, c’est pour les humains. Avant que le modèle ne voie quoi que ce soit, l’appli colle la conversation en
        un seul texte à l’aide d’un <Term id="chatTemplate">format de script</Term> avec des{' '}
        <Term id="specialToken">indications de mise en scène</Term>.
      </>
    ),
    versusTitle: 'Même cerveau, éducation différente',
    versusIntro: (chats: number) => (
      <>
        Les deux modèles ont le même plan. Le <Term id="baseModel">simple continuateur de texte</Term> n’a lu que des
        histoires. Le modèle de discussion a ensuite étudié {chats} exemples de conversations (
        <Term id="sft">apprendre à être un assistant</Term>). Les deux reçoivent exactement le texte ci-dessus. Changez la
        question ou les instructions et regardez les réponses changer.
      </>
    ),
    stagesTitle: 'Les trois étapes de l’entraînement',
    stagesIntro: 'Tout assistant de discussion moderne est entraîné en suivant à peu près ces trois étapes.',
    prefTitle: 'Apprenez-lui vos goûts : l’ajustement par préférences, en direct',
    prefIntro: () => (
      <>
        L’étape 3 en action. Le modèle montre deux réponses, vous choisissez celle que vous préférez, et le modèle est
        poussé vers elle avec <Term id="preference">DPO</Term>, une méthode utilisée sur de vrais modèles de discussion.
      </>
    ),
    extrasTitle: 'Ce que les grands assistants ajoutent par-dessus',
    extrasIntro:
      'Tout ce qui précède fonctionne de la même façon à grande échelle. Les assistants de pointe ajoutent quelques couches de plus, toutes construites à partir du même jeu du morceau suivant.',
    extras: {
      scale: {
        title: 'Beaucoup plus de tout',
        body: (stories: number) => (
          <>
            Des milliers de milliards de morceaux d’entraînement au lieu de {stories} phrases, beaucoup plus d’
            <Term id="layer">étages</Term>, et une <Term id="context">mémoire à court terme</Term> de centaines de
            milliers de morceaux, de sorte que des livres entiers tiennent dans une seule conversation.
          </>
        ),
      },
      moe: {
        title: 'Ne réveiller que les spécialistes utiles',
        body: () => (
          <>
            Beaucoup de modèles de pointe utilisent une <Term id="moe">équipe de spécialistes</Term> : un petit
            aiguilleur envoie chaque morceau vers quelques sous-réseaux seulement au lieu d’activer toutes les molettes,
            ce qui garde les modèles géants rapides.
          </>
        ),
      },
      reasoning: {
        title: 'Réfléchir avant de répondre',
        body: () => (
          <>
            Les modèles de « raisonnement » écrivent d’abord des notes de brouillon, puis la réponse. Ces notes sont des
            morceaux ordinaires, générés tour après tour ; elles donnent simplement au modèle plus de tours pour réfléchir.
          </>
        ),
      },
      tools: {
        title: 'Utiliser des outils',
        body: () => (
          <>
            Pour chercher sur le web ou exécuter du code, le modèle écrit une demande dans un format spécial au sein de sa
            réponse. L’appli l’exécute, recolle le résultat dans le texte, et le modèle reprend à partir de là.
          </>
        ),
      },
      media: {
        title: 'Images et son',
        body: () => (
          <>
            Les images et l’audio sont découpés en petits fragments, transformés eux aussi en{' '}
            <Term id="embedding">nombres de sens</Term>, et placés dans le même flux que les morceaux de texte.
          </>
        ),
      },
      safety: {
        title: 'Entraînement à la sécurité',
        body: () => (
          <>
            Davantage d’<Term id="preference">ajustement par préférences</Term> et des règles dans les{' '}
            <Term id="systemPrompt">instructions en coulisses</Term> apprennent au modèle à refuser les demandes
            dangereuses et à admettre ses incertitudes. Il ne fait pourtant que déplacer des chances, et c’est pourquoi des{' '}
            <Term id="hallucination">erreurs dites avec aplomb</Term> restent possibles.
          </>
        ),
      },
    },
    trainCta: 'Entraînez un modèle vous-même',
    sysLabel: () => (
      <>
        <Term id="systemPrompt">Instructions en coulisses</Term>, écrites par le créateur de l’appli
      </>
    ),
    sysAria: 'System prompt',
    yourQuestion: 'Votre question',
    animals: { cat: 'chat', dog: 'chien', bird: 'oiseau', fish: 'poisson' },
    whatYouSee: 'Ce que vous voyez',
    appInstructions: (system: string) => `Instructions de l’appli : « ${system} »`,
    typingAria: 'l’assistant est en train d’écrire',
    modelSees: (n: number) => `Ce que voit le modèle : ${n} morceau${n === 1 ? '' : 'x'}`,
    continueNote: () => (
      <>
        La seule tâche du modèle : prolonger ce texte. Tout ce qu’il écrit après <code>&lt;bot&gt;</code> devient la
        réponse, et l’appli s’arrête dès qu’il écrit <code>&lt;end&gt;</code>.
      </>
    ),
    replay: 'Rejouer',
    baseSub: 'pré-entraîné uniquement sur des histoires',
    chatSub: 'pré-entraîné, puis affiné sur des conversations',
    answered: () => (
      <>
        A répondu, puis a écrit <code>&lt;end&gt;</code>, donc l’appli s’est arrêtée.
      </>
    ),
    cutOff: (n: number) =>
      `Il n’a jamais appris le format de discussion, donc il prolonge le texte comme une histoire et ne dit jamais qu’il a fini. L’appli l’a coupé après ${n} morceau${n === 1 ? '' : 'x'}.`,
    stages: {
      preTerm: 'Tout lire',
      preBody:
        'Deviner encore et encore le morceau suivant d’un texte ordinaire. Le modèle apprend les mots, la grammaire et des faits.',
      preOurs: (n: number, example: string) => (
        <>
          <b>Le nôtre :</b> {n} phrases sur les animaux de compagnie, comme « {example} »
        </>
      ),
      preReal: () => (
        <>
          <b>Les vrais :</b> des milliers de milliards de morceaux de pages web, de livres et de code, pendant des semaines
          sur des milliers de GPU.
        </>
      ),
      sftTerm: 'Apprendre à être un assistant',
      sftBody: () => (
        <>
          Le même entraînement, mais sur des exemples de conversations, et{' '}
          <Term id="lossMask">seule la réponse est notée</Term> (en surbrillance) :
        </>
      ),
      sftData: (n: number) => (
        <>
          <b>Le nôtre :</b> {n} conversations. <b>Les vrais :</b> des centaines de milliers ou plus, dont beaucoup écrites
          ou vérifiées par des personnes.
        </>
      ),
      prefTerm: 'Apprendre ce que les gens préfèrent',
      prefBody: () => (
        <>
          Des personnes comparent deux réponses et choisissent la meilleure. Le modèle est poussé vers les gagnantes, en se
          mesurant à une <Term id="referenceModel">copie « avant » figée</Term> pour ne pas trop dériver.
        </>
      ),
      prefData: () => (
        <>
          <b>Le nôtre :</b> vos clics, juste en dessous. <b>Les vrais :</b> d’immenses quantités de comparaisons (RLHF, DPO
          et méthodes similaires).
        </>
      ),
    },
    pref: {
      question: 'Question',
      which:
        'Quelle réponse préférez-vous ? Essayez de choisir la « mauvaise » pour voir à quel point on peut orienter un modèle.',
      nudging: (step: number) => (
        <>
          Ajustement : étape <b className="num">{step}</b> sur 16. Chaque étape rend votre choix plus probable et l’autre
          moins probable, par rapport à la copie figée.
        </>
      ),
      undo: 'Annuler l’ajustement',
      chanceLabel: 'Chance que le modèle écrive exactement chaque réponse',
      aBefore: 'A avant',
      aNow: 'A maintenant',
      bBefore: 'B avant',
      bNow: 'B maintenant',
      askNow: 'Posez-lui la question maintenant et il répond :',
      realNote:
        'Dans les vrais modèles, l’ajustement par préférences s’appuie sur des milliers de comparaisons pour façonner le style, l’utilité et la sécurité — pas pour modifier des faits.',
    },
    hallucTitle: 'Pourquoi les LLM hallucinent, en direct',
    hallucIntro: () => (
      <>
        Posez au modèle une question sur un sujet qu’il n’a jamais vu à l’entraînement. Comme{' '}
        <Term id="softmax">softmax</Term> oblige toujours les chances à totaliser 100 %, le modèle n’a pas de bouton « je
        ne sais pas » : il choisit quand même les morceaux les mieux notés et écrit des{' '}
        <Term id="hallucination">erreurs dites avec aplomb</Term>.
      </>
    ),
    halluc: {
      pickLabel: 'Posez une question sur un animal absent de ses données',
      inputAria: 'Question inconnue',
      splitLabel: (n: number) => `Comment le tokenizer découpe votre question (${n} morceaux · jaune = éclaté en lettres)`,
      splitNote: 'Les mots absents des histoires d’animaux sont coupés en tout petits morceaux qu’il sait mal relier.',
      replyLabel: 'Ce que le vrai modèle de discussion répond quand même',
      probsLabel: 'Ses 5 vraies plus grandes chances pour le tout premier token de la réponse',
      whyNote: () => (
        <>
          Chaque tour doit choisir <em>un</em> morceau du dictionnaire. Une forte probabilité signifie « le plus plausible
          d’après mes motifs », jamais « fait vérifié ».
        </>
      ),
    },
    ctxTitle: 'La fenêtre de contexte : pourquoi un long chat « oublie »',
    ctxIntro: (max: number) => (
      <>
        Un modèle ne voit que sa <Term id="context">mémoire à court terme</Term> ({max} morceaux ici). Ajoutez des tours à
        cette conversation et regardez les premiers messages glisser hors du cadre à gauche : une fois sortis, le modèle ne
        peut littéralement plus les voir.
      </>
    ),
    ctxLab: {
      fewer: 'Moins de tours',
      addTurn: 'Ajouter un tour',
      count: (total: number, max: number, dropped: number) =>
        `${total} / ${max} tokens${dropped > 0 ? ` · ${dropped} sortis` : ' · tous visibles'}`,
      droppedTitle: 'hors de la fenêtre de contexte : invisible pour le modèle',
      overflowNote: (dropped: number) =>
        `Les ${dropped} premiers morceaux (barrés) sont sortis de la fenêtre de 32 tokens — y compris les instructions système et les premiers échanges.`,
      fitsNote: (max: number) => `Tout tient dans la fenêtre de ${max} tokens : le modèle voit tout l’historique.`,
      replyLabel: 'Réponse en direct du modèle (en ne voyant que les tuiles visibles) :',
    },
    ragTitle: 'Mémoire externe : chercher d’abord, puis répondre',
    ragIntro: () => (
      <>
        Pas besoin de réentraîner un modèle pour lui donner de nouvelles notes. Le <Term id="rag">RAG</Term> transforme
        votre requête en <Term id="embedding">nombres de sens</Term>, trouve la note la plus proche par similarité, la
        colle dans le prompt, et laisse le modèle continuer.
      </>
    ),
    ragLab: {
      queryLabel: 'Requête de recherche (encodée avec les vrais poids du modèle)',
      scoresLabel: 'Vraie similarité cosinus entre votre requête et chaque note',
      topMatch: 'meilleure note → collée dans le prompt',
      injectedLabel: 'Le prompt enrichi (bleu = note récupérée, jaune = suite en direct du modèle)',
      howNote: () => (
        <>
          Comme la bonne note est maintenant placée directement dans la <Term id="context">fenêtre de contexte</Term>,
          l’attention peut la lire aussitôt — sans changer un seul poids.
        </>
      ),
    },
    toolTitle: 'Appels d’outils : comment les agents IA agissent',
    toolIntro: () => (
      <>
        Un LLM ne peut pas exécuter de code ni chercher sur le web tout seul. À la place, l’
        <Term id="toolCalling">appel d’outils</Term> transforme l’action en texte : le modèle écrit une requête, l’appli
        l’exécute et colle le résultat dans le même flux, et le modèle poursuit sa réponse.
      </>
    ),
    toolLab: {
      scenarioAria: 'Scénario d’agent',
      scenarios: { pet: 'Chercher une fiche animal', calc: 'Utiliser une calculatrice' },
      nextStep: 'Étape suivante',
      steps: ['Question', 'Appel d’outil', 'Exécution', 'Réponse finale'],
      stepNotes: [
        () => <>L’utilisateur pose une question que le modèle ne devrait pas deviner de mémoire.</>,
        () => <>Au lieu de deviner, le modèle écrit un appel d’outil structuré — de simples tokens dans le flux.</>,
        () => <>L’appli repère <code>&lt;tool_call&gt;</code>, exécute le vrai outil et recolle le résultat.</>,
        () => <>La réponse est maintenant dans le contexte : le modèle la lit et formule une réponse fiable.</>,
      ],
      streamTokens: (n: number) => `${n} morceaux dans le flux aplati jusqu’ici`,
      note: 'Les agents répètent simplement cette boucle — appeler un outil, lire le résultat, décider la suite — jusqu’à finir la tâche.',
    },
  },

  train: {
    title: 'Labo d’entraînement : faire naître un modèle à partir de rien',
    lede: (params: string, stories: number) => (
      <>
        Partez de {params} <Term id="parameter">molettes</Term> aléatoires qui ne savent rien, montrez-leur {stories}{' '}
        phrases sur les animaux de compagnie encore et encore, et regardez-les devenir un modèle qui écrit. C’est un vrai{' '}
        <Term id="training">entraînement</Term>, en ce moment même dans votre navigateur.
      </>
    ),
    settings: 'Réglages',
    steps: 'Étapes d’entraînement',
    stepSize: 'Taille du pas',
    lrLow: 'minuscule : lent',
    lrHigh: 'énorme : chaotique',
    seed: 'Molettes de départ aléatoires (seed)',
    pause: 'Pause',
    resume: 'Reprendre',
    trainNew: 'En entraîner un nouveau',
    start: 'Lancer l’entraînement',
    stop: 'Arrêter',
    progressAria: 'progression de l’entraînement',
    step: (step: number, total: number) => `étape ${step} / ${total}`,
    done: () => (
      <>
        Terminé ! Votre modèle est maintenant disponible sur le plateau sous le nom <b>« Votre modèle »</b>.
      </>
    ),
    playCta: 'Jouer avec votre modèle',
    cycle: (params: string) => (
      <>
        <li>
          <b>Prendre une poignée</b> de 8 extraits des phrases (<Term id="batch">série d’exercices</Term>).
        </li>
        <li>
          <b>Deviner</b> chaque morceau suivant, exactement comme sur le plateau.
        </li>
        <li>
          <b>Noter l’erreur</b> de chaque devinette (<Term id="loss">loss</Term>).
        </li>
        <li>
          <b>Faire remonter la faute</b> à travers chaque étape pour savoir dans quel sens tourner chaque molette (
          <Term id="backprop">rétropropagation</Term>).
        </li>
        <li>
          <b>Ajuster un peu les {params} molettes</b> (<Term id="optimizer">AdamW</Term>). Recommencer.
        </li>
      </>
    ),
    chartTitle: () => (
      <>
        L’<Term id="loss">erreur</Term> qui diminue
      </>
    ),
    legend: () => (
      <>
        <i style={{ background: 'var(--read)' }} /> votre modèle <i style={{ background: 'var(--board-line)' }} /> le
        modèle de base fourni
      </>
    ),
    chartY: 'loss',
    chartX: 'étapes d’entraînement →',
    blind: (vocab: number, value: string) =>
      `Deviner à l’aveugle parmi ${vocab} morceaux donnerait un score d’environ ${value} ; des molettes aléatoires commencent encore plus mal. Le score n’atteint jamais 0, car beaucoup de phrases ont réellement plusieurs mots suivants possibles.`,
    watchTitle: 'Regardez-le apprendre : ses meilleures devinettes en ce moment',
    watchEmpty: 'Appuyez sur « Lancer l’entraînement ». Avant la première étape, les devinettes ne sont que du bruit aléatoire.',
    mapTitle: () => (
      <>
        La <Term id="embedding">carte du sens</Term> qui s’organise toute seule
      </>
    ),
    mapLegend: () => (
      <>
        <span className="key-dot g-a" /> animaux <span className="key-dot g-f" /> nourriture{' '}
        <span className="key-dot g-v" /> actions <span className="key-dot g-p" /> lieux. Les mots semblables se
        rapprochent au fil de l’entraînement, alors que personne n’a dit au modèle qu’ils se ressemblaient.
      </>
    ),
    mapEmpty: 'La carte apparaît au début de l’entraînement.',
    mapAria: 'carte des embeddings',
    lrTitle: () => (
      <>
        Le <Term id="learningRate">calendrier de la taille du pas</Term>
      </>
    ),
    lrX: 'étapes →',
    lrNote: (grad: string) => (
      <>
        Les vrais entraînements de LLM font la même chose : de petits pas pour s’échauffer, de grands pas, puis des pas de
        plus en plus petits pour se stabiliser. Taille du gradient en ce moment : <span className="num">{grad}</span>.
      </>
    ),
  },

  inside: {
    title: 'Dans la boîte : chaque molette, une par une',
    lede: (total: string) => (
      <>
        Voici le modèle tout entier. {total} nombres, rien d’autre : pas de listes de mots, pas de règles, pas de base de
        données. Chaque case ci-dessous est un <Term id="parameter">nombre appris</Term> ; le magenta est positif, le
        bleu-vert négatif. Tout ce que le modèle « sait » se trouve dans ces motifs.
      </>
    ),
    modelAria: 'Modèle',
    whereTitle: 'Où vivent les molettes',
    stackAria: 'part des paramètres par partie',
    groups: {
      emb: 'Nombres de sens',
      attn: 'Regarder en arrière',
      ffn: 'Réflexion',
      norm: 'Régulateurs',
      head: 'Noteur',
    },
    legendNote:
      'Dans un petit modèle, les tables du dictionnaire (nombres de sens et noteur) occupent une grande part. Dans les grands modèles, c’est l’inverse : les parties réflexion et regard en arrière contiennent l’immense majorité des molettes.',
    quantTitle: 'Réduire le modèle : la quantification, en direct',
    quantIntro: () => (
      <>
        Essayez d’<Term id="quantization">arrondir les molettes</Term> sur moins de bits. Chaque grille ci-dessous se met à
        jour en direct : observez les nuances lisses devenir des bandes grossières tandis que la prédiction tient bon…
        jusqu’à 2 bits.
      </>
    ),
    quantAria: 'Précision des poids',
    quantBits: (b: number) => (b === 32 ? '32 bits (plein)' : `${b} bits`),
    quantMemLabel: 'Mémoire pour tous les poids',
    quant70b: (gb: string) => `À l’échelle 70B : ~${gb} Go`,
    quantTestLabel: (prompt: string) => `Test en direct : « ${prompt} … » (attendu : bone)`,
    quantOk: 'Prédit toujours le bon mot — modèle plus petit, même réponse.',
    quantBroken: 'Trop grossier : l’arrondi a détruit les motifs subtils et cassé la prédiction.',
    sectionIn: 'En entrée : le dictionnaire des nombres de sens',
    sectionFloor: (floor: number) => `Étage ${floor} : regarder en arrière, puis réfléchir`,
    sectionOut: 'En sortie : régulateur final et noteur',
    tensors: {
      tok_emb: 'Nombres de sens : une colonne par morceau',
      attn_norm: 'Régulateur avant de regarder en arrière',
      wq: 'Fabrique de questions',
      wk: 'Fabrique d’étiquettes',
      wv: 'Fabrique de contenus',
      wo: 'Mélangeur après le regard en arrière',
      ffn_norm: 'Régulateur avant la réflexion',
      w_gate: 'Portes des neurones',
      w_up: 'Entrées des neurones',
      w_down: 'Sorties des neurones',
      final_norm: 'Régulateur final',
      lm_head: 'Noteur : une colonne par morceau',
    },
    sideways: ' · affiché couché',
    hover: (row: number, col: number, piece: string | null, value: string) =>
      `ligne ${row}, colonne ${col}${piece !== null ? ` · morceau « ${piece} »` : ''} : ${value}`,
    tensorAria: (plain: string, rows: number, cols: number) => `${plain} : ${rows} × ${cols} nombres`,
    hoverHint: 'Survolez la grille pour lire une molette.',
  },

  glossaryPage: {
    title: 'Glossaire',
    lede: 'Chaque mot utilisé dans cette appli, d’abord en langage courant, avec à côté le terme qu’emploient les ingénieurs. Vous retrouverez exactement ces termes dans les articles sur GPT, Claude, Gemini ou Llama.',
    find: 'Chercher un mot',
    placeholder: 'par ex. attention, token, temperature',
    none: (q: string) => `Aucun mot ne correspond à « ${q} ». Essayez une recherche plus courte.`,
  },

  viz: {
    listOf: (n: number) => `liste de ${n} nombres`,
    futureCell: 'caché : token futur',
  },

  store: {
    base: 'Modèle de base (pré-entraîné sur des histoires)',
    chat: 'Modèle de discussion (affiné pour répondre)',
    yours: 'Votre modèle (entraîné dans cet onglet)',
  },

  codePage: {
    navTitle: 'Sous le capot : le code',
    back: 'Retour aux bases',
    title: 'Le vrai LLM qui tourne dans votre navigateur',
    lede: (params: string) => (
      <>
        Chaque nombre de cette appli est calculé en direct par un vrai{' '}
        <Term id="transformer">transformer décodeur</Term> de style Llama à {params} paramètres, écrit de zéro en
        TypeScript — sans serveur, sans clé API, sans bibliothèque d’IA. Voici son architecture et son code source réel.
      </>
    ),
    archTitle: 'L’architecture en un coup d’œil',
    archIntro: () => (
      <>
        Le même pipeline que GPT, Claude, Gemini et Llama, simplement rétréci pour que chaque matrice tienne à l’écran :
      </>
    ),
    steps: {
      tok: {
        title: '1. Tokenizer BPE',
        desc: (v: number, ctx: number) => `Découpe le texte en ${v} morceaux appris (max ${ctx} en contexte).`,
      },
      emb: {
        title: '2. Embeddings de tokens',
        desc: (d: number) => `Cherche un vecteur de ${d} nombres de sens pour chaque identifiant.`,
      },
      attn: {
        title: (l: number) => `3. Attention (×${l} couches)`,
        desc: (h: number, hd: number) => `RMSNorm, RoPE sur Q/K, ${h} têtes causales (dim ${hd}), cache KV + résiduel.`,
      },
      ffn: {
        title: '4. Feed-Forward SwiGLU',
        desc: (d: number, h: number) => `RMSNorm, MLP à porte (${d} → ${h} → ${d}) + résiduel.`,
      },
      out: {
        title: '5. Tête LM & échantillonnage',
        desc: (v: number) => `RMSNorm finale, note les ${v} morceaux, softmax + choix top-k/top-p.`,
      },
    },
    specParams: 'Paramètres',
    specVocab: 'Vocabulaire',
    specLayers: 'Couches × têtes',
    specDim: 'Dim modèle / FFN',
    specCtx: 'Fenêtre de contexte',
    sourceTitle: 'Lire le code TypeScript réel',
    openGithub: 'Ouvrir sur GitHub',
    filesAria: 'Fichiers source du modèle',
    files: {
      model: 'La passe avant du transformer, le cache KV, l’initialisation et la sérialisation des poids.',
      tokenizer: 'Tokenizer BPE appris sur le corpus jouet, avec les tokens spéciaux.',
      autograd: 'Moteur de différentiation automatique écrit à la main (Tensor + rétropropagation).',
      generate: 'Inférence : prefill, décodage avec cache KV, température, top-k et top-p.',
      training: 'Optimiseur AdamW, calendrier cosinus, pré-entraînement, SFT masqué et DPO.',
      labs: 'Quantification symétrique par tenseur (32/8/4/2 bits) et similarité cosinus pour le RAG.',
    },
  },

  glossary,
}
