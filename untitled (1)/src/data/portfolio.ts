import {
  ArchitectureSpec,
  EngineeringPrinciple,
  ExperienceMilestone,
  HeroMetric,
  ProjectCategory,
  ProjectItem,
  StackCategory,
} from '../types/portfolio';

export const PROFILE = {
  brand: 'vishnusai.ai',
  name: 'Vydhyam Vishnusai',
  role: 'AI/ML Engineer & Deep Learning Builder',
  education: 'B.Tech CSE – AI & ML, Mohan Babu University (Class of 2027)',
  availability: 'Open to AI/ML Engineer & SWE Intern/New-Grad Roles (2027)',
  email: 'a20056vishnusai_5@icloud.com',
  location: 'India · Open to Remote & Relocation',
  socials: {
    github: 'https://github.com/vishnusai2005',
    linkedin: 'https://www.linkedin.com/in/vishnusai-vydhyam/',
    huggingface: 'https://huggingface.co/v2005',
  },
} as const;

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Deep Learning & NLP',
  'Computer Vision & ML',
];

export const HERO_METRICS: HeroMetric[] = [
  {
    id: 'siamese-quora',
    value: '80.67% Acc',
    label: 'Siamese BiLSTM (Quora)',
    detail: '0.751 Duplicate F1 on 404K question pairs',
    targetSection: '#projects',
    targetProjectId: 'siamese-bilstm-quora',
  },
  {
    id: 'ner-f1',
    value: '82% Micro F1',
    label: 'BiLSTM NER',
    detail: 'Evaluated across 47.9K annotated sentences',
    targetSection: '#projects',
    targetProjectId: 'bilstm-ner',
  },
  {
    id: 'scratch-dl',
    value: 'From-Scratch DL',
    label: 'Pure NumPy Core',
    detail: 'Manual backprop, RNNs & 5 custom optimizers',
    targetSection: '#projects',
    targetProjectId: 'dl-from-scratch-higgs',
  },
  {
    id: 'cgpa',
    value: '8.71 CGPA',
    label: 'B.Tech CSE-AIML',
    detail: 'Mohan Babu University · Class of 2027',
    targetSection: '#experience',
  },
];

export const ARCHITECTURE_SPECS: ArchitectureSpec[] = [
  {
    id: 'spec-siamese-quora',
    filename: 'siamese_quora.py',
    title: 'Siamese BiLSTM — Quora Duplicates',
    runtime: 'PyTorch · 404K Pairs',
    summary: 'From-scratch Siamese BiLSTM measuring semantic similarity between question pairs with shared weights and L2-normalized Euclidean distance.',
    stages: [
      { step: '01. Encode', detail: 'Shared 128-d Embedding + Dropout(0.3) -> BiLSTM (256-d L2)' },
      { step: '02. Compare', detail: 'Euclidean distance across 404,348 Quora pairs (52K vocab)' },
      { step: '03. Gate', detail: 'Val-tuned threshold (< 0.6947) -> 80.67% Test Acc · 0.751 F1' },
    ],
    metrics: [
      { label: 'Test Accuracy', value: '80.67%' },
      { label: 'Duplicate F1', value: '0.751' },
      { label: 'Training Set', value: '283K Pairs' },
    ],
    projectId: 'siamese-bilstm-quora',
  },
  {
    id: 'spec-seq2seq',
    filename: 'seq2seq_nmt.py',
    title: 'Sequence-to-Sequence NMT',
    runtime: 'PyTorch · LSTM · Greedy Decode',
    summary: 'Vanilla Encoder–Decoder LSTM translating English to French from raw bilingual pairs with custom vocabularies.',
    stages: [
      { step: '01. Tokenize', detail: 'Regex normalization + <pad>/<unk>/<start>/<end> vocab maps' },
      { step: '02. Encode', detail: 'LSTM Encoder compresses source sequence into hidden context' },
      { step: '03. Decode', detail: 'Autoregressive LSTM Decoder with masked CrossEntropyLoss' },
    ],
    metrics: [
      { label: 'Language Pair', value: 'EN → FR (fra.txt)' },
      { label: 'Training Run', value: '20 Epochs · Adam' },
      { label: 'Checkpoint', value: 'seq2seq_checkpoint.pt' },
    ],
    projectId: 'sequence2sequence-models',
  },
  {
    id: 'spec-naive-bayes',
    filename: 'naive_bayes.py',
    title: 'Naive Bayes NLP Classifier',
    runtime: 'Scikit-learn · NLTK · TF-IDF',
    summary: 'First-principles Multinomial Naive Bayes evaluated across 18,846 20-Newsgroups documents with feature ablations.',
    stages: [
      { step: '01. Clean', detail: 'Lowercasing, digit stripping, NLTK tokenization & lemmatization' },
      { step: '02. Vectorize', detail: 'Ablation across CountVectorizer, raw TF-IDF & uni+bigrams' },
      { step: '03. Classify', detail: 'MultinomialNB log-likelihood scoring across 20 topic classes' },
    ],
    metrics: [
      { label: 'Benchmark', value: '18,846 Docs' },
      { label: 'Target Classes', value: '20 Newsgroups' },
      { label: 'Ablations', value: 'BoW vs. TF-IDF' },
    ],
    projectId: 'naive-bayes-nlp',
  },
];

// Direct verified GitHub repository links under https://github.com/vishnusai2005
const GITHUB_BASE = 'https://github.com/vishnusai2005';

export const PROJECTS: ProjectItem[] = [
  {
    id: 'siamese-bilstm-quora',
    title: 'Duplicate Question Detection — Siamese BiLSTM',
    shortTag: 'Deep Learning · Semantic Similarity',
    category: 'Deep Learning & NLP',
    featured: true,
    schematicType: 'siamese',
    summary:
      'From-scratch PyTorch Siamese BiLSTM trained end-to-end on 404,348 real Quora question pairs (no pre-trained weights), reaching 80.67% test accuracy and 0.751 Duplicate F1 using L2-normalized 256-d embeddings and a validation-tuned Euclidean threshold.',
    problem:
      'Q&A forums, support portals, and FAQ engines struggle with paraphrased duplicate questions where simple lexical overlap fails. Building a reliable neural similarity model requires shared-weight encoding and strict leakage-free threshold calibration.',
    architecture:
      'Passed both tokenized questions (padded to length 22 across a 52,062-token vocabulary) through a shared 128-d Embedding layer with Dropout(0.3) and a shared Bidirectional LSTM (hidden 128 -> concatenated 256-d L2-normalized vector). Computed Euclidean distance with a threshold (< 0.6947) tuned strictly on the validation split before final evaluation on 60,653 unseen test pairs.',
    pipelineSteps: [
      'Clean, Tokenize & Pad Pairs to 22 Tokens (404,348 Quora Pairs · 52K Vocab)',
      'Shared 128-d Embedding + Dropout(0.3) → Shared BiLSTM Encoder',
      'Concat Forward & Backward States → 256-d L2-Normalized Vectors',
      'Euclidean Distance Gate (< 0.6947) → 80.67% Test Accuracy · 0.751 F1',
    ],
    metrics: [
      { label: 'Test Accuracy', value: '80.67% (vs 63.1% base)' },
      { label: 'Duplicate F1', value: '0.751 (60.6K Test Pairs)' },
      { label: 'Dataset Scale', value: '404,348 Quora Pairs' },
      { label: 'Decision Gate', value: 'Euclidean d < 0.6947' },
    ],
    stack: ['PyTorch', 'Siamese BiLSTM', 'Metric Learning', 'NLP', 'Python'],
    repoSlug: 'siamense_networks_Quora',
    repoUrl: `${GITHUB_BASE}/siamense_networks_Quora`,
  },
  {
    id: 'sequence2sequence-models',
    title: 'Sequence-to-Sequence Neural Machine Translation',
    shortTag: 'NLP · Encoder–Decoder LSTM',
    category: 'Deep Learning & NLP',
    featured: true,
    schematicType: 'seq2seq',
    summary:
      'From-scratch PyTorch Encoder–Decoder LSTM Seq2Seq architecture trained on English–French bilingual sentence pairs (fra.txt) with custom vocabulary indexing, masked loss, saved checkpoints, and greedy autoregressive decoding.',
    problem:
      'Translating variable-length sequences across languages with different word orders and diacritics requires decoupling source encoding from target generation while preventing padding tokens from corrupting gradients.',
    architecture:
      'Built a clean PyTorch TranslationDataset & DataLoader pipeline over cleaned English–French pairs with explicit <pad>, <unk>, <start>, and <end> tokens. Paired an LSTM Encoder compressing source sentences into fixed context states with an LSTM Decoder trained for 20 epochs using padding-masked CrossEntropyLoss, Adam optimization, saved weights (seq2seq_checkpoint.pt), and a greedy inference loop.',
    pipelineSteps: [
      'Text Normalization & Bilingual Vocab Mapping (fra.txt)',
      'Padded Batching & 85/15 Train–Validation Split',
      'PyTorch LSTM Encoder → Context Vector → LSTM Decoder',
      'Masked CrossEntropyLoss (20 Epochs) & Greedy Translation Inference',
    ],
    metrics: [
      { label: 'Architecture', value: 'Vanilla LSTM Seq2Seq' },
      { label: 'Translation Task', value: 'English → French' },
      { label: 'Training Setup', value: '20 Epochs · Adam 1e-3' },
      { label: 'Saved Artifact', value: 'seq2seq_checkpoint.pt' },
    ],
    stack: ['PyTorch', 'LSTM', 'Seq2Seq', 'NLP', 'Greedy Decoding'],
    repoSlug: 'sequence2sequence_models',
    repoUrl: `${GITHUB_BASE}/sequence2sequence_models`,
    demoUrl: `${GITHUB_BASE}/Grammar-Correction-using-Seq2Seq-Model`,
    demoLabel: 'Grammar Correction Seq2Seq',
  },
  {
    id: 'naive-bayes-nlp',
    title: 'Naive Bayes Text Classifier — First-Principles NLP',
    shortTag: 'NLP · Probabilistic Modeling',
    category: 'Deep Learning & NLP',
    schematicType: 'naivebayes',
    summary:
      'From-first-principles implementation of Multinomial Naive Bayes starting from manual Bayes probability math and scaling through BoW vs. TF-IDF feature ablations on the 18,846-document 20 Newsgroups benchmark with a self-audited engineering trail.',
    problem:
      'High-dimensional sparse text routing requires fast, interpretable probabilistic baselines—and rigorous experimental auditing to catch subtle tokenization bugs, dataset loading failures, and small-sample failure modes instead of hiding them.',
    architecture:
      'Structured across five progressively harder NLP experiments: hand-computed P(spam|words) derivations, an end-to-end lemmatized uni+bigram TF-IDF pipeline, a full 18,846-document 20-class Newsgroups ablation comparing raw CountVectorizer, raw TF-IDF, and preprocessed TF-IDF with MultinomialNB, plus noisy informal tweet sentiment stress testing.',
    pipelineSteps: [
      'Manual Bayes Theorem Probability Derivations',
      'NLTK Normalization, Digit-Stripping & Lemmatization',
      'Feature Ablation: CountVectorizer vs. Raw & Preprocessed TF-IDF',
      'MultinomialNB Benchmark on 18,846 Documents (20 Classes)',
    ],
    metrics: [
      { label: 'Benchmark Scale', value: '18,846 Documents' },
      { label: 'Topic Classes', value: '20 Newsgroups' },
      { label: 'Feature Pipelines', value: 'BoW · TF-IDF · N-grams' },
    ],
    stack: ['Python', 'Scikit-learn', 'NLTK', 'TF-IDF', 'Pandas'],
    repoSlug: 'NAVIE_BYES_NLP',
    repoUrl: `${GITHUB_BASE}/NAVIE_BYES_NLP`,
  },
  {
    id: 'bilstm-ner',
    title: 'Named Entity Recognition (BiLSTM)',
    shortTag: 'NLP · Sequence Modeling',
    category: 'Deep Learning & NLP',
    schematicType: 'sequence',
    summary:
      'Trained a PyTorch Bidirectional LSTM NER model across 47,959 sentences, achieving an 82% Micro F1-score with custom tokenization and evaluation pipelines.',
    problem:
      'Extracting structured entities from noisy unstructured text requires capturing both left-to-right and right-to-left syntactic context while handling severe class imbalance dominated by non-entity ("O") tokens.',
    architecture:
      'Built a complete PyTorch sequence-labeling stack from raw corpus ingestion: custom vocabulary & padding collators, embedding layer feeding stacked Bidirectional LSTMs, masked loss computation ignoring pad indices, and token-level precision/recall/Micro-F1 reporting via Scikit-learn.',
    pipelineSteps: [
      '47,959-Sentence Corpus & Custom Tokenizer',
      'Dynamic Padding & Sequence Masking',
      'Stacked PyTorch BiLSTM Encoder',
      'Linear Tag Classifier -> 82% Micro F1',
    ],
    metrics: [
      { label: 'Micro F1-Score', value: '82.0%' },
      { label: 'Dataset Volume', value: '47,959 Sentences' },
      { label: 'Model Type', value: 'Bidirectional LSTM' },
    ],
    stack: ['PyTorch', 'BiLSTM', 'NLP', 'Scikit-learn'],
    repoSlug: 'BILSTM_NAME_ENTITY_RECOGNITION',
    repoUrl: `${GITHUB_BASE}/BILSTM_NAME_ENTITY_RECOGNITION`,
  },
  {
    id: 'nlp-semantic-search-airline',
    title: 'NLP Semantic Search Engine & Airline Sentiment Analysis',
    shortTag: 'Information Retrieval · Unsupervised ML',
    category: 'Deep Learning & NLP',
    summary:
      'Semantic search engine (nlp-semantic-search-engine) alongside a USA airline complaint analyzer combining TF-IDF retrieval, Word2Vec embeddings, and K-Means clustering.',
    problem:
      'Keyword-only search fails on paraphrased domain queries, and raw customer complaint streams hide recurring operational failure themes without structured clustering.',
    architecture:
      'Implemented a dual-stage NLP retrieval and clustering suite: lexical TF-IDF baselines contrasted against dense Gensim Word2Vec vector spaces for semantic query ranking, paired with K-Means unsupervised topic discovery across USA airline passenger reviews.',
    pipelineSteps: [
      'NLTK Normalization & Lemmatization',
      'TF-IDF + Word2Vec Vectorization',
      'Cosine Similarity Semantic Ranking',
      'K-Means Complaint Cluster Discovery',
    ],
    metrics: [
      { label: 'Retrieval Modes', value: 'TF-IDF + Word2Vec' },
      { label: 'Clustering', value: 'K-Means Unsupervised' },
      { label: 'Repository', value: 'nlp-semantic-search-engine' },
    ],
    stack: ['Python', 'Word2Vec', 'TF-IDF', 'K-Means', 'NLTK', 'Gensim'],
    repoSlug: 'nlp-semantic-search-engine',
    repoUrl: `${GITHUB_BASE}/nlp-semantic-search-engine`,
    demoUrl: `${GITHUB_BASE}/US-Airline-Tweet-Intelligence`,
    demoLabel: 'Airline Sentiment Repo',
  },
  {
    id: 'dl-from-scratch-higgs',
    title: 'Deep Learning & Optimizers from Scratch + HIGGS Out-of-Core MLP',
    shortTag: 'Core Deep Learning',
    category: 'Deep Learning & NLP',
    summary:
      'Implemented neural networks, RNNs, backpropagation, and custom optimizers (SGD, Nesterov, RMSprop, Adam, AdaGrad) in pure NumPy, plus an out-of-core PyTorch MLP classifier on the massive HIGGS physics dataset.',
    problem:
      'Relying solely on autograd hides vanishing gradients, optimizer momentum dynamics, and I/O bottlenecks that appear when training on multi-gigabyte tabular datasets exceeding system RAM.',
    architecture:
      'Engineered matrix-level forward/backward passes, recurrent BPTT cells, and five gradient optimizers in pure NumPy to verify gradient flow numerically. Extended the study to scale with a chunked out-of-core PyTorch streaming dataset pipeline training a deep MLP on the massive HIGGS boson dataset.',
    pipelineSteps: [
      'Pure NumPy Forward & Backprop Derivations',
      '5 Optimizers: SGD, Nesterov, RMSprop, Adam, AdaGrad',
      'Chunked Out-of-Core Streaming DataLoader',
      'PyTorch MLP Training on HIGGS Physics Data',
    ],
    metrics: [
      { label: 'Custom Optimizers', value: '5 Implemented' },
      { label: 'Core Engine', value: 'Pure NumPy (0 Autograd)' },
      { label: 'Scale Benchmark', value: 'HIGGS Out-of-Core' },
    ],
    stack: ['NumPy', 'PyTorch', 'Optimization', 'Out-of-Core Training'],
    repoSlug: 'Backpropogation_DeepLearning',
    repoUrl: `${GITHUB_BASE}/Backpropogation_DeepLearning`,
    demoUrl: `${GITHUB_BASE}/Adam-Optimizers`,
    demoLabel: 'Optimizers Repo',
  },
  {
    id: 'auto-vision-ocr',
    title: 'AUTO VISION — Real-Time Object & Text Recognition',
    shortTag: 'Computer Vision',
    category: 'Computer Vision & ML',
    summary:
      'End-to-end computer vision pipeline combining YOLOv8 object detection, CNNs, and OCR for automated visual inspection.',
    problem:
      'Automated inspection workflows require simultaneously localizing physical objects in live frames and extracting clean alphanumeric text from detected regions under varying lighting.',
    architecture:
      'Chained a YOLOv8 detector for real-time bounding-box localization with region-of-interest cropping, CNN-based visual classification, and OCR post-processing to produce structured scene detections and readable text labels.',
    pipelineSteps: [
      'Frame Ingestion & Normalization',
      'YOLOv8 Real-Time Bounding Box Detection',
      'ROI Cropping & CNN Feature Classification',
      'OCR Text Extraction & Structured Output',
    ],
    metrics: [
      { label: 'Detector', value: 'YOLOv8' },
      { label: 'Pipeline', value: 'Detection + CNN + OCR' },
      { label: 'Target', value: 'Real-Time Inspection' },
    ],
    stack: ['YOLOv8', 'PyTorch', 'CNN', 'OCR'],
    repoSlug: 'DIgital_image_cv',
    repoUrl: `${GITHUB_BASE}/DIgital_image_cv`,
  },
  {
    id: 'delivery-duration-prediction',
    title: 'Delivery Duration Prediction — ETA Regression Pipeline',
    shortTag: 'Applied ML · Operational Forecasting',
    category: 'Computer Vision & ML',
    summary:
      'End-to-end food-delivery ETA regression pipeline trained on 157,064 historical orders with domain-engineered fleet features (avg_item_price, free_dashers, busy_ratio), two-strategy imputation, and 5-fold cross-validated Linear Regression.',
    problem:
      'Unpredictable delivery ETAs directly drive customer churn and fleet dispatch bottlenecks. Raw logistics tables contain missing dasher telemetry (~8.2%), skewed order distributions, and high-cardinality store categories that must be cleaned without data leakage.',
    architecture:
      'Built a reproducible Scikit-learn regression workflow covering EDA, median/mode imputation, custom fleet supply-demand feature engineering (avg_item_price, free_dashers, busy_ratio), LabelEncoder + StandardScaler fitted strictly on the 80/20 train split, and 5-fold GridSearchCV & RandomizedSearchCV benchmarking with unified MSE/MAE/RMSE/R² evaluation.',
    pipelineSteps: [
      'EDA & Missing-Value Imputation (Median + Mode across 157,064 Orders)',
      'Fleet Feature Engineering: avg_item_price, free_dashers & busy_ratio',
      'Leakage-Safe LabelEncoding, 80/20 Split & StandardScaler Fitting',
      'OLS Linear Regression + 5-Fold GridSearchCV / RandomizedSearchCV Evaluation',
    ],
    metrics: [
      { label: 'Training Dataset', value: '157,064 Orders' },
      { label: 'Engineered Features', value: '3 Fleet Signals' },
      { label: 'Cross-Validation', value: '5-Fold CV · RMSE 885.6' },
    ],
    stack: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Linear Regression'],
    repoSlug: 'Delivery-Duration-Prediction',
    repoUrl: `${GITHUB_BASE}/Delivery-Duration-Prediction`,
  },
  {
    id: 'vitamin-deficiency-ensemble',
    title: 'Ensemble Learning for Vitamin Deficiency Diagnosis',
    shortTag: 'Clinical ML · Voting vs. Stacking',
    category: 'Computer Vision & ML',
    summary:
      'Comparative 5-class clinical nutrient deficiency classification pipeline benchmarking Decision Tree, KNN, and Random Forest (96.72%) against Soft Voting (90.47%) and mlxtend Stacking with a Logistic Regression meta-learner (93.59%).',
    problem:
      'Ensemble methods are often treated as guaranteed accuracy boosters without empirical verification. Diagnosing multi-class vitamin deficiencies across 30+ demographic, dietary, and serum biomarker signals requires leakage-free preprocessing and honest base-vs-ensemble benchmarking.',
    architecture:
      'Engineered a train-fit-only preprocessing pipeline (mode imputation, LabelEncoder, StandardScaler) across 30+ clinical and lifestyle features, then benchmarked three base learners (Decision Tree 76.25%, KNN 76.72%, Random Forest 96.72%) head-to-head against a Soft Voting Classifier (90.47%) and a two-layer mlxtend StackingClassifier (KNN + DT base -> Logistic Regression meta-learner, 93.59%).',
    pipelineSteps: [
      'Train-Only Mode Imputation, LabelEncoding & StandardScaler (30+ Features)',
      'Base Learners: Decision Tree (76.25%), KNN (76.72%) & Random Forest (96.72%)',
      'Parallel Soft Voting Classifier (90.47%) vs. mlxtend Stacking (93.59%)',
      'Held-Out 20% Test Evaluation & Empirical Ensemble Trade-Off Analysis',
    ],
    metrics: [
      { label: 'Top Model', value: 'Random Forest · 96.72%' },
      { label: 'Stacking Ensemble', value: '93.59% (+17% vs Base)' },
      { label: 'Classification Task', value: '5-Class Clinical Diagnosis' },
    ],
    stack: ['Python', 'Scikit-learn', 'mlxtend', 'Stacking', 'Pandas'],
    repoSlug: '-Ensemble-Learning-for-Vitamin-Deficiency-Diagnosis',
    repoUrl: `${GITHUB_BASE}/-Ensemble-Learning-for-Vitamin-Deficiency-Diagnosis`,
  },
  {
    id: 'kmeans-customer-segmentation',
    title: 'Mall Customer Segmentation — K-Means Clustering',
    shortTag: 'Unsupervised ML · Customer Segmentation',
    category: 'Computer Vision & ML',
    summary:
      'Unsupervised K-Means clustering pipeline segmenting 200 mall customers into 5 validated behavioral personas using StandardScaler preprocessing and three-way K selection (Elbow WCSS 65.57, peak Silhouette Score 0.555, and Dunn Index).',
    problem:
      'One-size-fits-all retail promotions waste marketing spend when customers differ dramatically in income and purchasing behavior—yet raw transaction tables have no ground-truth segment labels and unscaled features skew Euclidean distances.',
    architecture:
      'Cleaned Mall_Customers.csv by dropping CustomerID, encoding Gender, and standardizing Annual Income and Spending Score via StandardScaler. Swept K=1..10 and cross-validated K=5 using WCSS Elbow inflection (65.57), peak Silhouette cohesion (0.555), and Dunn Index outlier analysis, then inverse-transformed centroids back to business units for interpretable segment profiling.',
    pipelineSteps: [
      'EDA, CustomerID Removal & StandardScaler Feature Normalization',
      'K=1..10 Sweep with Three-Way Validation (Elbow, Silhouette & Dunn)',
      'Production K-Means Clustering at Validated K=5 (Silhouette 0.555)',
      'Centroid Inverse-Transform & Actionable Persona Labeling',
    ],
    metrics: [
      { label: 'Silhouette Score', value: '0.555 (Peak at K=5)' },
      { label: 'Validation Suite', value: 'Elbow · Silhouette · Dunn' },
      { label: 'Customer Segments', value: '5 Actionable Personas' },
    ],
    stack: ['Python', 'Scikit-learn', 'K-Means', 'Pandas', 'Matplotlib'],
    repoSlug: 'k_means_clustering',
    repoUrl: `${GITHUB_BASE}/k_means_clustering`,
  },
];

export const ENGINEERING_PRINCIPLES: EngineeringPrinciple[] = [
  {
    index: '01',
    title: 'First-Principles Math & Code',
    subtitle: 'NumPy derivations before framework abstractions',
    description:
      'Implementing backpropagation, RNN cells, and Adam/RMSprop/Nesterov optimizers from scratch in pure NumPy before scaling architectures in PyTorch—so gradient instabilities and loss dynamics are never black boxes.',
    proof: 'Pure NumPy Backprop · 5 Custom Optimizers · PyTorch Seq2Seq',
  },
  {
    index: '02',
    title: 'Efficient & Local AI',
    subtitle: 'Low-latency inference on consumer silicon',
    description:
      'Optimizing real-world inference on Apple Silicon using MLX, ONNX Runtime, compact PyTorch sequence models, and quantized local LLMs that run efficiently with minimal latency overhead.',
    proof: 'Apple MLX · ONNX Runtime · Quantized Local LLMs',
  },
  {
    index: '03',
    title: 'Full-Pipeline Execution',
    subtitle: 'Shipping models beyond notebooks',
    description:
      'Moving from data curation and evaluation metrics straight to production endpoints—deploying Gradio apps on Hugging Face Spaces, FastAPI vector-search backends, RAG stacks (LangChain, Chroma), and Django web services.',
    proof: 'FastAPI + FAISS · Django (Learning) · Hugging Face Spaces',
  },
];

export const EXPERIENCE_MILESTONES: ExperienceMilestone[] = [
  {
    id: 'iit-tirupati-bootcamp',
    period: 'Boot Camp',
    role: 'IIT Tirupati Startup Boot Camp ("Innovation to Investment")',
    organization: 'Hosted by IITTNiF & APIS',
    location: 'Tirupati, India',
    kind: 'Venture & Prototyping',
    highlights: [
      'Designed, built, and pitched a working technical MVP from concept validation to investor presentation.',
      'Translated AI/software engineering capabilities into a defensible product architecture.',
    ],
  },
  {
    id: 'hackathons',
    period: '2025',
    role: 'Hack MSC 2.0 National Hackathon & Code Rush 2K25',
    organization: 'SRM University-AP & Mohan Babu University',
    location: 'National Competition',
    kind: 'Rapid Prototyping',
    highlights: [
      'Architected and shipped end-to-end prototypes under tight national hackathon execution deadlines.',
      'Balanced model accuracy, system reliability, and live demo stability under time constraints.',
    ],
  },
  {
    id: 'mbu-btech',
    period: '2023 — 2027',
    role: 'B.Tech in Computer Science & Engineering (AI & ML)',
    organization: 'Mohan Babu University',
    location: 'Tirupati, India',
    kind: 'Academic Foundation · 8.71 CGPA',
    highlights: [
      'Maintaining an 8.71 CGPA alongside continuous open-source AI systems building and backend engineering.',
      'Focused coursework and independent research in Deep Learning, Seq2Seq NLP, Computer Vision, and LLM Systems.',
    ],
  },
];

export const STACK_CATEGORIES: StackCategory[] = [
  {
    id: 'core-ai',
    title: 'Core AI & Deep Learning',
    subtitle: 'Modeling, training loops & mathematical foundations',
    items: ['PyTorch', 'NumPy', 'Transformers', 'BiLSTM', 'YOLOv8', 'Scikit-learn', 'XGBoost', 'SciPy'],
  },
  {
    id: 'llm-inference',
    title: 'LLMs, RAG & Local Inference',
    subtitle: 'Quantized edge execution, vector search & agent tooling',
    items: ['Apple MLX', 'Ollama', 'LM Studio', 'ONNX', 'LangChain', 'Chroma', 'FAISS', 'MCP'],
  },
  {
    id: 'data-nlp',
    title: 'Data & NLP',
    subtitle: 'Text representation, retrieval & statistical analysis',
    items: ['Pandas', 'Word2Vec', 'TF-IDF', 'NLTK', 'Gensim', 'Matplotlib', 'Seaborn'],
  },
  {
    id: 'engineering',
    title: 'Engineering & Deployment',
    subtitle: 'Production APIs, web backends & interactive demos',
    items: ['Python', 'Django (Learning)', 'FastAPI', 'Flask', 'Gradio', 'React', 'Git', 'Hugging Face Spaces', 'Linux/macOS'],
  },
];
