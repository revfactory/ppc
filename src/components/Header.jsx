import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-reliable-blue to-ai-violet rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <span className="text-xl font-bold">
              <span className="text-reliable-blue">Super</span>
              <span className="text-ai-violet">@PPC</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-text-gray hover:text-reliable-blue transition-colors">
              주요 기능
            </a>
            <a href="#demo" className="text-text-gray hover:text-reliable-blue transition-colors">
              서비스 체험
            </a>
            <a href="#pricing" className="text-text-gray hover:text-reliable-blue transition-colors">
              요금제
            </a>
            <a href="#contact" className="text-text-gray hover:text-reliable-blue transition-colors">
              문의하기
            </a>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <button className="px-4 py-2 text-reliable-blue border border-reliable-blue rounded-lg hover:bg-reliable-blue hover:text-white transition-colors">
              로그인
            </button>
            <button className="px-4 py-2 bg-reliable-blue text-white rounded-lg hover:bg-opacity-90 transition-colors">
              무료 체험
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-text-gray"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <nav className="flex flex-col gap-4">
              <a href="#features" className="text-text-gray hover:text-reliable-blue transition-colors">
                주요 기능
              </a>
              <a href="#demo" className="text-text-gray hover:text-reliable-blue transition-colors">
                서비스 체험
              </a>
              <a href="#pricing" className="text-text-gray hover:text-reliable-blue transition-colors">
                요금제
              </a>
              <a href="#contact" className="text-text-gray hover:text-reliable-blue transition-colors">
                문의하기
              </a>
              <div className="flex gap-2 pt-4">
                <button className="flex-1 px-4 py-2 text-reliable-blue border border-reliable-blue rounded-lg">
                  로그인
                </button>
                <button className="flex-1 px-4 py-2 bg-reliable-blue text-white rounded-lg">
                  무료 체험
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
