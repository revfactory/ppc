export default function Hero() {
  return (
    <section className="pt-16">
      {/* Banner Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[#1a1f4e] via-[#2d3a7a] to-[#6366f1] min-h-[400px] md:min-h-[500px]">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="text-white z-10">
              {/* Logo */}
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/20">
                  <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <span className="text-2xl font-bold">
                  Super<span className="text-purple-300">@PPC</span>
                </span>
              </div>

              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-6">
                복잡한 개인정보
                <br />
                법률 검토, <span className="text-purple-300">AI</span>로
                <br />
                쉽고 정확하게
              </h1>

              <p className="text-lg text-blue-100 mb-8 max-w-lg">
                개인정보보호법, 정보통신망법 등 복잡한 법령을
                AI가 자동으로 분석하여 근거 기반의 정확한 검토 결과를 제공합니다.
              </p>

              <div className="flex flex-wrap gap-4">
                <button className="px-6 py-3 bg-white text-reliable-blue rounded-lg font-semibold hover:bg-opacity-90 transition-colors shadow-lg">
                  무료로 시작하기
                </button>
                <button className="px-6 py-3 bg-white/10 backdrop-blur-sm text-white border border-white/30 rounded-lg font-semibold hover:bg-white/20 transition-colors">
                  서비스 소개
                </button>
              </div>
            </div>

            {/* Illustration */}
            <div className="relative hidden lg:block">
              <div className="relative z-10">
                {/* Desktop Screen */}
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 shadow-2xl">
                  <div className="flex gap-2 mb-3">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  </div>
                  <div className="bg-white/90 rounded-lg p-4 space-y-3">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-8 h-8 bg-reliable-blue rounded-lg flex items-center justify-center">
                        <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                      </div>
                      <span className="font-semibold text-text-black text-sm">Super@PPC</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-2 bg-gray-200 rounded w-1/2"></div>
                    <div className="h-2 bg-gray-200 rounded w-2/3"></div>
                    <div className="mt-4 p-3 bg-user-bubble rounded-lg">
                      <div className="h-2 bg-reliable-blue/30 rounded w-full mb-2"></div>
                      <div className="h-2 bg-reliable-blue/30 rounded w-4/5"></div>
                    </div>
                  </div>
                </div>

                {/* Mobile Phone */}
                <div className="absolute -bottom-8 -right-8 w-32 bg-white/10 backdrop-blur-md rounded-xl p-2 border border-white/20 shadow-xl">
                  <div className="bg-white/90 rounded-lg p-2 space-y-2">
                    <div className="flex items-center gap-1.5">
                      <div className="w-4 h-4 bg-ai-violet rounded flex items-center justify-center">
                        <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                        </svg>
                      </div>
                      <span className="text-[8px] font-medium text-text-black">AI 답변</span>
                    </div>
                    <div className="h-1 bg-gray-200 rounded w-full"></div>
                    <div className="h-1 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-1 bg-gray-200 rounded w-1/2"></div>
                  </div>
                </div>

                {/* Shield Document */}
                <div className="absolute -top-4 -right-4 w-24 h-28 bg-gradient-to-br from-white/20 to-white/10 backdrop-blur-md rounded-xl border border-white/30 flex flex-col items-center justify-center shadow-xl">
                  <svg className="w-10 h-10 text-white mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  <div className="text-[8px] text-white/80 text-center px-2">근거 기반의 정확한 검토</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 60L60 55C120 50 240 40 360 35C480 30 600 30 720 32.5C840 35 960 40 1080 42.5C1200 45 1320 45 1380 45L1440 45V60H1380C1320 60 1200 60 1080 60C960 60 840 60 720 60C600 60 480 60 360 60C240 60 120 60 60 60H0Z" fill="white"/>
          </svg>
        </div>
      </div>

      {/* Hero Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-text-black mb-6">
            왜 <span className="text-ai-violet">Super@PPC</span>인가요?
          </h2>
          <p className="text-lg text-text-gray max-w-2xl mx-auto mb-8">
            복잡한 법률 검토를 AI가 대신합니다.
            빠르고 정확한 분석으로 업무 효율을 높이세요.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-8">
          <div className="text-center p-6 bg-bg-light rounded-xl">
            <div className="text-3xl md:text-4xl font-bold text-reliable-blue">500+</div>
            <div className="text-text-gray mt-2">기업 고객</div>
          </div>
          <div className="text-center p-6 bg-bg-light rounded-xl">
            <div className="text-3xl md:text-4xl font-bold text-reliable-blue">10,000+</div>
            <div className="text-text-gray mt-2">법률 문서 분석</div>
          </div>
          <div className="text-center p-6 bg-bg-light rounded-xl">
            <div className="text-3xl md:text-4xl font-bold text-reliable-blue">98%</div>
            <div className="text-text-gray mt-2">정확도</div>
          </div>
          <div className="text-center p-6 bg-bg-light rounded-xl">
            <div className="text-3xl md:text-4xl font-bold text-reliable-blue">24/7</div>
            <div className="text-text-gray mt-2">실시간 지원</div>
          </div>
        </div>
      </div>
    </section>
  );
}
