/**
 * Starting prices, by service slug. This is the only place to change them: the
 * service pages, the services index and the cost article all read from here.
 * `covers` says what the starting price buys, so nobody expects more for it.
 */
export const PRICES = {
  "ai-automation-services": { from: "$500", covers: "one workflow, built and handed over" },
  "ai-voice-agents": { from: "$750", covers: "one call type, such as booking. Call minutes are billed separately" },
  "n8n-workflow-automation": { from: "$500", covers: "one n8n workflow with alerts and documentation" },
  "custom-software-development": { from: "$3,000", covers: "a focused first version" },
  "mobile-app-development": { from: "$3,000", covers: "a focused first version for iOS and Android" },
  "web-development-services": { from: "$500", covers: "a small business website" },
  "cloud-devops-services": { from: "$500", covers: "a review of your setup with a written plan" },
  "game-development": { from: "$1,500", covers: "a playable prototype" },
  "pos-system-development": { from: "$750", covers: "one outlet and one counter. Hardware is separate" },
  "seo-services": { from: "$500", covers: "a full SEO audit with a fix list" },
  "digital-advertising": { from: "$500 a month", covers: "managing one ad platform. Ad spend is separate" },
};
