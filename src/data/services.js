/**
 * One entry per service page (/services/:slug). This is the single source for
 * the page copy, its title and description, its structured data, and the links
 * in the navbar, footer and journal posts.
 *
 * `keywords` documents the searches each page is written for. It is not printed
 * as a meta keywords tag (Google ignores that tag): the phrases have to appear
 * naturally in the copy. Give each search to ONE page, so pages do not compete.
 *
 * `cases` match anchors on /case-studies; `posts` are journal slugs.
 */
export const SERVICES = [
  {
    slug: "ai-automation-services",
    name: "AI automation",
    group: "Automate",
    serviceType: "AI automation services",
    keywords: ["ai automation services", "ai automation agency", "ai automation company", "ai agent development", "business process automation", "ai chatbot development"],
    title: "AI Automation Services & AI Agent Development | Divlynx",
    description:
      "AI automation agency building AI agents, chatbots and business process automation around the tools you already use. Fixed scope, and you own the system.",
    h1: ["AI automation services that take", "repeat work", "off your team"],
    intro:
      "Divlynx is an AI automation agency. We build AI agents and automated workflows for the work your team keeps redoing, such as quoting, triage, data entry and reporting, and connect them to the systems you already run on.",
    includesTitle: "What our AI automation services cover",
    includes: [
      { title: "AI agent development", body: "Agents that read a request, look up what they need, use your tools and finish the task, with clear limits on what they may do alone." },
      { title: "Business process automation", body: "Multi-step processes mapped, simplified and automated, including the exceptions that usually send work back to a person." },
      { title: "AI chatbot development", body: "Support and internal assistants that answer from your own documents and hand over to a person when they should." },
      { title: "Document and data processing", body: "Invoices, forms, emails and PDFs turned into structured records in your CRM, spreadsheet or database." },
      { title: "AI integration", body: "Language models connected to your existing software, APIs and databases instead of another separate tool to log in to." },
      { title: "Guardrails and monitoring", body: "Human approval where it matters, with logging, cost caps and alerts, so you can see what the system did and why." },
    ],
    fitTitle: "Good first processes to automate",
    fitNote: "The best starting point happens often, follows a pattern and has someone who can say what a correct result looks like.",
    fit: ["Sorting and answering routine customer enquiries", "Preparing quotes and proposals from a brief", "Moving data between a CRM, inbox and spreadsheets", "Weekly reports that someone assembles by hand", "Searching policies, contracts or product documents", "Qualifying leads and scheduling follow-ups"],
    faqs: [
      { q: "What does an AI automation agency do?", a: "It finds repetitive work in a business, designs a workflow around it and builds software that does the work. At Divlynx that includes mapping the process, building the AI agent or workflow, connecting your tools, testing against real cases and handing over a documented system." },
      { q: "How much do AI automation services cost?", a: "It depends on the number of systems involved, how many exceptions the process has and how much human review it needs. We price defined projects at a fixed cost, and you receive a written scope and price before committing to a build." },
      { q: "Is AI automation suitable for a small business?", a: "Yes, if the process repeats often enough to justify it. Small teams usually do best by automating one task first and measuring the time it saves. We will tell you when a simple rule or an existing tool is enough." },
      { q: "Will our business data stay private?", a: "We define data boundaries before building. Suitable models, workflow tools and document stores can run in your own cloud account or on-premise, with access controls and logging." },
    ],
    cases: [{ client: "JobSynk AI", label: "JobSynk AI: an AI job application workspace" }],
    posts: ["how-to-automate-whatsapp-messages", "ai-automation-cost-small-business", "ai-automation-for-small-business", "how-to-build-ai-agent-for-business", "how-to-choose-your-first-automation", "what-makes-an-ai-agent", "agentic-ai-without-the-hype", "mcp-for-business", "claude-ai-in-production", "ai-skills-vs-tools", "rag-in-production", "ai-agent-news-december-2026"],
  },
  {
    slug: "ai-voice-agents",
    name: "AI voice agents",
    group: "Automate",
    serviceType: "AI voice agent development",
    keywords: ["ai voice agent", "ai voice agent development", "ai receptionist", "ai phone answering service", "ai call center", "ai calling agent"],
    title: "AI Voice Agents & AI Receptionist Development | Divlynx",
    description:
      "Custom AI voice agents that answer calls, qualify leads and book appointments. AI receptionist and phone answering systems connected to your CRM and calendar.",
    h1: ["AI voice agents that answer", "every call", "and book the meeting"],
    intro:
      "We build AI voice agents for businesses that lose work to missed calls. Your AI receptionist answers on the first ring, understands what the caller needs, and books, routes or logs the call in the tools you already use.",
    includesTitle: "What our AI voice agent development covers",
    includes: [
      { title: "AI receptionist", body: "Answers inbound calls day and night, handles common questions and takes accurate messages." },
      { title: "Appointment booking", body: "Checks live availability, offers suitable times and places the booking directly in your calendar." },
      { title: "Lead qualification calls", body: "Asks your qualifying questions, records the answers in your CRM and passes strong leads to sales." },
      { title: "Outbound calling", body: "Reminders, confirmations and follow-ups to people who have agreed to be contacted." },
      { title: "Human handoff", body: "Transfers to a person on request or when the call leaves its scope, with a summary so the caller does not start again." },
      { title: "Transcripts and reporting", body: "A searchable record, summary and outcome for each call, so you can review quality and improve the script." },
    ],
    fitTitle: "Where AI phone answering helps most",
    fitNote: "Voice agents suit calls with a clear purpose. Sensitive or unusual conversations should still reach a person.",
    fit: ["Clinics and salons booking appointments", "Restaurants and hotels taking reservations", "Home service companies handling urgent calls", "Real estate teams qualifying property enquiries", "Support lines with many repeated questions", "Any business missing calls after hours"],
    faqs: [
      { q: "What is an AI voice agent?", a: "It is software that holds a spoken phone conversation. It turns speech into text, uses a language model to decide what to say or do, and replies in a natural voice. Unlike a phone menu, callers can simply explain what they need." },
      { q: "How much does an AI voice agent cost?", a: "There is a build cost and a running cost. Running cost depends mainly on call minutes, the voice and language models used and telephony. Our journal breaks these costs down, and we estimate yours from your real call volume before building." },
      { q: "Can an AI receptionist transfer calls to a person?", a: "Yes. We agree the handoff rules with you, such as when a caller asks for a person, sounds distressed or raises something outside the agent's scope. The person receives the context collected so far." },
      { q: "Can it work with our current phone number and CRM?", a: "Usually. Calls can often be forwarded from your current number, and the agent connects to CRMs and calendars that provide an API. We confirm access during discovery before promising an integration." },
    ],
    cases: [],
    posts: ["ai-receptionist-for-clinics", "ai-receptionist-for-small-business", "what-ai-voice-agents-cost"],
  },
  {
    slug: "n8n-workflow-automation",
    name: "n8n & workflow automation",
    group: "Automate",
    serviceType: "n8n workflow automation services",
    keywords: ["n8n automation agency", "n8n experts", "n8n developer", "workflow automation services", "zapier alternative", "api integration services"],
    title: "n8n Automation Agency & Workflow Automation | Divlynx",
    description:
      "Hire n8n experts to build, fix or self-host your workflow automation. CRM, email, payment and API integrations with retries, alerts and full documentation.",
    h1: ["n8n workflow automation that", "keeps running", "after handover"],
    intro:
      "Our n8n developers connect your CRM, email, payments, spreadsheets and internal tools into documented workflows. Host them yourself or use n8n Cloud. Either way, they are yours to keep.",
    includesTitle: "What our workflow automation services cover",
    includes: [
      { title: "n8n workflow development", body: "New workflows built around your process, with clear naming, version history and notes your team can follow." },
      { title: "API and system integration", body: "CRMs, payment providers, databases, calendars and internal APIs connected, including tools without a ready-made n8n node." },
      { title: "Self-hosted n8n setup", body: "n8n deployed in your own cloud with backups, secure access, updates and monitoring." },
      { title: "AI workflows in n8n", body: "Language models added to steps that need judgement, such as classifying an email, with checks on the output." },
      { title: "Zapier and Make migration", body: "Existing automations reviewed and rebuilt in n8n when the cost or limits of your current platform justify the move." },
      { title: "Workflow repair", body: "Unreliable automations fixed with retries, duplicate protection and alerts when something fails." },
    ],
    fitTitle: "Workflows worth automating",
    fitNote: "If people copy information from one screen to another, it is usually worth a look.",
    fit: ["Website leads sent to the CRM and the right salesperson", "Orders synced with stock and accounting", "Client onboarding tasks, documents and emails", "Invoice creation and payment reminders", "Alerts and reports sent to Slack or email", "Content and data pulled from several sources"],
    faqs: [
      { q: "Why hire an n8n expert instead of building it ourselves?", a: "Simple workflows are often fine to build yourself. An experienced n8n developer helps when a workflow handles money, customers or high volume, because error handling, security, duplicate records and API limits become the hard part." },
      { q: "Is n8n better than Zapier or Make?", a: "It depends. n8n offers more control and can be self-hosted, which suits complex or high-volume workflows. Zapier is often quicker for simple connections between common apps. We recommend the one that suits your team." },
      { q: "Should we self-host n8n or use n8n Cloud?", a: "n8n Cloud removes server maintenance. Self-hosting offers more control over data and infrastructure, but someone has to own updates, backups and monitoring. We can set up either one." },
      { q: "Who owns the workflows?", a: "You do. Workflows, credentials and hosting stay in accounts you control, and we provide a runbook so another developer can maintain them." },
    ],
    cases: [],
    posts: ["n8n-vs-zapier-vs-make", "self-hosting-n8n", "how-to-choose-your-first-automation"],
  },
  {
    slug: "custom-software-development",
    name: "Custom software development",
    group: "Build",
    serviceType: "Custom software development services",
    keywords: ["custom software development", "software development company", "full stack development services", "saas development company", "mvp development", "software house in islamabad"],
    title: "Custom Software Development Company | Divlynx",
    description:
      "Full-stack custom software development for SaaS products, MVPs, marketplaces, customer portals and internal tools, from product scope to launch and support.",
    h1: ["Custom software development for products people", "rely on"],
    intro:
      "Divlynx is a software development company based in Islamabad, working with clients worldwide. We design and build SaaS products, marketplaces, portals and internal tools, with one team responsible from first scope to production.",
    includesTitle: "Our full-stack development services",
    includes: [
      { title: "SaaS development", body: "Accounts, roles, billing, dashboards and the core product, built on an architecture that can grow with your customers." },
      { title: "MVP development", body: "A focused first version that tests the important idea with real users and does not need to be thrown away afterwards." },
      { title: "Customer portals and marketplaces", body: "Two-sided platforms, bookings, payments, reviews and account areas designed around each type of user." },
      { title: "Internal tools and dashboards", body: "One clear system to replace the spreadsheets and messages currently holding an operation together." },
      { title: "API development and integration", body: "Documented, secure APIs and reliable connections to the services your product depends on." },
      { title: "Modernising existing software", body: "A technical review followed by targeted fixes, refactoring or staged replacement of an ageing system." },
    ],
    fitTitle: "When custom software makes sense",
    fitNote: "If an existing product covers your needs, buying it is usually cheaper, and we will say so.",
    fit: ["Your process is part of what makes you competitive", "Off-the-shelf tools force awkward workarounds", "You are launching a software product", "Several systems need to behave as one", "Your current application is hard to change", "Your developers need extra senior capacity"],
    faqs: [
      { q: "How long does custom software development take?", a: "It depends on scope. Discovery usually begins within three to five business days of the first call, and for most projects a first working slice is ready within two weeks. Your written delivery plan sets out the rest." },
      { q: "How much does custom software cost?", a: "Cost depends on features, integrations, user roles and security needs. We agree a written scope and a fixed price for defined projects, and offer monthly retainers for ongoing product work." },
      { q: "Do we own the source code?", a: "Yes. Source code, infrastructure configuration and documentation are handed over, with production services in accounts you control wherever practical." },
      { q: "Can you work with our existing developers?", a: "Yes. We can work in your repositories, follow your review process and own a specific part of the product without replacing your team." },
    ],
    cases: [
      { client: "JeeUstaad", label: "JeeUstaad: a verified services marketplace" },
      { client: "Divlynx Pilates", label: "Divlynx Pilates: booking and studio management" },
      { client: "Range Fit Gym", label: "Range Fit Gym: memberships and accounts" },
    ],
    posts: ["what-ten-client-projects-taught-us", "npm-chaindrop-nodejs-security-december-2026"],
  },
  {
    slug: "mobile-app-development",
    name: "Mobile app development",
    group: "Build",
    serviceType: "Mobile app development services",
    keywords: ["mobile app development", "mobile app development company", "app development services", "android app development", "ios app development", "cross platform app development"],
    title: "Mobile App Development Company | iOS & Android | Divlynx",
    description:
      "Mobile app development services for iOS and Android. Cross-platform design, build, testing, backend and App Store and Google Play submission by one team.",
    h1: ["Mobile app development for", "iOS and Android"],
    intro:
      "We design and build mobile apps from one shared codebase and take them all the way through App Store and Google Play review. The app, its backend and its admin tools come from the same team.",
    includesTitle: "Our mobile app development services",
    includes: [
      { title: "Cross-platform app development", body: "One codebase for iPhone and Android, so features arrive together and cost less to maintain." },
      { title: "App UI and UX design", body: "Key journeys designed and tested as clickable screens before they become expensive to change." },
      { title: "Backend and APIs", body: "Accounts, data, payments and admin tools that support the app behind the scenes." },
      { title: "Offline-ready features", body: "Work saved on the device and synced later, for people who do not always have a signal." },
      { title: "Push notifications", body: "Useful, well-timed messages that take people to the right place in the app." },
      { title: "App store submission", body: "Store listings, privacy details, test builds and responses to review feedback, through to release." },
    ],
    fitTitle: "Apps that suit this approach",
    fitNote: "Not every idea needs an app. When a mobile website would do the job, we will recommend that first.",
    fit: ["Booking and membership apps", "Marketplaces and on-demand services", "Field team and delivery apps", "Customer loyalty and ordering apps", "A mobile companion to an existing platform", "First versions of a new app business"],
    faqs: [
      { q: "How much does it cost to develop a mobile app?", a: "The main factors are the number of user types, the complexity of the features, integrations such as payments or maps, and whether a backend already exists. You receive a written scope and cost before the build starts." },
      { q: "Can you build one app for both iOS and Android?", a: "Yes. Cross-platform development covers both from one codebase and suits most business apps. Native development can be a better choice when an app relies heavily on specialised device features." },
      { q: "Do you publish the app to the App Store and Google Play?", a: "Yes. We prepare the listing and builds, submit the app and handle review feedback. The store accounts should belong to you, so you keep control of the app." },
      { q: "Can you take over an existing app?", a: "Yes, after a technical review. We check the code, dependencies, store access and current issues, then recommend whether to repair, refactor or replace parts of it." },
    ],
    cases: [{ client: "JeeUstaad", label: "JeeUstaad: a marketplace with an Android app" }],
    posts: ["how-much-does-it-cost-to-build-an-app", "what-ten-client-projects-taught-us"],
  },
  {
    slug: "web-development-services",
    name: "Website design & development",
    group: "Build",
    serviceType: "Website design and development services",
    keywords: ["website development", "web development services", "web development company", "web design services", "ecommerce website development", "website redesign"],
    title: "Website Development & Web Design Services | Divlynx",
    description:
      "Web development company building fast business websites, e-commerce stores and web apps. Responsive web design, CMS setup and SEO-ready code you own.",
    h1: ["Website development that makes the", "next step", "obvious"],
    intro:
      "We provide web design and web development services for businesses that need more than a nice homepage. Your website loads fast, explains the offer clearly and gives every visitor an easy way to act.",
    includesTitle: "Our web design and development services",
    includes: [
      { title: "Business website development", body: "Company, service and campaign websites with clear structure, persuasive content and simple enquiry paths." },
      { title: "E-commerce website development", body: "Catalogue, cart and checkout experiences designed to stay quick and easy to use when traffic rises." },
      { title: "Web application development", body: "Logins, bookings, listings and dashboards for websites that also need to do a job." },
      { title: "Responsive web design", body: "Original interface design that works on phones, tablets and desktops, with accessibility considered from the start." },
      { title: "CMS development", body: "Content your own team can update, with sensible fields that protect the design." },
      { title: "Website redesign", body: "A better site without losing what works, including redirects that protect your existing search traffic." },
    ],
    fitTitle: "Signs you need a new website",
    fitNote: "We start with what visitors need to do, then decide how many pages and features that takes.",
    fit: ["The site is slow or awkward on a phone", "Visitors leave without making contact", "Simple updates require a developer", "The site no longer matches your offer", "Important pages do not appear in search", "You need booking, payments or customer logins"],
    faqs: [
      { q: "How much does website development cost?", a: "A small business website costs far less than an online store or web application. Page types, custom features, content and integrations make the difference. We give you a written scope and fixed price for a defined project." },
      { q: "How long does it take to build a website?", a: "It depends on the number of templates, the features and how soon content is ready. We agree milestones at the start and share working pages early, so you are not waiting for one big reveal." },
      { q: "Will my website be SEO friendly?", a: "The technical foundations are part of the build: crawlable pages, page titles, structured data, speed, mobile layout and redirects. Ranking also depends on content, competition and reputation, which is where ongoing SEO work helps." },
      { q: "Can I update the website myself?", a: "Yes, if you need to. We can set up a content management system and show your team how to use it. The code and accounts remain yours." },
    ],
    cases: [
      { client: "Sincere Capital", label: "Sincere Capital: a live property website" },
      { client: "After Realism", label: "After Realism: a geospatial consultancy website" },
      { client: "El Club", label: "El Club: an e-commerce storefront" },
      { client: "MetaStore", label: "MetaStore: a digital subscriptions store" },
    ],
    posts: ["website-cost-in-pakistan", "shopify-vs-woocommerce-vs-custom-website", "threejs-performance-guide-production-websites", "threejs-webgpu-react-three-fiber-what-to-choose"],
  },
  {
    slug: "cloud-devops-services",
    name: "Cloud, data & DevOps",
    group: "Build",
    serviceType: "Cloud and DevOps services",
    keywords: ["devops services", "cloud services", "devops consulting", "cloud migration services", "aws consulting", "ci/cd pipeline"],
    title: "DevOps & Cloud Services, Migration & CI/CD | Divlynx",
    description:
      "DevOps consulting and cloud services: AWS architecture, cloud migration, CI/CD pipelines, infrastructure as code, monitoring, data pipelines and backups.",
    h1: ["Cloud and DevOps services that make releases", "boring"],
    intro:
      "We set up the infrastructure, pipelines and monitoring behind dependable software. Releases become routine, problems are noticed early and recovery is a tested process.",
    includesTitle: "Our cloud and DevOps services",
    includes: [
      { title: "Cloud architecture", body: "AWS and cloud environments sized for your actual usage, with security, access and cost planned together." },
      { title: "Cloud migration", body: "Applications and data moved in stages, with testing, a rollback plan and minimal disruption." },
      { title: "CI/CD pipelines", body: "Automated tests and deployments, so a release does not depend on one person remembering every step." },
      { title: "Infrastructure as code", body: "Environments defined with tools such as Terraform, making them repeatable and easy to review." },
      { title: "Data pipelines", body: "Data collected, cleaned and delivered to the dashboards, products and AI systems that need it." },
      { title: "Monitoring, backups and recovery", body: "Alerts that point to the problem, and backups that have been restored in practice." },
    ],
    fitTitle: "When DevOps consulting pays off",
    fitNote: "A small product does not need a complicated platform. We keep the setup in proportion to the risk.",
    fit: ["Deployments are manual or stressful", "Customers report outages before you see them", "The cloud bill is rising without a clear reason", "Only one person understands the servers", "You are preparing for higher traffic", "Backups exist but have never been tested"],
    faqs: [
      { q: "What is included in DevOps services?", a: "It usually covers cloud infrastructure, automated deployment, containers, monitoring, security access, backups and documentation. We begin with a review and fix the parts that carry the most risk first." },
      { q: "Can you move our application to the cloud without downtime?", a: "Often downtime can be kept very short, and sometimes avoided. It depends on the database, integrations and current architecture. We test the migration and agree a cutover and rollback plan first." },
      { q: "Do we need Kubernetes?", a: "Many products do not. A managed container or application platform is easier to run. Kubernetes becomes useful when you have many services, specific scaling needs or a team able to operate it." },
      { q: "Can you reduce our cloud costs?", a: "We can review usage, oversized resources, storage and architecture to find waste. We share the expected effect and the trade-offs before changing anything." },
    ],
    cases: [{ client: "After Realism", label: "After Realism: built with AWS and PostGIS" }],
    posts: ["self-hosting-n8n", "npm-chaindrop-nodejs-security-december-2026", "rag-in-production"],
  },
  {
    slug: "game-development",
    name: "Game development",
    group: "Build",
    serviceType: "Game development services",
    keywords: ["game development company", "game development services", "unity game development", "unreal engine development", "game developers for hire"],
    title: "Game Development Services | Unity & Unreal | Divlynx",
    description:
      "Game development services in Unity and Unreal Engine: prototypes, gameplay systems, game UI, real-time 3D experiences and performance optimisation.",
    h1: ["Game development from first", "prototype", "to release"],
    intro:
      "We build interactive games and real-time 3D experiences in Unity and Unreal Engine. We start by proving the core loop is enjoyable, then build the systems, interface and performance a release needs.",
    includesTitle: "Our game development services",
    includes: [
      { title: "Unity game development", body: "2D and 3D games for mobile, desktop and web, with project structure that stays manageable as content grows." },
      { title: "Unreal Engine development", body: "Visually rich real-time experiences using Blueprints and C++ where each makes sense." },
      { title: "Game prototyping", body: "A small playable version to test the main mechanic before you pay for full production." },
      { title: "Gameplay systems", body: "Controls, progression, inventory, AI behaviour and save systems designed to be tuned easily." },
      { title: "Game UI", body: "Menus, heads-up displays and onboarding that players understand without a manual." },
      { title: "Performance optimisation", body: "Profiling and improvements to frame rate, memory and loading on the devices you are targeting." },
    ],
    fitTitle: "Projects we can help with",
    fitNote: "Bring a design document, a rough idea or an existing project. Each needs a different first step.",
    fit: ["A playable prototype for testing or pitching", "Mobile and casual games", "Branded and promotional games", "Training and simulation experiences", "Interactive 3D product experiences", "Extra developers for a game in production"],
    faqs: [
      { q: "How much does it cost to make a game?", a: "Art style, amount of content, multiplayer features and number of platforms have the biggest effect. We recommend pricing a prototype first, then using what it teaches us to estimate full production." },
      { q: "Should we use Unity or Unreal Engine?", a: "Unity is often a practical choice for mobile, 2D and cross-platform games. Unreal Engine suits high-end visuals and larger 3D projects. Target devices, team skills and existing assets should decide it." },
      { q: "Can you work on an existing game project?", a: "Yes. We review the project, engine version, performance and outstanding work, then agree a defined piece such as a feature, optimisation or interface update." },
      { q: "Who owns the game and its source files?", a: "You own the project code and the assets created for you. Licensed third-party assets and engine technology remain under their own terms." },
    ],
    cases: [{ client: "Cricket Tickets 3D", label: "Cricket Tickets 3D: stadium seats you can try in 3D" }],
    posts: ["threejs-performance-guide-production-websites", "threejs-webgpu-react-three-fiber-what-to-choose"],
  },
  {
    slug: "pos-system-development",
    name: "POS systems",
    group: "Build",
    serviceType: "POS system development",
    keywords: ["pos system", "restaurant pos system", "pos software pakistan", "custom pos software", "retail pos software", "pos software development"],
    title: "Restaurant & Retail POS System Development | Divlynx",
    description:
      "Custom POS software for restaurants and retail in Pakistan and worldwide: role-based access, data sync, automatic backups, receipt printers and support.",
    h1: ["POS systems your staff can", "rely on", "all day"],
    intro:
      "We develop point-of-sale systems for restaurants and retail businesses in Pakistan and abroad. Sales, staff access, hardware and records work together, with updates and support after launch.",
    includesTitle: "What our POS software development covers",
    includes: [
      { title: "Restaurant POS systems", body: "Counter orders, kitchen tickets, dine-in, takeaway and delivery in one clear workflow." },
      { title: "Retail POS software", body: "Fast checkout, product records, discounts, returns and stock rules that match how your shop works." },
      { title: "Role-based access", body: "Cashiers, managers and owners see and change only what their role allows." },
      { title: "Data sync and backups", body: "Current records across devices, with automatic backups that do not depend on a daily reminder." },
      { title: "Hardware integration", body: "Receipt printers and other connected devices tested as part of the same counter workflow." },
      { title: "POS integrations and support", body: "Connections to online ordering, accounting and reporting, plus managed updates and version support." },
    ],
    fitTitle: "When a custom POS is worth it",
    fitNote: "A ready-made POS is the right choice for many shops. Custom work makes sense when the standard workflow costs you time.",
    fit: ["Restaurants and cafes with their own service flow", "Retailers with unusual pricing or stock rules", "Businesses with more than one branch or counter", "Teams that need tighter staff permissions", "Counters with specialised hardware", "Online orders that must reach the same system"],
    faqs: [
      { q: "How much does a custom POS system cost?", a: "It depends on the number of counters and branches, the hardware, reporting needs and integrations. We look at your daily workflow first, then provide a written scope and fixed cost for a defined build." },
      { q: "Can a POS system keep working without internet?", a: "It can be designed to. Offline use has to be planned from the start because sales must be stored locally and synced safely later. Tell us how reliable your connection is and we will scope it accordingly." },
      { q: "Will it work with our receipt printers?", a: "We check your printer models and other hardware during discovery, then test them with the system before launch." },
      { q: "Do you provide POS support after launch?", a: "Yes. Support can cover updates, backups, fixes and improvements, so your business is not left on an unmanaged version." },
    ],
    cases: [
      { client: "Melado B17", label: "Melado B17: a restaurant POS system" },
      { client: "Mise", label: "Mise: restaurant ordering and kitchen operations" },
    ],
    posts: ["pos-system-cost-pakistan", "what-ten-client-projects-taught-us"],
  },
  {
    slug: "seo-services",
    name: "SEO",
    group: "Grow",
    serviceType: "SEO services",
    keywords: ["seo services", "seo agency", "seo company", "technical seo services", "local seo services", "seo audit"],
    title: "SEO Services, Technical SEO & SEO Audits | Divlynx",
    description:
      "SEO services focused on qualified traffic: SEO audits, technical SEO, keyword research, on-page optimisation, local SEO and clear monthly reporting.",
    h1: ["SEO services built around", "qualified traffic"],
    intro:
      "We help the right people find your business in search. As an SEO agency with its own developers, we can repair the technical problems we find as well as improve your content and report what changed.",
    includesTitle: "What our SEO services cover",
    includes: [
      { title: "SEO audits", body: "A prioritised review of crawling, indexing, speed, content and competitors, with the important work listed first." },
      { title: "Technical SEO", body: "Fixes to site structure, redirects, duplicate pages, structured data and Core Web Vitals, made in the code." },
      { title: "Keyword research", body: "The searches your buyers make, grouped by intent and matched to the page that should answer them." },
      { title: "On-page optimisation", body: "Titles, headings, copy and internal links improved so each page has one clear purpose." },
      { title: "Local SEO", body: "Google Business Profile, location information and local content for businesses that serve a particular area." },
      { title: "Content and reporting", body: "Useful pages planned around real demand, with Search Console and enquiry data reviewed each month." },
    ],
    fitTitle: "Where SEO can help",
    fitNote: "SEO takes time. If you need enquiries this week, paid search is usually a better first step.",
    fit: ["Your services have no dedicated pages", "Search traffic fell after a redesign", "Pages are found but rarely clicked", "Competitors appear for your main services", "Your business depends on local customers", "Traffic is growing but enquiries are not"],
    faqs: [
      { q: "How long does SEO take to work?", a: "Technical fixes can be picked up within days or weeks. Competitive searches often take several months, and new websites can take longer. Progress depends on competition, content quality and your site's reputation." },
      { q: "Can you guarantee the first position on Google?", a: "No, and no honest SEO company can, because Google controls its results. We commit to agreed work, clear reporting and decisions based on search and enquiry data." },
      { q: "What is technical SEO?", a: "It makes a website easy for search engines to crawl, understand and index. It includes site structure, speed, mobile use, redirects, canonical tags, sitemaps and structured data." },
      { q: "Is SEO better than Google Ads?", a: "They do different jobs. Ads can bring visitors quickly but stop when spending stops. SEO is slower and can keep bringing visitors over time. Many businesses use ads to learn which searches convert, then build content around them." },
    ],
    cases: [],
    posts: ["why-is-my-website-not-showing-on-google"],
  },
  {
    slug: "digital-advertising",
    name: "Digital advertising",
    group: "Grow",
    serviceType: "Digital advertising services",
    keywords: ["google ads agency", "ppc management services", "meta ads agency", "facebook ads agency", "digital marketing services", "google ads management"],
    title: "Google Ads & Meta Ads Management Agency | Divlynx",
    description:
      "Google Ads management, PPC and Meta ads for Facebook and Instagram. Campaign setup, creative testing, landing pages and conversion tracking done properly.",
    h1: ["Google Ads and Meta ads measured by", "real enquiries"],
    intro:
      "We plan, launch and improve paid campaigns on Google, Facebook and Instagram. Tracking comes first, so budget decisions are based on enquiries and sales instead of clicks alone.",
    includesTitle: "Our digital advertising services",
    includes: [
      { title: "Google Ads management", body: "Search and display campaigns with focused keywords, negative keywords and ads that match what people searched for." },
      { title: "Facebook and Instagram ads", body: "Meta campaigns with a clear audience, offer and next step for both new and returning visitors." },
      { title: "Creative testing", body: "Headlines, images and offers tested in an orderly way, so each result teaches you something." },
      { title: "Landing page development", body: "Fast pages that continue the promise of the ad and make it easy to enquire or buy." },
      { title: "Conversion tracking", body: "Forms, calls and purchases measured correctly before the budget is increased." },
      { title: "PPC audits", body: "A review of wasted spend, account structure, targeting and tracking in your existing account." },
    ],
    fitTitle: "When paid advertising makes sense",
    fitNote: "Advertising makes a working offer visible. It rarely repairs an offer that people do not want.",
    fit: ["You need enquiries sooner than SEO can bring them", "You are launching a product or location", "Clicks are increasing but sales are not", "You cannot tell which campaign works", "Demand changes with the season", "You want to test an offer before building more"],
    faqs: [
      { q: "How much should we spend on Google Ads?", a: "Start from the value of a customer, the cost of a click in your market and how many clicks you need for a meaningful test. We estimate this before launch. The advertising budget is separate from the management fee." },
      { q: "Are Google Ads or Facebook ads better?", a: "Google search ads reach people already looking for something. Facebook and Instagram are useful for showing an offer to people who match your audience. The right choice depends on existing demand and how visual your offer is." },
      { q: "How soon will we see results from PPC?", a: "Ads can start bringing visitors shortly after approval. Finding dependable keywords, audiences and creative takes longer, because each campaign needs enough conversions to judge." },
      { q: "Do we keep our advertising accounts?", a: "Yes. The ad accounts, tracking and data should belong to you. We work with the access you give us, and you keep the history if we stop." },
    ],
    cases: [],
    posts: ["google-ads-vs-meta-ads"],
  },
];

export const SERVICE_GROUPS = ["Automate", "Build", "Grow"].map((name) => ({
  name,
  items: SERVICES.filter((s) => s.group === name),
}));

export const findService = (slug) => SERVICES.find((s) => s.slug === slug);

export const servicePath = (service) => `/services/${service.slug}`;

/** The most relevant service for a journal post, if any lists it. */
export const serviceForPost = (postSlug) => SERVICES.find((s) => s.posts.includes(postSlug));
