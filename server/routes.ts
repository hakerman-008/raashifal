import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import axios from "axios";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get('/api/rashifal', async (req, res) => {
    try {
      const response = await axios.get('https://horoscope-zeta.vercel.app/rashifal');
      res.json(response.data);
    } catch (error) {
      console.error('Error fetching rashifal:', error);
      res.status(500).json({ error: 'Could not fetch rashifal' });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
