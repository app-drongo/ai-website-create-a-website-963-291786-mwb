'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import {
  Zap,
  Shield,
  Smartphone,
  Globe,
  BarChart3,
  Palette,
  Code2,
  Headphones,
  Lock,
} from 'lucide-react';

export default function Features() {
  const router = useRouter();

  // ACTION_PLACEHOLDER_START
  const handlePrimaryAction = () => {
    router.push('/pricing');
  };
  const handleSecondaryAction = () => {
    router.push('/');
  };
  // ACTION_PLACEHOLDER_END

  const features = [
    {
      icon: Zap,
      title: 'Real-Time Collaboration',
      description:
        'Enable your team to work together seamlessly with instant sync and live editing capabilities.',
      badge: 'Productivity',
    },
    {
      icon: Shield,
      title: 'Enterprise-Grade Security',
      description:
        'SOC 2 compliant infrastructure with 256-bit encryption and advanced threat protection.',
      badge: 'Security',
    },
    {
      icon: Smartphone,
      title: 'Cross-Platform Access',
      description:
        'Native mobile apps and responsive web interface for seamless workflow continuity.',
      badge: 'Accessibility',
    },
    {
      icon: Globe,
      title: 'Multi-Region Deployment',
      description: 'Global infrastructure with 99.9% uptime SLA and automatic failover protection.',
      badge: 'Infrastructure',
    },
    {
      icon: BarChart3,
      title: 'Advanced Reporting Suite',
      description:
        'Comprehensive dashboards with custom KPIs, automated reports, and predictive analytics.',
      badge: 'Analytics',
    },
    {
      icon: Palette,
      title: 'White-Label Solutions',
      description: 'Complete brand customization with custom domains, logos, and color schemes.',
      badge: 'Branding',
    },
    {
      icon: Code2,
      title: 'Robust API Platform',
      description:
        'RESTful APIs with webhooks, SDKs for popular languages, and comprehensive documentation.',
      badge: 'Integration',
    },
    {
      icon: Headphones,
      title: 'Dedicated Success Manager',
      description:
        'Personal account manager with priority support and strategic guidance for growth.',
      badge: 'Support',
    },
    {
      icon: Lock,
      title: 'GDPR Compliant',
      description:
        'Full data sovereignty with EU data residency options and comprehensive privacy controls.',
      badge: 'Compliance',
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2 border-primary/30">
            Platform Features
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-foreground">
            Built for Modern
            <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Business Operations
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Acme SaaS delivers enterprise-grade tools that scale with your business, from startup to
            Fortune 500 company.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="group relative overflow-hidden border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 bg-card"
              >
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <CardHeader className="relative">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="size-6 text-primary" />
                    </div>
                    <Badge variant="secondary" className="text-xs bg-muted text-muted-foreground">
                      {feature.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300 text-foreground">
                    {feature.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="relative">
                  <CardDescription className="text-base leading-relaxed text-muted-foreground">
                    {feature.description}
                  </CardDescription>
                </CardContent>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border-primary/20 transition-colors duration-300" />
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-6 text-lg">
            Ready to transform your business operations?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={handlePrimaryAction}
              className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors text-lg"
            >
              View Pricing Plans
            </Button>
            <Button
              onClick={handleSecondaryAction}
              variant="outline"
              className="px-8 py-3 border-border rounded-lg font-medium hover:bg-accent transition-colors text-lg"
            >
              Schedule Demo
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
