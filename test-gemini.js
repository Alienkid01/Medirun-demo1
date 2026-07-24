// Quick test script to verify Gemini API is working
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

async function testGemini() {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    
    if (!apiKey) {
      console.error('❌ GEMINI_API_KEY not found in environment variables');
      console.log('Please make sure .env file exists with GEMINI_API_KEY=your_key');
      process.exit(1);
    }

    console.log('✅ API Key found:', apiKey.substring(0, 10) + '...');
    console.log('🔄 Initializing Gemini client...');
    
    const ai = new GoogleGenAI({ apiKey });
    
    console.log('🔄 Testing simple query...');
    
    const interaction = await ai.interactions.create({
      model: 'gemini-2.0-flash-exp',
      input: 'Say "Hello from MediRun!" in one sentence.',
    });

    const answer = interaction.output_text?.trim();
    
    console.log('✅ Gemini API Response:', answer);
    console.log('\n✅ SUCCESS! Gemini API is working correctly.');
    console.log('\nYou can now deploy to Vercel with confidence!');
    
  } catch (error) {
    console.error('❌ Error testing Gemini API:');
    console.error(error.message || error);
    
    if (error.message?.includes('API key') || error.message?.includes('apiKey')) {
      console.log('\n💡 Tip: Check if your API key is correct and has proper permissions');
    }
    
    process.exit(1);
  }
}

testGemini();
