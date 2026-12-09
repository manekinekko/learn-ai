// French dictionary. Mirrors en.tsx exactly (same keys, same function signatures).
// Model data (prompts, tokens, story words, system prompts) and glossary `tech` names stay English.
import { MathLink, Term } from '../components/Term'
import type { Term as GlossaryEntry, TermId } from '../glossary'
import type { MathCtx } from '../mathFns'
import type { Messages } from './en'

const glossary: Record<TermId, GlossaryEntry> = {
  llm: {
    plain: 'Programme qui prédit du texte',
    tech: 'LLM (Large Language Model)',
    short: 'Un programme qui a appris, à partir d’énormes quantités de texte, à deviner quel morceau de texte vient ensuite. C’est en répétant cette devinette qu’il écrit.',
    analogy: 'Les suggestions de mot suivant du clavier de votre téléphone, en énormément plus grand.',
    real: 'GPT, Claude, Gemini et Llama sont tous des LLM. Les modèles ouverts comme Llama publient une version bien plus grande de la recette transformer montrée ici ; GPT, Claude et Gemini ne dévoilent pas tous leurs détails.',
  },
  transformer: {
    plain: 'Le plan du modèle',
    tech: 'Transformer (decoder-only)',
    short: 'L’architecture derrière la plupart des LLM connus : les tokens deviennent des nombres, traversent une pile de blocs de même conception (attention + feed-forward) et ressortent sous forme de scores pour le token suivant.',
    real: 'Présentée en 2017 dans l’article « Attention Is All You Need ». « Decoder-only » signifie que chaque token ne peut regarder que les tokens précédents. L’entraînement et la lecture du prompt traitent quand même de nombreux tokens en parallèle ; l’écriture ajoute un token à la fois.',
  },
  token: {
    plain: 'Morceau de texte',
    tech: 'Token',
    short: 'L’unité qu’un LLM lit et écrit. Souvent un mot entier, parfois un bout de mot ou un signe de ponctuation.',
    analogy: 'Comme des briques LEGO de texte : les mots courants font une seule brique, les mots rares sont assemblés à partir de plusieurs.',
    real: 'Avec les tokenizers d’OpenAI, un token vaut en moyenne environ ¾ d’un mot anglais. Cela varie selon les langues et les tokenizers.',
  },
  tokenizer: {
    plain: 'Découpeur de texte',
    tech: 'Tokenizer',
    short: 'L’étape qui découpe votre texte en tokens et remplace chacun par son numéro (ID). Le modèle ne reçoit que ces numéros, pas des lettres. Un ID n’est qu’une étiquette, pas un sens.',
  },
  bpe: {
    plain: 'Méthode « coller les paires fréquentes »',
    tech: 'BPE (Byte-Pair Encoding)',
    short: 'La façon dont le découpeur apprend ses morceaux : partir des caractères seuls, puis coller encore et encore la paire qui apparaît le plus souvent dans le texte d’entraînement.',
    real: 'Les modèles GPT et Llama 3 utilisent un BPE au niveau des octets, qui part des octets pour pouvoir encoder n’importe quel texte (emoji, code, chinois). D’autres, comme Gemma, utilisent SentencePiece. Le nôtre est aussi un BPE, mais il part des lettres plutôt que des octets : il supprime donc simplement les caractères qu’il ne connaît pas.',
  },
  vocabulary: {
    plain: 'Dictionnaire des morceaux',
    tech: 'Vocabulary',
    short: 'La liste fixe de tous les tokens que connaît le modèle. Chacun a un numéro.',
    real: 'Le nôtre compte 136 tokens. GPT-2 (2019) : 50 257. Qwen3 (2025) : 151 669. DeepSeek-V4 (2026) : 129 280.',
  },
  specialToken: {
    plain: 'Indications de mise en scène',
    tech: 'Special tokens',
    short: 'Des tokens réservés qui ne sont pas des mots, comme « un nouvel interlocuteur commence ici » ou « stop ». Ils donnent au texte une structure que le modèle peut apprendre.',
    real: 'Exemples réels : <|im_start|> (Qwen), <start_of_turn> (Gemma), <|eot_id|> (Llama 3). Les nôtres sont <sys>, <user>, <bot> et <end>.',
  },
  embedding: {
    plain: 'Nombres de sens',
    tech: 'Embedding',
    short: 'Une liste de nombres appris, stockée pour chaque token. Les tokens employés de façon semblable tendent à finir avec des nombres semblables : « cat » (chat) se retrouve souvent près de « dog » (chien). Les couches suivantes y mêlent le contexte, si bien qu’un même mot peut porter des nombres différents selon la phrase.',
    analogy: 'Comme des coordonnées sur une carte de l’usage des mots : proche veut souvent dire semblable. Ce n’est qu’une analogie : il y a bien plus de 2 directions.',
    real: 'Le nôtre utilise 16 nombres par token ; DeepSeek-V4-Pro (2026) en utilise 7 168.',
  },
  vector: {
    plain: 'Liste de nombres',
    tech: 'Vector',
    short: 'Simplement une liste ordonnée de nombres. Chaque token traverse le modèle sous la forme d’une de ces listes.',
  },
  parameter: {
    plain: 'Nombres appris (molettes)',
    tech: 'Parameters / weights',
    short: 'Les nombres à l’intérieur du modèle que l’entraînement ajuste. Tout ce que le modèle a appris pendant l’entraînement y est stocké. Pour fonctionner, il lui faut aussi son code et son tokenizer, et un prompt peut apporter des informations nouvelles sans les modifier.',
    analogy: 'Des milliers de minuscules molettes. L’entraînement tourne chaque molette un petit peu à la fois, jusqu’à ce que les devinettes soient bonnes.',
    real: 'Le nôtre en a 9 552. GPT-3 (2020) en avait 175 milliards. DeepSeek-V4-Pro (2026), l’un des plus grands modèles ouverts, en a 1 600 milliards, dont 49 milliards servent pour chaque token. La plupart des laboratoires de pointe ne publient pas leurs tailles.',
  },
  position: {
    plain: 'Signal d’ordre des mots',
    tech: 'Positional encoding (RoPE)',
    short: 'L’attention seule ne sait pas distinguer « le chien mord l’homme » de « l’homme mord le chien », donc les modèles ajoutent un signal de position. RoPE, la méthode utilisée ici, fait tourner les nombres de question et d’étiquette (query et key) de chaque token d’un angle qui dépend de sa position. D’autres modèles utilisent d’autres méthodes.',
    analogy: 'Comme les aiguilles d’une horloge : chaque position fait tourner l’aiguille un peu plus.',
    real: 'RoPE (Rotary Position Embedding) est utilisé par Llama, Gemma, Mistral, Qwen et bien d’autres.',
  },
  attention: {
    plain: 'Regarder les mots précédents',
    tech: 'Self-attention',
    short: 'Chaque token pondère lui-même et les tokens précédents selon leur pertinence apparente, et y puise leurs informations. C’est ainsi que « ate the … » (a mangé le …) peut tenir compte du fait que c’était l’oiseau qui mangeait.',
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
    real: 'Le nôtre : 2 têtes par couche. DeepSeek-V4-Pro (2026) : 128 têtes par couche. Beaucoup de modèles récents font partager les keys et values entre plusieurs têtes pour économiser de la mémoire (grouped-query attention).',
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
    short: 'Après avoir regardé autour de lui, chaque token passe seul dans un petit réseau de « neurones ». Les recherches suggèrent qu’une bonne partie du savoir appris est stockée ici.',
    real: 'SwiGLU (une version avec porte) est utilisé par Llama, Mistral, Qwen3 et DeepSeek-V4 ; Gemma utilise son proche cousin GeGLU. Dans les grands modèles denses, cette partie contient en général environ les deux tiers des paramètres de chaque couche.',
  },
  moe: {
    plain: 'Équipe de spécialistes',
    tech: 'Mixture of Experts (MoE)',
    short: 'Au lieu d’une seule grande étape de réflexion, chaque couche garde plusieurs sous-réseaux « experts » et un aiguilleur qui fait passer chaque token par quelques-uns seulement. L’attention et les autres parties partagées tournent toujours pour chaque token.',
    analogy: 'Un hôpital avec de nombreux services : chaque patient n’en visite que deux ou trois. Contrairement aux vrais médecins, les experts n’ont généralement pas de spécialités nettes et compréhensibles par un humain.',
    real: 'Utilisé par des modèles comme Mixtral, Qwen3 (235 milliards au total, 22 milliards utilisés par token) et DeepSeek-V4-Pro (1 600 milliards au total, 49 milliards utilisés par token), pour contenir beaucoup de paramètres tout en faisant moins de calcul par token.',
  },
  neuron: {
    plain: 'Détecteur de motifs',
    tech: 'Neuron / activation',
    short: 'Un nombre dans la couche feed-forward. Il devient grand quand l’entrée correspond à quelque chose auquel il a appris à réagir. En pratique, beaucoup de neurones réagissent à un mélange de motifs.',
  },
  layer: {
    plain: 'Étage de l’immeuble',
    tech: 'Layer / transformer block',
    short: 'Une étape d’attention suivie d’une étape feed-forward. Les modèles empilent de nombreuses couches de même conception, mais chacune a ses propres molettes et affine le résultat de la précédente.',
    real: 'Le nôtre : 2 couches. GPT-3 (2020) : 96. Qwen3-235B (2025) : 94. DeepSeek-V4-Pro (2026) : 61.',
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
    plain: 'Bouton de hasard',
    tech: 'Temperature',
    short: 'Divise les scores avant le softmax. Bas = chances plus tranchées, le premier choix gagne plus souvent (prévisible). Haut = chances plus aplaties, les morceaux improbables sont choisis plus souvent (plus varié, plus de choix bizarres). Cela ne rend pas les réponses plus ou moins vraies.',
  },
  topK: {
    plain: 'Taille de la présélection',
    tech: 'Top-k sampling',
    short: 'Seuls les k tokens les plus probables sont autorisés ; les autres reçoivent 0 % et les survivants sont remis à l’échelle pour totaliser 100 %.',
  },
  topP: {
    plain: 'Présélection par chance cumulée',
    tech: 'Top-p (nucleus) sampling',
    short: 'Garder les tokens les plus probables jusqu’à ce que leurs chances additionnées atteignent p (par ex. 90 %), écarter la longue traîne des tokens improbables, et remettre le reste à l’échelle pour totaliser 100 %.',
  },
  sampling: {
    plain: 'Choisir le morceau suivant',
    tech: 'Sampling / decoding',
    short: 'Le décodage, c’est choisir le token suivant à partir des chances. L’échantillonnage le fait comme en faisant tourner une roue où les tokens les plus probables ont les plus grandes parts : c’est pour cela qu’une même question peut obtenir des réponses différentes. Le décodage glouton (greedy) est une autre façon de faire.',
  },
  greedy: {
    plain: 'Toujours le favori',
    tech: 'Greedy decoding (temperature 0)',
    short: 'Ne pas faire tourner la roue et prendre toujours le token le plus probable. Reproductible pour les mêmes scores (comme dans cette appli), mais le texte peut sembler terne ou tourner en boucle. Sur de gros serveurs, le résultat peut quand même varier légèrement à cause de minuscules écarts de calcul numérique.',
  },
  autoregressive: {
    plain: 'Un morceau à la fois, en boucle',
    tech: 'Autoregressive generation',
    short: 'Le token choisi est ajouté au texte et redonné au modèle pour choisir le suivant. Une réponse de 100 tokens, c’est 100 tours.',
  },
  kvCache: {
    plain: 'Mémoire du travail déjà fait',
    tech: 'KV cache',
    short: 'Tant que le texte précédent et les poids ne changent pas, les keys et values des tokens précédents ne changent pas non plus : on les garde et on les réutilise. Chaque nouveau tour ne calcule que le token le plus récent, qui regarde quand même les valeurs gardées.',
    real: 'Largement utilisé par les systèmes qui servent des LLM : il évite de recalculer tout le texte à chaque étape.',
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
    real: 'Le nôtre : 32 tokens. Qwen3 (2025) : 128 000. DeepSeek-V4 (2026) : environ 1 000 000.',
  },
  stopToken: {
    plain: 'Signal « j’ai fini »',
    tech: 'End-of-sequence / stop token',
    short: 'Un token spécial que le modèle apprend à produire quand la réponse est complète. L’appli s’arrête quand il apparaît, ou plus tôt si elle atteint une limite de longueur.',
  },
  inference: {
    plain: 'Utiliser le modèle',
    tech: 'Inference',
    short: 'Faire tourner un modèle entraîné pour obtenir des réponses. Les nombres sont figés ; rien n’est appris.',
  },
  training: {
    plain: 'Apprendre à partir d’exemples',
    tech: 'Training',
    short: 'Montrer du texte au modèle, le laisser deviner chaque token suivant, mesurer à quel point il s’est trompé, et pousser les paramètres pour qu’il se trompe un peu moins. Recommencer de très nombreuses fois.',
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
    short: 'La règle qui transforme les gradients en ajustements. AdamW garde des moyennes glissantes des gradients passés de chaque molette et de leurs carrés, pour que chaque molette ait sa propre taille de pas, régulière, et il réduit doucement les poids trop grands (weight decay).',
    real: 'AdamW est l’optimiseur le plus utilisé pour entraîner les LLM.',
  },
  learningRate: {
    plain: 'Taille du pas',
    tech: 'Learning rate (+ schedule)',
    short: 'La taille de chaque ajustement. Beaucoup d’entraînements « s’échauffent » en l’augmentant pendant les premières étapes, puis la réduisent progressivement, souvent selon une courbe en cosinus.',
  },
  batch: {
    plain: 'Série d’exercices',
    tech: 'Batch / training step',
    short: 'Un batch est une poignée d’extraits de texte notés ensemble. Une étape d’entraînement = une mise à jour des molettes à partir d’un batch.',
  },
  pretraining: {
    plain: 'Tout lire',
    tech: 'Pre-training',
    short: 'En général la première étape : prédire le token suivant sur une énorme masse de texte ordinaire. Le modèle assimile les régularités de la langue et beaucoup de faits (pas toujours correctement), mais pas à se comporter en assistant.',
    real: 'Par exemple, DeepSeek-V4-Pro (2026) a été pré-entraîné sur 33 000 milliards de tokens.',
  },
  baseModel: {
    plain: 'Simple continuateur de texte',
    tech: 'Base (pre-trained) model',
    short: 'Le modèle après le pré-entraînement. Il prolonge du texte dans le style de ses données d’entraînement, mais n’a pas été spécialement entraîné à répondre aux questions.',
  },
  sft: {
    plain: 'Apprendre à être un assistant',
    tech: 'Instruction tuning / SFT (supervised fine-tuning)',
    short: 'En général l’étape suivante : continuer à entraîner le modèle de base sur des exemples de conversations pour qu’il apprenne le format de discussion et à répondre de façon utile.',
  },
  lossMask: {
    plain: 'Ne noter que la réponse',
    tech: 'Loss masking',
    short: 'Dans de nombreuses recettes d’entraînement aux conversations, dont celle de cette appli, seule la réponse de l’assistant est notée ; la question de l’utilisateur sert de contexte, pas de modèle à imiter.',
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
    short: 'Souvent l’étape suivante : on montre deux réponses, une personne (ou parfois un juge IA) choisit la meilleure, et le modèle est poussé à rendre le type de réponse choisi plus probable et le type rejeté moins probable.',
    real: 'Le RLHF classique (Reinforcement Learning from Human Feedback) entraîne d’abord un modèle de récompense, puis utilise l’apprentissage par renforcement ; InstructGPT l’a utilisé. DPO (Direct Preference Optimization) apprend directement à partir des paires, sans cette boucle supplémentaire ; Llama 3 l’a utilisé.',
  },
  referenceModel: {
    plain: 'Copie « avant » figée',
    tech: 'Reference model',
    short: 'Une copie du modèle avant l’ajustement par préférences. Les changements sont mesurés par rapport à elle, ce qui décourage le modèle de trop s’éloigner (sans garantir que les changements restent petits).',
  },
  hallucination: {
    plain: 'Erreurs dites avec aplomb',
    tech: 'Hallucination',
    short: 'Le modèle est entraîné à produire des suites probables, pas à vérifier des faits ; il peut donc affirmer avec aisance des choses sans fondement. Les modèles peuvent apprendre à dire « je ne sais pas », mais pas de façon fiable. Plausible ne veut pas dire vrai.',
  },
  quantization: {
    plain: 'Arrondir les molettes pour gagner de la mémoire',
    tech: 'Quantization (FP32 → INT8 / INT4)',
    short: 'Stocker les paramètres avec moins de bits (moins de précision). Par rapport à 32 bits, des poids en 8 bits sont environ 4× plus petits et en 4 bits environ 8× (plus un petit surplus pour les facteurs d’échelle), si bien qu’un grand modèle tient sur du matériel plus petit. La perte de qualité dépend du modèle et de la méthode.',
    analogy: 'Enregistrer une photo en JPEG compressé plutôt qu’en fichier brut géant : souvent difficile de voir la différence, un fichier bien plus léger, mais si l’on compresse trop, des blocs apparaissent.',
    real: 'Des versions 8 bits et 4 bits de nombreux modèles ouverts tournent sur des ordinateurs portables et des GPU de bureau. Descendre à 2 bits dégrade souvent nettement la qualité sans techniques spéciales.',
  },
  rag: {
    plain: 'Chercher d’abord, puis répondre',
    tech: 'RAG (Retrieval-Augmented Generation)',
    short: 'Chercher dans des notes externes (par mots-clés, par similarité d’embeddings, ou les deux), coller les meilleurs passages dans le prompt, et laisser le modèle répondre avec ce contexte frais.',
    analogy: 'Un examen à livre ouvert : au lieu de tout retenir par cœur, on ouvre la bonne page avant de répondre.',
    real: 'Largement utilisé en recherche d’entreprise, support client et assistants de code pour exploiter des données privées ou récentes sans réentraîner le modèle. Cela peut encore échouer si la recherche trouve la mauvaise note ou si le modèle l’ignore.',
  },
  toolCalling: {
    plain: 'Laisser le modèle utiliser des outils',
    tech: 'Tool calling / AI agents',
    short: 'Le modèle produit une demande structurée (un nom d’outil plus des arguments, souvent en JSON). L’appli, ou les serveurs du fournisseur, exécute l’outil et renvoie le résultat, et le modèle continue.',
    analogy: 'Un collègue brillant sans clavier : il écrit « calcule 17 × 24 », vous collez « 408 », et il termine le message.',
    real: 'Les agents de code et de navigation web répètent cette boucle — réfléchir, appeler un outil, lire le résultat, recommencer — jusqu’à ce que la tâche soit terminée ou qu’une limite les arrête.',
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
    brandAria: 'Learn AI, accueil',
    brandName: 'Learn AI',
    chaptersAria: 'Chapitres',
    chapters: {
      basics: { label: 'Les bases', hint: 'commencez ici' },
      play: { label: 'Le plateau', hint: 'un tour par token' },
      chat: { label: 'Modèles de discussion', hint: 'comme ChatGPT, Claude' },
      train: { label: 'Labo d’entraînement', hint: 'entraînez-le vous-même' },
      inside: { label: 'Dans la boîte', hint: 'chaque molette' },
      math: { label: 'Labo maths', hint: 'les fonctions en main' },
      glossary: { label: 'Glossaire', hint: 'tous les mots' },
    },
    docTitle: (chapter: string) => `${chapter} · Learn AI`,
    langAria: 'Langue',
    footPitch: (params: string) => <>Un vrai modèle de langage de {params} paramètres, qui tourne dans votre navigateur. Construit comme des modèles ouverts tels que Llama, en minuscule : DeepSeek-V4-Pro, l’un des plus grands modèles ouverts de 2026, a environ 170 millions de fois plus de paramètres.</>,
    footCode: 'Ce qui est en direct, ce qui ne l’est pas, et nos sources',
    footChapters: 'Chapitres',
    footProject: 'Projet',
    footIssue: 'Signaler une erreur',
    footLicense: 'Licence MIT',
    footBuild: 'Build',
    fix: {
      label: 'Proposer une correction',
      title: 'Une erreur ? Modifiez le texte de cette page sur GitHub : il s’ouvre dans votre propre copie du projet (un fork), et vous pouvez proposer la modification via une pull request.',
    },
    footMeta: () => (
      <>
        Réalisé par{' '}
        <a href="https://wassim.dev" target="_blank" rel="noopener noreferrer">
          Wassim Chegham
        </a>
      </>
    ),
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
        ChatGPT, Claude, Gemini et Copilot sont des applis construites sur des{' '}
        <Term id="llm">programmes qui prédisent du texte</Term>. Retirez la fenêtre de discussion et il reste un talent
        central : à partir d’un texte, deviner ce qui vient ensuite.
        <span className="lede-cta">
          Essayez. <a href="#code">C’est un vrai modèle, qui tourne dans votre navigateur</a>.
        </span>
      </>
    ),
    dialsTitle: 'Un tout petit modèle de langage : trois molettes',
    dialsIntro: () => (
      <>
        Avant la grande machine, construisons-en une très simple. Elle a exactement trois{' '}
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
    rulesIntro:
      'Ces cinq idées décrivent le modèle de cette appli, et le cœur de la façon dont écrivent les LLM de texte comme GPT, Claude ou Gemini. Les grands systèmes ajoutent beaucoup d’autres choses autour.',
    rules: [
      {
        title: 'Le texte devient des nombres',
        body: () => (
          <>
            Le texte est découpé en <Term id="token">morceaux de texte</Term>, et chaque morceau est remplacé par une liste
            de <Term id="embedding">nombres de sens</Term>. Le modèle ne reçoit que des nombres, jamais de lettres.
          </>
        ),
      },
      {
        title: 'Le modèle est un grand calcul plein de molettes',
        body: () => (
          <>
            Multiplier, additionner, comparer, recommencer : des <Term id="layer">étages</Term> où l’on{' '}
            <Term id="attention">regarde en arrière</Term> et où l’on <Term id="ffn">réfléchit</Term>, chaque étape
            utilisant des molettes apprises. Son comportement vient de ces molettes, pas de règles écrites à la main ni
            d’une base de données de faits.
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
            <Term id="autoregressive">un morceau à la fois</Term>, jusqu’à un <Term id="stopToken">signal « fini »</Term>{' '}
            ou une limite de longueur.
          </>
        ),
      },
      {
        title: 'Apprendre, c’est ajuster les molettes, encore et encore',
        body: () => (
          <>
            L’<Term id="training">entraînement</Term> montre au modèle du vrai texte, mesure à quel point chaque devinette
            était <Term id="loss">fausse</Term>, et ajuste les molettes pour qu’il se trompe un peu moins. Utiliser le modèle
            ensuite (<Term id="inference">inférence</Term>) ne change pas les molettes.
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
        c’est ainsi qu’écrivent les LLM de texte. Le <b>·</b> signifie « début d’un nouveau mot ».
      </>
    ),
    dialsExamples: () => (
      <>
        Les exemples d’<Term id="training" tech={false}>entraînement</Term> : 7 phrases
      </>
    ),
    dialsPerfect:
      'Le mieux que ce modèle puisse faire : donner à « sat » 4 chances sur 7, à « ate » 2 sur 7 et à « ran » 1 sur 7, les mêmes proportions que dans les exemples.',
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
      'Voilà toute l’idée de l’entraînement. L’entraînement d’un vrai LLM suit le même principe, avec des milliards de molettes et des milliers de milliards de morceaux d’exemple.',
    scaleLabel: 'Nombre de molettes (paramètres). Chaque ligne de la grille vaut 10× plus que la précédente.',
    scaleThree: 'Modèle à trois molettes',
    scaleOurs: 'Notre petit LLM',
    scaleOutro: () => (
      <>
        GPT-4 et ses successeurs, Claude et Gemini ne publient pas leur taille : tout chiffre que vous voyez pour eux est
        une estimation extérieure. Les modèles ouverts donnent une idée de l’échelle : DeepSeek-V4-Pro (2026) a 1 600 milliards de molettes, dont 49 milliards servent pour chaque morceau. L’idée centrale est celle avec laquelle vous pouvez jouer ici :{' '}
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
        <Term id="llm">modèle de langage</Term> de {params} <Term id="parameter" tech={false}>molettes</Term> dans
        votre navigateur.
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
    inReal: 'Dans les grands LLM :',
    squareAria: (n: number, name: string) => `Case ${n} : ${name}`,
    decodeNote: (lap: number) => (
      <>
        Tour {lap} : seul le morceau <b>le plus récent</b> demande un nouveau calcul. Les keys et values des morceaux
        précédents ont déjà été calculées lors des tours précédents et sont réutilisées depuis la{' '}
        <Term id="kvCache">mémoire du travail déjà fait</Term>. Les lignes estompées sont réutilisées.
      </>
    ),
    prompt: {
      title: 'Votre texte entre',
      real: 'l’étape centrale est la même : le modèle reçoit des tokens et renvoie des scores pour le suivant. Certains modèles acceptent aussi des images ou du son, et l’appli autour en ajoute beaucoup plus.',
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
          Caractères retirés, que ce petit découpeur ne sait pas lire : <b>{chars}</b>. Les découpeurs au niveau des octets
          (comme celui de GPT) peuvent encoder n’importe quel texte.
        </>
      ),
    },
    tokens: {
      title: 'Découper le texte en morceaux',
      real: 'des découpeurs en sous-mots (souvent de type BPE) avec des dictionnaires bien plus grands (GPT-2 : 50 257 morceaux ; DeepSeek-V4 : 129 280). Ceux qui travaillent au niveau des octets peuvent encoder n’importe quelle langue, des emoji ou du code.',
      body: () => (
        <>
          <p>
            Le modèle ne sait pas lire les lettres. Un <Term id="tokenizer">découpeur de texte</Term> coupe le texte en{' '}
            <Term id="token">morceaux</Term> et remplace chacun par son numéro (ID) dans le{' '}
            <Term id="vocabulary">dictionnaire des morceaux</Term>. Ce numéro n’est qu’une étiquette.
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
        `la même consultation, mais avec des milliers de nombres par morceau (DeepSeek-V4-Pro : 7 168). Le nôtre en utilise ${d}.`,
      body: (d: number) => (
        <>
          <p>
            Chaque morceau du dictionnaire possède une ligne de {d} nombres appris, ses{' '}
            <Term id="embedding">nombres de sens</Term>. Le modèle va simplement chercher la ligne de chaque morceau.
          </p>
          <p>
            Personne n’a écrit ces nombres à la main. L’entraînement les a ajustés, et les morceaux employés de la même façon
            tendent à finir avec des lignes semblables. C’est pour cela que les animaux se retrouvent pour la plupart près
            les uns des autres sur la carte (ramener {d} nombres à 2 pour le dessin déforme certaines distances).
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
      real: 'les mêmes étapes, avec bien plus d’observateurs parallèles et d’étages (DeepSeek-V4-Pro : 128 observateurs sur chacun de ses 61 étages). Beaucoup de modèles récents font partager les keys et values entre observateurs pour économiser de la mémoire.',
      body: () => (
        <>
          <p>
            Chaque morceau se demande : « quels morceaux jusqu’ici comptent pour moi ? » Il émet une{' '}
            <Term id="qkv">question (query)</Term>, la compare à l’étiquette (key) de chaque morceau précédent et à la
            sienne, et y mêle le contenu (value) de ceux qui correspondent le mieux.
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
      real: 'dans les grands modèles denses, cette étape contient en général environ les deux tiers des molettes de chaque étage. GPT-3 (2020) a 49 152 neurones par étage ; le nôtre en a 32.',
      body: (hidden: number) => (
        <>
          <p>
            Chaque morceau est maintenant traité seul par un petit réseau de {hidden}{' '}
            <Term id="neuron">détecteurs de motifs</Term>. Chacun réagit à des motifs assimilés pendant l’entraînement,
            même si un neurone isolé est souvent difficile à nommer.
          </p>
          <p>
            Les neurones allumés inscrivent leurs trouvailles dans les <Term id="residual">notes cumulées</Term>. Une{' '}
            <em>porte</em> décide quelle part de chaque neurone passe (c’est le « GLU » de <MathLink fn="silu">SwiGLU</MathLink>).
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
      real: 'GPT-3 (2020) empile 96 étages ; DeepSeek-V4-Pro (2026) en a 61. Chaque étage a ses propres molettes.',
      body: (layers: number) => (
        <>
          <p>
            « Regarder en arrière » + « réfléchir » forment ensemble un <Term id="layer">étage de l’immeuble</Term>. Les
            modèles empilent des étages de même conception, mais avec leurs propres molettes ; chacun lit les notes laissées
            par l’étage du dessous et en ajoute. Le nôtre en a {layers}.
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
        'Cette astuce s’appelle la « logit lens » ; les chercheurs l’utilisent pour étudier ce que prédisent les vrais modèles en cours de route.',
    },
    logits: {
      title: 'Noter chaque morceau suivant possible',
      real: 'pareil, mais pour chaque morceau d’un dictionnaire bien plus grand (DeepSeek-V4 : 129 280), à chaque étape.',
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
      real: 'les mêmes calculs. Beaucoup d’applis et d’API permettent de régler la température ; les valeurs par défaut varient.',
      body: () => (
        <>
          <p>
            <Term id="softmax">Scores → pourcentages</Term> rend chaque score positif et fait en sorte que leur somme soit
            exactement 100 %. Les plus grands scores obtiennent une part <em>beaucoup</em> plus grande.
          </p>
          <p>
            Le <Term id="temperature">bouton de hasard</Term> divise d’abord les scores. Faites-le glisser et regardez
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
      knob: 'Bouton de hasard',
      low: '0 · toujours le favori',
      high: '2 · débridé',
      diagram: {
        aria: 'Softmax, étape par étape, sur les vrais scores du modèle',
        curveAria: 'Les cinq premiers morceaux placés sur la courbe de e puissance x',
        xAxis: '(score − meilleur score) ÷ bouton',
        yAxis: 'eˣ',
        offChart: 'plus à gauche',
        curveCaption: () => (
          <>
            Chaque morceau est posé sur la courbe <b>eˣ</b>, selon l’écart entre son score et celui du favori (après la
            division par le bouton). Le favori tombe toujours à 0, hauteur 1. De petits écarts deviennent de grandes
            différences de hauteur : c’est pour cela que les plus grands scores obtiennent une part <em>beaucoup</em>{' '}
            plus grande. Survolez ou touchez un morceau pour suivre ses nombres.
          </>
        ),
        tableAria: 'Étapes du softmax pour les cinq premiers morceaux',
        colPiece: 'Morceau',
        colScore: 'Score',
        colScaled: '− meilleur, ÷ bouton',
        colExp: 'eˣ',
        colShare: 'Part',
        others: (n: number) => `+ ${n} autres morceaux`,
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
            « {v.piece} » : (<span className="num">{v.score}</span> − <span className="num">{v.top}</span>) ÷{' '}
            <span className="num">{v.temp}</span> = <span className="num">{v.scaled}</span>, puis e
            <sup className="num">{v.scaled}</sup> = <span className="num">{v.exp}</span>, puis{' '}
            <span className="num">{v.exp}</span> ÷ <span className="num">{v.total}</span> ={' '}
            <b className="num">{v.share}</b>. Soustraire d’abord le meilleur score sert seulement à garder des nombres
            petits ; les parts restent identiques.
          </>
        ),
        greedy: (piece: string) => (
          <>
            Bouton à 0 : on ne peut pas diviser par zéro, donc le modèle saute le calcul et donne <b>100 %</b> au favori,
            « {piece} ». Tous les autres morceaux ont 0 %.
          </>
        ),
      },
    },
    sample: {
      title: 'Tourner la roue, choisir un morceau',
      real: 'quand l’échantillonnage est activé, c’est le même genre de tirage pondéré qui explique pourquoi poser deux fois la même question peut donner deux réponses différentes.',
      body: () => (
        <>
          <p>
            Chaque morceau obtient une part de la roue aussi grande que sa chance. Un tour de roue au hasard en choisit
            un : les morceaux probables gagnent souvent, les improbables parfois. C’est le{' '}
            <Term id="sampling">choix du morceau suivant</Term>.
          </p>
          <p>
            Deux présélections coupent d’abord la longue traîne : <Term id="topK">top-k</Term> garde les k favoris,{' '}
            <Term id="topP">top-p</Term> garde les favoris jusqu’à ce que leurs chances additionnées atteignent p ; les
            survivants sont remis à l’échelle pour totaliser 100 %. Mettez le bouton à 0 pour{' '}
            <Term id="greedy">toujours le favori</Term>.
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
      real: 'une réponse de 500 mots en anglais représente environ 650 à 700 tours. Le KV cache évite de refaire le calcul des morceaux précédents à chaque tour.',
      body: (context: number) => (
        <>
          <p>
            Le morceau choisi est collé au texte et le pion retourne à la case 2. Seul le nouveau morceau demande un nouveau
            calcul : la <Term id="kvCache">mémoire du travail déjà fait</Term> conserve la key et la value de chaque
            morceau précédent.
          </p>
          <p>
            Le premier tour a lu tout le prompt d’un coup (<Term id="prefill">prefill</Term>) ; chaque tour suivant traite
            un seul morceau (decode). La partie se termine quand le modèle choisit un{' '}
            <Term id="stopToken">signal « fini »</Term> ou atteint une limite de longueur. Une fois la{' '}
            <Term id="context">mémoire à court terme</Term> ({context} morceaux ici) pleine, cette appli retire les
            morceaux les plus anciens et reconstruit le cache.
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
        ChatGPT, Claude, Gemini et Copilot sont des applications construites autour de LLM : des devineurs de morceau
        suivant bien plus grands, mais du même genre que celui rencontré sur le plateau. Deux ingrédients clés en font un
        assistant : la conversation est <b>mise en forme comme un seul long texte</b>, et le modèle reçoit un{' '}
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
    stagesIntro:
      'Une recette courante pour les assistants de discussion comporte ces trois étapes. Les détails varient d’un laboratoire à l’autre, et beaucoup ne sont pas publics.',
    prefTitle: 'Apprenez-lui vos goûts : l’ajustement par préférences, en direct',
    prefIntro: () => (
      <>
        L’étape 3 en action. Le modèle montre deux réponses, vous choisissez celle que vous préférez, et le modèle est
        poussé vers elle avec <Term id="preference">DPO</Term>, une méthode utilisée pour entraîner des modèles de
        discussion ouverts comme Llama 3. La réponse A est la propre réponse du modèle ; B est sa réponse sur un autre
        animal, dans laquelle on a remplacé l’animal.
      </>
    ),
    extrasTitle: 'Ce que les grands assistants ajoutent par-dessus',
    extrasIntro:
      'Les idées ci-dessus valent aussi pour les grands systèmes, qui ajoutent bien d’autres choses par-dessus. Beaucoup de détails ne sont pas publics : voici donc des exemples courants et documentés.',
    extras: {
      scale: {
        title: 'Beaucoup plus de tout',
        body: (stories: number) => (
          <>
            Des milliers de milliards de morceaux d’entraînement (DeepSeek-V4-Pro : 33 000 milliards) au lieu de {stories}{' '}
            phrases, beaucoup plus d’<Term id="layer">étages</Term>, et une{' '}
            <Term id="context">mémoire à court terme</Term> de 128 000 morceaux ou plus, de quoi contenir un long livre.
          </>
        ),
      },
      moe: {
        title: 'Ne réveiller que les experts utiles',
        body: () => (
          <>
            Certains modèles, comme Mixtral, Qwen3 et DeepSeek-V4, utilisent une{' '}
            <Term id="moe">équipe de spécialistes</Term> : un aiguilleur fait passer chaque morceau par quelques
            sous-réseaux experts seulement à chaque étage, si bien qu’une partie seulement des molettes travaille sur un
            morceau donné. Cela économise du calcul par morceau.
          </>
        ),
      },
      reasoning: {
        title: 'Réfléchir avant de répondre',
        body: () => (
          <>
            Les modèles de « raisonnement » sont entraînés à travailler un problème dans des morceaux supplémentaires avant
            de répondre. Ceux-ci sont générés tour après tour comme n’importe quel autre morceau, ce qui donne au modèle
            plus de tours pour réfléchir. Certaines applis les montrent, d’autres les cachent ou les résument, et ils ne
            sont pas un compte rendu complet du calcul du modèle.
          </>
        ),
      },
      tools: {
        title: 'Utiliser des outils',
        body: () => (
          <>
            Pour chercher sur le web ou exécuter du code, le modèle produit une demande structurée (un nom d’outil plus des
            arguments) au lieu d’une réponse normale. L’appli, ou les serveurs du fournisseur, l’exécute et renvoie le
            résultat, et le modèle reprend à partir de là.
          </>
        ),
      },
      media: {
        title: 'Images et son',
        body: () => (
          <>
            Les modèles multimodaux transforment eux aussi les images ou l’audio en listes de nombres, souvent avec un
            encodeur séparé (par exemple en découpant une image en petits carrés), pour que le modèle puisse y prêter
            attention en même temps qu’au texte. La méthode exacte varie selon les modèles.
          </>
        ),
      },
      safety: {
        title: 'Mesures de sécurité',
        body: () => (
          <>
            Les laboratoires combinent un entraînement supplémentaire comme l’
            <Term id="preference">ajustement par préférences</Term>, des{' '}
            <Term id="systemPrompt">instructions en coulisses</Term>, des filtres de sécurité séparés et des limites sur
            ce que les outils ont le droit de faire. Cela aide les modèles à refuser les demandes dangereuses et à admettre
            leurs incertitudes, mais ne rend pas les erreurs impossibles : des{' '}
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
        'Deviner encore et encore le morceau suivant d’un texte ordinaire. Le modèle assimile les mots, la grammaire et beaucoup de faits.',
      preOurs: (n: number, example: string) => (
        <>
          <b>Le nôtre :</b> {n} phrases sur les animaux de compagnie, comme « {example} »
        </>
      ),
      preReal: () => (
        <>
          <b>Les vrais :</b> par exemple, DeepSeek-V4-Pro (2026) a lu 33 000 milliards de morceaux de texte.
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
          <b>Le nôtre :</b> {n} conversations. <b>Les vrais :</b> généralement bien plus, mêlant des exemples écrits ou
          vérifiés par des personnes et des exemples générés par d’autres modèles.
        </>
      ),
      prefTerm: 'Apprendre ce que les gens préfèrent',
      prefBody: () => (
        <>
          Des personnes comparent deux réponses et choisissent la meilleure. Le modèle est poussé vers les gagnantes, en se
          mesurant à une <Term id="referenceModel">copie « avant » figée</Term> qui le dissuade de trop dériver.
        </>
      ),
      prefData: () => (
        <>
          <b>Le nôtre :</b> vos clics, juste en dessous. <b>Les vrais :</b> de nombreuses comparaisons faites par des
          personnes ou des juges IA, utilisées avec le RLHF (un modèle de récompense plus de l’apprentissage par
          renforcement), DPO ou des méthodes similaires.
        </>
      ),
    },
    pref: {
      question: 'Question',
      which:
        'Quelle réponse préférez-vous ? Essayez de choisir la « mauvaise » pour voir à quel point on peut orienter un modèle.',
      nudging: (step: number) => (
        <>
          Ajustement : étape <b className="num">{step}</b> sur 16. Chaque étape fait monter votre choix et descendre
          l’autre, par rapport à la copie figée.
        </>
      ),
      undo: 'Annuler l’ajustement',
      chanceLabel: 'Chance que le modèle écrive exactement chaque réponse, puis s’arrête',
      aBefore: 'A avant',
      aNow: 'A maintenant',
      bBefore: 'B avant',
      bNow: 'B maintenant',
      askNow: 'Posez-lui la question maintenant et il répond :',
      realNote:
        'Dans les vrais modèles, l’ajustement par préférences s’appuie sur de nombreuses comparaisons et vise surtout le style, l’utilité et la sécurité, même s’il peut aussi changer les faits qu’un modèle affirme.',
    },
    hallucTitle: 'Pourquoi les LLM hallucinent, en direct',
    hallucIntro: () => (
      <>
        Posez au modèle une question sur un sujet qu’il n’a jamais vu à l’entraînement. Il a seulement été entraîné à
        prolonger du texte de façon plausible, et aucun de ses exemples ne disait « je ne sais pas » : il répond donc
        quand même avec un animal qu’il connaît. Ce sont des <Term id="hallucination">erreurs dites avec aplomb</Term>.
      </>
    ),
    halluc: {
      pickLabel: 'Posez une question sur un animal absent de ses données',
      inputAria: 'Question inconnue',
      splitLabel: (n: number) => `Comment le tokenizer découpe votre question (${n} morceaux · jaune = éclaté en lettres)`,
      splitNote:
        'Ici, les mots absents des histoires d’animaux sont coupés en tout petits morceaux qu’il n’a jamais appris à relier. Les grands modèles découpent aussi les mots rares, mais savent souvent quand même les gérer.',
      replyLabel: 'Ce que le vrai modèle de discussion répond quand même',
      probsLabel: 'Ses 5 vraies plus grandes chances pour le tout premier token de la réponse',
      whyNote: () => (
        <>
          <MathLink fn="softmax">Softmax</MathLink> fait seulement en sorte que les chances totalisent 100 % ; il n’empêche pas un modèle de dire « je ne
          sais pas ». Les modèles plus grands peuvent apprendre à le dire, mais pas de façon fiable. Une forte chance
          signifie « le plus probable d’après mon entraînement », jamais « fait vérifié ».
        </>
      ),
    },
    ctxTitle: 'La fenêtre de contexte : pourquoi un long chat « oublie »',
    ctxIntro: (max: number) => (
      <>
        Un modèle ne voit que sa <Term id="context">mémoire à court terme</Term> ({max} morceaux ici). Ajoutez des tours à
        cette conversation : au-delà de {max} morceaux, cette démo coupe les plus anciens sur le bord gauche, et le
        modèle ne peut plus les voir. Les vraies applis peuvent plutôt refuser, tronquer, résumer ou rechercher dans les
        anciens messages, et même à l’intérieur de la fenêtre, un modèle n’exploite pas toujours chaque détail.
      </>
    ),
    ctxLab: {
      fewer: 'Moins de tours',
      addTurn: 'Ajouter un tour',
      count: (total: number, max: number, dropped: number) =>
        `${total} / ${max} tokens${dropped > 0 ? ` · ${dropped} sortis` : ' · tous visibles'}`,
      droppedTitle: 'hors de la fenêtre de contexte : invisible pour le modèle',
      overflowNote: (dropped: number) =>
        `Les ${dropped} premiers morceaux (barrés) sont sortis de la fenêtre de 32 tokens, y compris les instructions système et les premiers échanges.`,
      fitsNote: (max: number) => `Tout tient dans la fenêtre de ${max} tokens : le modèle voit tout l’historique.`,
      replyLabel: 'Réponse en direct du modèle (en ne voyant que les tuiles visibles) :',
    },
    ragTitle: 'Mémoire externe : chercher d’abord, puis répondre',
    ragIntro: () => (
      <>
        Pas besoin de réentraîner un modèle pour lui donner de nouvelles notes. Le <Term id="rag">RAG</Term> cherche dans
        une pile de notes, colle la meilleure dans le prompt, et laisse le modèle continuer. Cette démo cherche en faisant
        la moyenne des <Term id="embedding">nombres de sens</Term> de chaque mot et en comparant leur direction : elle
        repère donc surtout les mots en commun. Les vrais systèmes utilisent des modèles d’embedding dédiés, la recherche
        par mots-clés, ou les deux.
      </>
    ),
    ragLab: {
      queryLabel: 'Requête de recherche (encodée avec les vrais poids du modèle)',
      scoresLabel: () => <>Vraie <MathLink fn="dot">similarité cosinus</MathLink> entre votre requête et chaque note</>,
      topMatch: 'meilleure note → collée dans le prompt',
      injectedLabel: 'Le prompt enrichi (bleu = note récupérée, jaune = suite en direct du modèle de base)',
      howNote: () => (
        <>
          Comme la note correspondante se trouve maintenant dans la <Term id="context">fenêtre de contexte</Term>,
          l’attention peut l’utiliser, sans changer un seul poids. Une note semblable n’est pas forcément vraie ni
          pertinente, et un modèle peut quand même l’ignorer.
        </>
      ),
    },
    toolTitle: 'Appels d’outils : comment les agents IA agissent',
    toolIntro: () => (
      <>
        Un LLM ne peut pas exécuter de code ni chercher sur le web tout seul. Avec l’
        <Term id="toolCalling">appel d’outils</Term>, le modèle produit une demande structurée, l’appli exécute l’outil,
        et le résultat est ajouté à la conversation pour que le modèle puisse continuer. Cette démonstration est scriptée,
        car notre petit modèle n’a jamais été entraîné à utiliser des outils.
      </>
    ),
    toolLab: {
      scenarioAria: 'Scénario d’agent',
      scenarios: { pet: 'Chercher une fiche animal', calc: 'Utiliser une calculatrice' },
      nextStep: 'Étape suivante',
      steps: ['Question', 'Appel d’outil', 'Exécution', 'Réponse finale'],
      stepNotes: [
        () => <>L’utilisateur pose une question que le modèle ne devrait pas deviner de mémoire.</>,
        () => (
          <>
            Au lieu de deviner, le modèle produit une demande d’outil structurée. Elle est toujours générée sous forme de
            tokens, mais l’appli la reçoit comme un appel d’outil plutôt que comme du texte de réponse.
          </>
        ),
        () => <>L’appli repère <code>&lt;tool_call&gt;</code>, exécute l’outil et ajoute le résultat au flux.</>,
        () => (
          <>
            La réponse est maintenant dans la fenêtre de contexte : le modèle peut la lire et écrire une réponse qui
            s’appuie dessus.
          </>
        ),
      ],
      streamTokens: (n: number) => `${n} morceaux dans le flux aplati jusqu’ici`,
      note: 'Les agents répètent cette boucle — appeler un outil, lire le résultat, décider la suite — jusqu’à ce que la tâche soit terminée ou qu’une limite les arrête.',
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
          <b>Prendre une poignée</b> de 8 extraits des phrases (<Term id="batch">un batch</Term>).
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
          <b>Ajuster un peu les {params} molettes</b> (<Term id="optimizer">AdamW</Term>) : c’est une étape
          d’entraînement. Recommencer.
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
      `Deviner à l’aveugle parmi ${vocab} morceaux donnerait un score d’environ ${value} ; des molettes aléatoires commencent encore plus mal. Le score ne peut pas atteindre 0 sur ces phrases, car les mêmes mots sont souvent suivis de mots différents.`,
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
        <span className="key-dot g-v" /> actions <span className="key-dot g-p" /> lieux. Les mots employés de façon
        semblable tendent à se rapprocher au fil de l’entraînement, alors que personne n’a dit au modèle qu’ils se
        ressemblaient. Le passage en 2D déforme certaines distances.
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
        Beaucoup de vrais entraînements de LLM font quelque chose de semblable : des pas plus petits pour s’échauffer,
        les plus grands pas, puis des pas de plus en plus petits pour se stabiliser. Taille du gradient en ce moment :{' '}
        <span className="num">{grad}</span>.
      </>
    ),
  },

  inside: {
    title: 'Dans la boîte : chaque molette, une par une',
    lede: (total: string) => (
      <>
        Voici les {total} nombres appris du modèle, au complet. Pour fonctionner, ils ont aussi besoin du dictionnaire des
        morceaux du tokenizer et du code de chaque étape, mais il n’y a ni liste de règles écrites à la main ni base de
        données de faits. Chaque case ci-dessous est un <Term id="parameter">nombre appris</Term> ; le magenta est
        positif, le bleu-vert négatif. Tout ce que le modèle a appris pendant l’entraînement se trouve dans ces motifs.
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
        Essayez d’<Term id="quantization">arrondir les molettes</Term> sur moins de bits. Cette démo arrondit chaque table
        à quelques niveaux et fait les calculs habituels sur les valeurs arrondies : c’est une simulation, car les vrais
        formats basse précision compactent aussi les bits et utilisent du code spécial. Observez les nuances lisses
        devenir des bandes grossières, et voyez si la prédiction tient bon.
      </>
    ),
    quantAria: 'Précision des poids',
    quantBits: (b: number) => (b === 32 ? '32 bits (plein)' : `${b} bits`),
    quantMemLabel: 'Stockage des poids s’ils étaient compactés (théorique)',
    quant70b: (gb: string) =>
      `Les poids d’un modèle de 70 milliards de paramètres : ~${gb} Go, plus les facteurs d’échelle et la mémoire d’exécution`,
    quantTestLabel: (prompt: string) => `Test en direct : « ${prompt} … » (attendu : bone)`,
    quantOk: 'Ce test prédit toujours le même mot.',
    quantBroken:
      'Trop grossier pour ce tout petit modèle : la prédiction a changé. Les résultats réels dépendent du modèle et de la méthode.',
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

  math: {
    title: 'Labo de maths',
    lede: 'La poignée de fonctions mathématiques dont est fait un LLM, une à la fois. Faites glisser, déplacez les curseurs et regardez chaque nombre changer.',
    honesty: () => (
      <>
        Les entrées sont des nombres jouets que vous choisissez (sauf les poids de la quantification, qui viennent du vrai
        modèle). Les fonctions sont le même code TypeScript que celui qu’exécute le modèle, importé depuis{' '}
        <code>src/model</code>. Tout ce qui n’est montré qu’à titre de comparaison est signalé comme tel.
      </>
    ),
    listAria: 'Fonctions mathématiques',
    formula: 'La formule',
    how: 'Comment ça marche',
    where: 'Où ce modèle l’utilise',
    tryIt: 'À essayer',
    runs: 'Exécute le code du modèle lui-même :',
    prev: 'Précédent',
    next: 'Suivant',
    reset: 'Réinitialiser',
    copyLink: 'Copier le lien',
    copied: 'Lien copié',
    learnMore: 'Pour aller plus loin',
    learnSection: 'Section',
    learnNote: 'Manuel gratuit en ligne, utilisé dans des centaines de cours universitaires. En anglais.',
    map: {
      title: 'Où sert chaque fonction',
      aria: 'Carte des endroits où chaque fonction mathématique sert dans le modèle',
      /** `n` is the number of layers. */
      note: (n: number) => `Un tour dans le modèle, puis l’entraînement. Les étapes d’attention et de feed-forward se répètent dans chacune des ${n} couches.`,
      rows: {
        attend: 'Étape d’attention',
        think: 'Étape feed-forward',
        choose: 'Choix du morceau suivant',
        train: 'Entraînement',
        smaller: 'Réduire le modèle',
      },
    },
    groups: {
      vectors: 'Mélanger des nombres',
      attention: 'Attention',
      layer: 'Dans une couche',
      training: 'Entraînement',
      smaller: 'Rendre plus petit',
    },
    link: {
      /** `name` is the function’s name, e.g. “Softmax”. */
      open: (name: string) => `Ouvrir « ${name} » dans le labo de maths`,
    },
    fns: {
      dot: {
        name: 'Produit scalaire',
        short: 'Multiplier deux listes nombre par nombre et tout additionner. Grand quand elles pointent dans le même sens, négatif quand elles pointent en sens opposés.',
        where: (c: MathCtx) => (
          <>
            Chaque score de correspondance de l’<Term id="attention">attention</Term> est le produit scalaire d’une Query et
            d’une Key. Chacun des {c.vocab} <Term id="logits">scores bruts</Term> est le produit scalaire du vecteur final de{' '}
            {c.d} nombres avec les poids de sortie propres à ce morceau. Le labo RAG compare les{' '}
            <Term id="embedding">nombres de sens</Term> avec la similarité cosinus.
          </>
        ),
        how: () => (
          <>
            <p>
              Prenez deux vecteurs de même longueur. Multipliez les premiers nombres entre eux, puis les deuxièmes, et ainsi
              de suite, puis additionnez les produits. Ce nombre unique est le produit scalaire.
            </p>
            <p>
              Il mélange deux choses : la longueur des flèches, et à quel point elles pointent dans le même sens. La
              similarité cosinus retire les longueurs et ne garde que la direction : +1 pour le même sens, 0 à angle droit,
              −1 pour des sens opposés.
            </p>
          </>
        ),
        tips: [
          'Orientez les flèches dans le même sens, puis à angle droit, puis en sens opposés. Observez le signe du produit scalaire.',
          'Rendez une flèche deux fois plus longue : le produit scalaire double, la similarité cosinus ne bouge pas.',
        ],
        ui: {
          planeAria: 'Deux flèches déplaçables, a et b',
          drag: 'Faites glisser les pointes des flèches, ou sélectionnez-en une et utilisez les touches fléchées.',
          dot: 'Produit scalaire a · b',
          cos: 'Similarité cosinus',
          angle: 'Angle entre elles',
          len: (v: string) => `Longueur de ${v}`,
          presets: { same: 'Même sens', right: 'Angle droit', opposite: 'Opposées' },
        },
      },
      matmul: {
        name: 'Multiplication de matrices',
        short: 'Chaque nombre de sortie est une somme pondérée de tous les nombres d’entrée. Les poids sont des paramètres appris.',
        where: (c: MathCtx) => (
          <>
            Les projections Query, Key et Value ({c.d} → {c.d} nombres), l’étape feed-forward ({c.d} → {c.hidden} →{' '}
            {c.d}) et la table de sortie finale ({c.d} → {c.vocab} scores). La plupart des {c.params}{' '}
            <Term id="parameter">nombres appris</Term> du modèle sont des poids dans des tables comme celle-ci ; l’essentiel
            du reste se trouve dans la table des nombres de sens.
          </>
        ),
        how: () => (
          <>
            <p>
              Chaque sortie est le produit scalaire du vecteur d’entrée avec une colonne de la table des poids. Avec 3
              entrées et 2 sorties, la table contient 3 × 2 = 6 nombres appris.
            </p>
            <p>
              La sortie peut avoir une autre longueur que l’entrée : une matrice peut donc élargir un vecteur, le rétrécir ou
              simplement mélanger ses nombres. L’entraînement ne modifie que les poids ; la multiplication elle-même ne
              change jamais.
            </p>
          </>
        ),
        tips: [
          'Choisissez « Copie » : les sorties répètent simplement les deux premières entrées.',
          'Modifiez un poids : seule sa propre sortie change.',
          'Mettez une entrée à 0 : toute sa ligne de poids cesse de compter.',
        ],
        ui: {
          input: 'Entrée x',
          weights: 'Poids W (appris)',
          output: 'Sortie y = x · W',
          presets: { copy: 'Copie', mix: 'Mélange', random: 'Aléatoire' },
          cellAria: (i: number, j: number) => `Poids de l’entrée ${i} vers la sortie ${j}`,
        },
      },
      softmax: {
        name: 'Softmax',
        short: 'Transforme n’importe quelle liste de scores en chances positives dont la somme fait 100 %. La température règle à quel point elles sont tranchées.',
        where: (c: MathCtx) => (
          <>
            À chaque tour, il transforme les {c.vocab} <Term id="logits">scores bruts</Term> en chances pour le morceau
            suivant. Dans l’<Term id="attention">attention</Term>, il transforme les scores de correspondance en poids
            d’attention dont la somme fait 100 %.
          </>
        ),
        how: () => (
          <>
            <p>
              <b>1.</b> Soustraire le plus grand score, pour que le premier devienne 0. Cela évite que e<sup>x</sup> ne
              déborde et ne change pas le résultat. <b>2.</b> Diviser par la température. <b>3.</b> Élever e (≈ 2.718) à
              chaque nombre : tout devient positif, et chaque point de score en plus multiplie le poids par environ 2.7.{' '}
              <b>4.</b> Diviser par le total pour que les parts fassent 100 %.
            </p>
            <p>Seuls les écarts entre les scores comptent, jamais leurs valeurs absolues.</p>
          </>
        ),
        tips: [
          'Appuyez sur « +1 partout » : les chances ne changent pas du tout.',
          'Mettez la température à 0 : le meilleur score prend 100 % (greedy). Montez-la à 2 : les chances s’aplatissent.',
          'Appuyez sur « ×2 partout » : même effet que diviser la température par deux.',
        ],
        ui: {
          scores: 'Scores',
          scoreAria: (l: string) => `Score de ${l}`,
          temperature: 'Température T',
          shift: '+1 partout',
          double: '×2 partout',
          colItem: 'Élément',
          colScore: 'Score',
          colShifted: '(score − max) ÷ T',
          colExp: 'e puissance ça',
          colShare: 'Chance',
          total: 'Total',
          greedy: 'Température 0 : le meilleur score obtient 100 % (décodage glouton).',
        },
      },
      attention: {
        name: 'Poids d’attention',
        short: 'Comparer une Query avec chaque Key, mettre à l’échelle, appliquer le softmax, puis mélanger les Values avec ces poids.',
        where: (c: MathCtx) => (
          <>
            Dans chacune des {c.layers} couches, chacune des {c.heads} <Term id="head">têtes</Term> fait cela pour chaque
            token avec des Queries et des Keys de {c.headDim} nombres : elle divise donc par √{c.headDim}. Ce panneau utilise
            2 nombres, donc √2.
          </>
        ),
        how: () => (
          <>
            <p>
              Score = Query · Key ÷ √d. Diviser par √d empêche les scores de grandir simplement parce que les vecteurs ont
              plus de nombres, ce qui rendrait le softmax trop tranché.
            </p>
            <p>
              Le <Term id="causalMask">masque causal</Term> écarte tous les tokens suivants avant le softmax : un token ne
              peut regarder que lui-même et ceux d’avant. La sortie est la moyenne des Values, pondérée par les poids.
            </p>
          </>
        ),
        tips: [
          'Tournez la query vers « cat » : son poids grandit et la sortie se rapproche de la value de cat.',
          'Désactivez le masque pour laisser « sat » regarder « on », qui vient après. Le modèle n’a jamais le droit de faire ça.',
          'Allongez la query : les poids deviennent plus tranchés, comme avec une température plus basse.',
        ],
        ui: {
          planeAria: 'Une flèche query déplaçable et quatre flèches key',
          drag: 'Faites glisser une pointe de flèche, ou sélectionnez-en une et utilisez les touches fléchées.',
          query: 'query',
          mask: 'Masque causal (pas de coup d’œil vers la suite)',
          colToken: 'Token',
          colScore: 'q · k',
          colScaled: '÷ √2',
          colWeight: 'Poids',
          colValue: 'Value',
          masked: 'caché : vient après',
          output: 'Sortie = Σ poids × value',
        },
      },
      rope: {
        name: 'Positions rotatives',
        short: 'Fait tourner chaque paire de nombres d’une Query ou d’une Key d’un angle qui grandit avec la position du token.',
        where: (c: MathCtx) => (
          <>
            Dans chaque couche, juste avant que l’attention compare les Queries et les Keys. Les {c.headDim} nombres de
            chaque tête forment {c.headDim / 2} paires, qui tournent chacune à leur propre vitesse.
          </>
        ),
        how: () => (
          <>
            <p>
              La paire i tourne de position ÷ 10000<sup>2i/d</sup> radians. La première paire tourne vite (1 radian par
              position), les suivantes de plus en plus lentement. La rotation ne change jamais la longueur d’une paire.
            </p>
            <p>
              Comme la Query et la Key sont toutes deux tournées, leur produit scalaire dépend de leur écart (m − n), pas de
              leur place dans le texte. Seules les Queries et les Keys sont tournées, jamais les Values ni les nombres de
              sens.
            </p>
          </>
        ),
        tips: [
          'Appuyez sur « Les deux +5 » : les angles changent, mais le produit scalaire reste le même car l’écart n’a pas changé.',
          'Déplacez seulement la key : le produit scalaire change, donc l’attention peut distinguer le proche du lointain.',
          'Choisissez la paire la plus lente : les positions 0 à 31 la font à peine tourner.',
        ],
        ui: {
          planeAria: 'Flèches query et key, avant et après rotation',
          qPos: 'Position de la query m',
          kPos: 'Position de la key n',
          pair: 'Paire',
          speed: (r: string) => `${r} rad par position`,
          before: 'avant',
          distance: 'Écart m − n',
          angle: (v: string) => `Rotation de ${v}`,
          dot: 'q tournée · k tournée',
          shift: 'Les deux +5',
        },
      },
      rmsnorm: {
        name: 'RMSNorm',
        short: 'Divise un vecteur par sa taille quadratique moyenne pour qu’il ressorte à une échelle stable, puis applique des gains appris.',
        where: (c: MathCtx) => (
          <>
            Avant chaque étape d’attention et chaque étape feed-forward, et une fois de plus avant les scores finaux :{' '}
            {c.layers * 2 + 1} fois par token dans ce modèle.
          </>
        ),
        how: () => (
          <>
            <p>
              RMS (moyenne quadratique) = la racine carrée de la moyenne des carrés. Diviser par elle donne une sortie de
              RMS proche de 1, quelle que soit la taille de l’entrée. Un minuscule ε = 0.00001 évite de diviser par zéro.
            </p>
            <p>
              Ensuite, chaque nombre est multiplié par son propre gain appris. LayerNorm, utilisée par GPT-2, soustrait aussi
              la moyenne d’abord.
            </p>
          </>
        ),
        tips: [
          'Appuyez sur « Tout ×2 » : l’entrée double, la sortie ne bouge pas.',
          'Rendez un nombre beaucoup plus grand : les autres rétrécissent dans la sortie, car ils partagent le même diviseur.',
          'Changez le gain : il permet au modèle de choisir la taille finale.',
        ],
        ui: {
          input: 'Entrée x',
          output: 'Sortie',
          meanSq: 'Moyenne des carrés',
          rms: 'RMS',
          gain: 'Gain g (appris ; une seule valeur partagée ici)',
          double: 'Tout ×2',
          shrink: 'Tout ÷10',
        },
      },
      sigmoid: {
        name: 'Sigmoïde',
        short: 'Écrase n’importe quel nombre dans l’intervalle 0 à 1 : grand positif → près de 1, grand négatif → près de 0, et 0 → exactement 0.5.',
        where: () => (
          <>
            Dans SiLU, à chaque <Term id="ffn">étape feed-forward</Term>. L’<Term id="preference">ajustement par
            préférences</Term> (DPO) utilise son logarithme, log σ, sur l’écart entre la réponse choisie et la réponse
            rejetée.
          </>
        ),
        how: () => (
          <>
            <p>
              σ(x) = 1 ÷ (1 + e<sup>−x</sup>). Elle est symétrique : σ(−x) = 1 − σ(x). Pour deux scores, le softmax donne au
              premier exactement σ(premier − second).
            </p>
            <p>
              log σ(x) est toujours négatif et se rapproche de 0 quand x grandit. L’entraînement DPO augmente l’écart pour
              que cette valeur remonte vers 0.
            </p>
          </>
        ),
        tips: [
          'Mettez x à 0 : exactement 0.5.',
          'Comparez +4 et −4 : environ 0.98 et 0.02, en miroir.',
          'Affichez log σ : la courbe que DPO remonte.',
        ],
        ui: {
          showLog: 'Afficher log σ(x), utilisé par DPO',
          value: 'σ(x)',
          logValue: 'log σ(x)',
        },
      },
      silu: {
        name: 'SiLU et SwiGLU',
        short: 'SiLU(x) = x · σ(x) laisse passer les valeurs positives et bloque surtout les négatives, avec un coude en douceur. SwiGLU la multiplie par une deuxième valeur.',
        where: (c: MathCtx) => (
          <>
            Dans chaque <Term id="ffn">étape feed-forward</Term> : les {c.d} nombres deviennent {c.hidden} nombres « gate »
            et {c.hidden} nombres « up », chaque <Term id="neuron">neurone</Term> produit SiLU(gate) × up, et le résultat est
            ramené par mélange à {c.d} nombres.
          </>
        ),
        how: () => (
          <>
            <p>
              Sans un coude comme celui-ci, des multiplications de matrices empilées se réduiraient à une seule. Les
              fonctions d’activation permettent à un réseau de représenter des motifs courbes, du genre « si… alors ».
            </p>
            <p>
              ReLU (ramener les négatifs à 0) était le choix classique ; GPT-2 utilisait GELU ; Llama et Mistral utilisent
              SiLU dans SwiGLU. Dans SwiGLU, la porte (gate) décide quelle part de « up » passe.
            </p>
          </>
        ),
        tips: [
          'Mettez x à −1 : SiLU donne environ −0.27, un petit creux sous 0 que ReLU n’a pas.',
          'Mettez la gate à −4 : presque rien de « up » ne passe, quelle que soit sa valeur.',
          'Mettez la gate à 3 et inversez le signe de up : la sortie s’inverse aussi.',
        ],
        ui: {
          compare: 'Comparer avec',
          note: 'ReLU et GELU ne sont affichées que pour comparaison : ce modèle utilise SiLU.',
          neuron: 'Un neurone SwiGLU',
          gate: 'Gate',
          up: 'Up',
          out: 'SiLU(gate) × up',
        },
      },
      crossEntropy: {
        name: 'Perte d’entropie croisée',
        short: 'La perte pour un token est −log(la chance donnée par le modèle au bon morceau suivant). Sûr et juste → 0. Sûr de lui et faux → grande.',
        where: (c: MathCtx) => (
          <>
            C’est le nombre que l’<Term id="training">entraînement</Term> fait baisser, en moyenne sur chaque token prédit
            (seulement les tokens de la réponse lors de l’ajustement pour la discussion). Deviner au hasard parmi les{' '}
            {c.vocab} morceaux donne ln {c.vocab} ≈ {Math.log(c.vocab).toFixed(2)}.
          </>
        ),
        how: () => (
          <>
            <p>
              Le logarithme transforme les chances en un score qui s’additionne : diviser la chance par deux ajoute toujours
              ln 2 ≈ 0.69, d’où que l’on parte. Près de 100 %, la perte bouge à peine ; près de 0 %, elle s’envole : les
              erreurs commises avec assurance coûtent le plus.
            </p>
            <p>
              e puissance la perte (la perplexité) se lit comme « aussi hésitant que si l’on choisissait parmi autant de
              morceaux également probables ».
            </p>
          </>
        ),
        tips: [
          'Mettez la chance à 50 % : perte de 0.69, comme à pile ou face.',
          'Faites glisser vers 0 % : la perte grimpe sans limite.',
          'Comparez avec la ligne du hasard : un modèle entraîné devrait être bien en dessous.',
        ],
        ui: {
          p: 'Chance donnée au bon morceau',
          loss: 'Perte',
          ppl: 'Perplexité (e^perte)',
          random: (v: number) => `au hasard parmi ${v} morceaux`,
        },
      },
      gradient: {
        name: 'Descente de gradient',
        short: 'La pente indique dans quel sens la perte monte. Faites un petit pas dans l’autre sens, dont la taille dépend du taux d’apprentissage.',
        where: (c: MathCtx) => (
          <>
            L’entraînement calcule la pente des {c.params} paramètres d’un coup grâce à la{' '}
            <Term id="backprop">rétropropagation</Term>, puis l’<Term id="optimizer">optimiseur</Term> transforme les pentes
            en pas. Ici, il n’y a qu’une seule molette : vous pouvez suivre chaque pas.
          </>
        ),
        how: () => (
          <>
            <p>
              La pente en w indique à quelle vitesse la perte change quand w bouge d’un tout petit peu. Nouveau w = w − η ×
              pente, où η (êta) est le taux d’apprentissage : plus la pente est raide, plus le pas est grand.
            </p>
            <p>
              Avec un taux d’apprentissage trop petit, on avance à pas de fourmi. Trop grand, on dépasse le fond et on peut
              atterrir de plus en plus loin à chaque fois.
            </p>
          </>
        ),
        tips: [
          'Faites quelques pas à 0.1 : les pas raccourcissent à mesure que la pente s’adoucit.',
          'Essayez 0.9 : ça dépasse et zigzague, mais ça finit par se stabiliser.',
          'Essayez plus de 1 : chaque pas atterrit plus loin et la perte explose.',
        ],
        ui: {
          toy: 'Perte jouet f(w) = (w − 2)² + 0.5, pas celle du modèle. La pente vient du vrai code de rétropropagation du modèle.',
          w: 'Molette w',
          loss: 'Perte f(w)',
          slope: 'Pente f′(w)',
          lr: 'Taux d’apprentissage',
          step: 'Un pas',
          run: '10 pas',
          next: 'w suivant',
        },
      },
      schedule: {
        name: 'Calendrier du taux d’apprentissage',
        short: 'Augmenter la taille du pas en ligne droite pendant l’échauffement, puis redescendre en douceur le long d’une demi-onde cosinus jusqu’à 10 % du pic.',
        where: () => <>Le labo d’entraînement utilise exactement ce calendrier, avec 30 pas d’échauffement.</>,
        how: () => (
          <>
            <p>
              Au début, les molettes sont aléatoires et les pentes bruitées : de petits pas sont plus sûrs (échauffement).
              Vers la fin, de petits pas aident à se poser dans un creux plutôt que de rebondir autour.
            </p>
            <p>
              Dans la formule, t est le pas, t<sub>w</sub> le nombre de pas d’échauffement, N le nombre total de pas et η le
              taux d’apprentissage. La courbe cosinus descend lentement au début, plus vite au milieu, puis lentement à
              nouveau à la fin.
            </p>
          </>
        ),
        tips: [
          'Mettez l’échauffement à 0 : le calendrier démarre au pic.',
          'Faites passer le pas au-delà de l’échauffement : c’est là que commence la décroissance cosinus.',
          'Regardez la fin : elle s’arrête à 10 % du pic, pas à 0.',
        ],
        ui: {
          warmup: 'Pas d’échauffement',
          total: 'Pas au total',
          step: 'Pas',
          lr: 'Taux d’apprentissage',
          ofPeak: (p: string) => `${p} du pic`,
        },
      },
      quantize: {
        name: 'Quantification',
        short: 'Stocker chaque poids comme un petit nombre entier multiplié par une échelle commune : moins de bits, moins de mémoire, une petite erreur d’arrondi.',
        where: () => (
          <>
            Le chapitre Dans la boîte <Term id="quantization">quantifie</Term> ainsi chaque table du vrai modèle et montre ce
            qui arrive à ses prédictions.
          </>
        ),
        how: () => (
          <>
            <p>
              Avec b bits, L = 2<sup>b − 1</sup> − 1 (127 en 8 bits, 7 en 4 bits, 1 en 2 bits), et l’échelle s vaut le plus
              grand |poids| ÷ L. Chaque poids w est stocké sous la forme round(w ÷ s), un nombre entier entre −L et L, et
              relu comme ce nombre × s.
            </p>
            <p>Moins de bits, c’est moins de niveaux : les erreurs d’arrondi grandissent.</p>
          </>
        ),
        tips: [
          'Passez en 2 bits : chaque poids se cale sur −échelle, 0 ou +échelle.',
          'Comparez l’erreur moyenne en 8 bits et en 4 bits.',
          'Le plus grand poids est toujours stocké exactement : c’est lui qui fixe l’échelle.',
        ],
        ui: {
          source: (name: string) => `8 vrais poids du modèle de base (${name}), traités comme une toute petite table`,
          bits: 'Bits par poids',
          lineAria: 'Chaque poids et la valeur à laquelle il est arrondi',
          colW: 'Poids',
          colQ: 'Entier stocké',
          colBack: 'Relu',
          colErr: 'Erreur',
          scale: 'Échelle',
          avgErr: 'Erreur moyenne',
          memory: 'Mémoire',
          smaller: (x: number) => `${x}× plus petit qu’en 32 bits`,
        },
      },
    },
  },

  glossaryPage: {
    title: 'Glossaire',
    lede: 'Chaque mot utilisé dans cette appli, d’abord en langage courant, avec à côté le terme qu’emploient les ingénieurs. Vous retrouverez ces termes dans les articles sur GPT, Claude, Gemini ou Llama.',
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
        Les démos en direct de cette appli sont calculées par un vrai{' '}
        <Term id="transformer">transformer décodeur</Term> de style Llama à {params} paramètres, écrit de zéro en
        TypeScript — sans serveur, sans clé API, sans bibliothèque d’IA. Voici son architecture et son code source réel.
      </>
    ),
    archTitle: 'L’architecture en un coup d’œil',
    archIntro: () => (
      <>
        Le même pipeline de base que les modèles ouverts comme Llama, simplement rétréci pour que chaque matrice tienne à
        l’écran. GPT, Claude et Gemini ne publient pas tous leurs détails.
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
        desc: (h: number, hd: number) => (
          <><MathLink fn="rmsnorm">RMSNorm</MathLink>, <MathLink fn="rope">RoPE</MathLink> sur Q/K, {h} têtes causales (dim {hd}), cache KV + résiduel.</>
        ),
      },
      ffn: {
        title: '4. Feed-Forward SwiGLU',
        desc: (d: number, h: number) => (
          <><MathLink fn="rmsnorm">RMSNorm</MathLink>, <MathLink fn="silu">MLP à porte</MathLink> ({d} → {h} → {d}) + résiduel.</>
        ),
      },
      out: {
        title: '5. Tête LM & échantillonnage',
        desc: (v: number) => (
          <><MathLink fn="rmsnorm">RMSNorm</MathLink> finale, note les {v} morceaux, <MathLink fn="softmax">softmax</MathLink> + choix top-k/top-p.</>
        ),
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
      model: () => <>La passe avant du transformer, le cache KV, l’initialisation et la sérialisation des poids.</>,
      tokenizer: () => <>Tokenizer BPE appris sur le corpus jouet, avec les tokens spéciaux.</>,
      autograd: () => <>Moteur de différentiation automatique écrit à la main (Tensor + rétropropagation).</>,
      generate: () => <>Inférence : prefill, décodage avec cache KV, température, échantillonnage top-k et top-p.</>,
      training: () => <>Optimiseur AdamW, <MathLink fn="schedule">calendrier cosinus</MathLink>, pré-entraînement, SFT masqué et DPO.</>,
      labs: () => <><MathLink fn="quantize">Quantification symétrique</MathLink> par tenseur simulée (32/8/4/2 bits) et <MathLink fn="dot">similarité cosinus</MathLink> d’embeddings moyennés pour le RAG.</>,
    },
    limitsTitle: 'Ce que cette démo est, et n’est pas',
    limits: [
      'Un tout petit modèle de style Llama, uniquement textuel, entraîné sur quelques dizaines de phrases anglaises sur les animaux de compagnie. Il illustre des idées largement utilisées, ce n’est la copie d’aucun système commercial.',
      'Calculé en direct par le modèle : l’autocomplétion, le plateau, les réponses du chat, la suite de l’hallucination, de la fenêtre de contexte et du RAG, l’entraînement, l’ajustement par préférences et le test de quantification.',
      'Pas issu du modèle : l’exercice des trois molettes (son propre modèle à 3 nombres), les chiffres du monde réel (tirés d’articles publiés) et la démonstration d’appel d’outils (scriptée).',
      'Les grands systèmes diffèrent par la taille, les données, les recettes d’entraînement, les modalités et le déploiement, et beaucoup de leurs détails ne sont pas publics.',
    ],
    sourcesTitle: 'Sources des chiffres du monde réel',
  },

  glossary,
}
