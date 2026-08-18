import { ReelItem } from '../types';

export const INITIAL_REELS: ReelItem[] = [
  {
    id: 'reel-1',
    title: 'When the code finally compiles 😩',
    creator: {
      handle: '@javadev_daily',
      name: 'Alex Rivera · Dev Memes',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
      verified: true,
      subscribers: '420K'
    },
    categoryBadge: 'PROGRAMMING MEMES',
    category: 'Programming Memes',
    description: "That 3:45 AM feeling when zero compilation errors after 40 consecutive NullPointerExceptions. We've all been there.",
    tags: ['Java', 'DevMemes', 'CleanCode', 'BugFree', 'Compilation'],
    hashtags: ['#java', '#devmemes', '#programming', '#coderlife', '#shorts'],
    thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop',
    gradient: 'from-[#8B5CF6] via-[#7C3AED] to-[#EC4899]',
    audioTrack: {
      title: 'Victory Fanfare 8-bit Synth (Remix)',
      artist: 'RetroCode Beats',
      isOriginal: false
    },
    iconType: 'code',
    semanticCategory: 'Programming',
    subCategories: ['Java Syntax', 'Debugging Culture', 'Developer Lifestyle'],
    latentVector: {
      coding: 0.85,
      architecture: 0.25,
      algorithms: 0.35,
      infrastructure: 0.1,
      security: 0.15,
      hardware: 0.1,
      career: 0.3,
      ai: 0.05
    },
    durationSeconds: 15,
    likesCount: 142800,
    savesCount: 28400,
    commentsCount: 3840,
    sharesCount: 19200,
    simulatedContent: {
      type: 'code_compile',
      caption: 'Main.java: Build Succeeded (0 Errors, 40 Warnings) 🎉',
      codeLines: [
        'public class Solver {',
        '  public static void main(String[] args) {',
        '    // 3:45 AM - Attempt #41',
        '    System.out.println("IT WORKS! DO NOT TOUCH ANYTHING");',
        '  }',
        '}'
      ],
      visualTags: ['Java Code', 'Console Output', 'Compilation Celebration']
    }
  },
  {
    id: 'reel-2',
    title: 'GPT-5 reasoning benchmark breaks human records 🤯',
    creator: {
      handle: '@ai_frontier',
      name: 'Dr. Sarah Chen · AI Researcher',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
      verified: true,
      subscribers: '890K'
    },
    categoryBadge: 'AI NEWS',
    category: 'AI News',
    description: "New multi-step reasoning model surpasses senior software engineer benchmarks on complex algorithmic deduction.",
    tags: ['ArtificialIntelligence', 'LLM', 'TechNews', 'NeuralNetworks', 'DeepLearning'],
    hashtags: ['#ai', '#technews', '#future', '#machinelearning', '#openai'],
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
    gradient: 'from-[#06B6D4] via-[#0284C7] to-[#3B82F6]',
    audioTrack: {
      title: 'Ambient Cybernetic Drift',
      artist: 'NeuralWave Audio',
      isOriginal: true
    },
    iconType: 'brain',
    semanticCategory: 'Artificial Intelligence',
    subCategories: ['LLMs', 'Benchmarking', 'Tech Horizons', 'Transformer Architectures'],
    latentVector: {
      coding: 0.4,
      architecture: 0.6,
      algorithms: 0.7,
      infrastructure: 0.5,
      security: 0.3,
      hardware: 0.45,
      career: 0.4,
      ai: 0.95
    },
    durationSeconds: 22,
    likesCount: 289400,
    savesCount: 64200,
    commentsCount: 9420,
    sharesCount: 45100,
    simulatedContent: {
      type: 'ai_benchmark',
      caption: '94.8% on ARC-AGI reasoning test vs human expert average 85%',
      codeLines: [
        '# Reasoning Matrix Evaluation',
        'accuracy = evaluate_reasoning_bench(model="omni-thought-v2")',
        'print(f"Benchmark Score: {accuracy * 100}% [RECORD]")'
      ],
      visualTags: ['Neural Graphs', 'Benchmark Chart', 'Model Reasoning']
    }
  },
  {
    id: 'reel-3',
    title: 'Coding interview be like 😂',
    creator: {
      handle: '@leetcode_humor',
      name: 'Marcus Vance · Ex-FAANG',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      verified: true,
      subscribers: '610K'
    },
    categoryBadge: 'CODING INTERVIEW JOKES',
    category: 'Coding Interview Jokes',
    description: 'Reverse a linked list on a whiteboard while three interviewers silently stare through your soul.',
    tags: ['InterviewPrep', 'LeetCode', 'TechJobs', 'FAANG', 'Algorithms'],
    hashtags: ['#interview', '#coding', '#techjobs', '#softwareengineer', '#leetcode'],
    thumbnail: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800&auto=format&fit=crop',
    gradient: 'from-[#EA580C] via-[#C2410C] to-[#9A3412]',
    audioTrack: {
      title: 'Tense Dramatic Tension Beat',
      artist: 'Interview Vibes',
      isOriginal: false
    },
    iconType: 'file-code',
    semanticCategory: 'Technical Interviews',
    subCategories: ['Algorithms', 'LeetCode Culture', 'Interview Anxiety', 'Problem Solving'],
    latentVector: {
      coding: 0.75,
      architecture: 0.45,
      algorithms: 0.9,
      infrastructure: 0.2,
      security: 0.1,
      hardware: 0.1,
      career: 0.8,
      ai: 0.15
    },
    durationSeconds: 18,
    likesCount: 312000,
    savesCount: 78500,
    commentsCount: 8120,
    sharesCount: 52000,
    simulatedContent: {
      type: 'interview_whiteboard',
      caption: 'Interviewer: "Now invert this binary tree in O(1) space with 3 pointers in 45 seconds"',
      codeLines: [
        'function invertTree(root) {',
        '  if (!root) return null;',
        '  const temp = root.left;',
        '  root.left = invertTree(root.right);',
        '  root.right = invertTree(temp);',
        '  return root; // Sweating profusely',
        '}'
      ],
      visualTags: ['Whiteboard Drawing', 'Binary Tree Node', 'Anxious Coder']
    }
  },
  {
    id: 'reel-4',
    title: 'Day in life of a SWE at Google 🥐☕',
    creator: {
      handle: '@dev_lifestyle',
      name: 'Elena Rostova · Senior SWE',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      verified: true,
      subscribers: '1.2M'
    },
    categoryBadge: 'DEV LIFESTYLE',
    category: 'Dev Lifestyle',
    description: 'Free artisan coffee, 3 Standup meetings, writing 4 lines of YAML, and debugging distributed microservices.',
    tags: ['TechLife', 'GoogleSWE', 'SiliconValley', 'WorkLifeBalance', 'RemoteWork'],
    hashtags: ['#swe', '#dayinlife', '#techlifestyle', '#google', '#coding'],
    thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop',
    gradient: 'from-[#10B981] via-[#059669] to-[#047857]',
    audioTrack: {
      title: 'Lofi Morning Aesthetic Chill',
      artist: 'CodeCafe Tokyo',
      isOriginal: false
    },
    iconType: 'laptop',
    semanticCategory: 'Software Engineering',
    subCategories: ['Career Trajectory', 'Tech Culture', 'Engineering Teams', 'Distributed Systems'],
    latentVector: {
      coding: 0.65,
      architecture: 0.75,
      algorithms: 0.5,
      infrastructure: 0.6,
      security: 0.3,
      hardware: 0.3,
      career: 0.9,
      ai: 0.25
    },
    durationSeconds: 25,
    likesCount: 524000,
    savesCount: 112000,
    commentsCount: 14200,
    sharesCount: 88400,
    simulatedContent: {
      type: 'swe_day',
      caption: '9:00 AM Coffee → 10:30 Architecture Review → 2:00 PM Distributed Tracing & PR Merge',
      dialogue: [
        { speaker: 'Elena', text: 'Just shipped the new rate limiter to production across 14 clusters.' }
      ],
      visualTags: ['Minimalist Desk Setup', 'Dual Monitors', 'High Level Design Graph']
    }
  },
  {
    id: 'reel-5',
    title: 'M3 Max vs Snapdragon X Elite: Docker & Compile Speed Test 💻',
    creator: {
      handle: '@hardware_breakdown',
      name: 'Tech Silicon Benchmarks',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
      verified: true,
      subscribers: '730K'
    },
    categoryBadge: 'HARDWARE REVIEW',
    category: 'Hardware Review',
    description: 'Benchmarking memory bandwidth, thermal throttling, and Rust/C++ compilation times across ARM chips.',
    tags: ['AppleSilicon', 'Snapdragon', 'Hardware', 'DevLaptop', 'Benchmarks'],
    hashtags: ['#hardware', '#apple', '#m3max', '#snapdragon', '#laptopreview'],
    thumbnail: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800&auto=format&fit=crop',
    gradient: 'from-[#4F46E5] via-[#4338CA] to-[#3730A3]',
    audioTrack: {
      title: 'High Tech Kinetic Synth Pulse',
      artist: 'HardwareLab Beats',
      isOriginal: true
    },
    iconType: 'scale',
    semanticCategory: 'Developer Tools',
    subCategories: ['Silicon Architecture', 'Compilation Performance', 'Dev Environments', 'Memory Bandwidth'],
    latentVector: {
      coding: 0.55,
      architecture: 0.6,
      algorithms: 0.4,
      infrastructure: 0.55,
      security: 0.2,
      hardware: 0.95,
      career: 0.35,
      ai: 0.4
    },
    durationSeconds: 20,
    likesCount: 198000,
    savesCount: 42300,
    commentsCount: 5120,
    sharesCount: 31200,
    simulatedContent: {
      type: 'hardware_review',
      caption: 'Rust Linux Kernel Build: M3 Max (1m 42s) vs Snapdragon (2m 18s) - 400 GB/s unified memory wins',
      visualTags: ['Thermal Camera', 'Benchmark Graph', 'SOC Die Anatomy']
    }
  },
  {
    id: 'reel-6',
    title: 'Zero Trust Architecture: How attackers bypass perimeter VPNs 🛡️',
    creator: {
      handle: '@cyber_sentinel',
      name: 'Kai Nakamura · Security Architect',
      avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
      verified: true,
      subscribers: '540K'
    },
    categoryBadge: 'CYBERSECURITY',
    category: 'Cybersecurity',
    description: 'Why perimeter security is dead. How mutual TLS, micro-segmentation, and ephemeral tokens stop lateral movement.',
    tags: ['Cybersecurity', 'ZeroTrust', 'Infosec', 'NetworkSecurity', 'DevSecOps'],
    hashtags: ['#cybersecurity', '#infosec', '#hacking', '#network', '#devops'],
    thumbnail: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop',
    gradient: 'from-[#DC2626] via-[#B91C1C] to-[#991B1B]',
    audioTrack: {
      title: 'Dark Cyber Threat Alert Sound',
      artist: 'ZeroDay Records',
      isOriginal: true
    },
    iconType: 'shield',
    semanticCategory: 'Cybersecurity',
    subCategories: ['Zero Trust', 'Penetration Testing', 'mTLS', 'Lateral Movement Prevention'],
    latentVector: {
      coding: 0.65,
      architecture: 0.8,
      algorithms: 0.5,
      infrastructure: 0.8,
      security: 0.98,
      hardware: 0.35,
      career: 0.45,
      ai: 0.3
    },
    durationSeconds: 24,
    likesCount: 234000,
    savesCount: 59000,
    commentsCount: 6200,
    sharesCount: 38900,
    simulatedContent: {
      type: 'security_breach',
      caption: 'Perimeter Breach Detected ❌ → Mutual TLS Verification Enforced & Lateral Path Blocked ✅',
      codeLines: [
        '# Enforce Spiffe/Spire JWT validation',
        'verify_workload_identity(req.headers["X-Spiffe-ID"])',
        'require_mtls_handshake(cert_chain=vault_pki)'
      ],
      visualTags: ['Zero Trust Topology', 'Packet Inspection', 'Firewall Telemetry']
    }
  },
  {
    id: 'reel-7',
    title: 'Kubernetes CrashLoopBackOff on Friday 5 PM 💀',
    creator: {
      handle: '@cloud_ninja',
      name: 'Jordan Bell · Principal SRE',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      verified: true,
      subscribers: '670K'
    },
    categoryBadge: 'CLOUD & DEVOPS',
    category: 'Cloud & DevOps',
    description: 'Diagnosing OOMKilled pods, missing ConfigMaps, and readiness probe timeouts under heavy load.',
    tags: ['Kubernetes', 'DevOps', 'Cloud', 'SRE', 'Docker', 'AWS'],
    hashtags: ['#kubernetes', '#devops', '#cloud', '#sre', '#aws'],
    thumbnail: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop',
    gradient: 'from-[#0284C7] via-[#0369A1] to-[#075985]',
    audioTrack: {
      title: 'Emergency Alarm Sub-Bass',
      artist: 'SRE Production Alert',
      isOriginal: false
    },
    iconType: 'cloud',
    semanticCategory: 'Cloud Computing',
    subCategories: ['Container Orchestration', 'Reliability Engineering', 'Distributed Tracing', 'CI/CD'],
    latentVector: {
      coding: 0.6,
      architecture: 0.85,
      algorithms: 0.45,
      infrastructure: 0.98,
      security: 0.65,
      hardware: 0.4,
      career: 0.5,
      ai: 0.3
    },
    durationSeconds: 19,
    likesCount: 345000,
    savesCount: 88000,
    commentsCount: 8900,
    sharesCount: 56000,
    simulatedContent: {
      type: 'cloud_deploy',
      caption: 'kubectl get pods -n prod | grep CrashLoopBackOff → Root cause: Memory limit 256Mi vs 1Gi leak',
      codeLines: [
        'resources:',
        '  limits: { memory: "1Gi", cpu: "1000m" }',
        '  requests: { memory: "512Mi", cpu: "500m" }'
      ],
      visualTags: ['Kubectl Terminal', 'Pod Status Graph', 'Grafana Spike']
    }
  },
  {
    id: 'reel-8',
    title: 'Why B-Trees power 99% of Database Indexes 🌳',
    creator: {
      handle: '@algo_master',
      name: 'Prof. David Thorne · Algorithms',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
      verified: true,
      subscribers: '920K'
    },
    categoryBadge: 'DATA STRUCTURES',
    category: 'Data Structures',
    description: 'Why disk page cache line reads make B+ Trees vastly superior to Binary Search Trees and Hash Maps for range scans.',
    tags: ['DSA', 'Algorithms', 'Databases', 'ComputerScience', 'PostgreSQL'],
    hashtags: ['#dsa', '#algorithms', '#database', '#computerscience', '#coding'],
    thumbnail: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800&auto=format&fit=crop',
    gradient: 'from-[#059669] via-[#047857] to-[#065F46]',
    audioTrack: {
      title: 'Algorithmic Pulse Harmonizer',
      artist: 'DataStructure Sound',
      isOriginal: true
    },
    iconType: 'layers',
    semanticCategory: 'Data Structures and Algorithms',
    subCategories: ['B+ Trees', 'Cache Locality', 'Disk I/O Optimization', 'Index Traversal'],
    latentVector: {
      coding: 0.8,
      architecture: 0.7,
      algorithms: 0.98,
      infrastructure: 0.6,
      security: 0.2,
      hardware: 0.5,
      career: 0.6,
      ai: 0.2
    },
    durationSeconds: 26,
    likesCount: 412000,
    savesCount: 145000,
    commentsCount: 7300,
    sharesCount: 68000,
    simulatedContent: {
      type: 'dsa_tree',
      caption: 'B+ Tree: Branching Factor 100 → 1,000,000 keys in only 3 Disk Page Reads!',
      codeLines: [
        '// B-Tree Node with 4KB page alignment',
        'struct BTreeNode {',
        '  int keys[MAX_KEYS];',
        '  PageID children[MAX_KEYS + 1];',
        '}'
      ],
      visualTags: ['Tree Branching', 'Disk Page Block', 'Range Scan Vector']
    }
  },
  {
    id: 'reel-9',
    title: 'How Kafka handles 2 Million writes/sec with ZERO disk bottleneck ⚡',
    creator: {
      handle: '@system_architect',
      name: 'Vikram Mehta · Staff Architect',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      verified: true,
      subscribers: '810K'
    },
    categoryBadge: 'SYSTEM DESIGN',
    category: 'System Design',
    description: 'The secret is Sequential I/O, Page Cache, and the zero-copy sendfile() Linux syscall.',
    tags: ['SystemDesign', 'Kafka', 'DistributedSystems', 'Backend', 'HighLevelDesign'],
    hashtags: ['#systemdesign', '#kafka', '#backend', '#softwareengineer', '#distributed'],
    thumbnail: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800&auto=format&fit=crop',
    gradient: 'from-[#6366F1] via-[#4F46E5] to-[#3730A3]',
    audioTrack: {
      title: 'High Velocity Throughput Bass',
      artist: 'ArchBeats',
      isOriginal: false
    },
    iconType: 'database',
    semanticCategory: 'Software Engineering',
    subCategories: ['Distributed Messaging', 'Zero-Copy IO', 'Page Cache', 'Throughput Scaling'],
    latentVector: {
      coding: 0.65,
      architecture: 0.98,
      algorithms: 0.7,
      infrastructure: 0.92,
      security: 0.4,
      hardware: 0.45,
      career: 0.75,
      ai: 0.3
    },
    durationSeconds: 23,
    likesCount: 389000,
    savesCount: 132000,
    commentsCount: 6800,
    sharesCount: 61000,
    simulatedContent: {
      type: 'system_design',
      caption: 'OS Kernel Page Cache + sendfile(socket, file) bypasses user-space RAM copy entirely!',
      visualTags: ['Zero Copy Flowchart', 'Kafka Partition Log', 'Throughput Metrics']
    }
  },
  {
    id: 'reel-10',
    title: '10 VS Code extensions that feel illegal to know in 2026 🛠️',
    creator: {
      handle: '@dev_productivity',
      name: 'Samira Patel · Dev Tools Lead',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      verified: true,
      subscribers: '950K'
    },
    categoryBadge: 'DEVELOPER TOOLS',
    category: 'Developer Tools',
    description: 'Instant AST refactoring, Docker container attachment, interactive Git graph history, and local AI agent pairing.',
    tags: ['VSCode', 'DeveloperTools', 'Productivity', 'GitLens', 'CleanCode'],
    hashtags: ['#vscode', '#devtools', '#productivity', '#coding', '#programming'],
    thumbnail: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=800&auto=format&fit=crop',
    gradient: 'from-[#0D9488] via-[#0F766E] to-[#115E59]',
    audioTrack: {
      title: 'Smooth Lo-Fi Code Chill',
      artist: 'ProductiveDev',
      isOriginal: false
    },
    iconType: 'settings',
    semanticCategory: 'Developer Tools',
    subCategories: ['IDE Customization', 'AST Transformation', 'Git Workflows', 'CLI Productivity'],
    latentVector: {
      coding: 0.75,
      architecture: 0.5,
      algorithms: 0.4,
      infrastructure: 0.6,
      security: 0.35,
      hardware: 0.3,
      career: 0.5,
      ai: 0.6
    },
    durationSeconds: 21,
    likesCount: 460000,
    savesCount: 168000,
    commentsCount: 9200,
    sharesCount: 78000,
    simulatedContent: {
      type: 'dev_tools',
      caption: 'Git Graph + Error Lens + Peacock + Turbo Console Log = 3x faster debugging cycle',
      visualTags: ['IDE Split Screen', 'Extension Marketplace', 'Git Tree Visualizer']
    }
  },
  {
    id: 'reel-11',
    title: 'System Design: How WhatsApp delivers messages to 2 Billion users 💬',
    creator: {
      handle: '@system_architect',
      name: 'Vikram Mehta · Staff Architect',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      verified: true,
      subscribers: '810K'
    },
    categoryBadge: 'HIGH LEVEL DESIGN',
    category: 'High Level Design',
    description: 'Erlang BEAM lightweight processes, persistent WebSocket connections, and store-and-forward SQLite edge sync.',
    tags: ['SystemDesign', 'WhatsApp', 'Erlang', 'Microservices', 'Scalability'],
    hashtags: ['#systemdesign', '#architecture', '#whatsapp', '#techinterview', '#scale'],
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
    gradient: 'from-[#7C3AED] via-[#6D28D9] to-[#5B21B6]',
    audioTrack: {
      title: 'Architectural Blueprint Theme',
      artist: 'DeepScale Media',
      isOriginal: true
    },
    iconType: 'network',
    semanticCategory: 'Software Engineering',
    subCategories: ['WebSocket Scaling', 'Erlang BEAM', 'Store and Forward', 'Edge Sharding'],
    latentVector: {
      coding: 0.65,
      architecture: 0.99,
      algorithms: 0.7,
      infrastructure: 0.9,
      security: 0.6,
      hardware: 0.35,
      career: 0.8,
      ai: 0.35
    },
    durationSeconds: 27,
    likesCount: 512000,
    savesCount: 184000,
    commentsCount: 11200,
    sharesCount: 94000,
    simulatedContent: {
      type: 'system_design',
      caption: '1 Server handles 2M active TCP connections via Erlang lightweight green threads!',
      visualTags: ['Architecture Flow', 'BEAM Process Pool', 'Message Gateway']
    }
  },
  {
    id: 'reel-12',
    title: 'Linux Kernel memory leaks: Tracking malloc in C & Rust 🦀',
    creator: {
      handle: '@systems_coder',
      name: 'Leonid Vlasov · Systems Dev',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
      verified: true,
      subscribers: '390K'
    },
    categoryBadge: 'SYSTEMS PROGRAMMING',
    category: 'Systems Programming',
    description: 'Valgrind vs eBPF memory profiling. Why Rust borrow checker eliminates entire classes of use-after-free bugs.',
    tags: ['Rust', 'CPlusPlus', 'Linux', 'MemoryManagement', 'Systems'],
    hashtags: ['#rustlang', '#cplusplus', '#linux', '#programming', '#lowlevel'],
    thumbnail: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800&auto=format&fit=crop',
    gradient: 'from-[#EA580C] via-[#D97706] to-[#B45309]',
    audioTrack: {
      title: 'Low-Level Binary Rhythms',
      artist: 'KernelSpace Audio',
      isOriginal: true
    },
    iconType: 'terminal',
    semanticCategory: 'Programming',
    subCategories: ['Memory Safety', 'eBPF Profiling', 'Rust Ownership', 'Kernel Tracing'],
    latentVector: {
      coding: 0.95,
      architecture: 0.7,
      algorithms: 0.6,
      infrastructure: 0.5,
      security: 0.75,
      hardware: 0.7,
      career: 0.45,
      ai: 0.2
    },
    durationSeconds: 22,
    likesCount: 215000,
    savesCount: 71000,
    commentsCount: 4300,
    sharesCount: 32000,
    simulatedContent: {
      type: 'code_compile',
      caption: 'eBPF kprobe: sys_enter_mmap → Pinpointed 340MB orphaned heap allocation in 12ms',
      codeLines: [
        'SEC("tracepoint/syscalls/sys_enter_mmap")',
        'int trace_mmap(struct trace_event_raw_sys_enter *ctx) {',
        '  bpf_map_update_elem(&alloc_map, &pid, &size, BPF_ANY);',
        '  return 0;',
        '}'
      ],
      visualTags: ['Valgrind Summary', 'Heap Profiler Graph', 'eBPF Trace']
    }
  },
  {
    id: 'reel-13',
    title: 'How Redis achieves sub-millisecond in-memory lookups ⚡',
    creator: {
      handle: '@backend_mastery',
      name: 'Devon Clarke · Backend Specialist',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
      verified: true,
      subscribers: '620K'
    },
    categoryBadge: 'BACKEND ARCHITECTURE',
    category: 'Backend Architecture',
    description: 'Single-threaded event loop, epoll I/O multiplexing, and optimized C hash table incremental rehashing.',
    tags: ['Redis', 'Caching', 'Backend', 'Database', 'Performance'],
    hashtags: ['#redis', '#caching', '#backend', '#systemdesign', '#database'],
    thumbnail: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800&auto=format&fit=crop',
    gradient: 'from-[#DC2626] via-[#B91C1C] to-[#7F1D1D]',
    audioTrack: {
      title: 'Millisecond Latency Pulse',
      artist: 'CacheStream',
      isOriginal: false
    },
    iconType: 'database',
    semanticCategory: 'Software Engineering',
    subCategories: ['In-Memory Storage', 'I/O Multiplexing', 'Data Structures', 'Microsecond Caching'],
    latentVector: {
      coding: 0.7,
      architecture: 0.92,
      algorithms: 0.8,
      infrastructure: 0.85,
      security: 0.3,
      hardware: 0.4,
      career: 0.65,
      ai: 0.25
    },
    durationSeconds: 20,
    likesCount: 378000,
    savesCount: 124000,
    commentsCount: 6400,
    sharesCount: 54000,
    simulatedContent: {
      type: 'system_design',
      caption: 'Single thread + non-blocking epoll loop = Zero lock contention & 100k+ OPS per core',
      visualTags: ['Event Loop Diagram', 'Epoll File Descriptors', 'Memory Grid']
    }
  },
  {
    id: 'reel-14',
    title: 'Reverse engineering malware payload in Ghidra 🕵️‍♂️',
    creator: {
      handle: '@cyber_sentinel',
      name: 'Kai Nakamura · Security Architect',
      avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
      verified: true,
      subscribers: '540K'
    },
    categoryBadge: 'REVERSE ENGINEERING',
    category: 'Reverse Engineering',
    description: 'Disassembling x86_64 binaries, de-obfuscating XOR encryption strings, and finding C2 beacons.',
    tags: ['Ghidra', 'MalwareAnalysis', 'Cybersecurity', 'Assembly', 'ReverseEngineering'],
    hashtags: ['#ghidra', '#cybersecurity', '#malware', '#infosec', '#reversing'],
    thumbnail: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop',
    gradient: 'from-[#0F172A] via-[#1E293B] to-[#334155]',
    audioTrack: {
      title: 'Dark Disassembly Mystery',
      artist: 'BinaryLab Beats',
      isOriginal: true
    },
    iconType: 'shield',
    semanticCategory: 'Cybersecurity',
    subCategories: ['Ghidra Decompiler', 'x86 Disassembly', 'Payload Extraction', 'Threat Intelligence'],
    latentVector: {
      coding: 0.7,
      architecture: 0.65,
      algorithms: 0.6,
      infrastructure: 0.5,
      security: 0.99,
      hardware: 0.6,
      career: 0.45,
      ai: 0.35
    },
    durationSeconds: 25,
    likesCount: 298000,
    savesCount: 96000,
    commentsCount: 5100,
    sharesCount: 42000,
    simulatedContent: {
      type: 'security_breach',
      caption: 'Decompiled XOR key: 0x5A → Revealed C2 domain: telemetry-update[.]xyz',
      codeLines: [
        'void decrypt_beacon(char *payload, int len) {',
        '  for (int i = 0; i < len; i++) {',
        '    payload[i] ^= 0x5A;',
        '  }',
        '}'
      ],
      visualTags: ['Ghidra Hex Editor', 'Call Graph Visualizer', 'Disassembly Block']
    }
  },
  {
    id: 'reel-15',
    title: 'Building an Autonomous AI Agent with LangGraph & Vector DBs 🤖',
    creator: {
      handle: '@ai_frontier',
      name: 'Dr. Sarah Chen · AI Researcher',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
      verified: true,
      subscribers: '890K'
    },
    categoryBadge: 'APPLIED AI',
    category: 'Applied AI',
    description: 'Cyclic state machines for multi-agent delegation, semantic memory embeddings, and tool calling.',
    tags: ['LangGraph', 'AIAgents', 'RAG', 'VectorDatabase', 'Python', 'LLM'],
    hashtags: ['#aiagents', '#langchain', '#python', '#machinelearning', '#llm'],
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
    gradient: 'from-[#2563EB] via-[#1D4ED8] to-[#1E40AF]',
    audioTrack: {
      title: 'Neural Convergence Ambient',
      artist: 'AI Audio Works',
      isOriginal: true
    },
    iconType: 'brain',
    semanticCategory: 'Artificial Intelligence',
    subCategories: ['Stateful Agents', 'Vector Search', 'Tool Calling', 'Cognitive Architectures'],
    latentVector: {
      coding: 0.75,
      architecture: 0.8,
      algorithms: 0.75,
      infrastructure: 0.7,
      security: 0.4,
      hardware: 0.4,
      career: 0.6,
      ai: 0.98
    },
    durationSeconds: 26,
    likesCount: 442000,
    savesCount: 153000,
    commentsCount: 9800,
    sharesCount: 71000,
    simulatedContent: {
      type: 'ai_benchmark',
      caption: 'Planner Agent → Researcher Agent → Coder Agent → Verification Test Loop Completed in 4.2s',
      codeLines: [
        'workflow = StateGraph(AgentState)',
        'workflow.add_node("agent", call_model)',
        'workflow.add_node("tools", execute_tools)',
        'workflow.add_conditional_edges("agent", should_continue)'
      ],
      visualTags: ['Agent State Graph', 'Vector Space Clustering', 'Prompt Execution Trace']
    }
  },
  {
    id: 'reel-16',
    title: 'Why Docker multi-stage builds cut image size from 1.2GB to 45MB 📦',
    creator: {
      handle: '@cloud_ninja',
      name: 'Jordan Bell · Principal SRE',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      verified: true,
      subscribers: '670K'
    },
    categoryBadge: 'CLOUD INFRASTRUCTURE',
    category: 'Cloud Infrastructure',
    description: 'Separating build dependencies from runtime environments using distroless scratch containers.',
    tags: ['Docker', 'DevOps', 'Containers', 'Cloud', 'Optimization'],
    hashtags: ['#docker', '#devops', '#containers', '#cloudnative', '#linux'],
    thumbnail: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop',
    gradient: 'from-[#0284C7] via-[#0EA5E9] to-[#38BDF8]',
    audioTrack: {
      title: 'Container Velocity Beat',
      artist: 'DevOps Pulse',
      isOriginal: false
    },
    iconType: 'cloud',
    semanticCategory: 'Cloud Computing',
    subCategories: ['Multi-Stage Docker', 'Distroless Images', 'CI/CD Caching', 'Supply Chain Security'],
    latentVector: {
      coding: 0.6,
      architecture: 0.75,
      algorithms: 0.4,
      infrastructure: 0.96,
      security: 0.7,
      hardware: 0.35,
      career: 0.45,
      ai: 0.25
    },
    durationSeconds: 18,
    likesCount: 310000,
    savesCount: 99000,
    commentsCount: 5200,
    sharesCount: 48000,
    simulatedContent: {
      type: 'cloud_deploy',
      caption: 'Stage 1: Build Golang binary → Stage 2: Copy to FROM scratch = 42MB final image!',
      codeLines: [
        'FROM golang:1.22 AS builder',
        'RUN CGO_ENABLED=0 go build -o server .',
        'FROM gcr.io/distroless/static-debian12',
        'COPY --from=builder /server /server',
        'CMD ["/server"]'
      ],
      visualTags: ['Image Layer Breakdown', 'Vulnerability Scan (0 CVEs)', 'Container Size Bar']
    }
  },
  {
    id: 'reel-17',
    title: 'Graph Algorithms: Dijkstra vs A* pathfinding visualized in 30s 🗺️',
    creator: {
      handle: '@algo_master',
      name: 'Prof. David Thorne · Algorithms',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
      verified: true,
      subscribers: '920K'
    },
    categoryBadge: 'GRAPH ALGORITHMS',
    category: 'Graph Algorithms',
    description: 'How heuristic distance estimates (Manhattan/Euclidean) guide A* search and reduce visited nodes by 85%.',
    tags: ['DSA', 'GraphTheory', 'Algorithms', 'ComputerScience', 'LeetCode'],
    hashtags: ['#algorithms', '#graphs', '#dsa', '#computerscience', '#coding'],
    thumbnail: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800&auto=format&fit=crop',
    gradient: 'from-[#047857] via-[#059669] to-[#10B981]',
    audioTrack: {
      title: 'Mathematical Geometry Flow',
      artist: 'AlgoTracks',
      isOriginal: true
    },
    iconType: 'layers',
    semanticCategory: 'Data Structures and Algorithms',
    subCategories: ['Heuristic Search', 'Priority Queue', 'Admissible Heuristics', 'Grid Navigation'],
    latentVector: {
      coding: 0.8,
      architecture: 0.6,
      algorithms: 0.99,
      infrastructure: 0.3,
      security: 0.2,
      hardware: 0.3,
      career: 0.7,
      ai: 0.45
    },
    durationSeconds: 24,
    likesCount: 388000,
    savesCount: 137000,
    commentsCount: 6700,
    sharesCount: 62000,
    simulatedContent: {
      type: 'dsa_tree',
      caption: 'Dijkstra explored 1,420 grid cells ⭕ vs A* with Manhattan Heuristic explored only 185 cells 🎯',
      codeLines: [
        'def a_star(start, goal):',
        '  frontier = PriorityQueue()',
        '  frontier.put(start, 0)',
        '  # f(n) = g(n) + h(n)',
        '  priority = new_cost + heuristic(goal, next_node)'
      ],
      visualTags: ['2D Grid Search Wavefront', 'Priority Queue Heap', 'Optimal Path Line']
    }
  },
  {
    id: 'reel-18',
    title: 'How Nvidia Blackwell NVLink interconnect works at 1.8 TB/s ⚡',
    creator: {
      handle: '@hardware_breakdown',
      name: 'Tech Silicon Benchmarks',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
      verified: true,
      subscribers: '730K'
    },
    categoryBadge: 'SILICON ARCHITECTURE',
    category: 'Silicon Architecture',
    description: 'Custom 208-billion transistor dual-die packaging, CoWoS substrate, and all-to-all GPU fabric interconnect.',
    tags: ['Nvidia', 'Hardware', 'GPU', 'Silicon', 'Semiconductors'],
    hashtags: ['#nvidia', '#hardware', '#gpu', '#silicon', '#blackwell'],
    thumbnail: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?q=80&w=800&auto=format&fit=crop',
    gradient: 'from-[#16A34A] via-[#15803D] to-[#166534]',
    audioTrack: {
      title: 'Cyber Silicon Pulse',
      artist: 'HardwareLab Beats',
      isOriginal: true
    },
    iconType: 'cpu',
    semanticCategory: 'Developer Tools',
    subCategories: ['Die-to-Die Interconnect', 'High Bandwidth Memory (HBM3e)', 'Thermal Dissipation', 'Tensor Cores'],
    latentVector: {
      coding: 0.45,
      architecture: 0.7,
      algorithms: 0.5,
      infrastructure: 0.7,
      security: 0.3,
      hardware: 0.99,
      career: 0.3,
      ai: 0.75
    },
    durationSeconds: 23,
    likesCount: 315000,
    savesCount: 92000,
    commentsCount: 6800,
    sharesCount: 49000,
    simulatedContent: {
      type: 'hardware_review',
      caption: '72 GPUs connected in a single NVLink cluster behaving as one giant 1.4 Exaflop computing unit!',
      visualTags: ['Die Shot Micro-graph', 'NVLink Copper Backplane', 'Thermal Chamber']
    }
  },
  {
    id: 'reel-19',
    title: 'Software Engineer negotiation: How I asked for $45k more 💼',
    creator: {
      handle: '@career_catalyst',
      name: 'Rachel Adams · Tech Career Coach',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      verified: true,
      subscribers: '840K'
    },
    categoryBadge: 'CAREER & SALARY',
    category: 'Career & Salary',
    description: 'Exact email templates, leverage frameworks, equity vs base tradeoffs, and competing offer tactics.',
    tags: ['CareerGrowth', 'SalaryNegotiation', 'TechJobs', 'FAANG', 'Compensation'],
    hashtags: ['#careertips', '#salarynegotiation', '#techjobs', '#softwareengineer', '#jobs'],
    thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop',
    gradient: 'from-[#4F46E5] via-[#6366F1] to-[#818CF8]',
    audioTrack: {
      title: 'Confidence Boost Lofi',
      artist: 'CareerVibes',
      isOriginal: false
    },
    iconType: 'rocket',
    semanticCategory: 'Career Development',
    subCategories: ['Offer Negotiation', 'Equity Structuring', 'Leveling Matrix', 'Interview Closing'],
    latentVector: {
      coding: 0.3,
      architecture: 0.4,
      algorithms: 0.45,
      infrastructure: 0.2,
      security: 0.2,
      hardware: 0.15,
      career: 0.99,
      ai: 0.2
    },
    durationSeconds: 21,
    likesCount: 520000,
    savesCount: 210000,
    commentsCount: 13400,
    sharesCount: 115000,
    simulatedContent: {
      type: 'internship_tips',
      caption: '"Based on competing timeline from Company B, can we bridge the equity grant to meet target total comp?"',
      dialogue: [
        { speaker: 'Rachel', text: 'Never name the first number. Anchor to market percentiles and value creation.' }
      ],
      visualTags: ['Offer Letter Breakdown', 'Salary Percentile Graph', 'Email Script']
    }
  },
  {
    id: 'reel-20',
    title: 'PostgreSQL EXPLAIN ANALYZE: Fixing a 12-second slow query ⚡',
    creator: {
      handle: '@backend_mastery',
      name: 'Devon Clarke · Backend Specialist',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
      verified: true,
      subscribers: '620K'
    },
    categoryBadge: 'DATABASE OPTIMIZATION',
    category: 'Database Optimization',
    description: 'Replacing sequential scans with composite partial indexes and eliminating accidental N+1 joins.',
    tags: ['PostgreSQL', 'SQL', 'Databases', 'Backend', 'Performance'],
    hashtags: ['#postgres', '#sql', '#database', '#backend', '#performance'],
    thumbnail: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800&auto=format&fit=crop',
    gradient: 'from-[#0284C7] via-[#0369A1] to-[#075985]',
    audioTrack: {
      title: 'Query Optimization Rhythm',
      artist: 'SQL Beats',
      isOriginal: false
    },
    iconType: 'database',
    semanticCategory: 'Software Engineering',
    subCategories: ['Index Design', 'Query Planner', 'Sequential Scan Elimination', 'Join Optimizations'],
    latentVector: {
      coding: 0.8,
      architecture: 0.9,
      algorithms: 0.7,
      infrastructure: 0.75,
      security: 0.35,
      hardware: 0.3,
      career: 0.6,
      ai: 0.25
    },
    durationSeconds: 22,
    likesCount: 340000,
    savesCount: 118000,
    commentsCount: 5600,
    sharesCount: 47000,
    simulatedContent: {
      type: 'system_design',
      caption: 'Sequential Scan (12,400ms) → Index Scan with Partial Filter (1.8ms) = 6,800x speedup!',
      codeLines: [
        'EXPLAIN ANALYZE',
        'SELECT * FROM orders',
        'WHERE user_id = 4921 AND status = \'active\';',
        '-- CREATE INDEX CONCURRENTLY idx_orders_user_active'
      ],
      visualTags: ['Query Plan Tree', 'Buffer Hits Counter', 'Execution Time Comparison']
    }
  }
];

export function generateMockReel(index: number): ReelItem {
  return INITIAL_REELS[index % INITIAL_REELS.length];
}
