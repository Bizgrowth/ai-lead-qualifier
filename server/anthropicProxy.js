import Anthropic from '@anthropic-ai/sdk';
import dotenv from 'dotenv';
import { resolve } from 'path';

/**
 * Vite plugin that adds a server middleware to proxy requests to the Anthropic API.
 * This avoids CORS issues from calling the Anthropic API directly from the browser,
 * and keeps the API key server-side only.
 */
export default function anthropicProxy() {
  return {
    name: 'anthropic-proxy',
    configureServer(server) {
      // Load .env file from project root
      dotenv.config({ path: resolve(process.cwd(), '.env') });

      server.middlewares.use('/api/qualify', async (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Method not allowed' }));
          return;
        }

        // Parse the JSON body
        let body = '';
        for await (const chunk of req) {
          body += chunk;
        }

        try {
          const { prompt } = JSON.parse(body);

          if (!prompt) {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'Missing prompt in request body' }));
            return;
          }

          const apiKey = process.env.ANTHROPIC_API_KEY;
          if (!apiKey) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(
              JSON.stringify({
                error:
                  'ANTHROPIC_API_KEY environment variable is not set. Create a .env file with ANTHROPIC_API_KEY=your_key or set it in your shell.',
              })
            );
            return;
          }

          const client = new Anthropic({ apiKey });

          const message = await client.messages.create({
            model: 'claude-sonnet-4-6',
            max_tokens: 1024,
            messages: [
              {
                role: 'user',
                content: prompt,
              },
            ],
          });

          // Extract the text response
          const textBlock = message.content.find((b) => b.type === 'text');
          if (!textBlock) {
            throw new Error('No text response from Claude');
          }

          // Parse the JSON from Claude's response
          let parsed;
          try {
            const jsonMatch = textBlock.text.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
              parsed = JSON.parse(jsonMatch[0]);
            } else {
              throw new Error('No JSON found in response');
            }
          } catch (parseErr) {
            throw new Error(
              `Failed to parse Claude response as JSON: ${parseErr.message}`
            );
          }

          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify(parsed));
        } catch (err) {
          console.error('Anthropic proxy error:', err);
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(
            JSON.stringify({
              error: err.message || 'Internal server error',
            })
          );
        }
      });
    },
  };
}
