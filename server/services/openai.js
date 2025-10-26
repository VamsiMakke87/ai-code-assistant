const OpenAI = require('openai');

class OpenAIService {
  constructor() {
    this.client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });
  }

  async generateCode(prompt, language = 'javascript', context = []) {
    try {
      const systemPrompt = `You are an expert programmer. Generate clean, efficient, and well-commented code based on user requirements. Focus on ${language} unless specified otherwise.`;

      const messages = [
        { role: 'system', content: systemPrompt },
        ...context.slice(-5).map(c => ([
          { role: 'user', content: c.prompt },
          { role: 'assistant', content: c.generatedCode }
        ])).flat(),
        { role: 'user', content: `Generate ${language} code for: ${prompt}` }
      ];

      const completion = await this.client.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages,
        temperature: 0.7,
        max_tokens: 1500
      });

      return completion.choices[0].message.content;
    } catch (error) {
      console.error('OpenAI API error:', error);
      throw new Error('Failed to generate code with AI');
    }
  }

  async debugCode(code, error, language = 'javascript') {
    try {
      const prompt = `Debug the following ${language} code that produces this error:\n\nError: ${error}\n\nCode:\n${code}\n\nProvide a clear explanation of the issue and the corrected code.`;

      const completion = await this.client.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          { role: 'system', content: 'You are an expert debugger. Analyze code errors and provide clear solutions.' },
          { role: 'user', content: prompt }
        ],
        temperature: 0.5,
        max_tokens: 1000
      });

      return completion.choices[0].message.content;
    } catch (error) {
      console.error('OpenAI debug error:', error);
      throw new Error('Failed to debug code with AI');
    }
  }

  async explainCode(code, language = 'javascript') {
    try {
      const prompt = `Explain what this ${language} code does in simple terms:\n\n${code}`;

      const completion = await this.client.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          { role: 'system', content: 'You are a helpful coding tutor. Explain code clearly and concisely.' },
          { role: 'user', content: prompt }
        ],
        temperature: 0.7,
        max_tokens: 800
      });

      return completion.choices[0].message.content;
    } catch (error) {
      console.error('OpenAI explanation error:', error);
      throw new Error('Failed to explain code with AI');
    }
  }
}

module.exports = OpenAIService;
