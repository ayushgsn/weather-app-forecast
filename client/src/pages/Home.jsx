import Hero from "@/components/Hero";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Github, BookOpen, Zap } from "lucide-react";

export default function Home() {
  const quickStart = [
    {
      title: "1. Clone & Install",
      description: "Get the template and install dependencies",
      code: "git clone repo && npm install"
    },
    {
      title: "2. Start Development",
      description: "Run the development server",
      code: "npm run dev"
    },
    {
      title: "3. Build & Deploy",
      description: "Create production build",
      code: "npm run build"
    }
  ];

  return (
    <div className="min-h-screen">
      <Hero />
      
      {/* Quick Start Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Quick Start Guide</h2>
            <p className="text-muted-foreground text-lg">
              Get up and running in minutes with this simple guide
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {quickStart.map((step, index) => (
              <Card key={index} className="hover-elevate" data-testid={`card-quickstart-${index}`}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </div>
                    {step.title}
                  </CardTitle>
                  <CardDescription>{step.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <code className="block bg-background rounded px-3 py-2 text-sm font-mono border">
                    {step.code}
                  </code>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Resources & Documentation</h2>
            <p className="text-muted-foreground text-lg">
              Everything you need to build amazing React applications
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="hover-elevate" data-testid="card-docs">
              <CardContent className="p-6 text-center">
                <BookOpen className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Documentation</h3>
                <p className="text-muted-foreground mb-4">
                  Comprehensive guides and API reference
                </p>
                <Button variant="outline" data-testid="button-view-docs">
                  View Docs
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>

            <Card className="hover-elevate" data-testid="card-github">
              <CardContent className="p-6 text-center">
                <Github className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Source Code</h3>
                <p className="text-muted-foreground mb-4">
                  Explore the code and contribute
                </p>
                <Button variant="outline" data-testid="button-view-github">
                  View GitHub
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>

            <Card className="hover-elevate" data-testid="card-examples">
              <CardContent className="p-6 text-center">
                <Zap className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Examples</h3>
                <p className="text-muted-foreground mb-4">
                  Ready-to-use component examples
                </p>
                <Button variant="outline" data-testid="button-view-examples">
                  View Examples
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}