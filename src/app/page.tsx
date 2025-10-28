"use client"

import { Award, Bot, Link, Sparkles, Star, TrendingUp, Zap } from "lucide-react";
import NavbarStyleMinimal from '@/components/navbar/NavbarStyleMinimal';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import TextAbout from '@/components/sections/about/TextAbout';
import FeatureCardTwo from '@/components/sections/feature/FeatureCardTwo';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import ContactCenterForm from '@/components/sections/contact/ContactCenterForm';
import FooterBase from '@/components/sections/footer/FooterBase';
import { ThemeProvider } from "@/providers/ThemeProvider";

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="entrance-slide"
      borderRadius="sharp"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleMinimal
          brandName="Relace"
          button={{
            text: "Get Started",
            href: "contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplit
          title="Transform Your Business with AI-Powered Automation"
          description="Relace revolutionizes how businesses operate by seamlessly integrating AI automation into your existing workflows. Boost productivity, reduce costs, and scale effortlessly."
          tag="AI Innovation"
          tagIcon={Sparkles}
          buttons={[
            {
              text: "Start Free Trial",
              href: "contact"
            },
            {
              text: "Watch Demo",
              href: "features"
            }
          ]}
          imageSrc="https://images.pexels.com/photos/16629368/pexels-photo-16629368.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Close-up of hands holding a smartphone displaying the ChatGPT application interface on the screen."
          imagePosition="right"
        />
      </div>

      <div id="about" data-section="about">
        <TextAbout
          title="We're building the future of business automation, empowering teams to focus on what matters most while AI handles the repetitive tasks"
          buttons={[
            {
              text: "Learn More",
              href: "features"
            },
            {
              text: "Contact Us",
              href: "contact"
            }
          ]}
        />
      </div>

      <div id="feature" data-section="feature">
        <FeatureCardTwo
          title="Powerful AI Features"
          description="Discover how Relace's cutting-edge AI capabilities transform your business operations"
          tag="Features"
          tagIcon={Zap}
          features={[
            {
              title: "Intelligent Automation",
              description: "Automate complex workflows with our advanced AI that learns and adapts to your business processes",
              icon: Bot,
              button: {
                text: "Learn More",
                href: "features"
              }
            },
            {
              title: "Smart Analytics",
              description: "Get actionable insights with AI-powered analytics that identify patterns and predict outcomes",
              icon: TrendingUp,
              button: {
                text: "Explore",
                href: "features"
              }
            },
            {
              title: "Seamless Integration",
              description: "Connect with 100+ popular business tools and platforms through our intelligent integration system",
              icon: Link,
              button: {
                text: "View Integrations",
                href: "features"
              }
            }
          ]}
        />
      </div>

      <div id="testimonial" data-section="testimonial">
        <TestimonialCardTwo
          title="What Our Customers Say"
          description="See how Relace is transforming businesses across industries"
          tag="Success Stories"
          tagIcon={Star}
          testimonials={[
            {
              id: "1",
              name: "Sarah Johnson",
              role: "CEO at TechCorp",
              testimonial: "Relace has revolutionized our operations. We've automated 80% of our manual processes and increased productivity by 300%.",
              imageSrc: "https://images.pexels.com/photos/6894103/pexels-photo-6894103.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            },
            {
              id: "2",
              name: "Michael Chen",
              role: "Operations Director",
              testimonial: "The AI insights from Relace helped us identify bottlenecks we never knew existed. Our efficiency has never been better.",
              imageSrc: "https://images.pexels.com/photos/326576/pexels-photo-326576.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            },
            {
              id: "3",
              name: "Emily Rodriguez",
              role: "CTO at StartupXYZ",
              testimonial: "Implementation was seamless. Within weeks, Relace was handling our entire customer onboarding process automatically.",
              imageSrc: "https://images.pexels.com/photos/5244025/pexels-photo-5244025.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            },
            {
              id: "4",
              name: "David Kim",
              role: "Founder at ScaleUp",
              testimonial: "The ROI has been incredible. Relace paid for itself within the first month through cost savings and efficiency gains.",
              imageSrc: "https://images.pexels.com/photos/7413915/pexels-photo-7413915.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            }
          ]}
        />
      </div>

      <div id="socialProof" data-section="socialProof">
        <SocialProofOne
          title="Trusted by Industry Leaders"
          description="Join thousands of companies that rely on Relace for their AI automation needs"
          tag="Partners"
          tagIcon={Award}
          logos={[
            "https://images.pexels.com/photos/10142683/pexels-photo-10142683.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
            "https://images.pexels.com/photos/9949424/pexels-photo-9949424.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
            "https://images.pexels.com/photos/9949424/pexels-photo-9949424.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
            "https://images.pexels.com/photos/9949424/pexels-photo-9949424.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
            "https://images.pexels.com/photos/9949424/pexels-photo-9949424.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
            "https://images.pexels.com/photos/9949424/pexels-photo-9949424.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
            "https://images.pexels.com/photos/4744755/pexels-photo-4744755.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenterForm
          title="Ready to Transform Your Business?"
          description="Get started with Relace today and discover how AI automation can revolutionize your operations. Our team is ready to help you implement the perfect solution."
          inputs={[
            {
              name: "name",
              type: "text",
              placeholder: "Your Name",
              required: true
            },
            {
              name: "email",
              type: "email",
              placeholder: "Work Email",
              required: true
            },
            {
              name: "company",
              type: "text",
              placeholder: "Company Name",
              required: true
            }
          ]}
          textarea={{
            name: "message",
            placeholder: "Tell us about your automation needs...",
            rows: 4,
            required: true
          }}
          buttonText="Start Your AI Journey"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          columns={[
            {
              title: "Product",
              items: [
                {
                  label: "Features",
                  href: "features"
                },
                {
                  label: "Integrations",
                  href: "features"
                },
                {
                  label: "Pricing",
                  href: "contact"
                }
              ]
            },
            {
              title: "Company",
              items: [
                {
                  label: "About",
                  href: "about"
                },
                {
                  label: "Careers",
                  href: "contact"
                },
                {
                  label: "Contact",
                  href: "contact"
                }
              ]
            },
            {
              title: "Resources",
              items: [
                {
                  label: "Documentation",
                  href: "https://docs.relace.ai"
                },
                {
                  label: "Support",
                  href: "contact"
                },
                {
                  label: "Blog",
                  href: "https://blog.relace.ai"
                }
              ]
            }
          ]}
          copyrightText="© 2025 Relace AI. All rights reserved."
        />
      </div>
    </ThemeProvider>
  );
}