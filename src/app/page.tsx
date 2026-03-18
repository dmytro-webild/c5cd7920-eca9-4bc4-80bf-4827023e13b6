"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import HeroSplitDoubleCarousel from '@/components/sections/hero/HeroSplitDoubleCarousel';
import FeatureCardSeven from '@/components/sections/feature/FeatureCardSeven';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FooterCard from '@/components/sections/footer/FooterCard';
import { Award, Github, Linkedin, Lock, Shield, Sparkles, Star, Twitter, Users, Zap } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-magnetic"
      defaultTextAnimation="background-highlight"
      borderRadius="soft"
      contentWidth="mediumSmall"
      sizing="largeSmall"
      background="floatingGradient"
      cardStyle="glass-depth"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="layered"
      headingFontWeight="extrabold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="Cyberpunk"
          navItems={[
            { name: "Features", id: "features" },
            { name: "Products", id: "products" },
            { name: "Metrics", id: "metrics" },
            { name: "Testimonials", id: "testimonials" }
          ]}
          button={{
            text: "Enter The Future",            href: "#contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitDoubleCarousel
          title="Enter the Cyberpunk Future"
          description="Experience next-generation technology crafted for the digital elite. Premium performance meets futuristic design in our cutting-edge cyberpunk ecosystem."
          tag="NEON REVOLUTION"
          tagIcon={Zap}
          tagAnimation="slide-up"
          background={{ variant: "rotated-rays-animated" }}
          leftCarouselItems={[
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B6Lf5g40xylW11G6GlFqzX17oY/futuristic-cyberpunk-holographic-interfa-1773804756620-9ecc8013.png?_wi=1",              imageAlt: "Cyberpunk holographic interface"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B6Lf5g40xylW11G6GlFqzX17oY/cyberpunk-drone-or-tech-device-with-glow-1773804755912-39e64e6d.png",              imageAlt: "Futuristic tech device"
            }
          ]}
          rightCarouselItems={[
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B6Lf5g40xylW11G6GlFqzX17oY/cyberpunk-city-skyline-with-neon-red-lig-1773804755156-e7cba3a3.png",              imageAlt: "Cyberpunk neon cityscape"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B6Lf5g40xylW11G6GlFqzX17oY/futuristic-cyberpunk-holographic-interfa-1773804756620-9ecc8013.png?_wi=2",              imageAlt: "Digital matrix interface"
            }
          ]}
          buttons={[
            { text: "Explore Now", href: "#features" },
            { text: "Watch Demo", href: "#" }
          ]}
          buttonAnimation="slide-up"
          avatars={[
            { src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B6Lf5g40xylW11G6GlFqzX17oY/professional-portrait-of-a-person-with-s-1773804754264-6887477a.png", alt: "User 1" },
            { src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B6Lf5g40xylW11G6GlFqzX17oY/professional-portrait-with-cyberpunk-aes-1773804755501-7a8a8d79.png", alt: "User 2" },
            { src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B6Lf5g40xylW11G6GlFqzX17oY/professional-business-portrait-with-subt-1773804755267-883b67e8.png", alt: "User 3" },
            { src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B6Lf5g40xylW11G6GlFqzX17oY/professional-headshot-with-futuristic-re-1773804754660-c57cd7b8.png", alt: "User 4" }
          ]}
          avatarText="Trusted by 10,000+ Cyberpunk Enthusiasts"
          carouselPosition="right"
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardSeven
          title="Cutting-Edge Capabilities"
          description="Revolutionary features designed for the cyberpunk era. Each capability pushes the boundaries of what's possible in the digital realm."
          tag="ADVANCED TECH"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          features={[
            {
              id: 1,
              title: "Quantum Processing",              description: "Lightning-fast quantum algorithms optimized for maximum performance and efficiency in real-time environments.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B6Lf5g40xylW11G6GlFqzX17oY/advanced-ai-neural-network-visualization-1773804754736-24da63f6.png",              imageAlt: "Neural network visualization",              buttons: [{ text: "Learn More", href: "#" }]
            },
            {
              id: 2,
              title: "Military-Grade Security",              description: "Encrypted protection with advanced firewall systems keeping your data secure from any threat in the digital landscape.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B6Lf5g40xylW11G6GlFqzX17oY/cyberpunk-security-lock-or-firewall-inte-1773804755709-d4fa9aa1.png",              imageAlt: "Security interface"
            },
            {
              id: 3,
              title: "Hyperdrive Performance",              description: "Unprecedented speed and acceleration designed to outpace competition and dominate every digital frontier.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B6Lf5g40xylW11G6GlFqzX17oY/cyberpunk-speed-or-performance-meter-wit-1773804755106-3ccf5205.png",              imageAlt: "Performance gauge"
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[{ text: "Explore Features", href: "#products" }]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardThree
          title="Premium Product Line"
          description="Curated collection of elite cyberpunk devices and technologies. Each product represents the pinnacle of futuristic engineering."
          tag="EXCLUSIVE COLLECTION"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          products={[
            {
              id: "1",              name: "NeuralSync Pro",              price: "$2,999",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B6Lf5g40xylW11G6GlFqzX17oY/sleek-cyberpunk-tech-device-or-gadget-wi-1773804755221-d91b2d3c.png",              imageAlt: "NeuralSync Pro device",              initialQuantity: 1
            },
            {
              id: "2",              name: "Sentinel AI Core",              price: "$4,499",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B6Lf5g40xylW11G6GlFqzX17oY/advanced-cyberpunk-ai-assistant-or-robot-1773804754557-d574f897.png",              imageAlt: "Sentinel AI Core",              initialQuantity: 1
            },
            {
              id: "3",              name: "Nexus Implant",              price: "$3,299",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B6Lf5g40xylW11G6GlFqzX17oY/cyberpunk-wearable-tech-or-implant-with--1773804754407-26a36249.png",              imageAlt: "Nexus Implant",              initialQuantity: 1
            }
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[{ text: "Shop All Products", href: "#" }]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardOne
          title="Industry Dominance"
          description="Proven performance metrics that showcase our position as the leader in cyberpunk technology innovation."
          tag="PROVEN EXCELLENCE"
          tagIcon={Award}
          tagAnimation="slide-up"
          metrics={[
            {
              id: "1",              value: "99.9%",              title: "Uptime",              description: "Guaranteed system reliability",              icon: Shield
            },
            {
              id: "2",              value: "10M+",              title: "Active Users",              description: "Growing global community",              icon: Users
            },
            {
              id: "3",              value: "256-bit",              title: "Encryption",              description: "Military-grade security standard",              icon: Lock
            },
            {
              id: "4",              value: "0.1ms",              title: "Latency",              description: "Ultra-low response time",              icon: Zap
            }
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="blur-reveal"
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[{ text: "See Full Stats", href: "#" }]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTen
          title="Elite Voices"
          description="Testimonials from industry leaders and cyberpunk pioneers who trust our premium technology ecosystem."
          tag="CLIENT REVIEWS"
          tagIcon={Star}
          tagAnimation="slide-up"
          testimonials={[
            {
              id: "1",              title: "Game Changer",              quote: "This platform revolutionized how we approach futuristic technology. The performance is absolutely unmatched.",              name: "Alex Chen",              role: "CTO",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B6Lf5g40xylW11G6GlFqzX17oY/professional-portrait-of-a-person-with-s-1773804754264-6887477a.png",              imageAlt: "Alex Chen"
            },
            {
              id: "2",              title: "Premium Experience",              quote: "Every feature is meticulously crafted. The cyberpunk aesthetic combined with functionality is incredible.",              name: "Jordan Reeves",              role: "Tech Innovator",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B6Lf5g40xylW11G6GlFqzX17oY/professional-portrait-with-cyberpunk-aes-1773804755501-7a8a8d79.png",              imageAlt: "Jordan Reeves"
            },
            {
              id: "3",              title: "Future Ready",              quote: "This is what premium technology looks like. The integration seamlessly fits into our advanced infrastructure.",              name: "Sam Park",              role: "Innovation Director",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B6Lf5g40xylW11G6GlFqzX17oY/professional-business-portrait-with-subt-1773804755267-883b67e8.png",              imageAlt: "Sam Park"
            },
            {
              id: "4",              title: "Extraordinary",              quote: "The cyberpunk design philosophy is executed flawlessly. We're seeing unprecedented user engagement.",              name: "Riley Morgan",              role: "Product Lead",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B6Lf5g40xylW11G6GlFqzX17oY/professional-headshot-with-futuristic-re-1773804754660-c57cd7b8.png",              imageAlt: "Riley Morgan"
            },
            {
              id: "5",              title: "Elite Standard",              quote: "This sets the new standard for premium tech. The performance metrics are beyond impressive.",              name: "Casey Williams",              role: "Systems Architect",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B6Lf5g40xylW11G6GlFqzX17oY/professional-portrait-with-cyberpunk-red-1773804754441-6438562c.png",              imageAlt: "Casey Williams"
            }
          ]}
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[{ text: "Read More Reviews", href: "#" }]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCTA
          tag="GET CONNECTED"
          tagIcon={Zap}
          tagAnimation="slide-up"
          title="Join the Cyberpunk Revolution"
          description="Ready to experience the future? Connect with our team and get exclusive access to premium cyberpunk technology."
          buttons={[
            { text: "Start Your Journey", href: "#" },
            { text: "Schedule a Demo", href: "#" }
          ]}
          buttonAnimation="slide-up"
          background={{ variant: "rotated-rays-animated" }}
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterCard
          logoText="Cyberpunk"
          copyrightText="© 2025 Cyberpunk Premium. All rights reserved."
          socialLinks={[
            { icon: Github, href: "https://github.com", ariaLabel: "GitHub" },
            { icon: Twitter, href: "https://twitter.com", ariaLabel: "Twitter" },
            { icon: Linkedin, href: "https://linkedin.com", ariaLabel: "LinkedIn" }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}