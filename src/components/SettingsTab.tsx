import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Settings, User, Palette, Zap } from "lucide-react";
import { toast } from "@/hooks/use-toast";

export const SettingsTab = () => {
  const handleSaveSettings = () => {
    toast({
      title: "Settings Saved",
      description: "Your preferences have been updated successfully.",
    });
  };

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold flex items-center justify-center space-x-3">
          <Settings className="text-primary" />
          <span>Settings</span>
        </h1>
        <p className="text-xl text-muted-foreground">
          Customize your AdSnap experience
        </p>
      </div>

      <div className="max-w-2xl mx-auto space-y-6">
        {/* Profile Settings */}
        <Card className="card-glow">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="text-primary" />
              <span>Profile Settings</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                placeholder="Enter your username"
                className="bg-input/50 border-border/50 focus:border-primary/50"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="your.email@example.com"
                className="bg-input/50 border-border/50 focus:border-primary/50"
              />
            </div>
          </CardContent>
        </Card>

        {/* Generation Settings */}
        <Card className="card-glow">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Zap className="text-primary" />
              <span>Generation Preferences</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="quality">Default Quality</Label>
              <Select defaultValue="high">
                <SelectTrigger className="bg-input/50 border-border/50">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low (Faster)</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High (Better Quality)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="variations">Number of Variations</Label>
              <Select defaultValue="4">
                <SelectTrigger className="bg-input/50 border-border/50">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2">2 Variations</SelectItem>
                  <SelectItem value="4">4 Variations</SelectItem>
                  <SelectItem value="8">8 Variations</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Interface Settings */}
        <Card className="card-glow">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Palette className="text-primary" />
              <span>Interface</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Auto-save generations</Label>
                <p className="text-sm text-muted-foreground">
                  Automatically save your generated variations
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Show generation progress</Label>
                <p className="text-sm text-muted-foreground">
                  Display real-time progress during generation
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Enable sound notifications</Label>
                <p className="text-sm text-muted-foreground">
                  Play sound when generation completes
                </p>
              </div>
              <Switch />
            </div>
          </CardContent>
        </Card>

        <Button
          onClick={handleSaveSettings}
          className="w-full neon-glow bg-primary hover:bg-primary/90"
          size="lg"
        >
          Save Settings
        </Button>
      </div>
    </div>
  );
};