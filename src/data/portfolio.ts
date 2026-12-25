import type {
  SiteSettings,
  ContactFormCopy,
  LegalContent,
  TestimonialsCarouselConfig,
} from '@/types/site';
import type { Blog, Faq, Project, Service, Testimonial, TimelineItem, HomeService } from '@/types';

import home from './content/home.json';
import projectsData from './content/projects.json';
import servicesData from './content/services.json';
import blogData from './content/blog.json';
import legalData from './content/legal.json';

export type CertificationItem = {
  year: string;
  title: string;
  subtitle: string;
};

type HomeJson = {
  site: SiteSettings;
  educationItems: TimelineItem[];
  certifications?: CertificationItem[];
  workItems: TimelineItem[];
  skillsRow1: { icon: string; label: string }[];
  skillsRow2: { icon: string; label: string }[];
  testimonials: Testimonial[];
  faqs: Faq[];
  testimonialsSettings?: TestimonialsCarouselConfig;
  contactForm: ContactFormCopy;
  services: HomeService[];
};

const homeTyped = home as unknown as HomeJson;

export const site = homeTyped.site;
export const educationItems = homeTyped.educationItems;
export const certifications: CertificationItem[] = homeTyped.certifications ?? [];
export const workItems = homeTyped.workItems;
export const skillsRow1 = homeTyped.skillsRow1;
export const skillsRow2 = homeTyped.skillsRow2;
export const testimonials = homeTyped.testimonials;
export const faqs = homeTyped.faqs;
export const testimonialsSettings: TestimonialsCarouselConfig =
  homeTyped.testimonialsSettings ?? {
    autoScrollIntervalMs: 5500,
    pauseOnHover: true,
  };
export const contactForm = homeTyped.contactForm;
export const homeServices = [...homeTyped.services].sort(
  (a, b) => (a.sequence || 0) - (b.sequence || 0)
);

export const services = [...(servicesData as { services: Service[] }).services].sort(
  (a, b) => (a.sequence || 0) - (b.sequence || 0)
);
export const projects = [...(projectsData as { projects: Project[] }).projects].sort(
  (a, b) => (a.order || 0) - (b.order || 0)
);
export const blogs = (blogData as { blogs: Blog[] }).blogs;
export const legal = legalData as LegalContent;

export function getServiceById(id: string): Service | undefined {
  return services.find((s) => s.id === id);
}

export function getProjectById(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}

export function getNextProject(currentId: string): Project | undefined {
  const idx = projects.findIndex((p) => p.id === currentId);
  if (idx === -1 || projects.length < 2) return undefined;
  return projects[(idx + 1) % projects.length];
}

export function getBlogById(id: string): Blog | undefined {
  return blogs.find((b) => b.id === id);
}

export function getNextBlog(currentId: string): Blog | undefined {
  const idx = blogs.findIndex((b) => b.id === currentId);
  if (idx === -1 || blogs.length < 2) return undefined;
  return blogs[(idx + 1) % blogs.length];
}
