import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { ScrollArea } from './ui/scroll-area';
import { X, Send, Bot, User } from 'lucide-react';

interface AIAssistantProps {
  onClose: () => void;
}

interface Message {
  id: number;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

const AIAssistant: React.FC<AIAssistantProps> = ({ onClose }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: 'assistant',
      content: "Hi there! 👋 I'm your RegWise compliance assistant. I can help you with:\n\n• Finding regulations for specific countries\n• Explaining compliance requirements\n• Generating reports\n• Answering KYC and AML questions\n\nWhat would you like to know?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: messages.length + 1,
      role: 'user',
      content: input,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages([...messages, userMessage]);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: messages.length + 2,
        role: 'assistant',
        content: generateAIResponse(input),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, aiResponse]);
    }, 800);

    setInput('');
  };

  const generateAIResponse = (query: string): string => {
    const lowerQuery = query.toLowerCase();
    
    if (lowerQuery.includes('gdpr') || lowerQuery.includes('europe')) {
      return "Here's what you need to know about GDPR:\n\nThe EU's General Data Protection Regulation requires:\n\n• Getting clear consent before processing data\n• Giving users the right to delete their data\n• Reporting data breaches within 72 hours\n• Conducting privacy impact assessments\n\nWould you like me to create a GDPR compliance checklist for you?";
    }
    
    if (lowerQuery.includes('india') || lowerQuery.includes('kyc')) {
      return "For KYC compliance in India, you'll need:\n\n• Aadhaar-based verification (eKYC)\n• PAN card validation\n• Video KYC following RBI guidelines\n• Address proof verification\n• Regular KYC updates\n\nThe new Digital Personal Data Protection Act also requires explicit user consent. Want help setting up an India-compliant workflow?";
    }
    
    if (lowerQuery.includes('aml') || lowerQuery.includes('money laundering')) {
      return "Let me break down AML compliance for you:\n\n• Know your customer (due diligence)\n• Monitor transactions for suspicious activity\n• File suspicious activity reports when needed\n• Screen against sanctions lists (OFAC, UN, EU)\n• Keep records for at least 5 years\n• Train your team regularly\n\nI can help you set up automated AML monitoring alerts if you'd like.";
    }
    
    if (lowerQuery.includes('report') || lowerQuery.includes('audit')) {
      return "I can generate several types of reports:\n\n• Quarterly compliance audits\n• Data privacy impact assessments\n• AML transaction monitoring reports\n• KYC verification summaries\n• Regulatory change impact analysis\n\nWhich type would be most helpful for you right now?";
    }

    return "I'd be happy to help with that. Could you give me a bit more detail about what you need? For example:\n\n• Which country or region?\n• What type of compliance (KYC, AML, Privacy, Payments)?\n• Are you looking for regulations, guidance, or reports?\n\nThe more specific you are, the better I can assist you!";
  };

  const quickActions = [
    "Tell me about GDPR",
    "How does India KYC work?",
    "Generate a compliance report",
    "What are AML best practices?"
  ];

  return (
    <div className="flex flex-col h-full bg-white dark:bg-slate-900">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-blue-600 flex items-center justify-center">
            <Bot className="h-5 w-5 text-white" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">RegWise Assistant</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">Always here to help</p>
          </div>
        </div>
        <Button variant="ghost" size="sm" onClick={onClose} className="rounded-lg">
          <X className="h-4 w-4" />
        </Button>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 ${message.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
            >
              <div className={`flex-shrink-0 h-8 w-8 rounded-full flex items-center justify-center ${
                message.role === 'user'
                  ? 'bg-blue-600'
                  : 'bg-slate-100 dark:bg-slate-800'
              }`}>
                {message.role === 'user' ? (
                  <User className="h-4 w-4 text-white" />
                ) : (
                  <Bot className="h-4 w-4 text-slate-600 dark:text-slate-400" />
                )}
              </div>
              <div className={`flex-1 ${message.role === 'user' ? 'items-end' : 'items-start'} flex flex-col`}>
                <div className={`rounded-2xl px-4 py-2.5 max-w-[85%] ${
                  message.role === 'user'
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white'
                }`}>
                  <p className="text-sm whitespace-pre-line leading-relaxed">{message.content}</p>
                </div>
                <span className="text-xs text-slate-500 mt-1 px-1">{message.timestamp}</span>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>

      {/* Quick Actions */}
      {messages.length === 1 && (
        <div className="p-4 border-t">
          <p className="text-xs text-slate-600 dark:text-slate-400 mb-2">Try asking:</p>
          <div className="flex flex-wrap gap-2">
            {quickActions.map((action, idx) => (
              <Button
                key={idx}
                variant="outline"
                size="sm"
                className="text-xs rounded-full hover:bg-blue-50 dark:hover:bg-blue-950/30 hover:border-blue-300"
                onClick={() => setInput(action)}
              >
                {action}
              </Button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="p-4 border-t">
        <div className="flex gap-2">
          <Input
            placeholder="Ask me anything about compliance..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            className="flex-1 rounded-lg"
          />
          <Button onClick={handleSend} className="bg-blue-600 hover:bg-blue-700 rounded-lg">
            <Send className="h-4 w-4" />
          </Button>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
          I'm here to make compliance easier for you
        </p>
      </div>
    </div>
  );
};

export default AIAssistant;
