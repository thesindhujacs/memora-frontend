// src/mocks/data.js

export const subjects = [
  { id: 'subj-1', name: 'Artificial Intelligence' },
  { id: 'subj-2', name: 'Cybersecurity' },
]

export const topics = [
  { id: 'topic-1', subjectId: 'subj-1', name: 'Neural Networks', itemCount: 6 },
  { id: 'topic-2', subjectId: 'subj-1', name: 'Reinforcement Learning', itemCount: 4 },
  { id: 'topic-3', subjectId: 'subj-1', name: 'Natural Language Processing', itemCount: 5 },
  { id: 'topic-4', subjectId: 'subj-2', name: 'Cryptography', itemCount: 7 },
  { id: 'topic-5', subjectId: 'subj-2', name: 'Network Security', itemCount: 5 },
]

export const sessions = [
  {
    id: 'sess-1',
    heading: 'Deep dive into transformer architectures and attention mechanisms',
    date: '2025-05-26T14:30:00Z',
    itemCount: 8,
  },
  {
    id: 'sess-2',
    heading: 'Cryptographic primitives and public key infrastructure',
    date: '2025-05-24T10:00:00Z',
    itemCount: 6,
  },
  {
    id: 'sess-3',
    heading: 'Policy gradient methods and Q-learning fundamentals',
    date: '2025-05-21T09:15:00Z',
    itemCount: 5,
  },
]

export const contentItems = [
  {
    id: 'c-1', topicId: 'topic-1', sessionId: 'sess-1',
    type: 'TEXT',
    title: 'The Illustrated Transformer',
    preview: 'A visual guide to the transformer architecture that revolutionized NLP. The transformer uses self-attention mechanisms to process sequences in parallel rather than sequentially, allowing it to capture long-range dependencies efficiently.',
    fullContent: `A visual guide to the transformer architecture that revolutionized NLP.

The transformer uses self-attention mechanisms to process sequences in parallel rather than sequentially, allowing it to capture long-range dependencies efficiently.

**Self-Attention**
Each token in the sequence attends to every other token, computing a weighted sum based on query-key dot products. This allows the model to understand context regardless of distance in the sequence.

**Multi-Head Attention**
Instead of a single attention function, transformers use multiple attention heads in parallel. Each head learns different relationship patterns — one might focus on syntactic relationships, another on semantic ones.

**Positional Encoding**
Since transformers process all positions simultaneously, positional encoding is added to inject sequence order information using sinusoidal functions.

The architecture has since become foundational for GPT, BERT, and virtually all modern large language models.`,
    url: 'https://jalammar.github.io/illustrated-transformer/',
    dateSaved: '2025-05-26T14:35:00Z',
  },
  {
    id: 'c-2', topicId: 'topic-1', sessionId: 'sess-1',
    type: 'IMAGE',
    title: 'Backpropagation Diagram',
    preview: 'A diagram showing the flow of gradients through a multi-layer neural network during the backward pass. Gradients are computed layer by layer using the chain rule of calculus.',
    fullContent: 'A diagram showing the flow of gradients through a multi-layer neural network during the backward pass. Gradients are computed layer by layer using the chain rule of calculus. Each neuron receives the upstream gradient and multiplies it by the local gradient to produce the downstream gradient.',
    url: 'https://cs231n.github.io/optimization-2/',
    dateSaved: '2025-05-26T15:10:00Z',
  },
  {
    id: 'c-3', topicId: 'topic-1', sessionId: 'sess-1',
    type: 'NOTE',
    title: 'Key insight: attention is just dot product similarity',
    preview: 'The core intuition behind attention: query vectors ask a question, key vectors describe what each token contains, and value vectors hold the actual information to retrieve. Attention score = softmax(QK^T / sqrt(d_k)) * V.',
    fullContent: `Key insight: attention is just dot product similarity

The core intuition behind attention:
- Query vectors (Q) ask a question
- Key vectors (K) describe what each token contains  
- Value vectors (V) hold the actual information to retrieve

Attention score = softmax(QK^T / sqrt(d_k)) * V

The sqrt(d_k) scaling prevents dot products from growing too large in high dimensions, which would push softmax into regions with tiny gradients.

This is essentially a soft, differentiable lookup table — instead of retrieving one entry, you get a weighted mixture of all entries.`,
    url: null,
    dateSaved: '2025-05-26T15:45:00Z',
  },
  {
    id: 'c-4', topicId: 'topic-1', sessionId: 'sess-3',
    type: 'PDF',
    title: 'Attention Is All You Need — Vaswani et al.',
    preview: 'The original transformer paper introducing the model that replaced recurrent architectures for sequence-to-sequence tasks. Proposes multi-head attention and positional encodings as the sole mechanism for sequence modelling.',
    fullContent: 'The original transformer paper introducing the model that replaced recurrent architectures for sequence-to-sequence tasks. Proposes multi-head attention and positional encodings as the sole mechanism for sequence modelling. Achieved state-of-the-art on WMT 2014 English-to-German and English-to-French translation tasks. Published at NeurIPS 2017.',
    url: 'https://arxiv.org/abs/1706.03762',
    dateSaved: '2025-05-21T09:20:00Z',
  },
  {
    id: 'c-5', topicId: 'topic-1', sessionId: 'sess-3',
    type: 'TEXT',
    title: 'Activation Functions Compared: ReLU vs GELU vs Swish',
    preview: 'An in-depth comparison of modern activation functions used in deep learning. ReLU remains popular for its simplicity, but GELU and Swish provide smoother gradients that improve training in transformer models.',
    fullContent: 'An in-depth comparison of modern activation functions used in deep learning. ReLU remains popular for its simplicity, but GELU and Swish provide smoother gradients that improve training in transformer models. GELU is defined as x * Phi(x) where Phi is the CDF of a standard Gaussian — this makes outputs stochastic during training.',
    url: 'https://ml-explained.com/blog/activation-functions',
    dateSaved: '2025-05-21T10:00:00Z',
  },
  {
    id: 'c-6', topicId: 'topic-1', sessionId: 'sess-1',
    type: 'TEXT',
    title: 'Batch Normalisation vs Layer Normalisation',
    preview: 'Understanding the differences between batch norm and layer norm. Batch norm normalises across the batch dimension, making it sensitive to batch size. Layer norm normalises across the feature dimension, making it suitable for transformers.',
    fullContent: 'Understanding the differences between batch norm and layer norm. Batch norm normalises across the batch dimension, making it sensitive to batch size. Layer norm normalises across the feature dimension, making it suitable for transformers and variable-length sequences where batch norm would be unstable.',
    url: 'https://paperswithcode.com/methods/category/normalization',
    dateSaved: '2025-05-26T16:00:00Z',
  },
  {
    id: 'c-7', topicId: 'topic-2', sessionId: 'sess-3',
    type: 'TEXT',
    title: 'Q-Learning and the Bellman Equation',
    preview: 'Q-learning is a model-free reinforcement learning algorithm that learns the value of actions in states. The Bellman equation expresses the optimal Q-value recursively: Q(s,a) = r + gamma * max Q(s\', a\').',
    fullContent: `Q-learning is a model-free reinforcement learning algorithm that learns the value of actions in states.

The Bellman equation expresses the optimal Q-value recursively:
Q(s,a) = r + gamma * max Q(s', a')

Where:
- s = current state
- a = action taken
- r = immediate reward
- gamma = discount factor (0 to 1)
- s' = next state

The algorithm converges to the optimal policy under mild conditions — as long as all state-action pairs are visited infinitely often.`,
    url: 'https://www.cs.toronto.edu/~vmnih/docs/dqn.pdf',
    dateSaved: '2025-05-21T09:30:00Z',
  },
  {
    id: 'c-8', topicId: 'topic-2', sessionId: 'sess-3',
    type: 'NOTE',
    title: 'Difference between on-policy and off-policy learning',
    preview: 'On-policy methods (SARSA) learn the value of the policy being followed. Off-policy methods (Q-learning, DQN) learn the optimal policy regardless of the behaviour policy. Off-policy allows learning from old data replays.',
    fullContent: `On-policy methods (SARSA) learn the value of the policy being followed.

Off-policy methods (Q-learning, DQN) learn the optimal policy regardless of the behaviour policy.

Key practical difference:
- SARSA uses the next action actually taken: Q(s,a) += alpha * [r + gamma * Q(s', a') - Q(s,a)]
- Q-learning uses the greedy next action: Q(s,a) += alpha * [r + gamma * max_a' Q(s', a') - Q(s,a)]

Off-policy allows learning from old data in experience replay buffers, which is why DQN uses Q-learning.`,
    url: null,
    dateSaved: '2025-05-21T10:15:00Z',
  },
  {
    id: 'c-9', topicId: 'topic-2', sessionId: 'sess-3',
    type: 'PDF',
    title: 'Playing Atari with Deep Reinforcement Learning — DeepMind',
    preview: 'The seminal DQN paper showing deep RL can learn to play Atari games from raw pixels. Uses experience replay and a target network to stabilise training.',
    fullContent: 'The seminal DQN paper showing deep RL can learn to play Atari games from raw pixels. Uses experience replay and a target network to stabilise training. Achieved superhuman performance on 29 of 49 Atari games, demonstrating that a single RL algorithm can master diverse tasks when paired with deep convolutional networks.',
    url: 'https://arxiv.org/abs/1312.5602',
    dateSaved: '2025-05-21T11:00:00Z',
  },
  {
    id: 'c-10', topicId: 'topic-2', sessionId: 'sess-3',
    type: 'IMAGE',
    title: 'Policy Gradient Methods Overview',
    preview: 'Visual overview of policy gradient methods including REINFORCE, Actor-Critic, PPO, and SAC. Shows the tradeoffs between sample efficiency, stability, and implementation complexity.',
    fullContent: 'Visual overview of policy gradient methods including REINFORCE, Actor-Critic, PPO, and SAC. Shows the tradeoffs between sample efficiency, stability, and implementation complexity. PPO is generally considered the best tradeoff for practical use cases due to its stability with relatively simple implementation.',
    url: 'https://lilianweng.github.io/posts/2018-04-08-policy-gradient/',
    dateSaved: '2025-05-21T11:30:00Z',
  },
  {
    id: 'c-11', topicId: 'topic-4', sessionId: 'sess-2',
    type: 'TEXT',
    title: 'RSA Encryption: How Public Key Cryptography Works',
    preview: 'RSA relies on the computational hardness of factoring large semiprime numbers. The public key is (n, e) and the private key is (n, d), where n = p*q for large primes p and q. Encryption: c = m^e mod n. Decryption: m = c^d mod n.',
    fullContent: `RSA relies on the computational hardness of factoring large semiprime numbers.

Key generation:
1. Choose two large primes p and q
2. Compute n = p * q
3. Compute phi(n) = (p-1)(q-1)
4. Choose e such that gcd(e, phi(n)) = 1
5. Compute d = e^(-1) mod phi(n)

Public key: (n, e)
Private key: (n, d)

Encryption: c = m^e mod n
Decryption: m = c^d mod n

Security depends on the difficulty of factoring n back into p and q. Modern RSA uses 2048 or 4096-bit keys.`,
    url: 'https://brilliant.org/wiki/rsa-encryption/',
    dateSaved: '2025-05-24T10:10:00Z',
  },
  {
    id: 'c-12', topicId: 'topic-4', sessionId: 'sess-2',
    type: 'NOTE',
    title: 'Why RSA padding matters (PKCS#1 v1.5 vs OAEP)',
    preview: 'Raw RSA is deterministic and malleable. PKCS#1 v1.5 padding was broken by Bleichenbacher\'s oracle attack in 1998. OAEP (Optimal Asymmetric Encryption Padding) is the current standard. Always use OAEP in new systems.',
    fullContent: `Raw RSA is deterministic and malleable — same plaintext always produces same ciphertext. This leaks information.

PKCS#1 v1.5 padding adds random bytes but was broken by Bleichenbacher's 1998 oracle attack, which could decrypt messages via adaptive chosen-ciphertext attacks against SSL/TLS servers.

OAEP (Optimal Asymmetric Encryption Padding) provides:
- Semantic security (CCA2)
- Randomised encryption
- Proved secure in the random oracle model

Always use RSA-OAEP (with SHA-256) in new systems. Never use PKCS#1 v1.5 for new code.`,
    url: null,
    dateSaved: '2025-05-24T10:45:00Z',
  },
  {
    id: 'c-13', topicId: 'topic-4', sessionId: 'sess-2',
    type: 'PDF',
    title: 'TLS 1.3 — RFC 8446',
    preview: 'The TLS 1.3 specification. Major changes from TLS 1.2 include removal of weak cipher suites, 0-RTT resumption, and a redesigned handshake that removes a round trip.',
    fullContent: 'The TLS 1.3 specification. Major changes from TLS 1.2 include removal of weak cipher suites (RSA key exchange, CBC mode ciphers), 0-RTT resumption for low-latency reconnection, and a redesigned handshake that reduces latency by one round trip. Forward secrecy is now mandatory via ECDHE key exchange.',
    url: 'https://datatracker.ietf.org/doc/html/rfc8446',
    dateSaved: '2025-05-24T11:30:00Z',
  },
  {
    id: 'c-14', topicId: 'topic-5', sessionId: 'sess-2',
    type: 'TEXT',
    title: 'The OSI Model and Where Attacks Happen',
    preview: 'A mapping of common network attacks to OSI layers. Layer 2: ARP spoofing, MAC flooding. Layer 3: IP spoofing, routing attacks. Layer 4: SYN floods, port scanning. Layer 7: SQL injection, XSS, CSRF.',
    fullContent: `A mapping of common network attacks to OSI layers.

Layer 2 (Data Link): ARP spoofing, MAC flooding, VLAN hopping
Layer 3 (Network): IP spoofing, ICMP redirect attacks, routing table poisoning
Layer 4 (Transport): SYN flood DoS, port scanning, session hijacking
Layer 5-6 (Session/Presentation): SSL stripping, protocol downgrade attacks
Layer 7 (Application): SQL injection, XSS, CSRF, HTTP header injection

Understanding the layer helps select the right countermeasure — a WAF protects layer 7 but not layer 3.`,
    url: 'https://owasp.org/www-community/attacks/',
    dateSaved: '2025-05-24T12:00:00Z',
  },
  {
    id: 'c-15', topicId: 'topic-3', sessionId: 'sess-1',
    type: 'TEXT',
    title: 'BERT vs GPT: Bidirectional vs Autoregressive Language Models',
    preview: 'BERT uses masked language modelling to learn bidirectional context, making it strong for classification and NER. GPT uses causal language modelling for next-token prediction, making it strong for generation. Both use the transformer architecture.',
    fullContent: `BERT uses masked language modelling (MLM) to learn bidirectional context:
- Masks 15% of input tokens and predicts them from both directions
- Strong for classification, NER, question answering
- Not naturally suited for text generation

GPT uses causal language modelling for next-token prediction:
- Attends only to previous tokens (causal mask)
- Strong for text generation, completion, in-context learning
- Powers the ChatGPT and Claude family of models

Both architectures use the transformer as their backbone — BERT uses only the encoder, GPT uses only the decoder.`,
    url: 'https://huggingface.co/docs/transformers/model_doc/bert',
    dateSaved: '2025-05-26T17:00:00Z',
  },
]
