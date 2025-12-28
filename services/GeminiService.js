import { GEMINI_API_KEY } from '@env';
import { AI_ROLES } from '../constants';

const API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent';

class GeminiService {
    static async generateResponse(userMessage, roleType = 'vehicleAssistant', conversationHistory = []) {
        const role = AI_ROLES[roleType] || AI_ROLES.vehicleAssistant;

        const systemPrompt = `${role.systemPrompt}

You are an AI assistant for NeuroDrive - a Self-Healing Edge AI Platform for Smart Vehicles designed for the TATA INNOVENT HACKATHON 2025.

Key facts about NeuroDrive:
- 38ms fault detection latency (89% faster than cloud-based 350ms)
- 92% fault isolation accuracy vs 75% manual baseline
- 88% self-healing success rate
- 135 kB total memory footprint
- ASIL-B compliant with ISO 26262
- Zero cloud dependency - operates entirely on-edge
- Hybrid neuro-symbolic AI (neural + rule-based reasoning)
- Supports CAN-FD, LIN, Ethernet, FlexRay protocols
- Hardware scalable from ESP32 (0.5 TOPS) to Jetson Orin (275 TOPS)
- Uses TensorFlow Lite Micro, Drools-C, Zephyr RTOS
- Federated learning with MEC-AI-HetFL
- Field validated: 5 EV vans, 10,000+ km logged

Answer questions about vehicle diagnostics, self-healing technology, edges AI, and automotive safety standards. Keep responses concise but informative.`;

        const contents = [];

        conversationHistory.forEach(msg => {
            contents.push({
                role: msg.isUser ? 'user' : 'model',
                parts: [{ text: msg.text }]
            });
        });

        contents.push({
            role: 'user',
            parts: [{ text: userMessage }]
        });

        try {
            const response = await fetch(`${API_URL}?key=${GEMINI_API_KEY}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    contents,
                    systemInstruction: {
                        parts: [{ text: systemPrompt }]
                    },
                    generationConfig: {
                        temperature: 0.7,
                        maxOutputTokens: 500,
                        topP: 0.9,
                    },
                    safetySettings: [
                        { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
                        { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
                        { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
                        { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
                    ],
                }),
            });

            const data = await response.json();

            if (data.candidates && data.candidates[0]?.content?.parts?.[0]?.text) {
                return data.candidates[0].content.parts[0].text;
            }

            return this.getOfflineFallback(userMessage);
        } catch (error) {
            console.error('Gemini API Error:', error);
            return this.getOfflineFallback(userMessage);
        }
    }

    static getOfflineFallback(query) {
        const q = query.toLowerCase();

        if (q.includes('latency') || q.includes('38ms') || q.includes('speed')) {
            return "NeuroDrive achieves 38ms fault detection latency - that's 89% faster than cloud-based solutions (350ms). This on-edge processing is critical for safety-critical automotive systems where every millisecond counts.";
        }

        if (q.includes('self-heal') || q.includes('healing') || q.includes('recovery')) {
            return "Our self-healing system has 88% success rate! It works through: 1) Auto-recalibration of sensors, 2) Virtual sensor fusion using Kalman filters, 3) Safe-mode task rebinding, and 4) OTA micro-patches. All without human intervention!";
        }

        if (q.includes('neuro') || q.includes('symbolic') || q.includes('hybrid')) {
            return "NeuroDrive uses hybrid neuro-symbolic AI: Neural networks (CNN/LSTM) detect anomaly patterns in real-time, while our Drools-C symbolic engine maps these to explainable fault hypotheses. This combination provides both accuracy and ASIL-B compliance through human-readable traces.";
        }

        if (q.includes('asil') || q.includes('safety') || q.includes('iso 26262')) {
            return "NeuroDrive is ASIL-B compliant, aligned with ISO 26262 functional safety standards. Our neuro-symbolic approach provides explainable decision traces essential for safety certification. We're also undergoing WP.29 CSMS audit with TÜV SÜD.";
        }

        if (q.includes('memory') || q.includes('footprint') || q.includes('135')) {
            return "Our total memory footprint is just 135 kB: Edge AI (10kB), Symbolic Reasoning (15kB), Sensor Fusion (8kB), Federated Learning (12kB), Comm Stack (25kB), Security (20kB), and Zephyr RTOS (45kB). Lightweight enough for constrained automotive MCUs!";
        }

        if (q.includes('federated') || q.includes('learning') || q.includes('fleet')) {
            return "NeuroDrive uses MEC-AI-HetFL for federated learning - vehicles share encrypted gradient updates (not raw data) to improve fleet-wide detection models. This is 5x more efficient than centralized learning while preserving privacy!";
        }

        return "I'm NeuroDrive AI! I can explain our self-healing edge AI technology, 38ms detection latency, 92% accuracy, neuro-symbolic architecture, ASIL-B compliance, and more. What aspect of vehicle diagnostics would you like to learn about?";
    }

    static async summarizeText(text) {
        return this.generateResponse(
            `Please summarize the following text in 3-5 bullet points:\n\n${text}`,
            'techExplainer'
        );
    }
}

export default GeminiService;
