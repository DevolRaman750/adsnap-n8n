import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Sparkles, Upload, Wand2, Download } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

interface ImageHistoryItem {
  id: string;
  source_image_url: string;
  description: string;
  generated_image_url: string;
  created_at: string;
}

export const CreateTab = () => {
  const [imageUrl, setImageUrl] = useState("");
  const [description, setDescription] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [imageHistory, setImageHistory] = useState<ImageHistoryItem[]>([]);

  useEffect(() => {
    fetchImageHistory();
  }, []);

  const fetchImageHistory = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { data, error } = await supabase
      .from("image_history")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching image history:", error);
      return;
    }

    setImageHistory(data || []);
  };

  const handleGenerate = async () => {
    if (!imageUrl || !description) {
      toast({
        title: "Missing Information",
        description: "Please provide both an image URL and description.",
        variant: "destructive",
      });
      return;
    }

    setIsGenerating(true);
    
    try {
      const response = await fetch("https://ramantripathi.app.n8n.cloud/webhook-test/5dd0ab13-0b7c-4d3a-bc45-6a192de7d057", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          image_url: imageUrl,
          user_request: description,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      
      if (result.final_ad_creative) {
        setGeneratedImage(result.final_ad_creative);
        
        // Save to database
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          const { error } = await supabase.from("image_history").insert({
            user_id: user.id,
            source_image_url: imageUrl,
            description: description,
            generated_image_url: result.final_ad_creative,
          });

          if (error) {
            console.error("Error saving to history:", error);
          } else {
            fetchImageHistory();
          }
        }

        toast({
          title: "Variations Generated!",
          description: "Your image variations are ready.",
        });
      } else {
        throw new Error("No image in response");
      }
    } catch (error) {
      toast({
        title: "Generation Failed",
        description: "Failed to generate variations. Please try again.",
        variant: "destructive",
      });
      console.error("Error generating variations:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = (imageUrl: string, filename: string) => {
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = filename;
    link.click();
  };

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-bold">
          Unleash your imagination{" "}
          <span className="gradient-text">WITH AI</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Experience the power of AI-generated image variations with our user-friendly platform. 
          Transform your images into endless creative possibilities.
        </p>
      </div>

      <Card className="card-glow max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Wand2 className="text-primary" />
            <span>Create Image Variations</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="imageUrl" className="text-sm font-medium">
              Source Image URL
            </Label>
            <div className="relative">
              <Upload className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                id="imageUrl"
                placeholder="https://example.com/image.jpg"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="pl-10 bg-input/50 border-border/50 focus:border-primary/50 focus:neon-glow"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-sm font-medium">
              Describe your desired variations
            </Label>
            <Textarea
              id="description"
              placeholder="Make it more colorful, add a cyberpunk aesthetic, change the lighting to sunset..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="bg-input/50 border-border/50 focus:border-primary/50 focus:neon-glow resize-none"
            />
          </div>

          <Button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="w-full neon-glow bg-primary hover:bg-primary/90 text-primary-foreground"
            size="lg"
          >
            {isGenerating ? (
              <>
                <Sparkles className="mr-2 h-4 w-4 animate-spin" />
                Generating Variations...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                Generate Variations
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Generated Image Display */}
      {generatedImage && (
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-semibold mb-4 text-center">
            Generated Image
          </h3>
          <Card className="card-glow overflow-hidden">
            <CardContent className="p-6">
              <div className="space-y-4">
                <img 
                  src={generatedImage} 
                  alt="Generated variation" 
                  className="w-full rounded-lg"
                />
                <Button
                  onClick={() => handleDownload(generatedImage, 'generated-image.png')}
                  className="w-full"
                  variant="outline"
                >
                  <Download className="mr-2 h-4 w-4" />
                  Download Image
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Image History */}
      {imageHistory.length > 0 && (
        <div className="max-w-6xl mx-auto">
          <h3 className="text-2xl font-semibold mb-6 text-center">
            Your Creation History
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {imageHistory.map((item) => (
              <Card key={item.id} className="card-glow overflow-hidden">
                <CardContent className="p-4">
                  <div className="space-y-3">
                    <img 
                      src={item.generated_image_url} 
                      alt="Generated variation" 
                      className="w-full rounded-lg aspect-square object-cover"
                    />
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {item.description}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(item.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <Button
                      onClick={() => handleDownload(item.generated_image_url, `generated-${item.id}.png`)}
                      className="w-full"
                      variant="outline"
                      size="sm"
                    >
                      <Download className="mr-2 h-3 w-3" />
                      Download
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};