import { useState, useRef, useEffect } from 'react';
import { Send, Loader2, MessageCircleQuestion, Sparkles } from 'lucide-react';
import { qaData, hotTags } from '../data/studyData';

export default function QnAHub() {
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState<
    { type: 'user' | 'bot'; content: string; id: string }[]
  >([]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleTagClick = (tag: string) => {
    setActiveTag(tag);
    const matched = qaData.filter((q) => q.category === tag);
    if (matched.length > 0) {
      const q = matched[0];
      setMessages((prev) => [
        ...prev,
        { type: 'user', content: `[${tag}] ${q.question}`, id: `u-${Date.now()}` },
      ]);
      setIsLoading(true);
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          { type: 'bot', content: q.answer, id: `b-${Date.now()}` },
        ]);
        setIsLoading(false);
      }, 1200);
    }
  };

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMsg = inputValue.trim();
    setMessages((prev) => [
      ...prev,
      { type: 'user', content: userMsg, id: `u-${Date.now()}` },
    ]);
    setInputValue('');
    setIsLoading(true);

    // Simulate finding an answer
    setTimeout(() => {
      const matched = qaData.find(
        (q) =>
          userMsg.includes(q.question.slice(0, 4)) ||
          q.question.includes(userMsg.slice(0, 4))
      );
      if (matched) {
        setMessages((prev) => [
          ...prev,
          { type: 'bot', content: matched.answer, id: `b-${Date.now()}` },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            type: 'bot',
            content:
              '这是一个很好的问题！建议你可以：(1) 查阅《考试分析》对应章节；(2) 在法硕论坛或考研群里讨论；(3) 咨询已上岸的学长学姐。也可以尝试点击上方的高频标签，看看是否有相似问题的解答。加油！',
            id: `b-${Date.now()}`,
          },
        ]);
      }
      setIsLoading(false);
    }, 1500);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <section id="qa-hub" className="py-20 px-6 bg-[#FDFBF8]">
      <div className="max-w-3xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-[#1A1A1A] mb-4">
            答疑馆
          </h2>
          <p className="font-serif-cn text-base text-[#5C5C5C] tracking-wider">
            法硕非法本 · 疑难解答
          </p>
        </div>

        {/* Hot Tags */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-4 h-4 text-[#FFD700]" />
            <span className="font-sans-cn text-sm text-[#5C5C5C]">高频疑问</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {hotTags.map((tag) => (
              <button
                key={tag}
                onClick={() => handleTagClick(tag)}
                className={`px-4 py-2 rounded-full font-sans-cn text-sm transition-all ${
                  activeTag === tag
                    ? 'bg-[#6A0DAD] text-white shadow-md'
                    : 'bg-white border border-[#E5E5E5] text-[#5C5C5C] hover:border-[#6A0DAD] hover:text-[#6A0DAD]'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="bg-white rounded-2xl border border-[#E5E5E5] overflow-hidden">
          {/* Messages */}
          <div className="h-[400px] overflow-y-auto p-6 space-y-4">
            {messages.length === 0 && (
              <div className="h-full flex flex-col items-center justify-center text-center">
                <MessageCircleQuestion className="w-12 h-12 text-[#E5E5E5] mb-4" />
                <p className="font-serif-cn text-base text-[#5C5C5C] mb-2">
                  有什么困惑，写下来吧
                </p>
                <p className="font-sans-cn text-sm text-[#5C5C5C] opacity-60">
                  例如："什么时候开始背诵法综？"
                </p>
              </div>
            )}
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.type === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-5 py-3 ${
                    msg.type === 'user'
                      ? 'bg-[#6A0DAD] text-white rounded-br-md'
                      : 'bg-[#F4F0EB] text-[#1A1A1A] rounded-bl-md'
                  }`}
                  style={{
                    animation: 'fadeInUp 0.4s ease forwards',
                  }}
                >
                  <p
                    className={`font-sans-cn text-sm leading-relaxed ${
                      msg.type === 'user' ? 'text-white' : 'text-[#5C5C5C]'
                    }`}
                  >
                    {msg.content}
                  </p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-[#F4F0EB] rounded-2xl rounded-bl-md px-5 py-3">
                  <Loader2 className="w-5 h-5 text-[#6A0DAD] animate-spin" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="border-t border-[#E5E5E5] p-4">
            <div className="flex items-center gap-3">
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="写下你的困惑..."
                className="flex-1 bg-[#F4F0EB] rounded-xl px-5 py-3 font-sans-cn text-sm text-[#1A1A1A] placeholder:text-[#B0B0B0] outline-none focus:ring-2 focus:ring-[#6A0DAD]/20 transition-all"
              />
              <button
                onClick={handleSend}
                disabled={!inputValue.trim() || isLoading}
                className="w-11 h-11 rounded-xl bg-[#6A0DAD] text-white flex items-center justify-center hover:bg-[#5A0B95] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
