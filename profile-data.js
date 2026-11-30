/**
 * Profile Content — abhishikta.github.io
 *
 * Edit this file to update your bio, social links, career roles,
 * published papers, talks, and education.
 */
window.PROFILE_DATA = {
  name: "Abhishikta Pandit",
  role: "Principal Silicon EDA Infrastructure Engineer",
  company: "Meta",
  location: "Santa Clara / Menlo Park, CA",
  avatar: "assets/abhishikta-pandit.jpg",

  bio: "Abhishikta Pandit is a Principal Silicon EDA Infrastructure Engineer at Meta, leading architectural strategy across CAD infrastructure, design methodology, and advanced design flow development. Operating where design flows meet large-scale hardware pipelines, she defines how AI-native principles reshape core design and engineering workflows, driving innovation, compute efficiency, and velocity across next-generation silicon development. A champion of AI as a catalyst in engineering, Abhishikta holds a Master’s in Electrical Engineering from the University of Colorado Boulder.",

  links: [
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/abhishikta-pandit-37a96164/"
    },
    {
      label: "GSA WISH 2026 Speaker",
      url: "https://www.gsaglobal.org/events/event/2026-wish-conference/#overview"
    },
    {
      label: "GitHub",
      url: "https://github.com/abhishikta"
    }
  ],

  career: [
    {
      company: "Meta",
      location: "Menlo Park, CA",
      period: "2021 — Present",
      roles: [
        {
          title: "Principal Silicon EDA Infrastructure Engineer",
          period: "Present",
          description:
            "Leading architectural strategy across CAD infrastructure, design methodology, and advanced design flow development. Defining AI-native and deterministic agentic workflows across large-scale hardware pipelines to drive innovation, compute efficiency, and velocity across next-generation silicon development."
        },
        {
          title: "Silicon Infrastructure Engineer — CAD Solutions & Design Infrastructure",
          period: "2021 — 2025",
          description:
            "Architected and scaled CAD solutions, automated verification environments, and design infrastructure supporting custom silicon for augmented and virtual reality (AR/VR) platforms."
        }
      ]
    },
    {
      company: "Intel Corporation",
      location: "San Francisco Bay Area, CA",
      period: "2015 — 2021",
      roles: [
        {
          title: "Silicon & Embedded Systems Engineer",
          period: "2015 — 2021",
          description:
            "Progressed through multiple engineering roles over six years across Programmable Solutions (FPGA/SoC) and Autonomous Driving groups, building automated engineering processes and end-to-end semiconductor system workflows from conception to production."
        }
      ]
    }
  ],

  papersAndTalks: [
    {
      year: "Nov 10, 2026",
      type: "Talk",
      title: "Agents on Rails: Deterministic AI for Chip Sign-Off",
      meta: "2026 WISH Conference (Women in Semiconductor Hardware) · Global Semiconductor Alliance (GSA) · Santa Clara, CA",
      summary:
        "Featured Tech Speaker in the Artificial Intelligence (AI) in Hardware track (11:10 AM PST), presenting bounded, deterministic-by-construction agentic AI across static verification (Lint, CDC/RDC, DFT), waiver-compliance review, DV failure triage, and coverage gap closure.",
      links: [
        {
          label: "WISH 2026 Conference Overview & Program",
          url: "https://www.gsaglobal.org/events/event/2026-wish-conference/#overview"
        },
        {
          label: "Session Abstract (PDF)",
          url: "https://www.gsaglobal.org/wp-content/uploads/2026/10/AI-in-Hardware-Agents-on-Rails-Deterministic-AI-for-Chip-Sign-Off-v4.pdf"
        },
        {
          label: "LinkedIn Speaker Announcement",
          url: "https://lnkd.in/p/gt64bWbH"
        }
      ]
    },
    {
      year: "2026",
      type: "Paper",
      title: "Agents on Rails: Deterministic AI for Chip Sign-Off",
      meta: "Abhishikta Pandit, Aditi Nigam, Nishanthi Vangipurapu, Anusha Vasan, Olivier Sagner · Meta",
      summary:
        "Presents a family of agentic-AI applications built on determinism by construction: confining the language model to natural-language reasoning while deterministic code owns ground-truth counting, rule classification, report parsing, edit application, and sign-off gating.",
      abstractParagraphs: [
        "The most time-consuming work in chip design and verification is judgment-heavy language: interpreting multi-tool sign-off logs, triaging regression failures to root cause, adjudicating waiver requests against policy, reasoning about coverage holes. Large language models are well suited to this — yet non-determinism and tendency to hallucinate are disqualifying where results must be reproducible, auditable, and trusted to gate silicon. An agent that returns a different violation count, waiver verdict, or root cause across identical runs undermines the very sign-off it is meant to accelerate.",
        "We present a family of agentic-AI applications built on a principle we call deterministic by construction: the model is confined to natural-language understanding, while deterministic code owns every ground-truth computation — counting, rule classification, log and report parsing, failure grouping, edit application, and rendering. We enforce this boundary with schema-constrained structured output instead of parsing free-form text; model-facing tools each backed by a pure-code sibling that serves as ground truth; a single source of truth for coding rules consumed directly by code, eliminating prompt-versus-code drift; byte-stable reports with stable ordering; and bounded agency. Companion agents observe existing flows without mutating them, degrade gracefully when the model is unavailable, and are measured by an evaluation harness with negative controls that tests reproducibility directly.",
        "We demonstrate bounded agentic AI across the design flow: static verification log analysis (Lint, CDC/RDC, DFT) with a safe auto-fix loop; waiver-compliance review grounded in design methodology; DV failure triage and root-cause analysis; and coverage gap analysis toward closure. The model reasons; deterministic code decides — agentic productivity with sign-off-grade trust. Familiar tools, new intelligence."
      ],
      links: [
        {
          label: "Full Paper (PDF)",
          url: "https://designthesolution.org/wp-content/uploads/2026/10/agents-on-rails-deterministic-ai-for-chip-sign-off.pdf"
        },
        {
          label: "GSA Abstract (PDF)",
          url: "https://www.gsaglobal.org/wp-content/uploads/2026/10/AI-in-Hardware-Agents-on-Rails-Deterministic-AI-for-Chip-Sign-Off-v4.pdf"
        },
        {
          label: "WISH 2026 Final Papers",
          url: "https://designthesolution.org/wish-2026-final-papers/"
        }
      ]
    },
    {
      year: "May 2022",
      type: "Feature",
      title: "Embedded Systems Grad Finds Success as Augmented and Virtual Reality Engineer",
      meta: "University of Colorado Boulder · Department of Electrical, Computer & Energy Engineering",
      summary:
        "Alumni spotlight on building AR/VR silicon infrastructure at Meta, six years of semiconductor and autonomous driving systems engineering at Intel, and embedded systems graduate studies at CU Boulder.",
      links: [
        {
          label: "Read Feature",
          url: "https://www.colorado.edu/ecee/2022/05/26/embedded-systems-grad-finds-success-augmented-and-virtual-reality-engineer"
        }
      ]
    }
  ],

  education: [
    {
      institution: "University of Colorado Boulder",
      degree: "M.S. in Electrical Engineering (Embedded Systems Engineering)",
      period: "2013 — 2015"
    },
    {
      institution: "Sir M. Visvesvaraya Institute of Technology, Bangalore",
      degree: "B.E. in Electrical Engineering",
      period: "2007 — 2011"
    }
  ]
};
