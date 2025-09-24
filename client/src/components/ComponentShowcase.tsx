import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { toast } from "@/hooks/use-toast";

export default function ComponentShowcase() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [isEnabled, setIsEnabled] = useState(false);
  const [sliderValue, setSliderValue] = useState([50]);
  const [progress] = useState(75);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    console.log(`${field} updated:`, value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    toast({
      title: "Form Submitted!",
      description: "Your form has been submitted successfully.",
    });
  };

  const showToast = () => {
    toast({
      title: "Hello!",
      description: "This is a sample toast notification.",
    });
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold mb-4">Component Showcase</h2>
        <p className="text-muted-foreground">Explore the included UI components and their functionality</p>
      </div>

      <Tabs defaultValue="forms" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="forms" data-testid="tab-forms">Forms</TabsTrigger>
          <TabsTrigger value="buttons" data-testid="tab-buttons">Buttons</TabsTrigger>
          <TabsTrigger value="feedback" data-testid="tab-feedback">Feedback</TabsTrigger>
          <TabsTrigger value="data" data-testid="tab-data">Data</TabsTrigger>
        </TabsList>

        <TabsContent value="forms" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Form Components</CardTitle>
              <CardDescription>Interactive form elements with validation</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    data-testid="input-name"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    data-testid="input-email"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    placeholder="Enter your message"
                    value={formData.message}
                    onChange={(e) => handleInputChange('message', e.target.value)}
                    data-testid="input-message"
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <Switch
                    id="notifications"
                    checked={isEnabled}
                    onCheckedChange={setIsEnabled}
                    data-testid="switch-notifications"
                  />
                  <Label htmlFor="notifications">Enable notifications</Label>
                </div>

                <Button type="submit" data-testid="button-submit-form">
                  Submit Form
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="buttons" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Button Variants</CardTitle>
              <CardDescription>Different button styles and states</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Button variant="default" data-testid="button-default">Default</Button>
                <Button variant="secondary" data-testid="button-secondary">Secondary</Button>
                <Button variant="outline" data-testid="button-outline">Outline</Button>
                <Button variant="ghost" data-testid="button-ghost">Ghost</Button>
                <Button variant="destructive" data-testid="button-destructive">Destructive</Button>
                <Button disabled data-testid="button-disabled">Disabled</Button>
                <Button size="sm" data-testid="button-small">Small</Button>
                <Button size="lg" data-testid="button-large">Large</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="feedback" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Feedback Components</CardTitle>
              <CardDescription>User feedback and notification elements</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div>
                  <Label>Badges</Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <Badge variant="default" data-testid="badge-default">Default</Badge>
                    <Badge variant="secondary" data-testid="badge-secondary">Secondary</Badge>
                    <Badge variant="outline" data-testid="badge-outline">Outline</Badge>
                    <Badge variant="destructive" data-testid="badge-destructive">Destructive</Badge>
                  </div>
                </div>

                <div>
                  <Label>Progress Bar</Label>
                  <Progress value={progress} className="mt-2" data-testid="progress-bar" />
                  <p className="text-sm text-muted-foreground mt-1">{progress}% complete</p>
                </div>

                <div>
                  <Label>Interactive Elements</Label>
                  <div className="flex flex-wrap gap-4 mt-2">
                    <Button onClick={showToast} data-testid="button-show-toast">
                      Show Toast
                    </Button>
                    
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="outline" data-testid="button-show-alert">
                          Show Alert
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete your account.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel data-testid="button-alert-cancel">Cancel</AlertDialogCancel>
                          <AlertDialogAction data-testid="button-alert-confirm">Continue</AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="data" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Data Components</CardTitle>
              <CardDescription>Components for displaying and interacting with data</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label>Slider Control</Label>
                <Slider
                  value={sliderValue}
                  onValueChange={setSliderValue}
                  max={100}
                  step={1}
                  className="mt-2"
                  data-testid="slider-control"
                />
                <p className="text-sm text-muted-foreground mt-1">Value: {sliderValue[0]}</p>
              </div>

              <div>
                <Label>Sample Data Cards</Label>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-2">
                  {[1, 2, 3].map((item) => (
                    <Card key={item} className="hover-elevate" data-testid={`card-sample-${item}`}>
                      <CardHeader>
                        <CardTitle>Card {item}</CardTitle>
                        <CardDescription>Sample card description</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">
                          This is a sample card with some content to demonstrate the card component.
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}