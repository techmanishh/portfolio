export type CapabilityPillar = {
  id: string;
  title: string;
  summary: string;
  serviceIds: string[];
  relatedProjectIds: string[];
};

export const CAPABILITY_PILLARS: CapabilityPillar[] = [
  {
    id: 'product-saas',
    title: 'Product & SaaS Engineering',
    summary:
      'Turning validated ideas into production-ready multi-role platforms, MVPs, and mobile applications.',
    serviceIds: ['saas-mvp', 'mobile-app', 'websocket-realtime'],
    relatedProjectIds: ['urbanlogic-cms'],
  },
  {
    id: 'web-systems',
    title: 'Full-Stack Web Systems',
    summary:
      'Custom web applications, dashboards, and CMS platforms engineered for clarity, speed, and longevity.',
    serviceIds: ['full-stack', 'frontend-engineering', 'cms-development'],
    relatedProjectIds: ['iced-niti-aayog', 'urbanlogic-cms'],
  },
  {
    id: 'commerce-platforms',
    title: 'Commerce & Web Platforms',
    summary:
      'Conversion-focused Shopify, WooCommerce, and custom websites backed by fast load times and clean SEO.',
    serviceIds: ['ecommerce', 'shopify', 'wordpress-woocommerce', 'seo-performance'],
    relatedProjectIds: ['hanusan-pharmaceutical', 'expresstrackers-website', 'punchkraft-website'],
  },
  {
    id: 'ai-automation',
    title: 'AI & Workflow Automation',
    summary:
      'Practical LLM integrations, connected APIs, and internal automation systems that remove repetitive work.',
    serviceIds: ['ai-development', 'business-automation', 'api-integration'],
    relatedProjectIds: ['punchkraft-website'],
  },
  {
    id: 'architecture-cloud',
    title: 'Architecture & Infrastructure',
    summary:
      'Database modeling, security auditing, cloud deployment, and hands-on technical guidance.',
    serviceIds: ['scalable-system-architecture', 'database-design', 'cloud-devops', 'tech-consulting'],
    relatedProjectIds: ['energy-transition-platform', 'iced-niti-aayog'],
  },
];

export const STACK_LAYERS = [
  {
    layer: 'Frontend',
    items: ['React', 'JavaScript (ES6+)', 'HTML5 / CSS3', 'Tailwind CSS', 'Livewire', 'Angular'],
  },
  {
    layer: 'Backend',
    items: ['Laravel', 'PHP 8.2+', 'Node.js', 'REST APIs', 'Strapi', 'WordPress / Bedrock'],
  },
  {
    layer: 'Mobile & Commerce',
    items: ['NativePHP', 'Android Studio', 'Shopify / Liquid', 'WooCommerce', 'Stripe', 'Razorpay'],
  },
  {
    layer: 'Data & Infrastructure',
    items: ['PostgreSQL', 'MySQL', 'AWS (S3, EC2)', 'Heroku', 'Git & GitHub', 'CI/CD'],
  },
  {
    layer: 'AI & Automation',
    items: ['Claude', 'Cursor', 'Antigravity', 'n8n', 'Google Apps Script'],
  },
  {
    layer: 'Ways of Working',
    items: ['Agile Sprints', 'Security Auditing', 'Schema Design', 'JIRA', 'Slack'],
  },
];

export const WORKING_RHYTHM = [
  {
    phase: 'Scope & Architecture',
    detail: 'Align on goals, data models, API boundaries, and realistic milestones before writing code.',
  },
  {
    phase: 'Build in Sprints',
    detail: 'Ship working slices weekly so you see real progress early and can adjust priorities calmly.',
  },
  {
    phase: 'Verify & Harden',
    detail: 'Audit edge cases, security assumptions, mobile responsiveness, and query performance.',
  },
  {
    phase: 'Launch & Support',
    detail: 'Handle hosting, SSL, production deployment, documentation, and post-launch iterations.',
  },
];

export function getRelatedProjectsForService(serviceId: string): string[] {
  const pillar = CAPABILITY_PILLARS.find((p) => p.serviceIds.includes(serviceId));
  return pillar?.relatedProjectIds ?? [];
}
