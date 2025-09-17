'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, Star, Zap, Shield, Users, Rocket } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function Pricing() {
  const router = useRouter();
  const [billingPeriod, setBillingPeriod] = useState('monthly');

  // ACTION_PLACEHOLDER_START
  const handleStarterPlan = () => {
    router.push('/');
  };
  const handleProfessionalPlan = () => {
    router.push('/');
  };
  const handleEnterprisePlan = () => {
    router.push('/');
  };
  const handleScheduleDemo = () => {
    router.push('/');
  };
  // ACTION_PLACEHOLDER_END

  const plans = [
    {
      name: 'Startup',
      description: 'Perfect for small teams getting started with automation',
      price: billingPeriod === 'monthly' ? '$19' : '$15',
      period: '/month',
      badge: null,
      icon: <Rocket className="size-6 text-primary" />,
      features: [
        'Up to 5 team members',
        '10 automated workflows',
        'Basic integrations',
        'Email support',
        '5GB cloud storage',
        'Mobile app access',
        'Basic analytics dashboard',
      ],
      cta: 'Start Building',
      popular: false,
      action: handleStarterPlan,
    },
    {
      name: 'Growth',
      description: 'Ideal for scaling businesses with advanced automation needs',
      price: billingPeriod === 'monthly' ? '$79' : '$63',
      period: '/month',
      badge: 'Most Popular',
      icon: <Users className="size-6 text-primary" />,
      features: [
        'Up to 25 team members',
        'Unlimited workflows',
        'Advanced integrations',
        'Priority chat support',
        '100GB cloud storage',
        'Custom API access',
        'Advanced analytics & reporting',
        'A/B testing tools',
        'Custom branding',
      ],
      cta: 'Scale Your Business',
      popular: true,
      action: handleProfessionalPlan,
    },
    {
      name: 'Enterprise',
      description: 'Complete solution for large organizations with custom requirements',
      price: 'Custom',
      period: '',
      badge: 'White Glove',
      icon: <Shield className="size-6 text-primary" />,
      features: [
        'Unlimited team members',
        'Custom workflow builder',
        'Enterprise integrations',
        '24/7 dedicated support',
        'Unlimited storage',
        'Advanced security controls',
        'Custom SLA agreements',
        'Dedicated success manager',
        'On-premise deployment',
      ],
      cta: 'Contact Sales Team',
      popular: false,
      action: handleEnterprisePlan,
    },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2 border-primary/20">
            Flexible Pricing
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Choose Your
            <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Growth Plan
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            Transparent pricing that scales with your business. No setup fees, no hidden costs.
            Switch plans anytime as your team grows.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center p-1 bg-muted rounded-lg">
            <button
              onClick={() => setBillingPeriod('monthly')}
              className={cn(
                'px-4 py-2 text-sm font-medium rounded-md transition-all',
                billingPeriod === 'monthly'
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingPeriod('annual')}
              className={cn(
                'px-4 py-2 text-sm font-medium rounded-md transition-all',
                billingPeriod === 'annual'
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              Annual
              <Badge variant="secondary" className="ml-2 text-xs bg-primary/10 text-primary">
                Save 20%
              </Badge>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={cn(
                'relative overflow-hidden transition-all duration-300 hover:shadow-lg',
                plan.popular
                  ? 'border-primary/50 shadow-lg shadow-primary/10 scale-105'
                  : 'border-border/50 hover:border-primary/20'
              )}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <Badge className="bg-primary text-primary-foreground px-4 py-1">
                    <Star className="size-3 mr-1" />
                    {plan.badge}
                  </Badge>
                </div>
              )}

              {/* Background Gradient */}
              {plan.popular && (
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
              )}

              <CardHeader className="relative text-center pb-8">
                {plan.badge && !plan.popular && (
                  <Badge
                    variant="outline"
                    className="mb-4 mx-auto w-fit border-accent/30 text-accent"
                  >
                    {plan.badge}
                  </Badge>
                )}

                <div className="flex justify-center mb-4">{plan.icon}</div>

                <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                <CardDescription className="text-base mb-6">{plan.description}</CardDescription>

                <div className="flex items-end justify-center gap-1">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  {plan.period && <span className="text-muted-foreground mb-1">{plan.period}</span>}
                </div>
                {billingPeriod === 'annual' && plan.period && (
                  <p className="text-sm text-accent mt-2">Billed annually</p>
                )}
              </CardHeader>

              <CardContent className="relative space-y-6">
                {/* Features List */}
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-3">
                      <div className="size-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Check className="size-3 text-primary" />
                      </div>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Button
                  onClick={plan.action}
                  className={cn(
                    'w-full text-base py-6',
                    plan.popular ? 'bg-primary hover:bg-primary/90' : ''
                  )}
                  variant={plan.popular ? 'default' : 'outline'}
                >
                  {plan.popular && <Zap className="size-4 mr-2" />}
                  {plan.cta}
                </Button>

                {plan.name === 'Growth' && (
                  <p className="text-center text-sm text-muted-foreground">
                    14-day free trial • No credit card required
                  </p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="text-center mt-16 max-w-2xl mx-auto">
          <div className="bg-card border border-border/50 rounded-2xl p-8">
            <h3 className="text-xl font-semibold mb-4">Need a Custom Solution?</h3>
            <p className="text-muted-foreground mb-6">
              We work with enterprise clients to create tailored automation solutions that integrate
              seamlessly with your existing infrastructure and workflows.
            </p>
            <Button
              onClick={handleScheduleDemo}
              variant="outline"
              size="lg"
              className="border-primary/30 hover:bg-primary/5"
            >
              Schedule Strategy Call
            </Button>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 text-center">
          <p className="text-sm text-muted-foreground mb-4">
            Trusted by 10,000+ businesses worldwide
          </p>
          <div className="flex items-center justify-center gap-8 opacity-60">
            <div className="text-xs font-medium">SOC 2 Compliant</div>
            <div className="text-xs font-medium">GDPR Ready</div>
            <div className="text-xs font-medium">99.9% Uptime</div>
            <div className="text-xs font-medium">24/7 Support</div>
          </div>
        </div>
      </div>
    </section>
  );
}
