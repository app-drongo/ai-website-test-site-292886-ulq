'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Github, Twitter, Linkedin } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  companyName: 'TestFlow',
  tagline: 'Streamlined testing workflows for efficient development',
  copyright: '© 2024 TestFlow. All rights reserved.',

  // Product Links
  productTitle: 'Product',
  productLinks: [
    { label: 'Testing Suite', href: '/testing-suite' },
    { label: 'API Testing', href: '/api-testing' },
    { label: 'Integration Tools', href: '/integration' },
  ],

  // Company Links
  companyTitle: 'Company',
  companyLinks: [
    { label: 'About', href: '/about' },
    { label: 'Careers', href: '/careers' },
    { label: 'Contact', href: '/contact' },
  ],

  // Developer Resources
  resourcesTitle: 'Resources',
  resourcesLinks: [
    { label: 'Documentation', href: '/docs' },
    { label: 'API Reference', href: '/api' },
    { label: 'GitHub', href: 'https://github.com' },
  ],

  // Social Links
  socialTitle: 'Connect',
  githubHref: 'https://github.com',
  twitterHref: 'https://twitter.com',
  linkedinHref: 'https://linkedin.com',

  // Newsletter
  newsletterTitle: 'Developer Updates',
  newsletterDescription: 'Get the latest testing tools and workflow improvements',
  newsletterPlaceholder: 'Enter your email',
  newsletterButtonText: 'Subscribe',
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleLinkClick = (href: string) => {
    if (href.startsWith('http')) {
      window.open(href, '_blank', 'noopener,noreferrer');
    } else {
      navigate(href);
    }
  };

  return (
    <footer id="footer" className="bg-muted text-muted-foreground">
      <div className="container mx-auto px-4 py-16">
        {/* Main Footer Content */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <h3 className="text-xl font-bold text-foreground mb-4">
              <span data-editable="companyName">{config.companyName}</span>
            </h3>
            <p className="text-sm mb-6 max-w-md">
              <span data-editable="tagline">{config.tagline}</span>
            </p>

            {/* Newsletter Signup */}
            <div className="space-y-3">
              <h4 className="font-medium text-foreground">
                <span data-editable="newsletterTitle">{config.newsletterTitle}</span>
              </h4>
              <p className="text-sm">
                <span data-editable="newsletterDescription">{config.newsletterDescription}</span>
              </p>
              <div className="flex gap-2 max-w-sm">
                <input
                  type="email"
                  placeholder={config.newsletterPlaceholder}
                  className="flex-1 px-3 py-2 text-sm bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                  data-editable="newsletterPlaceholder"
                />
                <Button
                  size="sm"
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  <span data-editable="newsletterButtonText">{config.newsletterButtonText}</span>
                </Button>
              </div>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="font-medium text-foreground mb-4">
              <span data-editable="productTitle">{config.productTitle}</span>
            </h4>
            <ul className="space-y-3">
              {config.productLinks.map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => handleLinkClick(link.href)}
                    className="text-sm hover:text-foreground transition-colors text-left"
                    data-editable-href={`productLinks[${idx}].href`}
                    data-href={link.href}
                  >
                    <span data-editable={`productLinks[${idx}].label`}>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-medium text-foreground mb-4">
              <span data-editable="companyTitle">{config.companyTitle}</span>
            </h4>
            <ul className="space-y-3">
              {config.companyLinks.map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => handleLinkClick(link.href)}
                    className="text-sm hover:text-foreground transition-colors text-left"
                    data-editable-href={`companyLinks[${idx}].href`}
                    data-href={link.href}
                  >
                    <span data-editable={`companyLinks[${idx}].label`}>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h4 className="font-medium text-foreground mb-4">
              <span data-editable="resourcesTitle">{config.resourcesTitle}</span>
            </h4>
            <ul className="space-y-3">
              {config.resourcesLinks.map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => handleLinkClick(link.href)}
                    className="text-sm hover:text-foreground transition-colors text-left"
                    data-editable-href={`resourcesLinks[${idx}].href`}
                    data-href={link.href}
                  >
                    <span data-editable={`resourcesLinks[${idx}].label`}>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm">
            <span data-editable="copyright">{config.copyright}</span>
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-foreground">
              <span data-editable="socialTitle">{config.socialTitle}</span>
            </span>
            <div className="flex gap-3">
              <button
                onClick={() => handleLinkClick(config.githubHref)}
                className="p-2 hover:bg-accent hover:text-accent-foreground rounded-md transition-colors"
                data-editable-href="githubHref"
                data-href={config.githubHref}
                aria-label="GitHub"
              >
                <Github className="h-4 w-4" />
              </button>
              <button
                onClick={() => handleLinkClick(config.twitterHref)}
                className="p-2 hover:bg-accent hover:text-accent-foreground rounded-md transition-colors"
                data-editable-href="twitterHref"
                data-href={config.twitterHref}
                aria-label="Twitter"
              >
                <Twitter className="h-4 w-4" />
              </button>
              <button
                onClick={() => handleLinkClick(config.linkedinHref)}
                className="p-2 hover:bg-accent hover:text-accent-foreground rounded-md transition-colors"
                data-editable-href="linkedinHref"
                data-href={config.linkedinHref}
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
