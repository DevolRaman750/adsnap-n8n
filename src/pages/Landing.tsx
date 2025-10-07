import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Zap, Target, TrendingUp, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <div className="w-16 h-16 rounded-lg bg-gradient-to-r from-primary to-accent flex items-center justify-center neon-glow">
              <span className="text-3xl font-bold text-white">A</span>
            </div>
          </div>
          <h1 className="text-5xl font-bold mb-4">
            Ad<span className="gradient-text">Snap</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Create stunning AI-powered advertisements in seconds. Transform your marketing with intelligent ad generation.
          </p>
          <div className="flex gap-4 justify-center">
            <Button
              size="lg"
              onClick={() => navigate("/auth")}
              className="neon-glow bg-primary hover:bg-primary/90"
            >
              <Sparkles className="mr-2 h-5 w-5" />
              Get Started
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate("/auth")}
            >
              Sign In
            </Button>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <Card className="card-glow p-6">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <Zap className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Lightning Fast</h3>
            <p className="text-muted-foreground">
              Generate professional ads in seconds with our AI-powered platform.
            </p>
          </Card>

          <Card className="card-glow p-6">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <Target className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Targeted Content</h3>
            <p className="text-muted-foreground">
              Create ads tailored to your audience with smart targeting options.
            </p>
          </Card>

          <Card className="card-glow p-6">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <TrendingUp className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Boost Performance</h3>
            <p className="text-muted-foreground">
              Track and optimize your ad performance with detailed analytics.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Landing;
