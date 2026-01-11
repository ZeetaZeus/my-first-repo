const Anthropic = require('@anthropic-ai/sdk');

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

class AIService {
  async analyzeUserProfile(biography, lifeEvents, decisionHistory) {
    const prompt = `Analyze this person's life history and extract their decision-making patterns, values, and preferences.

Biography:
${biography}

Life Events:
${JSON.stringify(lifeEvents, null, 2)}

Past Decisions:
${JSON.stringify(decisionHistory, null, 2)}

Please provide:
1. Key decision-making patterns
2. Core values and priorities
3. Risk tolerance
4. Common decision factors
5. Historical outcome patterns

Format your response as a structured JSON object.`;

    try {
      const message = await anthropic.messages.create({
        model: 'claude-sonnet-4-5-20250929',
        max_tokens: 4096,
        messages: [{
          role: 'user',
          content: prompt
        }]
      });

      return message.content[0].text;
    } catch (error) {
      console.error('AI Analysis Error:', error);
      throw error;
    }
  }

  async predictWhatIf(userProfile, pastDecision, alternativeChoice) {
    const prompt = `Based on this person's profile and patterns, predict what their life would be like if they had made a different choice.

User Profile & Patterns:
${JSON.stringify(userProfile, null, 2)}

The Decision Point:
${pastDecision.description}
Time: ${pastDecision.timeframe}

What they chose: ${pastDecision.actualChoice}
Alternative choice to explore: ${alternativeChoice}

Current reality (what actually happened):
${pastDecision.actualOutcome}

Please provide a detailed prediction of what would have likely happened if they chose the alternative, including:
1. Immediate consequences (0-6 months)
2. Medium-term impact (6 months - 2 years)
3. Long-term outcomes (2+ years)
4. Key differences from actual reality
5. Confidence level in this prediction (based on available data)
6. Key assumptions made

Be honest and realistic based on the person's patterns, not overly optimistic or pessimistic.`;

    try {
      const message = await anthropic.messages.create({
        model: 'claude-sonnet-4-5-20250929',
        max_tokens: 8192,
        messages: [{
          role: 'user',
          content: prompt
        }]
      });

      return message.content[0].text;
    } catch (error) {
      console.error('What-If Prediction Error:', error);
      throw error;
    }
  }

  async predictFutureDecision(userProfile, currentDecision, options) {
    const prompt = `Based on this person's life patterns and decision-making style, help them make a better decision by predicting the likely outcomes of each option.

User Profile & Patterns:
${JSON.stringify(userProfile, null, 2)}

Current Decision:
${currentDecision.description}
Context: ${currentDecision.context}
Timeframe: ${currentDecision.timeframe}

Options to consider:
${options.map((opt, idx) => `${idx + 1}. ${opt}`).join('\n')}

For each option, please provide:
1. Predicted outcome (realistic scenario)
2. Alignment with user's values and patterns
3. Potential risks and challenges
4. Potential benefits and opportunities
5. Recommended considerations
6. Confidence level in prediction

Then provide an overall recommendation with reasoning.`;

    try {
      const message = await anthropic.messages.create({
        model: 'claude-sonnet-4-5-20250929',
        max_tokens: 8192,
        messages: [{
          role: 'user',
          content: prompt
        }]
      });

      return message.content[0].text;
    } catch (error) {
      console.error('Future Decision Prediction Error:', error);
      throw error;
    }
  }

  async integrateExternalLLM(externalContext, userQuestion) {
    const prompt = `An external LLM has provided this context about the user:

${externalContext}

The user is asking: ${userQuestion}

Please integrate this external knowledge with our decision-making framework to provide helpful guidance.`;

    try {
      const message = await anthropic.messages.create({
        model: 'claude-sonnet-4-5-20250929',
        max_tokens: 4096,
        messages: [{
          role: 'user',
          content: prompt
        }]
      });

      return message.content[0].text;
    } catch (error) {
      console.error('External LLM Integration Error:', error);
      throw error;
    }
  }
}

module.exports = new AIService();
