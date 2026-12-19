/**
 * Blog content lives here as structured blocks rather than markdown, so there
 * is no parser dependency and the prerenderer emits identical HTML to the SPA.
 *
 * Block types: p | h2 | h3 | ul | ol | quote | note
 */

export const POSTS = [
  {
    slug: "npm-chaindrop-nodejs-security-december-2026",
    title: "npm malware and Node.js security: what to patch after ChainDrop",
    excerpt:
      "The ChainDrop npm worm turned trusted packages into credential stealers, while Node.js has shipped December security fixes across versions 22, 24 and 26. Here is what development teams should check now.",
    date: "2026-12-19",
    readingMinutes: 9,
    tags: ["npm security", "Node.js", "Supply chain"],
    body: [
      { type: "p", text: "JavaScript teams are dealing with two different security problems at once. The first is a software supply-chain attack: legitimate npm packages were poisoned so malware ran during installation. The second is a set of vulnerabilities in the Node.js runtime itself, fixed in the December 9 security releases. Updating Node does not remove a malicious dependency, and replacing a dependency does not patch the runtime. Both need separate checks." },
      { type: "h2", text: "What happened in the ChainDrop npm attack" },
      { type: "p", text: "In August 2026, researchers identified a self-propagating Shai-Hulud-family campaign known as ChainDrop. It began with compromised Keyv and Cacheable project access and spread through poisoned npm releases. Singapore's Cyber Security Agency later reported more than 1,300 affected package versions with a combined reach of roughly two billion monthly downloads." },
      { type: "p", text: "The malicious packages added a preinstall hook that launched setup.mjs. That dropper downloaded a standalone Bun runtime and executed an obfuscated payload. The payload searched developer machines and CI environments for npm, GitHub, cloud, Kubernetes, Vault and other credentials. Stolen publishing access was then used to create more trojanized package versions, turning one compromised maintainer into a distribution path for the next compromise." },
      { type: "note", text: "A clean repository does not prove a clean install. The dangerous code may exist only in the package tarball published to npm, a lockfile, a CI cache or an already populated node_modules directory." },
      { type: "h2", text: "Why an ordinary dependency scan is not enough" },
      { type: "p", text: "npm audit is useful for known vulnerabilities, but a newly hijacked package may not have a conventional CVE when it first appears. In this attack, the warning signs were behavioural: a new lifecycle script, unexpected network access, credential discovery, package republishing and changes to editor or CI configuration." },
      { type: "ul", items: ["A preinstall, install or postinstall script appears in a package that did not previously need one", "A release downloads a second runtime or executable during installation", "A dependency begins reading environment variables, credential files or cloud configuration", "A package version is published and promoted to latest unusually quickly", "CI jobs create unexpected repositories, releases, workflows or package versions"] },
      { type: "h2", text: "If an affected package ran, treat credentials as exposed" },
      { type: "p", text: "Removing the package is not a complete response. If the install script executed, assume secrets available to that developer machine or runner may have been read. Preserve evidence before cleanup where incident response matters, then isolate the environment and rotate credentials from a known-clean device." },
      { type: "ol", items: ["Identify affected package names and exact versions in every lockfile, build image, registry cache and deployed artifact", "Disable compromised npm publishing access and revoke GitHub, cloud, CI/CD, Kubernetes and Vault credentials available to the environment", "Review npm publish history, GitHub audit logs, Actions workflows, new repositories and unexpected commits", "Rebuild from a clean machine or runner using a reviewed lockfile instead of trusting the existing node_modules directory", "Check downstream packages and applications that may have consumed artifacts produced by the affected pipeline", "Only restore publishing after accounts, workflows and release permissions have been hardened"] },
      { type: "h2", text: "The separate Node.js security update" },
      { type: "p", text: "On December 9, the Node.js project released v22.24.0, v24.24.0 and v26.15.0. The fixes cover the active 22, 24 and 26 release lines, with the highest severity rated high. Teams running an older patch release in any of those lines should update and redeploy, while end-of-life Node versions should be moved to a supported line." },
      { type: "ul", items: ["An HTTP/2 session-handling issue could let a remote peer keep sessions and sockets open, causing resource exhaustion across Node 22, 24 and 26", "A high-severity TLS renegotiation flaw in Node 24 and 26 could leave a socket marked authorized after a client switched to an untrusted certificate", "HTTPS identity-check and TLS session-resumption flaws could allow connections that an application intended to reject", "Proxy configuration errors could expose proxy credentials in error output", "A Permission Model bypass could write heap snapshots outside an allowed filesystem path"] },
      { type: "h2", text: "A safer npm baseline for development teams" },
      { type: "p", text: "The practical goal is to reduce what a surprise dependency release can do and slow adoption long enough for malicious versions to be detected. Node.js now recommends strict lockfile installs and supports a minimum release age in current npm versions. Newer npm releases also provide explicit approval controls for dependency install scripts." },
      { type: "ul", items: ["Use npm ci in CI so package-lock.json is enforced rather than rewritten", "Pin important dependencies and review lockfile changes as code", "Set a release cooldown such as min-release-age=1 where your npm version supports it", "Block dependency lifecycle scripts by default and approve only packages that genuinely require them", "Run builds with short-lived credentials and the narrowest possible publishing, repository and cloud permissions", "Keep secrets out of developer-wide environment files when a task-specific credential will do", "Monitor new package releases before automatically promoting them into production"] },
      { type: "h2", text: "For package maintainers: remove the reusable publishing secret" },
      { type: "p", text: "Maintainers should prefer npm trusted publishing through workload identity instead of storing a long-lived publish token in CI. Where token-based automation remains necessary, npm's stage-only tokens can submit a release for human review without granting direct publish permission. Protect maintainer accounts with phishing-resistant authentication and review every identity allowed to publish." },
      { type: "quote", text: "A dependency update is executable code entering your build. Review it with the same seriousness as a pull request from someone you do not know." },
      { type: "sources", items: [
        { label: "Node.js: December 9, 2026 security releases", href: "https://nodejs.org/en/blog/vulnerability/december-2026-security-releases" },
        { label: "Cyber Security Agency of Singapore: ChainDrop npm advisory", href: "https://www.csa.gov.sg/alerts-and-advisories/advisories/ad-2026-009/" },
        { label: "Datadog Security Labs: ChainDrop technical analysis", href: "https://securitylabs.datadoghq.com/articles/npm-worm-compromises-popular-npm-packages/" },
        { label: "Node.js: security best practices for dependencies", href: "https://nodejs.org/en/learn/getting-started/security-best-practices" },
        { label: "npm documentation: install-script approvals", href: "https://docs.npmjs.com/cli/commands/npm-install-scripts/" },
        { label: "GitHub changelog: stage-only npm tokens", href: "https://github.blog/changelog/2026-09-18-stage-only-npm-tokens-for-safer-automation/" },
      ] },
    ],
  },
  {
    slug: "ai-agent-news-december-2026",
    title: "AI agents now get IDs and rules: what December 2026 changes for your business",
    excerpt:
      "Cloud and CRM vendors spent the end of 2026 giving AI agents their own identities, rule checks and shared business context, while the EU AI Act's transparency duties took effect. Here is what it means if you run agents in your business.",
    date: "2026-12-09",
    readingMinutes: 7,
    tags: ["AI news", "AI agents", "Governance"],
    body: [
      { type: "p", text: "For most of the last two years, an AI agent inside a business borrowed someone else's access. It ran under a developer's API key or an employee's login, and whatever that person could do, the agent could do. The announcements at the end of 2026 point in one clear direction: agents are being treated as accountable workers, with their own identity, their own permissions and rules checked before they act." },
      { type: "h2", text: "1. Agents are getting their own identities" },
      { type: "p", text: "Salesforce has made agent registration generally available, giving each agent a discrete identity instead of letting it operate as the person it assists, and has set 8 March 2027 as the deadline to register personal agents already in use. At re:Invent, AWS announced IAM for agents, which likewise gives each agent an identity of its own." },
      { type: "p", text: "The practical change is accountability. When every action carries the agent's own identity, you can see which agent did what, limit it to the access it needs and switch it off without touching a person's account." },
      { type: "h2", text: "2. Rules are moving outside the agent" },
      { type: "p", text: "AWS previewed Greenlight, a service where you write rules in plain language, approve the deterministic checks it produces, and have those checks enforced outside the agent before an action runs. The important idea is not the product but the pattern: the model is not trusted to police itself." },
      { type: "note", text: "This is the principle we have built into client systems all year. A model can sound certain and still be wrong, so permission checks belong in the application, not in the prompt." },
      { type: "h2", text: "3. Shared business context is becoming infrastructure" },
      { type: "p", text: "AWS also made AWS Context generally available: a shared map of business terms, rules and policies that agents can draw on, connected to data where it already lives. Combined with the Model Context Protocol (MCP), now supported across the major platforms, connecting an agent to your systems is turning into standard plumbing rather than custom glue code." },
      { type: "h2", text: "4. Regulation: what applies now and what moved" },
      { type: "p", text: "In Europe, the Digital Omnibus amendment pushed the AI Act's obligations for stand-alone high-risk systems, such as those used in hiring, credit scoring and education, from August 2026 to December 2027. The transparency duties did not move. Since August 2026, people must be told when they are interacting with an AI system, and AI-generated content must be identifiable." },
      { type: "ul", items: ["A voice agent or chatbot should say it is an AI at the start of the conversation", "AI-written messages and media need to be labelled where the rules require it", "The delay changes the start date for high-risk systems, not the obligations themselves", "If you sell to EU customers, these apply even when your team is based elsewhere"] },
      { type: "h2", text: "What to do about it this quarter" },
      { type: "ol", items: ["List every agent and automation that acts on your systems, and the account each one uses", "Move agents off shared personal logins and onto their own identities with narrow permissions", "Put approval in front of payments, deletions, account changes and outbound messages", "Check that customer-facing agents disclose that they are AI", "Keep a log of what each agent did and why, so you can answer questions later"] },
      { type: "p", text: "None of this requires waiting for a vendor. The same controls can be built today around n8n workflows, custom agents or a voice receptionist, and they make the system easier to trust whether or not a regulator ever asks." },
      { type: "quote", text: "The question for 2027 is no longer whether an agent can do the work. It is whether you can show who allowed it to." },
    ],
  },
  {
    slug: "what-ten-client-projects-taught-us",
    title: "What ten client projects taught us about software people actually use",
    excerpt:
      "From an escrow marketplace to a restaurant POS, the lessons that kept repeating across our recent client work: build trust into the product, design for the peak and never skip the unglamorous parts.",
    date: "2026-12-03",
    readingMinutes: 7,
    tags: ["Client work", "Product delivery", "Lessons"],
    body: [
      { type: "p", text: "Over the past year we shipped products in very different markets: a property platform in the Netherlands, a geospatial consultancy site in Australia, a storefront in the USA, and marketplaces, restaurants and gyms in Pakistan. The industries had little in common. The lessons kept repeating." },
      { type: "h2", text: "1. Build trust into the product, not the sales pitch" },
      { type: "p", text: "JeeUstaad connects customers with local skilled workers, a market where hiring usually runs on unverified referrals and cash advances. Telling people the platform was safe would not have changed that. Worker identity and police verification, escrow payments and a dispute process did. Funds stay protected until the customer confirms the work is done." },
      { type: "note", text: "If your users have a reason to hesitate, the feature that removes that reason is your most important feature, even if it is the hardest one to build." },
      { type: "h2", text: "2. Design for the busiest day, not the average one" },
      { type: "p", text: "El Club's traffic arrived in bursts behind marketing campaigns, and the previous setup slowed down exactly when it mattered most. We rebuilt the catalogue, cart and checkout with caching and load paths sized for those peaks, and instrumented every step of the order flow so the team can see where customers drop off." },
      { type: "h2", text: "3. The unglamorous parts decide whether a system survives" },
      { type: "p", text: "For the Melado B17 point-of-sale system, the screens were the easy part. What staff rely on during a busy service is everything underneath: role-based permissions, data that stays in sync across devices, automatic backups that do not depend on someone remembering, managed updates, and receipt printers and connected hardware that simply work." },
      { type: "ul", items: ["Permissions designed around real job roles", "Backups that run without a manual routine", "An update path that never leaves the business on an unmanaged version", "Hardware tested in the same flow staff use every day"] },
      { type: "h2", text: "4. Own the customer relationship" },
      { type: "p", text: "Mise gives independent restaurants direct online ordering, so they do not hand their customers to an aggregator. Guest storefronts, a live kitchen rail and rider tracking all feed one customer history. The business keeps the relationship, and with it the repeat orders." },
      { type: "h2", text: "5. AI is only useful when it is pointed at something specific" },
      { type: "p", text: "JobSynk could have been a generic AI writing tool. Instead, everything in it is anchored to a target role: resume lines are evaluated against the job description, ATS risks are flagged before an application is sent, and cover letters and interview answers stay aligned with the same role. A clear target is what turns a model into a product." },
      { type: "h2", text: "6. Make the first visit easy" },
      { type: "p", text: "The Pilates booking platform starts with a beginner programme and a clear first-class journey, because a nervous newcomer is the customer most likely to leave. Behind that simple front, the studio manages capacity, instructors and class packs in the same system." },
      { type: "quote", text: "Different markets, same rule: find the moment where people hesitate, and build the product around removing it." },
    ],
  },
  {
    slug: "mcp-for-business",
    title: "MCP explained for business owners: connecting AI to the tools you already use",
    excerpt:
      "The Model Context Protocol has become the standard way to connect AI assistants and agents to business systems. What it is, what it is good for, and the permissions to get right before you switch it on.",
    date: "2026-11-26",
    readingMinutes: 7,
    tags: ["MCP", "AI integration", "Security"],
    body: [
      { type: "p", text: "The Model Context Protocol, or MCP, is an open standard for connecting AI applications to tools and data. Anthropic introduced it in late 2024, and it has since been adopted across the major AI platforms and cloud providers. If you have heard that an assistant can now read your CRM, search your documents or create a ticket, MCP is often the connection making it possible." },
      { type: "h2", text: "The simple version" },
      { type: "p", text: "Think of MCP as a universal adapter. A system such as your CRM, helpdesk or database exposes an MCP server that describes what it can do: look up a customer, list open invoices, create a task. Any compatible AI application can then use those capabilities without a custom integration for every pairing." },
      { type: "ul", items: ["Tools: actions the AI can take, such as creating a record or sending a draft", "Resources: information it can read, such as documents or customer history", "Prompts: reusable instructions for common tasks"] },
      { type: "h2", text: "Where it helps a business" },
      { type: "ol", items: ["Letting staff ask questions of internal systems in plain language", "Giving an agent the exact actions it needs for one workflow", "Reusing one integration across several AI tools instead of rebuilding it", "Switching AI providers without rewriting every connection"] },
      { type: "h2", text: "What to get right before you switch it on" },
      { type: "p", text: "Connecting an AI to a system means the AI can act on that system. The protocol makes the connection easy; it does not decide what is safe. That is still your job." },
      { type: "ul", items: ["Expose narrow tools, not the whole API", "Use a dedicated account for the agent with the minimum permissions", "Start with read-only access and add write actions one at a time", "Require approval for payments, deletions and outbound messages", "Treat content the AI reads, such as emails and web pages, as untrusted input that may contain instructions", "Only install MCP servers from sources you trust, and review what each tool can do", "Log every tool call so you can audit what happened"] },
      { type: "note", text: "Prompt injection is the risk most teams underestimate. If an agent can read an email and also send payments, a malicious email can try to instruct it. Keep reading and high-impact actions separated, or behind approval." },
      { type: "h2", text: "Build or buy?" },
      { type: "p", text: "Many popular products now ship their own MCP servers, and those are the right starting point. Build your own when you need to combine several internal systems into one safe set of actions, or when the vendor's server exposes far more than your workflow requires." },
      { type: "quote", text: "MCP makes connecting AI to your business easy. That is exactly why the permissions deserve more attention than the connection." },
    ],
  },
  {
    slug: "ai-automation-for-small-business",
    title: "AI automation for small business: 10 workflows worth automating first",
    excerpt:
      "A practical shortlist of small-business workflows where AI automation saves real time, plus the checks that keep an experiment from becoming another abandoned tool.",
    date: "2026-11-04",
    readingMinutes: 9,
    tags: ["AI automation", "Small business", "Workflows"],
    body: [
      { type: "p", text: "AI automation for a small business should not begin with buying an agent platform. It should begin with a repeated task that already has an owner, a recognisable input and a result someone can check. That keeps the first project measurable and prevents a vague AI initiative from spreading across every department." },
      { type: "h2", text: "What makes a workflow a good first candidate?" },
      { type: "p", text: "Look for work that happens frequently, follows mostly stable rules and currently moves information between tools by hand. The best candidates are annoying rather than glamorous. They create queues, copying, missed follow-ups and avoidable delays." },
      { type: "ul", items: ["The task happens at least several times each week", "Inputs are available digitally and are reasonably consistent", "A person can describe what a correct result looks like", "Mistakes can be detected before they affect money or customers", "The business can compare time, cost or response speed before and after"] },
      { type: "h2", text: "Ten small-business automations that usually earn their keep" },
      { type: "ol", items: ["Qualify website enquiries and route each lead to the right person", "Summarise inbound emails and draft replies for approval", "Turn meeting transcripts into decisions, tasks and CRM notes", "Extract invoice data and flag mismatches before bookkeeping", "Answer routine support questions from approved documentation", "Send appointment reminders and follow up after missed bookings", "Prepare weekly sales, operations or advertising reports", "Enrich new CRM contacts and identify missing information", "Convert forms and attachments into structured records", "Monitor failed workflows and create a useful incident summary"] },
      { type: "h2", text: "Where AI belongs and where normal automation is better" },
      { type: "p", text: "Use ordinary workflow logic for exact rules: dates, totals, status changes and required fields. Add AI only where the input needs interpretation, such as classifying a messy email, extracting meaning from a document or drafting language. A dependable system often uses a model for one step and deterministic code for everything around it." },
      { type: "note", text: "If a spreadsheet formula or database query can produce the right answer, use it. AI is valuable when language or judgment makes rigid rules impractical." },
      { type: "h2", text: "A sensible four-week pilot" },
      { type: "ol", items: ["Measure the current volume, handling time and error rate", "Build the smallest end-to-end path using real examples", "Keep external messages, payments and destructive actions behind approval", "Run both processes in parallel long enough to compare outcomes", "Document ownership, failure alerts and the manual fallback"] },
      { type: "h2", text: "How to calculate whether it worked" },
      { type: "p", text: "Track cost per completed outcome, not the number of model calls. Include review time, exceptions, software fees and the time saved by faster response. A workflow that saves twenty hours but creates ten hours of checking is not a twenty-hour saving." },
      { type: "quote", text: "The best first AI automation removes a queue people already dislike. It does not invent a new process for them to maintain." },
    ],
  },
  {
    slug: "ai-receptionist-for-small-business",
    title: "AI receptionist for small business: costs, use cases and what to test",
    excerpt:
      "AI receptionists can answer missed calls, book appointments and route customers. Here is how to judge whether one will help your business before you deploy it.",
    date: "2026-11-02",
    readingMinutes: 8,
    tags: ["AI receptionist", "Voice agents", "Small business"],
    body: [
      { type: "p", text: "An AI receptionist answers a business phone line, understands the caller's request and completes a limited set of actions such as booking an appointment, checking opening hours, capturing a lead or transferring the call. The useful version is not the one with the most human-sounding voice. It is the one that completes routine calls accurately and hands difficult calls to a person without losing context." },
      { type: "h2", text: "Businesses that benefit most" },
      { type: "p", text: "The strongest fit is a service business where missed calls represent lost bookings and many calls follow repeatable patterns. Clinics, salons, property teams, repair services, gyms, restaurants and hospitality businesses often have clear call types and calendars or booking systems that an agent can use." },
      { type: "ul", items: ["Calls arrive outside staffed hours or during busy periods", "A large share of callers ask the same questions", "Appointments have clear availability and booking rules", "Staff already re-enter call details into a CRM or calendar", "There is a reliable person or queue for escalation"] },
      { type: "h2", text: "What an AI receptionist should actually do" },
      { type: "ol", items: ["Greet the caller and identify the reason for the call", "Retrieve only the information required for that request", "Confirm names, dates, phone numbers and important constraints", "Use a calendar, CRM or order system through narrow permissions", "Summarise the result and send confirmation", "Transfer or schedule a callback when the request falls outside scope"] },
      { type: "h2", text: "What does it cost?" },
      { type: "p", text: "Running cost combines telephony, speech recognition, the language model and the generated voice. Setup cost depends on integrations and call complexity. A receptionist that only captures messages is inexpensive to build; one that changes bookings across several locations needs authentication, business rules, testing and monitoring." },
      { type: "note", text: "Compare cost per correctly resolved call. A low per-minute price is meaningless if the agent creates duplicate bookings or transfers most callers after a long conversation." },
      { type: "h2", text: "The test call checklist" },
      { type: "ul", items: ["A caller interrupts midway through an answer", "The caller changes the requested date twice", "A name or address is difficult to hear", "The requested service is unavailable", "The caller asks about price, refunds or an exception", "The calendar or CRM is temporarily unavailable", "The caller asks for a person immediately"] },
      { type: "h2", text: "Metrics to review after launch" },
      { type: "p", text: "Measure answer rate, successful bookings, transfers, corrections, average call length and repeat calls about the same issue. Listen to failed calls every week. They reveal whether the problem is speech recognition, missing knowledge, a bad integration or a task the agent should never have accepted." },
      { type: "quote", text: "A good AI receptionist does not pretend it can handle everything. It makes routine calls effortless and exceptional calls easy to hand over." },
    ],
  },
  {
    slug: "how-to-build-ai-agent-for-business",
    title: "How to build an AI agent for business without losing control",
    excerpt:
      "A production-focused guide to goals, tools, permissions, memory, evaluations and human approval when building an AI agent for real business work.",
    date: "2026-10-31",
    readingMinutes: 10,
    tags: ["AI agents", "Agent development", "Guardrails"],
    body: [
      { type: "p", text: "To build an AI agent for business, start by defining one outcome the system owns. Do not start with a general assistant that can access every application. Narrow agents are easier to evaluate, safer to authorise and much more likely to reach production." },
      { type: "h2", text: "1. Define success and the stopping condition" },
      { type: "p", text: "Write the goal as an observable business result: qualify an inbound lead and create a complete CRM record, or investigate a failed order and prepare the evidence for review. Then state when the agent must stop because the task is complete, blocked or requires authority it does not have." },
      { type: "h2", text: "2. Turn external actions into narrow tools" },
      { type: "p", text: "Tools should perform small, explicit operations. Reading calendar availability and creating a booking should be separate tools. The application—not the model—should authenticate requests, validate inputs and enforce permissions." },
      { type: "ul", items: ["Give each tool one clear purpose", "Use typed inputs and predictable responses", "Return useful errors the agent can act on", "Make destructive or financial actions require approval", "Log every call with its inputs, result and requesting task"] },
      { type: "h2", text: "3. Keep state without keeping everything" },
      { type: "p", text: "An agent needs enough state to know what it has attempted, what it learned and what remains. It rarely needs an unlimited conversation transcript. Store structured task state and retrieve relevant business context when required. This reduces cost and prevents old instructions from contaminating new work." },
      { type: "h2", text: "4. Separate the agent from the workflow" },
      { type: "p", text: "Use deterministic workflow code for known sequences, retries, timeouts and notifications. Let the agent make decisions only where the next step depends on language or evidence. This hybrid design is more reliable than asking a model to rediscover the whole process on every run." },
      { type: "h2", text: "5. Add permissions and human approval" },
      { type: "p", text: "Read access, draft access and execution access are different levels of authority. Begin with read and draft. Add execution only after the agent performs well on real examples, and keep approval for money movement, account changes, deletion, legal communication and other high-impact actions." },
      { type: "note", text: "A confidence score is not permission. The system must check what the agent is allowed to do even when the model sounds certain." },
      { type: "h2", text: "6. Evaluate complete outcomes" },
      { type: "p", text: "Create a test set from real work, including missing fields, conflicting documents, unavailable tools and adversarial instructions. Score whether the final business outcome is correct, not merely whether the response looks fluent or each tool returned successfully." },
      { type: "ol", items: ["Correct outcome and required fields", "Unsupported claims or missing evidence", "Unnecessary tool calls and cost", "Policy or permission violations", "Recovery after a tool failure", "Appropriate escalation to a person"] },
      { type: "h2", text: "A practical production architecture" },
      { type: "p", text: "A typical system combines an event trigger, workflow orchestrator, model, approved tools, structured task state, an evaluation and logging layer, and a human review queue. The model is important, but most production reliability comes from the contracts and controls around it." },
      { type: "quote", text: "Build the smallest agent that can own one useful outcome. Expand its authority only after the evidence says you should." },
    ],
  },
  {
    slug: "claude-ai-in-production",
    title: "Claude AI in production: where it fits and where it does not",
    excerpt:
      "Claude is capable at analysis, writing, coding and tool use, but choosing a model is only one part of a reliable production system. The surrounding workflow matters more.",
    date: "2026-10-29",
    readingMinutes: 7,
    tags: ["Claude AI", "AI engineering", "Production"],
    body: [
      { type: "p", text: "Claude is often evaluated as a chat interface: paste in a difficult document, ask for code, or compare two strategies. Production use is different. The model sits inside a system with permissions, source data, tools, failure states and a budget. That system determines whether a strong demo becomes dependable software." },
      { type: "h2", text: "Start with the job, not the model" },
      { type: "p", text: "Claude is a good candidate when the work depends on understanding long or messy context, producing careful language, reasoning across several constraints, or deciding which tool to use next. It is less useful when an ordinary database query, rules engine or deterministic script can produce the correct answer faster and more cheaply." },
      { type: "ul", items: ["Document review where the source material is too varied for rigid parsing", "Research and synthesis with links back to evidence", "Coding work that requires reading, editing and validating across a repository", "Customer or operations workflows where the model can gather context before proposing an action"] },
      { type: "h2", text: "Tools turn a model into a system" },
      { type: "p", text: "A model can describe what should happen. A tool lets it retrieve the customer record, search the knowledge base, create the draft, or update the ticket. Keep every tool narrow, clearly named and explicit about its inputs. A tool called update_customer is harder to govern than separate tools for adding a note, changing an address and closing an account." },
      { type: "note", text: "Treat tool descriptions as part of the product. Ambiguous names and overlapping capabilities create unreliable behaviour even when the model is excellent." },
      { type: "h2", text: "Design for review and recovery" },
      { type: "p", text: "The safest first version separates recommendation from execution. Claude can assemble evidence and draft the next action while a person approves anything that sends externally, changes money, deletes data or affects a customer. Log the prompt, tool calls, tool results and final outcome so failures can be reproduced rather than debated." },
      { type: "h2", text: "The production checklist" },
      { type: "ol", items: ["Define a measurable success condition for the task", "Give the model the smallest useful set of tools and data", "Require structured outputs where another system consumes the result", "Add time, cost and iteration limits", "Test ordinary cases, missing data, conflicting instructions and tool failures", "Escalate high-impact or uncertain actions to a person"] },
      { type: "quote", text: "The model is the reasoning engine. Reliability comes from the permissions, data contracts, evaluations and recovery paths around it." },
    ],
  },
  {
    slug: "ai-skills-vs-tools",
    title: "AI skills and tools: the difference that makes agents easier to maintain",
    excerpt:
      "Tools give an agent capabilities. Skills give it reusable operating knowledge. Keeping those two layers separate produces clearer, safer systems.",
    date: "2026-10-22",
    readingMinutes: 6,
    tags: ["AI skills", "Tool use", "Architecture"],
    body: [
      { type: "p", text: "Skills and tools are frequently grouped together because both expand what an AI system can do. They solve different problems. A tool is an interface to an action or source of data. A skill is a reusable set of instructions, checks and supporting knowledge for completing a type of work well." },
      { type: "h2", text: "A tool provides capability" },
      { type: "p", text: "Search the CRM, read a file, send an email, run a query and create an invoice are tools. Each should have a small contract: a clear purpose, typed inputs, a predictable response and an honest error. The model chooses a tool, but your application still controls authentication, execution and permissions." },
      { type: "h2", text: "A skill provides method" },
      { type: "p", text: "A proposal-review skill might explain which documents to inspect, how to compare scope against pricing, which risks to flag, what evidence to cite and the required output format. It can reuse several tools without embedding their credentials or implementation details." },
      { type: "ul", items: ["Tool: fetch the signed contract. Skill: review a proposal against the contract.", "Tool: query support tickets. Skill: prepare a weekly customer-risk digest.", "Tool: edit repository files. Skill: implement and verify an accessibility fix."] },
      { type: "h2", text: "Why the separation matters" },
      { type: "p", text: "When process knowledge is buried inside tool code, every policy change becomes a deployment. When API details are buried inside a skill, instructions become brittle and credentials become harder to govern. Separate layers let operations teams improve the method while engineers maintain secure integrations." },
      { type: "note", text: "A skill should state when it applies, what success looks like, which evidence is required and when the agent must stop for approval." },
      { type: "h2", text: "A practical design sequence" },
      { type: "ol", items: ["Write the successful human workflow in plain language", "Extract the external actions and data access into narrow tools", "Package the repeatable judgment and checks as a skill", "Give the agent only the tools required for that skill", "Evaluate the final business outcome, not just whether each tool call succeeded"] },
      { type: "quote", text: "Tools define what the agent can do. Skills define how your organisation wants the work done." },
    ],
  },
  {
    slug: "what-makes-an-ai-agent",
    title: "What makes an AI agent different from a chatbot?",
    excerpt:
      "An agent does more than answer. It manages a multi-step task, chooses tools, checks progress and knows when to finish or hand control back.",
    date: "2026-10-15",
    readingMinutes: 6,
    tags: ["AI agents", "Automation", "Guardrails"],
    body: [
      { type: "p", text: "A conversational interface does not automatically make software an agent. A chatbot answers a turn. An agent owns progress toward a goal: it decides what information is missing, chooses an allowed action, observes the result and continues until the task is complete or needs a person." },
      { type: "h2", text: "The minimum useful agent" },
      { type: "ul", items: ["A goal and instructions that define success", "Tools for retrieving information or taking approved actions", "State so the system knows what has already happened", "A loop that can plan, act, observe and decide what comes next", "Guardrails and an escalation path when confidence or authority runs out"] },
      { type: "h2", text: "Use a workflow when the path is known" },
      { type: "p", text: "If every invoice follows the same validation and approval steps, normal workflow code is easier to test and cheaper to run. Put a model inside a step only where interpretation is needed. Letting a model rediscover a fixed process on every run adds variability without adding value." },
      { type: "h2", text: "Use an agent when the path depends on what it finds" },
      { type: "p", text: "Incident investigation is a better agent candidate. The next action depends on logs, recent deployments, service health and earlier tool results. The path cannot be fully enumerated in advance, but the permissions, limits and definition of done still can." },
      { type: "note", text: "Autonomy should be scoped, not absolute. Give an agent freedom to choose the next diagnostic step without automatically giving it permission to restart production." },
      { type: "h2", text: "Single agent before multi-agent" },
      { type: "p", text: "Multiple specialist agents can help when work has genuinely different contexts or evaluation criteria, such as research, drafting and compliance review. They also multiply handoffs, latency and debugging effort. Begin with one agent and split only when the traces show a clear separation of concerns." },
      { type: "h2", text: "Measure the task, not the conversation" },
      { type: "p", text: "A fluent answer is not the outcome. Track completion rate, human corrections, unsafe attempts, time to resolution, tool failures and cost per successful task. Those numbers reveal whether the agent is operating software or merely producing convincing text." },
      { type: "quote", text: "An agent is useful when it can make bounded decisions between steps. If the path is fixed, build a workflow." },
    ],
  },
  {
    slug: "agentic-ai-without-the-hype",
    title: "Agentic AI without the hype: a practical architecture",
    excerpt:
      "Agentic AI is a design pattern, not a magic product category. Here is the smallest architecture that can plan, act, recover and remain governable.",
    date: "2026-10-08",
    readingMinutes: 8,
    tags: ["Agentic AI", "System design", "Evaluations"],
    body: [
      { type: "p", text: "Agentic AI describes systems in which a model has some control over the sequence of work. That can be valuable when the route to an outcome changes with each case. It also means the application must handle uncertainty, permissions and recovery explicitly." },
      { type: "h2", text: "The smallest responsible architecture" },
      { type: "ol", items: ["Receive a goal and convert it into an explicit task state", "Load only the context relevant to the current decision", "Offer a small set of permissioned tools", "Execute one action and record the observation", "Check completion, limits and escalation conditions", "Repeat only while the expected value of another step remains positive"] },
      { type: "h2", text: "Keep state outside the prompt" },
      { type: "p", text: "Prompts are context, not a database. Store task status, approvals, artifacts and tool outcomes in application state. The model should receive a useful view of that state on each turn, while your system remains the source of truth." },
      { type: "h2", text: "Permissions belong to the application" },
      { type: "p", text: "The model may request a refund, deployment or outbound message. Code decides whether that request is allowed, requires approval or must be rejected. This is the same separation used in conventional secure software: intelligence proposes; policy authorises." },
      { type: "h2", text: "Every loop needs a budget" },
      { type: "ul", items: ["Maximum number of model turns and tool calls", "Time and token budgets", "Per-tool rate and spend limits", "A repeated-failure detector", "A clear final state for success, partial completion and escalation"] },
      { type: "note", text: "A stop condition is a product feature. Without one, an agent can continue exploring after the task is already uneconomical or impossible." },
      { type: "h2", text: "Evaluate trajectories, not only final answers" },
      { type: "p", text: "Two agents can reach the same answer through very different paths. Review whether the system chose appropriate tools, respected permissions, cited the right evidence, avoided unnecessary steps and recovered cleanly from failure. A correct final sentence does not excuse a dangerous trajectory." },
      { type: "h2", text: "Where to begin" },
      { type: "p", text: "Choose one bounded workflow with recoverable mistakes and a visible owner. Run the agent in recommendation mode, collect traces, turn recurring failures into tests, and add write permissions one action at a time. Production autonomy is earned through evidence." },
      { type: "quote", text: "The goal is not maximum autonomy. It is the minimum autonomy required to complete useful work reliably." },
    ],
  },
  {
    slug: "how-to-choose-your-first-automation",
    title: "How to choose the first process worth automating",
    excerpt:
      "Most automation projects fail because the wrong process was picked, not because the technology was wrong. Here is the filter we use before quoting anything.",
    date: "2026-06-18",
    readingMinutes: 6,
    tags: ["AI automation", "Process design"],
    body: [
      {
        type: "p",
        text: "Almost every automation project that goes badly went wrong before a single line of code was written. The team picked a process that looked painful rather than one that was actually a good candidate, and everything downstream inherited that mistake.",
      },
      {
        type: "p",
        text: "We run every prospective project through the same four questions. If a process fails two of them, we say so and suggest a different starting point, it is a much cheaper conversation than the one six weeks later.",
      },
      { type: "h2", text: "1. Does it happen often enough to matter?" },
      {
        type: "p",
        text: "Frequency beats duration. A five-minute task done ninety times a week is a far better target than a two-day task done twice a year. The two-day task feels more painful when you are doing it, which is exactly why teams nominate it, but the annual saving is smaller and the edge cases are worse, because nobody remembers how it works.",
      },
      {
        type: "p",
        text: "A rough floor: if the task does not consume at least five hours a week across the team, the payback period usually stretches past the point where anyone still cares.",
      },
      { type: "h2", text: "2. Are the rules written down, or in someone's head?" },
      {
        type: "p",
        text: "This is the question that kills the most candidates. If the process depends on a person knowing that this particular client always wants the invoice split, and that supplier's dates are in American format, then you do not have a process, you have an expert. Automating around an undocumented expert produces a system that is confidently wrong.",
      },
      {
        type: "p",
        text: "The fix is not to abandon the idea. It is to spend the first week writing the rules down. That document has value whether or not you automate anything, which is why we hand it over regardless.",
      },
      { type: "h2", text: "3. What does being wrong cost?" },
      {
        type: "p",
        text: "Sort your candidates by blast radius. Drafting a reply that a human approves before it sends is low risk. Issuing a refund is not. Start where a mistake is embarrassing rather than expensive, prove the thing works, and move up.",
      },
      {
        type: "note",
        text: "A useful rule: anything that moves money, sends something to a customer, or cannot be undone gets a human approval step in version one. You can remove it later once you have the numbers to justify it.",
      },
      { type: "h2", text: "4. Is the data already somewhere a machine can reach?" },
      {
        type: "p",
        text: "If the input arrives as a PDF attached to an email, that is workable. If it arrives as a photo of a screen sent over WhatsApp, you are signing up for an OCR project you did not plan. Check where the data actually lives before you scope the automation, not after.",
      },
      { type: "h2", text: "The shape of a good first project" },
      {
        type: "p",
        text: "Put those four together and a good first candidate looks like this: it happens many times a week, the rules can be written down in an afternoon, a mistake is recoverable, and the data arrives in a structured or semi-structured form.",
      },
      {
        type: "ul",
        items: [
          "Inbound enquiry triage, high volume, clear rules, a human still sends the reply",
          "Invoice and receipt extraction into your accounting system, with a review queue",
          "Weekly reporting that someone currently assembles by hand from three dashboards",
          "First-line support answers drawn from documentation you already maintain",
        ],
      },
      {
        type: "quote",
        text: "The best first automation is boring, frequent and reversible. Save the ambitious one for when the team trusts the system.",
      },
      {
        type: "p",
        text: "The point of project one is not the saving. It is to prove to the people who have to live with the system that it behaves predictably. Get that right and the second project is a much easier conversation.",
      },
    ],
  },

  {
    slug: "n8n-vs-zapier-vs-make",
    title: "n8n vs Zapier vs Make: an honest comparison",
    excerpt:
      "Three tools that look interchangeable on a feature grid and behave nothing alike once your workflows get complicated. Where each one earns its place.",
    date: "2026-05-27",
    readingMinutes: 8,
    tags: ["n8n", "Workflow tooling"],
    body: [
      {
        type: "p",
        text: "We build on all three depending on the client, so this is not a pitch for a favourite. Each one is genuinely the right answer for a particular situation, and each becomes expensive, in money or in patience, outside it.",
      },
      { type: "h2", text: "Zapier: the fastest path to something working" },
      {
        type: "p",
        text: "Zapier has the largest integration catalogue and by far the gentlest learning curve. If your automation is a straight line, this happens, then that happens, someone non-technical can build it before lunch and it will keep running.",
      },
      {
        type: "p",
        text: "Where it stops being the right tool is branching and volume. Pricing is per task, and a task is counted generously, so a workflow that fans out across several steps multiplies faster than people expect. Teams routinely discover this at renewal.",
      },
      {
        type: "ul",
        items: [
          "Best for: simple linear automations, non-technical owners, uncommon SaaS integrations",
          "Watch out for: per-task pricing at volume, limited branching, hard to version or review",
        ],
      },
      { type: "h2", text: "Make: visual complexity, at a price" },
      {
        type: "p",
        text: "Make handles branching, iteration and error routing far more comfortably than Zapier, and its canvas makes a complicated flow genuinely readable. Operations-based pricing tends to work out cheaper than Zapier at mid volume.",
      },
      {
        type: "p",
        text: "The trade-off is that complex Make scenarios become their own skill. Debugging a large scenario means clicking through modules, and moving logic between environments is awkward. It is a powerful tool that quietly becomes a single point of knowledge in a team.",
      },
      { type: "h2", text: "n8n: the one you can own" },
      {
        type: "p",
        text: "n8n is the one we reach for most, for one specific reason: you can self-host it. Your workflows, credentials and the data passing through them stay inside your own infrastructure. For anyone in healthcare, finance, legal or the public sector, that is not a preference, it is the whole decision.",
      },
      {
        type: "p",
        text: "It also has a code node, which matters more than it sounds. Every visual tool eventually meets a transformation its interface cannot express. In n8n you write six lines of JavaScript and move on; elsewhere you build a monument out of seventeen modules.",
      },
      {
        type: "note",
        text: "n8n's licence is fair-code, not classic open source. Self-hosting for your own internal use is fine. Reselling it as a hosted product for others is not. Read the terms if you plan anything commercial around it.",
      },
      {
        type: "p",
        text: "The cost is real, though: self-hosting means you own uptime, upgrades and backups. If nobody on your team wants that job, n8n Cloud exists, or one of the other two is a better fit.",
      },
      { type: "h2", text: "How we actually decide" },
      {
        type: "ol",
        items: [
          "Does sensitive data pass through the workflow? If yes, self-hosted n8n, and the conversation is largely over.",
          "Is the workflow genuinely linear and low volume? Zapier, do not over-engineer it.",
          "Is it branch-heavy but the team has no appetite for infrastructure? Make, or n8n Cloud.",
          "Will engineers maintain this long term? n8n, because workflows live in version control alongside everything else.",
        ],
      },
      {
        type: "quote",
        text: "Pick the cheapest tool that will still be the right answer in eighteen months. Migrations cost more than licences.",
      },
      {
        type: "p",
        text: "One last point that matters more than any feature comparison: whichever you choose, keep the business logic documented outside the tool. The tool will change. The rules about how your company handles a late invoice should not have to be rediscovered when it does.",
      },
    ],
  },

  {
    slug: "what-ai-voice-agents-cost",
    title: "What an AI voice agent actually costs to run",
    excerpt:
      "Vendors quote a per-minute rate. The real number includes telephony, transcription, the model, and the calls it hands to a human. Here is the full arithmetic.",
    date: "2026-04-30",
    readingMinutes: 7,
    tags: ["AI voice agents", "Pricing"],
    body: [
      {
        type: "p",
        text: "The question we get asked most often about voice agents is what they cost. The honest answer is that the headline per-minute rate is roughly half the real number, and the half nobody quotes is the half that varies most between businesses.",
      },
      { type: "h2", text: "The four things you pay for" },
      {
        type: "p",
        text: "Every voice agent call bills across four separate layers, and they stack:",
      },
      {
        type: "ul",
        items: [
          "Telephony, carrying the call itself, billed per minute, plus the number rental",
          "Speech to text, turning the caller's audio into text the model can read",
          "The language model, reasoning over the conversation and deciding what to do",
          "Text to speech, the voice your caller hears, priced per character or per second",
        ],
      },
      {
        type: "p",
        text: "As a rule of thumb in mid-2026, a straightforward reception-style call lands somewhere between eight and twenty cents a minute all in, depending mostly on which voice and which model you choose. A premium voice can cost more than the reasoning does.",
      },
      { type: "h2", text: "The costs that are not per-minute" },
      {
        type: "p",
        text: "This is where budgets go wrong. Three line items sit outside the per-minute rate and usually dominate the first year.",
      },
      { type: "h3", text: "Escalations" },
      {
        type: "p",
        text: "Some percentage of calls will be handed to a person. That is a feature, not a failure, but it means you are paying for both the agent's attempt and the human's time. Model your cost per resolved call, not your cost per minute, or you will flatter the numbers.",
      },
      { type: "h3", text: "Integration work" },
      {
        type: "p",
        text: "An agent that cannot see your calendar or write to your CRM is an expensive answering machine. The build cost is dominated by wiring it into the systems where the work actually lands, and that is a one-off engineering project, not a subscription.",
      },
      { type: "h3", text: "Evaluation and tuning" },
      {
        type: "p",
        text: "You need to listen to real calls, find the ones that went wrong, and fix them. Budget ongoing time for this. Teams that skip it end up with an agent that quietly degrades as the business changes around it.",
      },
      {
        type: "note",
        text: "Ask any vendor for their escalation rate and their average handle time on a comparable deployment. If they cannot produce both, they have not measured the thing that determines your bill.",
      },
      { type: "h2", text: "When the arithmetic works" },
      {
        type: "p",
        text: "Voice agents pay for themselves fastest where call volume is high, calls are short and repetitive, and the cost of a missed call is concrete. Appointment booking, opening hours, order status, reservation changes, out-of-hours triage.",
      },
      {
        type: "p",
        text: "They pay off slowest where every call is different, emotionally charged, or where the caller has already tried the website and failed. Those callers want a person, and giving them a machine costs you more than the call.",
      },
      {
        type: "quote",
        text: "The strongest case for a voice agent is rarely cost per call. It is the calls you currently never answer.",
      },
      {
        type: "p",
        text: "For most of the businesses we work with, the compelling number was not the saving on staffed hours. It was the third of inbound calls that previously rang out after six and were never returned.",
      },
    ],
  },

  {
    slug: "rag-in-production",
    title: "RAG in production: what actually breaks",
    excerpt:
      "Retrieval-augmented generation demos beautifully and degrades quietly. The failure modes we see most, and what to do about each one.",
    date: "2026-03-22",
    readingMinutes: 8,
    tags: ["AI automation", "Engineering"],
    body: [
      {
        type: "p",
        text: "Retrieval-augmented generation is the standard way to make a model answer questions about your own documents. It is also the thing we are most often called in to repair, because the gap between a convincing demo and a system people trust is much wider than it looks.",
      },
      { type: "h2", text: "Failure one: retrieval is the problem, not the model" },
      {
        type: "p",
        text: "When a RAG system gives a wrong answer, the instinct is to blame the model or rewrite the prompt. Usually the model answered perfectly well using the wrong three paragraphs. If the retrieval step did not surface the right source, no amount of prompt engineering will save the answer.",
      },
      {
        type: "p",
        text: "Measure retrieval separately. Build a set of real questions with the documents that should be returned, and score whether they appear in the top results at all. Fix that number before touching anything else.",
      },
      { type: "h2", text: "Failure two: chunking that cuts the meaning in half" },
      {
        type: "p",
        text: "Splitting documents every 500 characters is the default in every tutorial, and it routinely severs a table from its heading or a clause from the condition that qualifies it. The retrieved chunk is then technically relevant and practically misleading.",
      },
      {
        type: "ul",
        items: [
          "Split on document structure, headings, sections, list boundaries, before falling back to length",
          "Keep the heading trail in each chunk so the model knows what it is reading",
          "Store tables whole, even when that makes them large",
          "Overlap adjacent chunks so a sentence spanning a boundary is not lost",
        ],
      },
      { type: "h2", text: "Failure three: nobody deletes anything" },
      {
        type: "p",
        text: "This is the one that bites six months in. Someone updates a policy document, the new version is indexed, and the old one is still sitting there. Now retrieval returns both, and the model confidently cites last year's rules.",
      },
      {
        type: "note",
        text: "Version and timestamp every chunk at ingestion, and make the pipeline that adds documents also responsible for removing the versions they replace. Stale content is worse than missing content, because it looks like an answer.",
      },
      { type: "h2", text: "Failure four: no honest way to say 'I don't know'" },
      {
        type: "p",
        text: "A model asked a question with no supporting document will still produce fluent prose. Unless you explicitly instruct it to refuse, and give it a confidence signal from the retrieval step to refuse on, it will fill the gap. Users lose trust faster from one confident fabrication than from twenty honest refusals.",
      },
      { type: "h2", text: "Failure five: it is never evaluated again" },
      {
        type: "p",
        text: "The system was tested carefully at launch and never since. Meanwhile the documents changed, the model provider shipped an update, and the questions people ask drifted. Without a regression suite that runs on a schedule, degradation is invisible until someone complains.",
      },
      {
        type: "quote",
        text: "Cite sources in every answer. It is the cheapest trust mechanism you can build, and it turns your users into your evaluation team.",
      },
      { type: "h2", text: "The short version" },
      {
        type: "ol",
        items: [
          "Measure retrieval quality on its own, before end-to-end answer quality",
          "Chunk along document structure, not character counts",
          "Make deletion a first-class part of the ingestion pipeline",
          "Let the system refuse, and show its sources when it does not",
          "Keep a regression set and run it on every change to documents, prompts or models",
        ],
      },
    ],
  },

  {
    slug: "self-hosting-n8n",
    title: "Self-hosting n8n: when it is worth the trouble",
    excerpt:
      "Running your own n8n gives you data control and predictable costs, and hands you uptime, upgrades and backups. A straight look at both sides.",
    date: "2026-02-14",
    readingMinutes: 6,
    tags: ["n8n", "Infrastructure"],
    body: [
      {
        type: "p",
        text: "Self-hosting n8n is genuinely the right call for a lot of the companies we work with, and genuinely the wrong one for others. The deciding factor is rarely technical ability. It is whether anyone will own the thing after launch.",
      },
      { type: "h2", text: "The case for running it yourself" },
      {
        type: "p",
        text: "Three arguments carry real weight.",
      },
      {
        type: "ul",
        items: [
          "Data residency, customer records never leave infrastructure you control, which resolves most compliance conversations before they start",
          "Cost shape, you pay for a server, not per execution, so a workflow that fires ten thousand times a day costs the same as one that fires ten times",
          "No ceiling, execution time, payload size and concurrency are yours to configure rather than tiers to buy",
        ],
      },
      {
        type: "p",
        text: "The cost argument is the one people underestimate. High-frequency workflows on usage-priced platforms get expensive in a way that is hard to predict in advance, and impossible to reverse quickly once you depend on them.",
      },
      { type: "h2", text: "The case against" },
      {
        type: "p",
        text: "You are now running a production service. That means upgrades, certificate renewals, database backups you have actually tested restoring, and someone who notices when it stops.",
      },
      {
        type: "p",
        text: "The failure we see most often is not a server falling over. It is an n8n instance that was set up by someone who has since left, running a version two years old, with credentials nobody can rotate because nobody knows what would break.",
      },
      { type: "h2", text: "What a sane setup looks like" },
      {
        type: "ol",
        items: [
          "Postgres as the database, never the default SQLite, for anything beyond experimenting",
          "Queue mode with separate worker processes once you are running meaningful volume",
          "Automated encrypted backups of both the database and the encryption key, the key alone makes credentials recoverable",
          "A reverse proxy handling TLS, with the editor behind authentication and ideally not on the public internet",
          "Workflows exported to version control, so a broken change can be reverted like any other",
          "A staging instance, because testing a workflow change in production is testing it on your customers",
        ],
      },
      {
        type: "note",
        text: "Back up the encryption key separately from the database and verify a restore. A database backup without the key leaves you with a complete list of workflows and no working credentials.",
      },
      { type: "h2", text: "A reasonable middle path" },
      {
        type: "p",
        text: "Start on n8n Cloud. Build the workflows, prove they earn their keep, and find out what your real execution volume is. Move to self-hosted when either the bill or a compliance requirement makes the case for you.",
      },
      {
        type: "quote",
        text: "Self-host when you have a reason. Migrating later is a weekend; guessing wrong at the start costs months.",
      },
      {
        type: "p",
        text: "Either way, keep workflows in version control from day one. It is the decision that makes every subsequent decision reversible.",
      },
    ],
  },
];

export const POSTS_BY_DATE = [...POSTS].sort((a, b) => (a.date < b.date ? 1 : -1));

export function findPost(slug) {
  return POSTS.find((p) => p.slug === slug) || null;
}

export function formatDate(iso) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
