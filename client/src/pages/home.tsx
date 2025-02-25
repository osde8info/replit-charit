import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Heart } from "lucide-react";

export default function Home() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleRedirect = async () => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/redirect");
      if (!response.ok) {
        throw new Error("Failed to get redirect URL");
      }
      const data = await response.json();
      window.location.href = data.url;
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to redirect. Please try again.",
      });
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-b from-background to-muted p-4">
      <Card className="w-full max-w-lg">
        <CardContent className="pt-6 flex flex-col items-center text-center gap-6">
          <Heart className="h-16 w-16 text-primary animate-pulse" />
          
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            Support Refugees
          </h1>
          
          <p className="text-lg text-muted-foreground max-w-md">
            Click below to discover and support a random charity helping refugees around the world.
          </p>

          <Button 
            size="lg"
            className="w-full max-w-sm text-lg h-16"
            onClick={handleRedirect}
            disabled={isLoading}
          >
            {isLoading ? "Finding a charity..." : "Find a Charity to Support"}
          </Button>

          <p className="text-sm text-muted-foreground">
            You will be redirected to a verified charity on CharityChoice
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
