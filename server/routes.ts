import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import fetch from "node-fetch";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/redirect", async (_req, res) => {
    try {
      // Fetch the charity search page
      const response = await fetch("https://www.charitychoice.co.uk/charities/search?q=refugee");
      const html = await response.text();
      
      // Extract charity URLs using regex
      const charityUrlRegex = /<a href="(\/charities\/[^"]+)"/g;
      const matches = [...html.matchAll(charityUrlRegex)];
      
      if (matches.length === 0) {
        throw new Error("No charity URLs found");
      }

      // Select random charity URL
      const randomIndex = Math.floor(Math.random() * matches.length);
      const charityPath = matches[randomIndex][1];
      const redirectUrl = `https://www.charitychoice.co.uk${charityPath}`;

      // Log the redirect
      await storage.logRedirect({
        targetUrl: redirectUrl,
        timestamp: new Date().toISOString()
      });

      res.json({ url: redirectUrl });
    } catch (error) {
      console.error("Redirect error:", error);
      res.status(500).json({ 
        message: "Failed to fetch charity page. Please try again." 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
