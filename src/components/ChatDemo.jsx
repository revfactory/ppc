import { useState, useEffect } from 'react';

export default function ChatDemo() {
  const [messages, setMessages] = useState([
    {
      type: 'user',
      content: '개인정보처리방침에 제3자 제공 조항을 넣어야 하나요?',
    },
  ]);
  const [isTyping, setIsTyping] = useState(true);
  const [typingText, setTypingText] = useState('관련 법령 검색 중...');

  useEffect(() => {
    if (isTyping) {
      const steps = [
        '관련 법령 검색 중...',
        '내부 정책 대조 중...',
        '답변 생성 중...',
      ];
      let currentStep = 0;

      const interval = setInterval(() => {
        currentStep = (currentStep + 1) % steps.length;
        setTypingText(steps[currentStep]);
      }, 1500);

      const timeout = setTimeout(() => {
        setIsTyping(false);
        setMessages((prev) => [
          ...prev,
          {
            type: 'ai',
            content: `네, 제3자 제공이 이루어지는 경우 반드시 포함해야 합니다.

**개인정보 보호법 제17조**에 따르면, 개인정보처리자는 정보주체의 동의를 받은 경우에 개인정보를 제3자에게 제공할 수 있으며, 다음 사항을 정보주체에게 알려야 합니다:

1. 개인정보를 제공받는 자
2. 개인정보를 제공받는 자의 개인정보 이용 목적
3. 제공하는 개인정보의 항목
4. 개인정보를 제공받는 자의 개인정보 보유 및 이용 기간
5. 동의를 거부할 권리가 있다는 사실 및 동의 거부에 따른 불이익이 있는 경우에는 그 불이익의 내용`,
            citations: [
              { type: '법령', text: '개인정보 보호법 제17조' },
              { type: '가이드', text: '개인정보 처리방침 작성 가이드 34p' },
            ],
          },
        ]);
        clearInterval(interval);
      }, 4500);

      return () => {
        clearInterval(interval);
        clearTimeout(timeout);
      };
    }
  }, [isTyping]);

  const resetDemo = () => {
    setMessages([
      {
        type: 'user',
        content: '개인정보처리방침에 제3자 제공 조항을 넣어야 하나요?',
      },
    ]);
    setIsTyping(true);
    setTypingText('관련 법령 검색 중...');
  };

  return (
    <section id="demo" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-text-black mb-4">
            서비스 체험
          </h2>
          <p className="text-lg text-text-gray max-w-2xl mx-auto">
            AI가 법률 전문가처럼 질문에 답변하는 모습을 확인해보세요.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Chat Container */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
            {/* Chat Header */}
            <div className="bg-reliable-blue px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-ai-violet" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                </div>
                <div>
                  <div className="text-white font-semibold">Super@PPC AI 어시스턴트</div>
                  <div className="text-blue-200 text-sm">개인정보 법률 전문 AI</div>
                </div>
              </div>
              <button
                onClick={resetDemo}
                className="text-white hover:bg-white hover:bg-opacity-20 p-2 rounded-lg transition-colors"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </button>
            </div>

            {/* Chat Messages */}
            <div className="p-6 bg-bg-light min-h-[400px] space-y-4">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {message.type === 'user' ? (
                    <div className="bg-user-bubble rounded-2xl rounded-br-md px-4 py-3 max-w-[80%]">
                      <p className="text-text-black">{message.content}</p>
                    </div>
                  ) : (
                    <div className="bg-white rounded-2xl rounded-bl-md px-4 py-3 max-w-[80%] shadow-sm">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-6 h-6 bg-ai-violet rounded-full flex items-center justify-center">
                          <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                          </svg>
                        </div>
                        <span className="text-sm font-medium text-ai-violet">Super@PPC</span>
                      </div>
                      <div className="text-text-black whitespace-pre-wrap">{message.content}</div>
                      {message.citations && (
                        <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t border-gray-100">
                          {message.citations.map((citation, idx) => (
                            <span
                              key={idx}
                              className="inline-flex items-center px-3 py-1 rounded-full bg-citation-bg text-reliable-blue text-sm font-medium cursor-pointer hover:bg-reliable-blue hover:text-white transition-colors"
                            >
                              [{citation.type}] {citation.text}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white rounded-2xl rounded-bl-md px-4 py-3 shadow-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-ai-violet rounded-full flex items-center justify-center animate-pulse">
                        <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                        </svg>
                      </div>
                      <span className="text-sm text-text-gray animate-pulse">{typingText}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Chat Input */}
            <div className="p-4 bg-white border-t border-gray-200">
              <div className="flex items-center gap-3">
                <input
                  type="text"
                  placeholder="개인정보 법률에 대해 질문해보세요..."
                  className="flex-1 px-4 py-3 bg-bg-light rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-reliable-blue focus:border-transparent"
                  disabled
                />
                <button className="p-3 bg-reliable-blue text-white rounded-lg hover:bg-opacity-90 transition-colors">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Suggested Questions */}
          <div className="mt-6">
            <p className="text-sm text-text-gray mb-3 text-center">추천 질문</p>
            <div className="flex flex-wrap justify-center gap-2">
              {[
                'GDPR과 국내법 차이점은?',
                '개인정보 보유기간 기준은?',
                '동의 철회 절차 필수 사항은?',
              ].map((question, idx) => (
                <button
                  key={idx}
                  className="px-4 py-2 bg-white border border-ai-violet text-ai-violet rounded-full text-sm hover:bg-ai-violet hover:text-white transition-colors"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
