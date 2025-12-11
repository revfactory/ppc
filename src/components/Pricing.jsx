export default function Pricing() {
  const plans = [
    {
      name: 'Free',
      price: '0',
      description: '개인 사용자 및 소규모 프로젝트',
      features: [
        '월 10회 문서 분석',
        'AI 채팅 상담 (일 5회)',
        '기본 법령 검색',
        '이메일 지원',
      ],
      cta: '무료 시작',
      highlighted: false,
    },
    {
      name: 'Professional',
      price: '99,000',
      description: '중소기업 및 전문가',
      features: [
        '월 100회 문서 분석',
        'AI 채팅 상담 (무제한)',
        '심층 법령 분석',
        '보고서 내보내기',
        '우선 고객 지원',
        'API 접근',
      ],
      cta: '시작하기',
      highlighted: true,
    },
    {
      name: 'Enterprise',
      price: '문의',
      description: '대기업 및 법무법인',
      features: [
        '무제한 문서 분석',
        'AI 채팅 상담 (무제한)',
        '맞춤형 법령 데이터베이스',
        '전용 계정 관리자',
        'SLA 보장',
        '온프레미스 배포 옵션',
        '직원 교육 지원',
      ],
      cta: '문의하기',
      highlighted: false,
    },
  ];

  return (
    <section id="pricing" className="py-20 bg-bg-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-text-black mb-4">
            요금제
          </h2>
          <p className="text-lg text-text-gray max-w-2xl mx-auto">
            비즈니스 규모에 맞는 요금제를 선택하세요.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl p-8 ${
                plan.highlighted
                  ? 'ring-2 ring-reliable-blue shadow-xl scale-105'
                  : 'shadow-sm'
              }`}
            >
              {plan.highlighted && (
                <div className="bg-reliable-blue text-white text-sm font-medium px-3 py-1 rounded-full inline-block mb-4">
                  인기
                </div>
              )}
              <h3 className="text-2xl font-bold text-text-black">{plan.name}</h3>
              <p className="text-text-gray mt-2">{plan.description}</p>
              <div className="mt-6">
                <span className="text-4xl font-bold text-text-black">
                  {plan.price === '문의' ? '' : '₩'}
                  {plan.price}
                </span>
                {plan.price !== '문의' && (
                  <span className="text-text-gray">/월</span>
                )}
              </div>
              <ul className="mt-8 space-y-4">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <svg
                      className="w-5 h-5 text-success flex-shrink-0 mt-0.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-text-gray">{feature}</span>
                  </li>
                ))}
              </ul>
              <button
                className={`w-full mt-8 py-3 rounded-lg font-semibold transition-colors ${
                  plan.highlighted
                    ? 'bg-reliable-blue text-white hover:bg-opacity-90'
                    : 'border-2 border-reliable-blue text-reliable-blue hover:bg-reliable-blue hover:text-white'
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
