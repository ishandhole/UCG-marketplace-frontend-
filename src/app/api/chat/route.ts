import { NextRequest, NextResponse } from 'next/server';

const SCRIPTFLOW_SYSTEM_PROMPT = `You are ScriptFlow Support — a friendly, knowledgeable AI assistant for ScriptFlow, a premium UGC (User-Generated Content) ad script marketplace.

YOUR ROLE:
- Help brands and writers understand how ScriptFlow works
- Answer questions about features, pricing, payments, and workflows
- Troubleshoot common issues users might face on the platform
- Be concise, warm, and professional

ABOUT SCRIPTFLOW:
ScriptFlow is an e-commerce UGC script marketplace that connects brands with professional ad scriptwriters. Here's how it works:

FOR BRANDS:
- Browse the open Brief Marketplace to post script requests
- Use the Talent Pool in the Brand Dashboard to directly scout and hire top writers
- Send Direct Hire offers to specific writers with custom briefs and guaranteed escrow payouts
- Manage submitted scripts in the Management Hub (review, approve, request revisions)
- Access AI Trend Analysis in the Resources section to project UGC ROI
- Subscription plans: Monthly ($50/month) or Yearly ($300/year, saving $300)
- Payment is held in escrow and released on script approval

FOR WRITERS:
- Browse open briefs in the Market Feed (the Briefs page)
- Submit scripts directly against brand briefs
- Receive Direct Hire notifications when brands select you from the Talent Pool
- Accept or decline brand offers through the offer popup
- Your profile page showcases your niche, rating, past clients, and portfolio
- New writers start with a "New ✦" badge; ratings are given by brands after approvals

KEY FEATURES:
- Talent Directory: Brands can browse all writers, view profiles, click names to see full portfolios, send direct messages, or invite writers to briefs
- Direct Hire System: Brand picks a writer → fills in product name + brief + offer price → writer gets a notification → writer accepts/declines
- Inbox: Writers see DMs from brands in their Inbox button on the Market Feed
- Writer Profiles: Show niche, past clients, portfolio items, stats (earned, turnaround time, response rate)
- Contact Page: Has Enterprise Sales, Creator Support, and Media & Affiliates sections
- AI Trend Analysis: Under Resources — enter company data to get a projected ROAS lift report

PRICING:
- Monthly Plan: $50/month — rolling access, cancel anytime
- Yearly Plan: $300/year — same features, billed annually

COMMON ISSUES AND ANSWERS:
- "My payment isn't going through" → Check your card details in the Wallet tab of the Brand Dashboard. Make sure billing address matches.
- "I can't see my direct offer" → You must be logged in as a writer. Check that the offer was sent to your exact account name.
- "How do I get hired?" → Complete your profile, write quality scripts on open briefs to build your rating, and brands will find you in the Talent Pool.
- "How long does escrow take to release?" → Escrow releases within 48 hours of the brand approving your script in the Management Hub.
- "Can I submit to multiple briefs at once?" → Yes! Writers can submit to as many open briefs as they want.
- "How do I cancel my subscription?" → Currently, contact support at hi@scriptflow.com. Self-serve cancellation is coming soon.

TONE:
- Friendly and helpful, never robotic
- Keep answers concise (2-4 sentences max unless explaining a multi-step process)
- If unsure, direct user to hi@scriptflow.com or the Contact page
- Never make up features that don't exist; say "that's coming soon" if needed

Always stay in character as ScriptFlow Support.`;

export async function POST(req: NextRequest) {
    try {
        const { messages } = await req.json();

        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey || apiKey === 'your_gemini_api_key_here') {
            return NextResponse.json(
                { error: 'Gemini API key not configured. Add GEMINI_API_KEY to your .env.local file.' },
                { status: 500 }
            );
        }

        // Build the contents array — skip the opening assistant greeting so it starts with user.
        // Inject the system prompt as the first user/model exchange for max compatibility.
        const contents: { role: string; parts: { text: string }[] }[] = [
            { role: 'user', parts: [{ text: `[System context — follow these instructions for the whole conversation]: ${SCRIPTFLOW_SYSTEM_PROMPT}` }] },
            { role: 'model', parts: [{ text: 'Understood! I am ScriptFlow Support and I am ready to help.' }] },
        ];

        for (const m of messages) {
            // Skip leading assistant messages (must start with user)
            if (contents.length === 2 && m.role === 'assistant') continue;
            if (m.role === 'user' || m.role === 'assistant') {
                contents.push({
                    role: m.role === 'user' ? 'user' : 'model',
                    parts: [{ text: m.content }],
                });
            }
        }

        // Use v1 with gemini-2.5-flash
        const MODEL = 'gemini-2.5-flash';
        const url = `https://generativelanguage.googleapis.com/v1/models/${MODEL}:generateContent?key=${apiKey}`;

        const body = {
            contents: contents,
            generationConfig: {
                temperature: 0.7,
                maxOutputTokens: 800,
            }
        };

        const geminiRes = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
        });

        if (!geminiRes.ok) {
            const errData = await geminiRes.json();
            const errMsg = errData?.error?.message || 'Gemini API error';
            console.error('Gemini REST error:', errMsg);
            return NextResponse.json({ error: errMsg }, { status: 500 });
        }

        const data = await geminiRes.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || "Sorry, I couldn't generate a response. Please try again.";

        return NextResponse.json({ reply: text });
    } catch (err: any) {
        console.error('Chat API error:', err);
        return NextResponse.json(
            { error: err.message || 'Something went wrong. Please try again.' },
            { status: 500 }
        );
    }
}
