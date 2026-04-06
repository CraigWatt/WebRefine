export const site = {
  name: 'WebRefine',
  domain: 'webrefine.co.uk',
  email: 'hello@webrefine.co.uk',
  tagline:
    'High-signal technical consultancy for agentic engineering, platform simplification, cloud infrastructure, and observability.',
  positioning:
    'I help teams make difficult systems legible, reduce operational drag, and ship with more judgment than noise.',
  about: {
    summary:
      'WebRefine is the public face of a UK-based engineer who works best where systems are messy, the stakes are real, and the answer is not more process.',
    focus:
      'The site should make it obvious that the value is in clarity, technical depth, and the ability to turn ambiguity into usable decisions.',
    proof:
      'That means a writing-led homepage, case studies framed around trade-offs, and service pages that describe how the work is actually handled.'
  },
  platform: [
    {
      title: 'Static-first site architecture',
      body: 'Astro keeps the public layer fast, simple, and easy to reason about.'
    },
    {
      title: 'Writing-led structure',
      body: 'Essays, case studies, and notes are the product, not decoration around the product.'
    },
    {
      title: 'Intentional design system',
      body: 'Typography does the heavy lifting so the message stays higher signal than the interface.'
    }
  ],
  audience: [
    'Founders who need an operator, not a slide deck.',
    'Engineering leaders dealing with cloud sprawl, brittle delivery, or noisy observability.',
    'Teams building media, automation, or AI-assisted systems that must stay reliable under pressure.'
  ],
  principles: [
    {
      title: 'Thinking over features',
      body: 'The value is not the surface area of the site. It is the clarity of the ideas, the trade-offs, and the decisions behind the work.'
    },
    {
      title: 'Minimal and intentional',
      body: 'Static-first architecture, small pages, and a design system that stays out of the way while making the content feel precise.'
    },
    {
      title: 'Content as the product',
      body: 'Essays, case studies, and build notes turn the site into proof of judgment rather than a gallery of screenshots.'
    }
  ],
  serviceAreas: [
    {
      slug: 'agentic-engineering',
      title: 'Agentic Engineering',
      summary:
        'Designing AI-assisted workflows with explicit boundaries, auditability, and sensible failure modes.',
      problem:
        'Most agentic systems fail when the workflow, permissions, and error handling are not defined tightly enough.',
      body: 'Designing useful AI workflows with explicit boundaries, auditability, and failure modes that can be reasoned about.',
      approach: [
        'Define what the system may decide without review.',
        'Keep every important action observable and traceable.',
        'Treat wrong answers as expected failure modes, not edge cases.'
      ],
      outcome:
        'Useful automation that speeds delivery without hiding responsibility or making the operator blind.'
    },
    {
      slug: 'post-platform-engineering',
      title: 'Post-Platform Engineering',
      summary:
        'Reducing platform noise so teams can operate systems without unnecessary ceremony.',
      problem:
        'Platforms often solve duplication and then quietly create a different layer of hidden complexity.',
      body: 'Reducing platform noise and building systems that teams can actually operate without hidden ceremony.',
      approach: [
        'Strip back tooling that does not change operator decisions.',
        'Prefer fewer moving parts and clearer ownership boundaries.',
        'Make the operational path easier to read than the abstraction layer.'
      ],
      outcome:
        'A calmer operating model where the platform supports the team instead of obscuring the work.'
    },
    {
      slug: 'cloud-infrastructure',
      title: 'Cloud and Infrastructure',
      summary:
        'Cloud architecture, Kubernetes, and delivery paths that stay resilient without becoming a maintenance burden.',
      problem:
        'Infrastructure becomes expensive when the system grows faster than the team’s ability to explain it.',
      body: 'AWS, Kubernetes, deployment pathways, and infrastructure that trades complexity for resilience where it matters.',
      approach: [
        'Make deployment and runtime assumptions explicit.',
        'Keep the failure surface understandable to the people on call.',
        'Use cloud primitives where they pay for themselves, not because they are fashionable.'
      ],
      outcome:
        'Infrastructure that can be operated with confidence and adjusted without breaking the mental model.'
    },
    {
      slug: 'media-systems-observability',
      title: 'Media Systems and Observability',
      summary:
        'Media pipelines, telemetry, and incident visibility for systems that must stay coherent under load.',
      problem:
        'Media systems often fail in places that are difficult to see unless observability is designed into the workflow.',
      body: 'Pipelines, live workflows, telemetry, and incident visibility for systems that must stay coherent under load.',
      approach: [
        'Model the workflow so pressure points are visible early.',
        'Track the signals operators actually use under stress.',
        'Make failures easier to classify than to speculate about.'
      ],
      outcome:
        'A workflow that remains legible while files, jobs, and dependencies move through the system.'
    }
  ],
  infra: [
    {
      title: 'Publishing workflow',
      body: 'Markdown content is routed into Astro collections so the writing engine stays low-friction.'
    },
    {
      title: 'Operational hygiene',
      body: 'The site is kept static-first, with minimal client-side code and a small surface area to maintain.'
    },
    {
      title: 'Deployment intent',
      body: 'The public site is meant to be fast to deploy, easy to cache, and straightforward to evolve.'
    }
  ],
  engagementTypes: [
    'Architecture reviews and system audits',
    'Hands-on delivery for complex technical work',
    'Operational simplification and observability work',
    'Private advisory for founders or engineering leads'
  ],
  now: [
    'Refining the site into a better proof of operator-level thinking.',
    'Publishing essays that explain trade-offs instead of repeating slogans.',
    'Building a structure that can absorb future repo-driven content and project updates without turning into a CMS project.'
  ]
};
