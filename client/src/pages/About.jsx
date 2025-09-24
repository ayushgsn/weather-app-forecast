import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Code2, Palette, Smartphone, Zap, Globe, Shield } from "lucide-react";

export default function About() {
  const technologies = [
    "React 18", "JavaScript", "Tailwind CSS", "Vite", "Wouter", 
    "Shadcn/ui", "Radix UI", "TanStack Query", "Framer Motion"
  ];

  const features = [
    {
      icon: <Code2 className="h-8 w-8 text-primary" />,
      title: "Modern Development",
      description: "Built with the latest React patterns, hooks, and JavaScript for fast development and great developer experience."
    },
    {
      icon: <Palette className="h-8 w-8 text-primary" />,
      title: "Beautiful Design System",
      description: "Comprehensive design system with consistent spacing, typography, and color schemes for light and dark modes."
    },
    {
      icon: <Smartphone className="h-8 w-8 text-primary" />,
      title: "Mobile-First Responsive",
      description: "Fully responsive design that works perfectly across all devices and screen sizes."
    },
    {
      icon: <Zap className="h-8 w-8 text-primary" />,
      title: "Lightning Fast",
      description: "Optimized build process with Vite for instant hot reloads and fast production builds."
    },
    {
      icon: <Globe className="h-8 w-8 text-primary" />,
      title: "SEO Ready",
      description: "Meta tags, semantic HTML, and proper structure for search engine optimization."
    },
    {
      icon: <Shield className="h-8 w-8 text-primary" />,
      title: "Production Ready",
      description: "Best practices, error boundaries, and robust patterns for production applications."
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">About This Template</h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
          A carefully crafted React.js template designed to jumpstart your development process 
          with modern tools, beautiful components, and best practices built right in.
        </p>
      </div>

      {/* Technology Stack */}
      <div className="mb-16">
        <h2 className="text-2xl font-bold text-center mb-8">Technology Stack</h2>
        <div className="flex flex-wrap justify-center gap-3">
          {technologies.map((tech) => (
            <Badge key={tech} variant="secondary" className="text-sm py-2 px-4" data-testid={`badge-tech-${tech.toLowerCase().replace(/\s+/g, '-')}`}>
              {tech}
            </Badge>
          ))}
        </div>
      </div>

      {/* Features Grid */}
      <div className="mb-16">
        <h2 className="text-2xl font-bold text-center mb-8">Key Features</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="hover-elevate h-full" data-testid={`card-feature-${index}`}>
              <CardHeader>
                <div className="flex items-center gap-3">
                  {feature.icon}
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Getting Started */}
      <Card className="max-w-4xl mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Ready to Get Started?</CardTitle>
          <CardDescription className="text-lg">
            This template provides everything you need to build modern, scalable React applications.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center">
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" data-testid="button-get-started">
              Start Building
            </Button>
            <Button variant="outline" size="lg" data-testid="button-view-components">
              View Components
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Template Structure */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold text-center mb-8">Template Structure</h2>
        <Card>
          <CardHeader>
            <CardTitle>Project Organization</CardTitle>
            <CardDescription>Clean, scalable folder structure for easy maintenance</CardDescription>
          </CardHeader>
          <CardContent>
            <pre className="bg-muted rounded-lg p-4 text-sm font-mono overflow-x-auto">
{`src/
├── components/          # Reusable UI components
│   ├── ui/             # Base shadcn/ui components
│   └── examples/       # Component examples
├── pages/              # Application pages
├── lib/                # Utilities and configurations
├── hooks/              # Custom React hooks
└── styles/             # Global styles and themes`}
            </pre>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}