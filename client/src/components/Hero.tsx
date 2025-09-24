import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Code2, Zap, Globe, Palette } from "lucide-react";

export default function Hero() {
  const handleGetStarted = () => {
    console.log('Get Started clicked');
    // Scroll to features or navigate
    const featuresSection = document.getElementById('features');
    if (featuresSection) {
      featuresSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const features = [
    {
      icon: <Code2 className="h-6 w-6 text-primary" />,
      title: "Modern React",
      description: "Built with React 18, TypeScript, and modern hooks"
    },
    {
      icon: <Zap className="h-6 w-6 text-primary" />,
      title: "Fast Development",
      description: "Vite for lightning-fast builds and hot reload"
    },
    {
      icon: <Globe className="h-6 w-6 text-primary" />,
      title: "Responsive Design",
      description: "Mobile-first design with Tailwind CSS"
    },
    {
      icon: <Palette className="h-6 w-6 text-primary" />,
      title: "Beautiful UI",
      description: "Shadcn/ui components with dark mode support"
    }
  ];

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
            Modern React Template
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            A clean, modern React.js starter template with TypeScript, Tailwind CSS, 
            and essential components to accelerate your development workflow.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              onClick={handleGetStarted}
              className="text-lg px-8 py-3"
              data-testid="button-get-started"
            >
              Get Started
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              className="text-lg px-8 py-3"
              onClick={() => console.log('View docs clicked')}
              data-testid="button-view-docs"
            >
              View Documentation
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div id="features" className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="hover-elevate transition-all duration-200" data-testid={`card-feature-${index}`}>
              <CardContent className="p-6 text-center">
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}