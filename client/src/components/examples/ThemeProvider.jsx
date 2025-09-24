import { ThemeProvider } from '../ThemeProvider';
import { Button } from '@/components/ui/button';

function ThemeExample() {
  return (
    <div className="p-8 space-y-4">
      <h3 className="text-lg font-semibold">Theme Provider Example</h3>
      <p className="text-muted-foreground">This demonstrates theme switching functionality.</p>
      <Button>Sample Button</Button>
    </div>
  );
}

export default function ThemeProviderExample() {
  return (
    <ThemeProvider>
      <ThemeExample />
    </ThemeProvider>
  );
}