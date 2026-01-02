'use client';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Play, Star, Users, Zap } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_HERO = {
  logoUrl:
    'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=120&h=40&fit=crop&crop=center',
  logoAlt: 'Company Logo',
  badge: 'New Release',
  title: 'Build the future with cutting-edge technology',
  subtitle:
    'Streamline your development workflow with our powerful platform designed for modern teams and scalable applications.',
  primaryCtaText: 'Get Started Free',
  primaryCtaHref: '/signup',
  secondaryCtaText: 'Watch Demo',
  secondaryCtaHref: '/demo',
  heroImageUrl:
    'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=600&fit=crop&crop=center',
  heroImageAlt: 'Technology dashboard interface',
  stats: [
    { icon: 'Users', value: '10K+', label: 'Active Users' },
    { icon: 'Star', value: '4.9', label: 'Rating' },
    { icon: 'Zap', value: '99.9%', label: 'Uptime' },
  ],
  trustedBy: 'Trusted by 500+ companies worldwide',
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePrimaryClick = () => {
    navigate(config.primaryCtaHref);
  };

  const handleSecondaryClick = () => {
    setIsPlaying(true);
    navigate(config.secondaryCtaHref);
  };

  const getStatIcon = (iconName: string) => {
    switch (iconName) {
      case 'Users':
        return <Users className="w-5 h-5" />;
      case 'Star':
        return <Star className="w-5 h-5" />;
      case 'Zap':
        return <Zap className="w-5 h-5" />;
      default:
        return <Star className="w-5 h-5" />;
    }
  };

  return (
    <section id="hero" className="bg-background text-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Logo */}
        <div className="pt-8 pb-4">
          <Image
            src={config.logoUrl}
            alt={config.logoAlt}
            width={120}
            height={40}
            className="h-10 w-auto"
            data-editable-src="logoUrl"
          />
        </div>

        {/* Main Hero Content */}
        <div className="py-20 lg:py-32">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            {/* Left Column - Content */}
            <div className="space-y-8">
              {/* Badge */}
              <div className="flex justify-start">
                <Badge variant="secondary" className="bg-accent text-accent-foreground px-4 py-2">
                  <span data-editable="badge">{config.badge}</span>
                </Badge>
              </div>

              {/* Title */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
                <span data-editable="title">{config.title}</span>
              </h1>

              {/* Subtitle */}
              <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl leading-relaxed">
                <span data-editable="subtitle">{config.subtitle}</span>
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg"
                  onClick={handlePrimaryClick}
                  data-editable-href="primaryCtaHref"
                  data-href={config.primaryCtaHref}
                >
                  <span data-editable="primaryCtaText">{config.primaryCtaText}</span>
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  className="border-border text-foreground hover:bg-accent hover:text-accent-foreground px-8 py-6 text-lg"
                  onClick={handleSecondaryClick}
                  data-editable-href="secondaryCtaHref"
                  data-href={config.secondaryCtaHref}
                >
                  <Play className={`mr-2 w-5 h-5 ${isPlaying ? 'animate-pulse' : ''}`} />
                  <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
                </Button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 pt-8 border-t border-border">
                {config.stats.map((stat, idx) => (
                  <div key={idx} className="text-center sm:text-left">
                    <div className="flex items-center justify-center sm:justify-start gap-2 mb-2">
                      {getStatIcon(stat.icon)}
                      <span className="text-2xl font-bold" data-editable={`stats[${idx}].value`}>
                        {stat.value}
                      </span>
                    </div>
                    <p
                      className="text-sm text-muted-foreground"
                      data-editable={`stats[${idx}].label`}
                    >
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column - Hero Image */}
            <div className="relative">
              <div className="relative overflow-hidden rounded-2xl bg-card shadow-2xl">
                <Image
                  src={config.heroImageUrl}
                  alt={config.heroImageAlt}
                  width={800}
                  height={600}
                  className="w-full h-auto object-cover transition-transform duration-300 hover:scale-105"
                  data-editable-src="heroImageUrl"
                  priority
                />

                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
              </div>

              {/* Floating elements for visual interest */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-xl" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-accent/10 rounded-full blur-xl" />
            </div>
          </div>

          {/* Trusted By Section */}
          <div className="mt-20 text-center">
            <p className="text-sm text-muted-foreground mb-8">
              <span data-editable="trustedBy">{config.trustedBy}</span>
            </p>

            {/* Company logos placeholder */}
            <div className="flex justify-center items-center gap-8 opacity-50 grayscale">
              <div className="w-24 h-8 bg-muted rounded flex items-center justify-center text-xs">
                Logo 1
              </div>
              <div className="w-24 h-8 bg-muted rounded flex items-center justify-center text-xs">
                Logo 2
              </div>
              <div className="w-24 h-8 bg-muted rounded flex items-center justify-center text-xs">
                Logo 3
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
