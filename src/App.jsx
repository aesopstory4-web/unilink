import React, { useState } from 'react';
import { 
  Menu, X, ArrowRight, Activity, Anchor, Droplets, 
  Wind, Zap, Shield, Globe, MessageSquare, ExternalLink,
  CheckCircle2, FileText, Paperclip, Phone, Mail, MapPin,
  Ship, Settings, Download, Clock, ChevronRight, ShieldCheck
} from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('main'); 
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(null);

  const handleNavClick = (tabId) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col md:flex-row overflow-x-hidden selection:bg-emerald-200">
      
      {/* 1. 좌측 사이드바 (Navigation) */}
      <aside className={`fixed md:sticky top-0 h-screen w-full md:w-72 lg:w-80 bg-slate-900 text-white z-50 flex flex-col justify-between p-8 transition-transform duration-300 ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        <div>
          <div className="flex items-center justify-between md:block mb-12">
            <h1 className="text-3xl font-black tracking-tighter leading-none cursor-pointer group" onClick={() => handleNavClick('main')}>
              UNI<span className="text-emerald-400 group-hover:text-white transition-colors">LINK</span><br/>
              <span className="text-[10px] font-bold tracking-[0.4em] text-slate-500 opacity-80 group-hover:text-emerald-400 transition-colors">KOREA</span>
            </h1>
            <button onClick={() => setMobileMenuOpen(false)} className="md:hidden text-slate-400 hover:text-white">
              <X size={24}/>
            </button>
          </div>

          <nav className="space-y-6">
            {[
              { id: 'main', label: '01 Main', sub: 'Welcome' },
              { id: 'dna', label: '02 Our DNA', sub: 'CEO Message' }, // ID 확실히 매칭
              { id: 'tech', label: '03 Core Tech', sub: 'Products' },
              { id: 'capabilities', label: '04 Capabilities', sub: 'Solutions' },
              { id: 'partner', label: '05 Partner', sub: 'Contact' }
            ].map((item) => (
              <div 
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`cursor-pointer group`}
              >
                <div className={`text-sm font-bold tracking-widest uppercase transition-all duration-300 flex items-center gap-3 ${activeTab === item.id ? 'text-emerald-400 pl-2' : 'text-slate-500 hover:text-white'}`}>
                  <span className={`h-[2px] bg-emerald-400 transition-all ${activeTab === item.id ? 'w-6' : 'w-0 group-hover:w-4'}`}></span>
                  {item.label}
                </div>
                {activeTab === item.id && <p className="text-[10px] text-slate-600 pl-11 mt-1 font-medium animate-in fade-in">{item.sub}</p>}
              </div>
            ))}
          </nav>
        </div>

        <div className="hidden md:block">
          <div className="flex items-center gap-3 mb-4 opacity-70">
             <Globe size={16} className="text-emerald-500"/>
             <span className="text-xs font-bold text-slate-400">KR / ENG</span>
          </div>
          <p className="text-[10px] text-slate-600 font-bold uppercase tracking-widest mb-1">Busan HQ</p>
          <p className="text-xs text-slate-400 font-medium">+82 51 516 8666</p>
          <p className="text-[10px] text-slate-700 mt-6 font-bold">© 2025 UNILINK.</p>
        </div>
      </aside>

      {/* 모바일 메뉴 버튼 */}
      <button onClick={() => setMobileMenuOpen(true)} className="md:hidden fixed top-6 right-6 z-40 bg-slate-900 text-white p-3 rounded-full shadow-lg">
        <Menu size={20} />
      </button>

      {/* 2. 메인 콘텐츠 영역 */}
      <main className="flex-1 relative bg-white">
        
        {/* [TAB 01: MAIN] */}
        {activeTab === 'main' && (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
            <section className="h-screen relative flex items-center px-6 md:px-16 lg:px-24 bg-slate-50 overflow-hidden">
               <div className="absolute top-0 right-0 w-3/4 h-full bg-slate-200 skew-x-12 translate-x-48 z-0"></div>
               <div className="absolute bottom-0 right-0 w-1/3 h-2/3 bg-emerald-500/5 skew-x-12 translate-x-20 z-0"></div>
               
               <div className="relative z-10 max-w-5xl">
                 <div className="flex items-center gap-3 mb-8">
                   <span className="px-3 py-1 bg-slate-900 text-white text-[10px] font-bold tracking-widest uppercase rounded-sm">Since 2000</span>
                   <span className="text-xs font-black tracking-[0.2em] uppercase text-slate-900">Total Maritime Solution</span>
                 </div>
                 <h2 className="text-5xl md:text-7xl lg:text-8xl font-black text-slate-900 mb-8 leading-[0.9] tracking-tighter">
                   ENGINEERING <br/>
                   <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-400">THE UNCHARTED.</span>
                 </h2>
                 <p className="text-lg md:text-xl text-slate-500 font-medium max-w-xl leading-relaxed mb-12 border-l-4 border-emerald-500 pl-6">
                   검증된 소방 안전 시스템과 선박 엔지니어링.<br/>
                   유니링크가 바다 위의 안전 기준을 새롭게 정의합니다.
                 </p>
                 <div className="flex flex-wrap gap-6">
                   <button onClick={() => handleNavClick('tech')} className="bg-slate-900 text-white px-8 py-4 md:px-10 md:py-5 font-bold text-xs uppercase tracking-widest hover:bg-emerald-600 transition-colors flex items-center gap-3 shadow-xl shadow-slate-900/10">
                     Our Technology <ArrowRight size={16}/>
                   </button>
                   <button onClick={() => handleNavClick('partner')} className="group border-2 border-slate-900 text-slate-900 px-8 py-4 md:px-10 md:py-5 font-bold text-xs uppercase tracking-widest hover:bg-slate-900 hover:text-white transition-colors flex items-center gap-3">
                     Contact Us <MessageSquare size={16} className="group-hover:text-emerald-400 transition-colors"/>
                   </button>
                 </div>
               </div>
            </section>
          </div>
        )}

        {/* [TAB 02: OUR DNA] - 단순화하여 오류 해결함 */}
        {activeTab === 'dna' && (
          <div className="min-h-screen px-6 md:px-16 lg:px-24 py-24 animate-in fade-in slide-in-from-bottom-8 duration-700 bg-white">
            <span className="text-emerald-600 font-black text-xs tracking-widest uppercase mb-4 block">02 / Identity</span>
            <h3 className="text-4xl md:text-6xl font-black text-slate-900 mb-16 leading-none tracking-tighter">TRUST BUILT<br/>ON QUALITY.</h3>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {/* 왼쪽: 메시지 */}
              <div className="space-y-8">
                <h4 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                   <ShieldCheck className="text-emerald-500" size={28}/> CEO Message
                </h4>
                <div className="text-lg leading-relaxed text-slate-600 font-light space-y-6">
                  <p>
                    <strong className="text-slate-900 font-bold">"고객 가치 창출을 통한 이익 공유"</strong><br/>
                    이것이 유니링크 코리아가 지향하는 미래입니다.
                  </p>
                  <p>
                    저희는 설립 이래, 숙련된 엔지니어링 팀을 바탕으로 소방 시스템(Fire-fighting), 선박 기자재(Marine items), 그리고 엔지니어링 서비스 분야에서 
                    독보적인 토탈 솔루션을 제공해왔습니다.
                  </p>
                  <div className="bg-slate-50 p-6 border-l-4 border-emerald-500 italic text-slate-700">
                    "급변하는 시장 환경 속에서도 고객의 니즈를 충족시키기 위해 끊임없이 혁신하겠습니다."
                  </div>
                </div>
                <div className="pt-4 border-t border-slate-100">
                  <p className="font-bold text-slate-900 uppercase tracking-widest">M.J. Bae</p>
                  <p className="text-xs text-slate-400 uppercase tracking-widest mt-1">Chief Executive Officer</p>
                </div>
              </div>

              {/* 오른쪽: 이미지 (단순화) */}
              <div className="h-[400px] md:h-[600px] bg-slate-200 w-full relative">
                 <img 
                   src="https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&q=80" 
                   className="w-full h-full object-cover grayscale" 
                   alt="CEO Vision"
                 />
                 <div className="absolute bottom-0 left-0 bg-slate-900 text-white p-6">
                    <p className="text-sm font-bold tracking-widest">GLOBAL NO.1 PARTNER</p>
                 </div>
              </div>
            </div>
          </div>
        )}

        {/* [TAB 03: CORE TECH] */}
        {activeTab === 'tech' && (
          <div className="min-h-screen bg-slate-50 px-6 md:px-16 lg:px-24 py-24 animate-in fade-in slide-in-from-bottom-8 duration-700 relative">
            <span className="text-emerald-600 font-black text-xs tracking-widest uppercase mb-4 block">03 / Core Tech</span>
            <h3 className="text-4xl md:text-6xl font-black text-slate-900 mb-20 leading-none tracking-tighter">ENGINEERED<br/>FOR EXTREMES</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { id: "01", title: "Survival Tech", sub: "Life Saving System", icon: <Shield size={32}/>, 
                  details: ["Life Boats & Jackets", "Rescue Systems", "Safety Apparel", "Emergency Kits"] },
                { id: "02", title: "Fluid Control", sub: "Marine Valves & Fittings", icon: <Droplets size={32}/>,
                  details: ["Butterfly Valves", "Globe Valves", "High Pressure Hoses", "Hydraulic Fittings"] },
                { id: "03", title: "Fire Suppression", sub: "FIFI & Foam Systems", icon: <Wind size={32}/>,
                  details: ["External FIFI System", "High Expansion Foam", "Deck Foam System", "CO2 System"] },
                { id: "04", title: "Power Systems", sub: "Hydrants & Engineering", icon: <Zap size={32}/>,
                  details: ["Indoor/Outdoor Hydrants", "System Design", "Emergency Power", "Control Panels"] }
              ].map((tech) => (
                <div key={tech.id} 
                     onClick={() => setModalOpen(modalOpen === tech.id ? null : tech.id)}
                     className={`group bg-white p-10 border border-slate-100 hover:border-emerald-500 hover:shadow-2xl transition-all duration-500 cursor-pointer relative overflow-hidden ${modalOpen === tech.id ? 'ring-2 ring-emerald-500' : ''}`}>
                  
                  <div className="flex justify-between items-start mb-6">
                    <span className="text-4xl font-black text-slate-200 group-hover:text-emerald-500 transition-colors">{tech.id}</span>
                    <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 group-hover:bg-emerald-500 group-hover:text-white transition-all">
                      {tech.icon}
                    </div>
                  </div>
                  
                  <h4 className="text-2xl font-black text-slate-900 mb-2">{tech.title}</h4>
                  <p className="text-slate-500 font-medium uppercase text-xs tracking-widest mb-6">{tech.sub}</p>
                  
                  <div className={`overflow-hidden transition-all duration-500 ${modalOpen === tech.id ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'}`}>
                    <ul className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-100">
                      {tech.details.map((detail, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-slate-600 font-bold">
                          <CheckCircle2 size={14} className="text-emerald-500"/> {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className={`absolute bottom-6 right-6 transition-transform duration-300 ${modalOpen === tech.id ? 'rotate-180' : ''}`}>
                    <ArrowRight size={20} className="text-slate-300 group-hover:text-emerald-500"/>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-center mt-12 text-slate-400 text-xs font-bold uppercase tracking-widest animate-pulse">Click cards to view details</p>
          </div>
        )}

        {/* [TAB 04: CAPABILITIES] */}
        {activeTab === 'capabilities' && (
          <div className="min-h-screen bg-slate-900 text-white px-6 md:px-16 lg:px-24 py-24 animate-in fade-in slide-in-from-bottom-8 duration-700">
             <span className="text-emerald-400 font-black text-xs tracking-widest uppercase mb-4 block">04 / Capabilities</span>
             <h3 className="text-4xl md:text-6xl font-black mb-20 tracking-tighter">TOTAL<br/>SOLUTIONS</h3>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
               <div className="space-y-16">
                 <div>
                   <h4 className="text-2xl font-bold mb-4 flex items-center gap-3 text-emerald-400"><Activity/> System Design</h4>
                   <p className="text-slate-400 leading-relaxed font-light">
                     Off-shore 및 On-shore 환경을 위한 소방 시스템의 A to Z. <br/>
                     화재 감지(Fire Detection)부터 진압(Suppression)까지 완벽한 설계를 제공합니다.
                   </p>
                 </div>
                 <div>
                   <h4 className="text-2xl font-bold mb-4 flex items-center gap-3 text-emerald-400"><Anchor/> Ship Repair</h4>
                   <p className="text-slate-400 leading-relaxed font-light">
                     선박 수리 및 유지보수의 전문성을 바탕으로, 운항 중 발생할 수 있는 모든 기술적 문제에 대해 
                     신속하고 정확한 솔루션을 제안합니다.
                   </p>
                 </div>
               </div>
               
               <div className="bg-slate-800 p-10 rounded-sm space-y-8 border border-slate-700">
                 <h5 className="font-black text-xl text-white flex items-center gap-2"><Settings className="text-emerald-400 animate-spin-slow"/> Advanced Engineering</h5>
                 <ul className="space-y-6">
                   {[
                     {t: '3D Scanning & Modeling', d: '정밀 진단 및 역설계'},
                     {t: 'BWTS Retrofit', d: '평형수 처리장치 개조'},
                     {t: 'Scrubber System', d: '탈황장치 설치 엔지니어링'},
                     {t: 'Commissioning', d: '아시아 전역 조선소 시운전'},
                     {t: 'Punch Close', d: '선박 인도 전 최종 점검'}
                   ].map((item, i) => (
                     <li key={i} className="group cursor-pointer">
                       <div className="flex items-center justify-between text-sm font-bold tracking-wide text-slate-200 group-hover:text-emerald-400 transition-colors">
                         {item.t} <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity"/>
                       </div>
                       <p className="text-xs text-slate-500 mt-1">{item.d}</p>
                     </li>
                   ))}
                 </ul>
               </div>
             </div>
          </div>
        )}

        {/* [TAB 05: PARTNER] - Estimate -> Project Inquiry 변경 완료 */}
        {activeTab === 'partner' && (
          <div className="min-h-screen bg-white px-6 md:px-16 lg:px-24 py-24 animate-in fade-in slide-in-from-bottom-8 duration-700 flex flex-col justify-center">
            <div className="max-w-6xl w-full mx-auto">
              <span className="text-emerald-600 font-black text-xs tracking-widest uppercase mb-4 block">05 / Partner</span>
              <h3 className="text-4xl md:text-6xl font-black text-slate-900 mb-16 tracking-tighter">LET'S BUILD<br/>THE FUTURE.</h3>
              
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                {/* 좌측 정보 */}
                <div className="lg:col-span-4 space-y-12">
                  <div className="space-y-8">
                    <div className="flex items-start gap-4">
                        <MapPin className="text-emerald-600 mt-1" size={24}/>
                        <div>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Headquarters</p>
                            <p className="font-bold text-slate-900 leading-relaxed">37-5, Gonghang-ro 393beon-gil, Gangseo-gu, Busan, Korea</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <Phone className="text-emerald-600 mt-1" size={24}/>
                        <div>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Direct Line</p>
                            <p className="font-black text-2xl text-slate-900">+82 51 516 8666</p>
                            <p className="text-xs font-medium text-slate-500 mt-1">Fax: +82 51 998 6366</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <Mail className="text-emerald-600 mt-1" size={24}/>
                        <div>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">E-mail</p>
                            <p className="font-bold text-slate-900 underline decoration-emerald-200">Unilink-kr@naver.com</p>
                        </div>
                    </div>
                  </div>
                  <div className="bg-slate-900 text-white p-8 rounded-sm">
                      <p className="text-emerald-400 font-bold mb-2 flex items-center gap-2"><Clock size={16}/> Business Hours</p>
                      <p className="text-sm">Mon - Fri : 09:00 - 18:00</p>
                  </div>
                </div>

                {/* 우측 폼 (Project Inquiry Form) */}
                <div className="lg:col-span-8 bg-slate-50 p-8 md:p-12 border border-slate-200">
                  <h5 className="font-black text-xl mb-8 flex items-center gap-2"><FileText className="text-emerald-600"/> Project Inquiry Form</h5>
                  <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                    <div className="flex gap-6 pb-6 border-b border-slate-200">
                        {['Project Inquiry (프로젝트 문의)', 'General Inquiry (일반 문의)'].map(type => (
                            <label key={type} className="flex items-center gap-2 cursor-pointer">
                                <input type="radio" name="qtype" className="w-4 h-4 accent-emerald-600"/>
                                <span className="text-sm font-bold text-slate-700">{type}</span>
                            </label>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                       <div className="space-y-2">
                         <label className="text-[10px] font-black uppercase text-slate-400">Product Name</label>
                         <input type="text" placeholder="제품명" className="w-full bg-white border border-slate-200 p-3 outline-none focus:border-emerald-500 font-bold transition-colors text-sm"/>
                       </div>
                       <div className="space-y-2">
                         <label className="text-[10px] font-black uppercase text-slate-400">Company Name</label>
                         <input type="text" placeholder="회사명" className="w-full bg-white border border-slate-200 p-3 outline-none focus:border-emerald-500 font-bold transition-colors text-sm"/>
                       </div>
                       <div className="space-y-2">
                         <label className="text-[10px] font-black uppercase text-slate-400">Name</label>
                         <input type="text" placeholder="담당자 성함" className="w-full bg-white border border-slate-200 p-3 outline-none focus:border-emerald-500 font-bold transition-colors text-sm"/>
                       </div>
                       <div className="space-y-2">
                         <label className="text-[10px] font-black uppercase text-slate-400">Phone</label>
                         <input type="text" placeholder="연락처" className="w-full bg-white border border-slate-200 p-3 outline-none focus:border-emerald-500 font-bold transition-colors text-sm"/>
                       </div>
                    </div>
                    
                    <div className="space-y-2">
                       <div className="flex justify-between">
                           <label className="text-[10px] font-black uppercase text-slate-400">Project Details</label>
                           <button className="text-[10px] font-bold text-emerald-600 flex items-center gap-1 hover:underline"><Paperclip size={12}/> Attach Files</button>
                       </div>
                       <textarea rows="4" placeholder="프로젝트 내용이나 기술 문의사항을 입력해주세요." className="w-full bg-white border border-slate-200 p-3 outline-none focus:border-emerald-500 resize-none font-medium text-sm"></textarea>
                    </div>

                    {/* 스팸 방지 */}
                    <div className="flex items-center gap-4 bg-white p-3 border border-slate-200 w-fit">
                        <span className="font-black text-slate-300 tracking-[0.3em] select-none text-lg italic">8291</span>
                        <input type="text" placeholder="Code" className="w-20 outline-none text-sm font-bold text-center border-b border-slate-200 focus:border-emerald-500"/>
                    </div>

                    <button className="w-full bg-slate-900 text-white py-5 font-black text-xs uppercase tracking-[0.2em] hover:bg-emerald-600 transition-colors flex justify-center items-center gap-2 shadow-lg">
                      Submit Inquiry <MessageSquare size={16}/>
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}

export default App;