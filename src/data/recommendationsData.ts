import { RecommendationItem } from '../types';

export const TECH_RECOMMENDATIONS_CATALOG: RecommendationItem[] = [
  // 1. AI Category
  {
    id: 'rec-ai-1',
    rank: 1,
    title: 'Transformers & Self-Attention: Building LLMs from Pure Math',
    category: 'AI',
    categoryLabel: 'Artificial Intelligence',
    difficulty: 'Advanced',
    confidence: 98,
    whyThisRecommendation:
      'Direct interest in AI model breakthroughs detected — level up from headlines to implementing transformer architectures from scratch.',
    description: 'Master query, key, value matrix projections, multi-head attention, positional encoding, and PyTorch forward passes.',
    targetTopics: ['Transformers', 'Neural Networks', 'PyTorch', 'Attention Mechanism'],
    estimatedMinutes: 55,
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
    instructor: 'Dr. Sarah Chen (AI Research Scientist)',
    keyLearningOutcomes: ['Compute scaled dot-product attention', 'Build PyTorch MultiHeadAttention layer', 'Fine-tune open-weights models']
  },
  {
    id: 'rec-ai-2',
    rank: 2,
    title: 'RAG Architecture & Vector Databases with LangChain & Qdrant',
    category: 'AI',
    categoryLabel: 'Artificial Intelligence',
    difficulty: 'Intermediate',
    confidence: 94,
    whyThisRecommendation:
      'Turn AI fascination into production systems — build retrieval-augmented generation pipelines for enterprise documents.',
    description: 'Chunking strategies, embedding models, cosine similarity indexing, and hybrid search integration.',
    targetTopics: ['RAG', 'Vector Embeddings', 'LangChain', 'Qdrant'],
    estimatedMinutes: 40,
    thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?q=80&w=800&auto=format&fit=crop',
    instructor: 'Alex Mercer (AI Systems Architect)',
    keyLearningOutcomes: ['Implement semantic document chunking', 'Deploy hybrid vector search', 'Prevent LLM hallucinations']
  },
  {
    id: 'rec-ai-3',
    rank: 3,
    title: 'Autonomous Multi-Agent Systems with LangGraph & Tool Calling',
    category: 'AI',
    categoryLabel: 'Artificial Intelligence',
    difficulty: 'Advanced',
    confidence: 93,
    whyThisRecommendation:
      'Build resilient agentic workflows with state machines, self-correcting validation loops, and external tool execution.',
    description: 'Learn cyclic agent topologies, memory persistence, planning agents, and sub-agent supervision patterns.',
    targetTopics: ['LangGraph', 'Agentic Workflows', 'Tool Calling', 'State Machines'],
    estimatedMinutes: 50,
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
    instructor: 'Dr. Sarah Chen (AI Research Scientist)',
    keyLearningOutcomes: ['Design cyclic state graphs for LLMs', 'Implement tool error recovery', 'Build human-in-the-loop validation']
  },

  // 2. DSA Category
  {
    id: 'rec-dsa-1',
    rank: 1,
    title: 'Visual Dynamic Programming: From Recursion to Memoization Table',
    category: 'DSA',
    categoryLabel: 'Data Structures & Algorithms',
    difficulty: 'Intermediate',
    confidence: 96,
    whyThisRecommendation:
      'Algorithmic and interview signals detected — master sub-problem decomposition and tabulation techniques visually.',
    description: 'Solve 0/1 Knapsack, Longest Common Subsequence, and Coin Change with step-by-step state transition diagrams.',
    targetTopics: ['Dynamic Programming', 'Memoization', 'Big O Analysis', 'LeetCode Medium'],
    estimatedMinutes: 45,
    thumbnail: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?q=80&w=800&auto=format&fit=crop',
    instructor: 'Marcus Vance (Ex-FAANG Senior Staff)',
    keyLearningOutcomes: ['Identify optimal substructure patterns', 'Convert O(2^N) recursion to O(N) DP', 'Pass FAANG algorithmic rounds']
  },
  {
    id: 'rec-dsa-2',
    rank: 2,
    title: 'Graph Traversal Mastery: Dijkstra, A* & Topological Sort in Real Systems',
    category: 'DSA',
    categoryLabel: 'Data Structures & Algorithms',
    difficulty: 'Advanced',
    confidence: 92,
    whyThisRecommendation:
      'Deepen computer science foundations — explore how maps, routing engines, and package managers resolve dependencies.',
    description: 'Adjacency lists, priority queues, shortest path optimizations, and cycle detection algorithms.',
    targetTopics: ['Graphs', 'Shortest Path', 'Topological Sort', 'Priority Queues'],
    estimatedMinutes: 50,
    thumbnail: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800&auto=format&fit=crop',
    instructor: 'David Kim (Competitive Programming Finalist)',
    keyLearningOutcomes: ['Implement bidirectional Dijkstra', 'Build build-dependency DAG resolver', 'Optimize space complexity']
  },
  {
    id: 'rec-dsa-3',
    rank: 3,
    title: 'B+ Trees & LSM Trees: The Data Structures Behind Databases',
    category: 'DSA',
    categoryLabel: 'Data Structures & Algorithms',
    difficulty: 'Advanced',
    confidence: 95,
    whyThisRecommendation:
      'Understand how disk I/O characteristics dictate data structure design in PostgreSQL, RocksDB, and Cassandra.',
    description: 'Explore page cache locality, sequential disk writes, write amplification, and compaction algorithms.',
    targetTopics: ['B+ Trees', 'LSM Trees', 'Disk I/O', 'Database Internals'],
    estimatedMinutes: 48,
    thumbnail: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800&auto=format&fit=crop',
    instructor: 'Prof. David Thorne (Algorithms Chair)',
    keyLearningOutcomes: ['Implement B+ Tree node splitting', 'Compare write performance of B-Trees vs LSM Trees', 'Optimize index queries']
  },

  // 3. Java Category
  {
    id: 'rec-java-1',
    rank: 1,
    title: 'Java 21 Virtual Threads & Concurrency Deep Dive',
    category: 'Java',
    categoryLabel: 'Java Modern Engineering',
    difficulty: 'Intermediate',
    confidence: 97,
    whyThisRecommendation:
      'Java programming meme & syntax signals detected — transition from basic syntax to modern Project Loom high-throughput concurrency.',
    description: 'Understand OS carrier threads vs virtual fibers, structured concurrency, and migrating blocking I/O.',
    targetTopics: ['Java 21', 'Virtual Threads', 'Project Loom', 'Concurrency'],
    estimatedMinutes: 45,
    thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop',
    instructor: 'Alex Rivera (Java Champion)',
    keyLearningOutcomes: ['Handle 1,000,000 concurrent HTTP requests', 'Eliminate ThreadPool starvation', 'Benchmark with JMH']
  },
  {
    id: 'rec-java-2',
    rank: 2,
    title: 'JVM Memory Architecture, Garbage Collection Tuning & JIT Internals',
    category: 'Java',
    categoryLabel: 'Java Modern Engineering',
    difficulty: 'Advanced',
    confidence: 91,
    whyThisRecommendation:
      'Elevate from application developer to systems engineer — master how the HotSpot JVM compiles bytecode and reclaims memory.',
    description: 'Heap regions, ZGC vs G1GC low-latency collectors, JIT tiered compilation (C1/C2), and off-heap memory management.',
    targetTopics: ['JVM Internals', 'ZGC Garbage Collector', 'JIT Compiler', 'Memory Tuning'],
    estimatedMinutes: 60,
    thumbnail: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800&auto=format&fit=crop',
    instructor: 'Vikram Mehta (Principal Java Architect)',
    keyLearningOutcomes: ['Diagnose Java out-of-memory leaks', 'Configure sub-millisecond GC pause times', 'Analyze JIT assembly code']
  },
  {
    id: 'rec-java-3',
    rank: 3,
    title: 'High-Performance Spring Boot 3 & Reactive Microservices with WebFlux',
    category: 'Java',
    categoryLabel: 'Java Modern Engineering',
    difficulty: 'Intermediate',
    confidence: 94,
    whyThisRecommendation:
      'Learn enterprise-grade microservice design with non-blocking backpressure streams and reactive database drivers (R2DBC).',
    description: 'Build event-driven reactive microservices using Project Reactor, Netty event loops, and Spring Data R2DBC.',
    targetTopics: ['Spring Boot 3', 'WebFlux', 'Project Reactor', 'Microservices'],
    estimatedMinutes: 52,
    thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop',
    instructor: 'Alex Rivera (Java Champion)',
    keyLearningOutcomes: ['Build non-blocking reactive REST APIs', 'Implement backpressure flow control', 'Deploy containerized Spring apps']
  },

  // 4. System Design (HLD) Category
  {
    id: 'rec-hld-1',
    rank: 1,
    title: 'Designing YouTube & Netflix Video Streaming Architecture',
    category: 'System Design',
    categoryLabel: 'System Design & High Level Design',
    difficulty: 'Advanced',
    confidence: 98,
    whyThisRecommendation:
      'Synthesized multi-reel convergence into Software Engineering — explore how petabyte-scale video ingestion, transcoding & CDNs work.',
    description: 'Chunked video uploads, FFmpeg distributed transcoding pipelines, HLS adaptive bitrate streaming, and edge POP caching.',
    targetTopics: ['Video Streaming', 'HLS/DASH', 'CDN Edge Caching', 'Distributed Transcoding'],
    estimatedMinutes: 50,
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
    instructor: 'Vikram Mehta (Staff Architect, Ex-Netflix)',
    keyLearningOutcomes: ['Design distributed chunk ingestion', 'Calculate CDN bandwidth & storage budgets', 'Implement adaptive bitrates']
  },
  {
    id: 'rec-hld-2',
    rank: 2,
    title: 'Distributed Rate Limiting at Scale: Redis, Token Bucket & Sliding Window',
    category: 'System Design',
    categoryLabel: 'System Design & High Level Design',
    difficulty: 'Intermediate',
    confidence: 95,
    whyThisRecommendation:
      'Learn essential distributed systems resilience — protect microservices from cascading failures and API DDoS bursts.',
    description: 'Compare Token Bucket, Leaky Bucket, and Sliding Window algorithms with atomic Redis Lua script executions.',
    targetTopics: ['Rate Limiting', 'Redis Lua', 'Distributed Systems', 'API Gateways'],
    estimatedMinutes: 35,
    thumbnail: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800&auto=format&fit=crop',
    instructor: 'Elena Rostova (Senior SWE)',
    keyLearningOutcomes: ['Implement atomic Redis Token Bucket in Lua', 'Handle race conditions in distributed clusters', 'Design fallback policies']
  },
  {
    id: 'rec-hld-3',
    rank: 3,
    title: 'WhatsApp Real-Time Chat: Scaling to 2 Billion Active Connections',
    category: 'System Design',
    categoryLabel: 'System Design & High Level Design',
    difficulty: 'Advanced',
    confidence: 96,
    whyThisRecommendation:
      'Master persistent connection architectures, Erlang BEAM green processes, and distributed store-and-forward queues.',
    description: 'Learn how WhatsApp maintains millions of simultaneous TCP connections per server with lightweight state machines.',
    targetTopics: ['Real-Time Systems', 'WebSockets', 'Connection Multiplexing', 'Erlang BEAM'],
    estimatedMinutes: 55,
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
    instructor: 'Vikram Mehta (Staff Architect)',
    keyLearningOutcomes: ['Design scalable WebSocket gateways', 'Handle presence and delivery receipts', 'Manage edge SQLite sync']
  },

  // 5. Cybersecurity Category
  {
    id: 'rec-sec-1',
    rank: 1,
    title: 'Zero Trust Security & Mutual TLS (mTLS) in Cloud-Native Mesh',
    category: 'Cybersecurity',
    categoryLabel: 'Cybersecurity & DefSec',
    difficulty: 'Advanced',
    confidence: 96,
    whyThisRecommendation:
      'Security telemetry detected — upgrade from basic password auth to cryptographically verified zero-trust service meshes.',
    description: 'SPIFFE/SPIRE workload identities, automated PKI certificate rotation with Vault, and Envoy proxy sidecar enforcement.',
    targetTopics: ['Zero Trust', 'mTLS', 'Service Mesh', 'Envoy Proxy', 'PKI'],
    estimatedMinutes: 45,
    thumbnail: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop',
    instructor: 'Kai Nakamura (Principal Security Architect)',
    keyLearningOutcomes: ['Enforce microsegmentation policies', 'Automate ephemeral mTLS cert issuance', 'Prevent lateral attacker traversal']
  },
  {
    id: 'rec-sec-2',
    rank: 2,
    title: 'Reverse Engineering Binaries & Malware Analysis with Ghidra',
    category: 'Cybersecurity',
    categoryLabel: 'Cybersecurity & DefSec',
    difficulty: 'Advanced',
    confidence: 93,
    whyThisRecommendation:
      'Learn how security researchers dissect compiled binaries, uncover hidden C2 beacons, and analyze zero-day exploits.',
    description: 'Disassembling x86_64 assembly, analyzing control flow graphs, symbol reconstruction, and memory dump forensics.',
    targetTopics: ['Ghidra', 'Reverse Engineering', 'Assembly x86', 'Malware Forensics'],
    estimatedMinutes: 60,
    thumbnail: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop',
    instructor: 'Kai Nakamura (Principal Security Architect)',
    keyLearningOutcomes: ['Decompile stripped ELF/PE binaries', 'De-obfuscate XOR strings', 'Identify buffer overflow vulnerabilities']
  },
  {
    id: 'rec-sec-3',
    rank: 3,
    title: 'Modern OAuth 2.1, OIDC & JWT Security Hardening',
    category: 'Cybersecurity',
    categoryLabel: 'Cybersecurity & DefSec',
    difficulty: 'Intermediate',
    confidence: 95,
    whyThisRecommendation:
      'Master authentication protocol security: PKCE flows, token rotation, cryptographic signatures, and preventing replay attacks.',
    description: 'Implement Authorization Code with PKCE, JWT signature validation (RS256 vs EdDSA), and distributed token revocation.',
    targetTopics: ['OAuth 2.1', 'OpenID Connect', 'JWT Security', 'PKCE'],
    estimatedMinutes: 42,
    thumbnail: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop',
    instructor: 'Samira Patel (Security Engineering Lead)',
    keyLearningOutcomes: ['Configure secure PKCE flows', 'Mitigate CSRF and token replay vulnerabilities', 'Implement refresh token rotation']
  },

  // 6. Cloud Computing Category
  {
    id: 'rec-cloud-1',
    rank: 1,
    title: 'Kubernetes Internal Architecture & Custom Controllers with Go',
    category: 'Cloud Computing',
    categoryLabel: 'Cloud & Infrastructure',
    difficulty: 'Advanced',
    confidence: 97,
    whyThisRecommendation:
      'Cloud and SRE signals detected — transition from basic YAML deployment to building custom Kubernetes operators and CRDs.',
    description: 'Etcd consistency, Kube-Apiserver reconcilers, Informer caches, and writing production Go Operator SDK controllers.',
    targetTopics: ['Kubernetes', 'K8s Operators', 'Go / Golang', 'Etcd', 'Cloud Native'],
    estimatedMinutes: 60,
    thumbnail: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop',
    instructor: 'Jordan Bell (Principal SRE)',
    keyLearningOutcomes: ['Write custom Kubernetes CRDs in Go', 'Implement reconciliation loop logic', 'Deploy automated self-healing clusters']
  },
  {
    id: 'rec-cloud-2',
    rank: 2,
    title: 'Production Docker: Multi-Stage Builds & Distroless Hardening',
    category: 'Cloud Computing',
    categoryLabel: 'Cloud & Infrastructure',
    difficulty: 'Beginner',
    confidence: 94,
    whyThisRecommendation:
      'Essential DevOps craft — shrink container images by 95% and eliminate all CVEs with rootless distroless containers.',
    description: 'Build cache mounts, cross-compilation with Buildx, secret isolation, and distroless runtime images.',
    targetTopics: ['Docker', 'Containers', 'Security Hardening', 'DevOps CI/CD'],
    estimatedMinutes: 30,
    thumbnail: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop',
    instructor: 'Jordan Bell (Principal SRE)',
    keyLearningOutcomes: ['Reduce container size from 1GB to 30MB', 'Achieve zero vulnerability CVE scans', 'Optimize CI/CD layer caching']
  },
  {
    id: 'rec-cloud-3',
    rank: 3,
    title: 'Terraform & Infrastructure as Code (IaC) for Multi-Region AWS / GCP',
    category: 'Cloud Computing',
    categoryLabel: 'Cloud & Infrastructure',
    difficulty: 'Intermediate',
    confidence: 93,
    whyThisRecommendation:
      'Automate cloud infrastructure with declarative code, state locking in S3/DynamoDB, and modular VPC architecture.',
    description: 'Design modular reusable Terraform plans, manage state drift, and provision highly available multi-region clusters.',
    targetTopics: ['Terraform', 'AWS', 'GCP', 'Infrastructure as Code'],
    estimatedMinutes: 45,
    thumbnail: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop',
    instructor: 'Elena Rostova (Senior SWE)',
    keyLearningOutcomes: ['Author reusable Terraform modules', 'Configure remote state locking', 'Provision zero-downtime multi-region VPCs']
  },

  // 7. Hardware & Silicon Category
  {
    id: 'rec-hw-1',
    rank: 1,
    title: 'Computer Architecture: Apple Silicon, Unified Memory & ARM ISA',
    category: 'Hardware',
    categoryLabel: 'Hardware & Silicon Engineering',
    difficulty: 'Intermediate',
    confidence: 95,
    whyThisRecommendation:
      'Hardware benchmarking interest detected — understand why unified memory architecture and wide ARM decoders dominate computing.',
    description: 'Cache hierarchies (L1/L2/SLC), 8-wide instruction decoders, out-of-order execution windows, and unified memory bandwidth.',
    targetTopics: ['Apple Silicon', 'ARM Architecture', 'Unified Memory', 'CPU Caches'],
    estimatedMinutes: 40,
    thumbnail: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop',
    instructor: 'Prof. David Thorne (Silicon Architect)',
    keyLearningOutcomes: ['Calculate CPU instruction throughput (IPC)', 'Optimize software for cache line boundaries', 'Understand unified memory SOCs']
  },
  {
    id: 'rec-hw-2',
    rank: 2,
    title: 'GPU Architecture & Tensor Cores: How Nvidia Hardware Accelerates AI',
    category: 'Hardware',
    categoryLabel: 'Hardware & Silicon Engineering',
    difficulty: 'Advanced',
    confidence: 92,
    whyThisRecommendation:
      'Explore the physical silicon behind deep learning — CUDA streaming multiprocessors, warp scheduling, and tensor math units.',
    description: 'SIMT execution model, HBM3e high bandwidth memory, warp divergence, and low-precision FP8 matrix multiplication.',
    targetTopics: ['GPU Architecture', 'CUDA', 'Tensor Cores', 'Silicon Packaging'],
    estimatedMinutes: 50,
    thumbnail: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?q=80&w=800&auto=format&fit=crop',
    instructor: 'Dr. Sarah Chen (AI Hardware Researcher)',
    keyLearningOutcomes: ['Understand SIMT execution grid', 'Analyze GPU memory bandwidth saturation', 'Write optimized CUDA kernels']
  },
  {
    id: 'rec-hw-3',
    rank: 3,
    title: 'Designing a 5-Stage Pipelined RISC-V CPU Core in Verilog',
    category: 'Hardware',
    categoryLabel: 'Hardware & Silicon Engineering',
    difficulty: 'Advanced',
    confidence: 91,
    whyThisRecommendation:
      'Master digital logic and processor design from the ground up by building a complete 32-bit RISC-V processor.',
    description: 'Instruction Fetch, Decode, Execute, Memory, and Writeback stages with forwarding units and hazard resolution.',
    targetTopics: ['RISC-V', 'Verilog', 'Digital Design', 'Pipelining'],
    estimatedMinutes: 65,
    thumbnail: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop',
    instructor: 'Prof. David Thorne (Silicon Architect)',
    keyLearningOutcomes: ['Implement 5-stage CPU pipeline', 'Resolve data and branch hazards with forwarding', 'Synthesize on FPGA']
  },

  // 8. Career Development Category
  {
    id: 'rec-career-1',
    rank: 1,
    title: 'FAANG System Design Interview Framework (Staff Level Blueprint)',
    category: 'Career',
    categoryLabel: 'Tech Career & Leadership',
    difficulty: 'Intermediate',
    confidence: 96,
    whyThisRecommendation:
      'Career signals detected — master the structured 45-minute communication template used by Top 1% candidates.',
    description: 'Requirement scoping, back-of-the-envelope estimations, API & schema definition, high-level design, and deep-dive tradeoffs.',
    targetTopics: ['System Design Interview', 'FAANG Prep', 'Engineering Leadership', 'Communication'],
    estimatedMinutes: 45,
    thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop',
    instructor: 'Marcus Vance (Ex-FAANG Interview Bar Raiser)',
    keyLearningOutcomes: ['Drive 45-min whiteboard sessions independently', 'Perform accurate capacity calculations', 'Defend architectural trade-offs']
  },
  {
    id: 'rec-career-2',
    rank: 2,
    title: 'Software Engineer Compensation: Negotiation Scripts & Equity Analysis',
    category: 'Career',
    categoryLabel: 'Tech Career & Leadership',
    difficulty: 'Beginner',
    confidence: 94,
    whyThisRecommendation:
      'Master compensation negotiation — evaluate RSUs, strike prices, 401k matches, and competing offer leverage frameworks.',
    description: 'Exact conversational scripts, email templates, understanding 83(b) elections, and navigating recruiter pushback.',
    targetTopics: ['Salary Negotiation', 'Equity & RSUs', 'Career Strategy', 'Job Offers'],
    estimatedMinutes: 35,
    thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    instructor: 'Rachel Adams (Executive Tech Career Coach)',
    keyLearningOutcomes: ['Evaluate equity grants & vesting schedules', 'Apply proven competing offer scripts', 'Negotiate sign-on bonuses']
  },
  {
    id: 'rec-career-3',
    rank: 3,
    title: 'Junior to Senior Software Engineer: Technical Impact & Scope Roadmap',
    category: 'Career',
    categoryLabel: 'Tech Career & Leadership',
    difficulty: 'Intermediate',
    confidence: 95,
    whyThisRecommendation:
      'Understand what promotion committees look for: cross-team technical initiatives, architectural design docs (RFCs), and mentorship.',
    description: 'Learn how to author impactful RFCs, manage stakeholder expectations, and drive multi-quarter engineering projects.',
    targetTopics: ['Career Growth', 'Senior Engineer Roadmap', 'RFC Authoring', 'Engineering Leadership'],
    estimatedMinutes: 40,
    thumbnail: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    instructor: 'Elena Rostova (Senior Staff SWE)',
    keyLearningOutcomes: ['Write persuasive architectural RFCs', 'Measure and demonstrate business impact', 'Level up engineering peers']
  },

  // 9. Developer Tools Category
  {
    id: 'rec-tools-1',
    rank: 1,
    title: 'Linux eBPF: Programmable Observability, Profiling & Kernel Tracing',
    category: 'Developer Tools',
    categoryLabel: 'Developer Tools & Systems',
    difficulty: 'Advanced',
    confidence: 96,
    whyThisRecommendation:
      'Level up dev tooling capabilities — write sandboxed in-kernel bytecode to trace function execution and network latency with 0 overhead.',
    description: 'Kprobes, tracepoints, BPF ring buffers, and writing modern C & Rust eBPF programs for production profiling.',
    targetTopics: ['eBPF', 'Linux Kernel', 'Profiling', 'Observability', 'Systems'],
    estimatedMinutes: 55,
    thumbnail: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800&auto=format&fit=crop',
    instructor: 'Leonid Vlasov (Systems & Tools Engineer)',
    keyLearningOutcomes: ['Trace slow Linux syscalls in real time', 'Build zero-overhead latency profiler', 'Deploy eBPF security monitors']
  },
  {
    id: 'rec-tools-2',
    rank: 2,
    title: 'Advanced Git Mastery: Interactive Rebase, Bisect & Subtree Workflows',
    category: 'Developer Tools',
    categoryLabel: 'Developer Tools & Systems',
    difficulty: 'Intermediate',
    confidence: 94,
    whyThisRecommendation:
      'Master professional version control — isolate regression bugs in seconds with git bisect and craft pristine commit histories.',
    description: 'Interactive rebasing, reflog disaster recovery, cherry-picking, worktrees for multi-branch development, and git hook automation.',
    targetTopics: ['Git', 'Version Control', 'Dev Productivity', 'CLI Tools'],
    estimatedMinutes: 35,
    thumbnail: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=800&auto=format&fit=crop',
    instructor: 'Samira Patel (Dev Tools Lead)',
    keyLearningOutcomes: ['Pinpoint bugs automatically with git bisect', 'Recover lost commits using git reflog', 'Master git worktree workflows']
  },
  {
    id: 'rec-tools-3',
    rank: 3,
    title: 'IDE Engineering: AST Plugins, Language Server Protocol (LSP) & Custom Linters',
    category: 'Developer Tools',
    categoryLabel: 'Developer Tools & Systems',
    difficulty: 'Advanced',
    confidence: 92,
    whyThisRecommendation:
      'Understand how modern development environments analyze code syntax trees, generate autocomplete, and perform safe refactors.',
    description: 'Learn the Language Server Protocol (LSP), Tree-sitter AST parsing, and writing custom ESLint / Roslyn code rules.',
    targetTopics: ['Language Server Protocol', 'AST Parsing', 'Tree-sitter', 'IDE Extensions'],
    estimatedMinutes: 48,
    thumbnail: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=800&auto=format&fit=crop',
    instructor: 'Samira Patel (Dev Tools Lead)',
    keyLearningOutcomes: ['Build custom LSP server extension', 'Parse source code into syntax trees with Tree-sitter', 'Automate code transformations']
  }
];

export function getRecommendationsForCategory(category: string): RecommendationItem[] {
  return TECH_RECOMMENDATIONS_CATALOG.filter(
    (item) => item.category.toLowerCase() === category.toLowerCase() || item.categoryLabel?.toLowerCase().includes(category.toLowerCase())
  );
}
