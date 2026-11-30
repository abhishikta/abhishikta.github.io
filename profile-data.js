/**
 * Central Profile Configuration — abhishikta.github.io
 *
 * Edit this file to update your bio, external profiles, career growth timeline,
 * published papers, and talks. External URLs automatically display their source
 * domain (e.g. arxiv.org, dl.acm.org, youtube.com) on the rendered page.
 */
window.PROFILE_DATA = {
  name: "Abhishikta",
  headline: "Researcher, Engineer & Speaker",
  affiliation: "Distributed Systems · Applied AI · Technical Leadership",
  location: "Global / Remote",
  email: "abhishikta@example.com",
  lastUpdated: "November 2026",

  focusAreas: [
    "Distributed Systems",
    "Applied Machine Learning",
    "Cloud Architecture",
    "Research-to-Production",
    "Technical Leadership"
  ],

  // Bio variants selectable right from the header (helpful for readers & event organizers)
  bios: {
    full: [
      "I work at the intersection of systems engineering and applied research—designing resilient architectures, translating research prototypes into production-grade platforms, and leading cross-functional technical initiatives.",
      "Over my career, my scope has grown from hands-on backend and data systems development to driving multi-team architecture, publishing peer-reviewed papers and technical articles, and speaking at engineering and research forums. This page serves as a living index of my career trajectory, published work across external venues, and recorded talks."
    ],
    short: [
      "Researcher, systems architect, and speaker focused on scalable distributed infrastructure and applied AI. Published author across peer-reviewed venues and technical publications, with a track record of growing engineering systems from early prototypes to production scale."
    ],
    speaker: [
      "Abhishikta is a researcher, systems engineer, and invited speaker specializing in scalable distributed systems and applied machine learning. Having progressed from foundational systems engineering into technical leadership, Abhishikta bridges academic rigor with production reliability, regularly publishing research papers and speaking at international conferences and industry summits."
    ]
  },

  // External profiles & citation indices
  externalProfiles: [
    {
      label: "Google Scholar",
      url: "https://scholar.google.com/",
      note: "Citations & h-index"
    },
    {
      label: "ORCID",
      url: "https://orcid.org/",
      note: "Verified research record"
    },
    {
      label: "GitHub",
      url: "https://github.com/abhishikta",
      note: "Open-source & artifacts"
    },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/",
      note: "Career network"
    },
    {
      label: "Semantic Scholar",
      url: "https://www.semanticscholar.org/",
      note: "Paper graph"
    }
  ],

  // Career Growth Timeline: grouped by organization or phase to highlight promotions & expanding scope
  career: [
    {
      id: "org-current",
      organization: "Research & Platform Engineering",
      orgUrl: "",
      location: "Hybrid",
      overallPeriod: "2023 — Present",
      roles: [
        {
          title: "Lead / Staff Systems Researcher & Architect",
          period: "2025 — Present",
          growthBadge: "Scope Expansion · Technical Lead",
          summary:
            "Leading architecture and applied research initiatives across distributed compute and intelligent data pipelines, mentoring engineers, and representing the team through external publications and conference talks.",
          impacts: [
            "Architected high-throughput evaluation and serving workflows reducing end-to-end latency by 38% at peak load.",
            "Authored research papers and technical deep-dives bridging academic benchmarks with production constraints.",
            "Established cross-team architecture reviews, reliability standards, and research reproducibility practices."
          ]
        },
        {
          title: "Senior Systems Engineer",
          period: "2023 — 2025",
          growthBadge: "Promoted to Lead in 2025",
          summary:
            "Owned core distributed services, observability instrumentation, and benchmark tooling for data-intensive workloads.",
          impacts: [
            "Designed fault-tolerant orchestration services handling millions of daily asynchronous tasks.",
            "Collaborated with research teams to productionize experimental models with strict SLA guarantees."
          ]
        }
      ]
    },
    {
      id: "org-mid",
      organization: "Cloud & Data Infrastructure Group",
      orgUrl: "",
      location: "Full-time",
      overallPeriod: "2020 — 2023",
      roles: [
        {
          title: "Software Engineer II",
          period: "2021 — 2023",
          growthBadge: "Promotion · Core Platform",
          summary:
            "Expanded from feature ownership to designing multi-tenant APIs, storage indexing layers, and automated performance regression pipelines.",
          impacts: [
            "Reduced storage query tail-latency (p99) by 45% through indexing redesign and caching strategies.",
            "Delivered internal and external technical talks on observability and resilient service rollouts."
          ]
        },
        {
          title: "Software Engineer",
          period: "2020 — 2021",
          growthBadge: "Industry Foundation",
          summary:
            "Built backend microservices, CI/CD automation, and telemetry dashboards supporting core product launches.",
          impacts: [
            "Shipped automated deployment verification checks cutting rollback incidents across production services."
          ]
        }
      ]
    },
    {
      id: "org-academic",
      organization: "University Research Lab & Academic Foundations",
      orgUrl: "",
      location: "Academic & Research",
      overallPeriod: "Earlier",
      roles: [
        {
          title: "Graduate / Undergraduate Research Contributor",
          period: "Academic Track",
          growthBadge: "First Publications & Talks",
          summary:
            "Conducted foundational research in computer science, distributed algorithms, and empirical systems evaluation.",
          impacts: [
            "Co-authored initial peer-reviewed workshop and conference papers and presented findings at academic symposia."
          ]
        }
      ]
    }
  ],

  // Publications & External Writings (rendered with source-domain badges, abstracts & citations)
  publications: [
    {
      id: "pub-resilient-inference",
      year: 2026,
      category: "peer-reviewed",
      categoryLabel: "Conference Paper",
      venue: "IEEE International Conference on Distributed Computing Systems (ICDCS)",
      title: "Latency-Aware Scheduling and Fault Recovery for Heterogeneous Inference Clusters",
      authors: ["Abhishikta", "Co-Author Name", "Collaborator Name"],
      primaryUrl: "https://ieeexplore.ieee.org/",
      summary:
        "Presents an adaptive scheduling protocol that bounds tail latency under node contention and partial hardware degradation across multi-tenant clusters.",
      bibtex: `@inproceedings{abhishikta2026latency,
  author    = {Abhishikta and Co-Author Name and Collaborator Name},
  title     = {Latency-Aware Scheduling and Fault Recovery for Heterogeneous Inference Clusters},
  booktitle = {IEEE ICDCS},
  year      = {2026}
}`,
      links: [
        { label: "Paper", url: "https://ieeexplore.ieee.org/" },
        { label: "Preprint PDF", url: "https://arxiv.org/" },
        { label: "Artifact / Code", url: "https://github.com/abhishikta" }
      ]
    },
    {
      id: "pub-observability-preprint",
      year: 2025,
      category: "preprint",
      categoryLabel: "Preprint",
      venue: "arXiv:cs.DC",
      title: "Practical Causal Tracing in High-Throughput Asynchronous Pipelines",
      authors: ["Abhishikta", "Collaborator Name"],
      primaryUrl: "https://arxiv.org/",
      summary:
        "Investigates low-overhead context propagation and sampling techniques that preserve critical-path anomalies without saturating telemetry storage.",
      bibtex: `@article{abhishikta2025causal,
  author  = {Abhishikta and Collaborator Name},
  title   = {Practical Causal Tracing in High-Throughput Asynchronous Pipelines},
  journal = {arXiv preprint},
  year    = {2025}
}`,
      links: [
        { label: "arXiv Preprint", url: "https://arxiv.org/" },
        { label: "Google Scholar", url: "https://scholar.google.com/" }
      ]
    },
    {
      id: "pub-acm-storage",
      year: 2024,
      category: "peer-reviewed",
      categoryLabel: "Journal / Workshop",
      venue: "ACM Symposium on Cloud Computing (SoCC)",
      title: "Predictable Tail-Latency Compaction in Tiered Log-Structured Storage",
      authors: ["Co-Author Name", "Abhishikta", "Senior Advisor"],
      primaryUrl: "https://dl.acm.org/",
      summary:
        "Evaluates workload-aware compaction throttling strategies that eliminate throughput cliffs during bursty write phases in cloud-native storage engines.",
      bibtex: `@inproceedings{abhishikta2024compaction,
  author    = {Co-Author Name and Abhishikta and Senior Advisor},
  title     = {Predictable Tail-Latency Compaction in Tiered Log-Structured Storage},
  booktitle = {ACM SoCC},
  year      = {2024}
}`,
      links: [
        { label: "ACM Digital Library", url: "https://dl.acm.org/" },
        { label: "Slides", url: "https://speakerdeck.com/" }
      ]
    },
    {
      id: "pub-industry-article",
      year: 2025,
      category: "article",
      categoryLabel: "Technical Essay",
      venue: "External Engineering Publication",
      title: "Bridging Research Prototypes and Production SLAs: Lessons from the Field",
      authors: ["Abhishikta"],
      primaryUrl: "https://medium.com/",
      summary:
        "An industry deep-dive into translating experimental algorithms into maintainable, observable production services.",
      bibtex: "",
      links: [
        { label: "Read Article", url: "https://medium.com/" }
      ]
    }
  ],

  // Invited Talks, Conference Presentations & Panels
  talks: [
    {
      id: "talk-summit-2026",
      date: "Oct 2026",
      year: 2026,
      type: "invited",
      typeLabel: "Invited Talk",
      event: "Systems & AI Infrastructure Summit",
      location: "San Francisco, CA",
      title: "Designing Resilient Compute Pipelines Beyond Benchmark Numbers",
      summary:
        "Walked through real-world failure modes when scaling research workloads to multi-region production clusters, and patterns for graceful degradation.",
      links: [
        { label: "Watch Recording", url: "https://www.youtube.com/" },
        { label: "Slide Deck", url: "https://speakerdeck.com/" }
      ]
    },
    {
      id: "talk-conf-2025",
      date: "Jun 2025",
      year: 2025,
      type: "conference",
      typeLabel: "Conference Talk",
      event: "Distributed Systems Conference",
      location: "Virtual / Hybrid",
      title: "Low-Overhead Telemetry for Asynchronous Microservices",
      summary:
        "Presented empirical findings on tail-based trace sampling, backpressure visibility, and actionable SLO alerting.",
      links: [
        { label: "Video", url: "https://www.youtube.com/" },
        { label: "Paper", url: "https://arxiv.org/" },
        { label: "Event Schedule", url: "https://conf.researchr.org/" }
      ]
    },
    {
      id: "talk-panel-2024",
      date: "Nov 2024",
      year: 2024,
      type: "panel",
      typeLabel: "Panel & Podcast",
      event: "Engineering Leadership & Research Forum",
      location: "New York, NY",
      title: "Growing from Individual Contributor to Research & Architecture Lead",
      summary:
        "Panel discussion on navigating technical promotions, publishing while in industry, and choosing high-leverage engineering problems.",
      links: [
        { label: "Listen / Watch", url: "https://www.youtube.com/" }
      ]
    }
  ]
};
