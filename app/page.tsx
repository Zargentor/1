'use client';

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import Link from "next/link";
import { FaArrowLeft, FaArrowRight, FaBars, FaXmark } from "react-icons/fa6";

const teamMembers = [
  { id: 1, name: "Максимова Мария", role1: "Графический дизайнер", role2: "UI/UX дизайн" },
  { id: 2, name: "Васенина Анна", role1: "Графический дизайнер", role2: "Векторная 2D графика" },
  { id: 3, name: "Ибрагимов Карим", role1: "Программист", role2: "Веб-разработчик" },
  { id: 4, name: "Ткачёва Виктория", role1: "Программист", role2: "Системный архитектор" },
  { id: 5, name: "Григорьева Алиса", role1: "Главный программист", role2: "Руководитель разработки" },
  { id: 6, name: "Жуйкова Евгения", role1: "Рекламист", role2: "Маркетинговые стратегии" },
  { id: 7, name: "Бабаева Вероника", role1: "Рекламист", role2: "SMM и продвижение" },
  { id: 8, name: "Зайцева Алёна", role1: "Торговое дело и бизнес", role2: "Финансы и партнёрства" }
];

const gameImages = ["/game_image_1.png", "/game_image_2.png", "/game_image_3.png", "/game_image_4.png"];

export default function Home() {
  const [teamRef, teamApi] = useEmblaCarousel({ 
    align: 'center', 
    containScroll: false, 
    loop: false, 
    startIndex: 2,
    breakpoints: {
      '(min-width: 768px)': { 
        align: 'start', 
        containScroll: 'trimSnaps' 
      }
    }
  });
  const [mediaRef, mediaApi] = useEmblaCarousel({ 
    align: 'center', 
    containScroll: false, 
    loop: false, 
    startIndex: 1,
    breakpoints: {
      '(min-width: 768px)': { 
        align: 'start', 
        containScroll: 'trimSnaps' 
      }
    }
  });

  const [teamPrevDisabled, setTeamPrevDisabled] = useState(true);
  const [teamNextDisabled, setTeamNextDisabled] = useState(true);
  const [mediaPrevDisabled, setMediaPrevDisabled] = useState(true);
  const [mediaNextDisabled, setMediaNextDisabled] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollTeamPrev = useCallback(() => teamApi?.scrollPrev(), [teamApi]);
  const scrollTeamNext = useCallback(() => teamApi?.scrollNext(), [teamApi]);
  const scrollMediaPrev = useCallback(() => mediaApi?.scrollPrev(), [mediaApi]);
  const scrollMediaNext = useCallback(() => mediaApi?.scrollNext(), [mediaApi]);

  const onSelectTeam = useCallback(() => {
    if (!teamApi) return;
    setTeamPrevDisabled(!teamApi.canScrollPrev());
    setTeamNextDisabled(!teamApi.canScrollNext());
  }, [teamApi]);

  const onSelectMedia = useCallback(() => {
    if (!mediaApi) return;
    setMediaPrevDisabled(!mediaApi.canScrollPrev());
    setMediaNextDisabled(!mediaApi.canScrollNext());
  }, [mediaApi]);

  useEffect(() => {
    if (!teamApi) return;
    onSelectTeam();
    teamApi.on('reInit', onSelectTeam).on('select', onSelectTeam);
    return () => { teamApi.off('reInit', onSelectTeam).off('select', onSelectTeam); };
  }, [teamApi, onSelectTeam]);

  useEffect(() => {
    if (!mediaApi) return;
    onSelectMedia();
    mediaApi.on('reInit', onSelectMedia).on('select', onSelectMedia);
    return () => { mediaApi.off('reInit', onSelectMedia).off('select', onSelectMedia); };
  }, [mediaApi, onSelectMedia]);

  const handleMenuLinkClick = () => {
    setTimeout(() => {
      setIsMenuOpen(false);
    }, 150);
  };

  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden">
      <header className="sticky top-0 z-50 mx-auto flex h-20 w-full items-center justify-between border-b border-brand-light bg-white px-6 md:px-24 py-2">
        <Link href="/" className="z-50">
          <Image src="/logo.png" alt="Logo" width={60} height={56} className="h-12 w-auto md:h-14" />
        </Link>
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)} 
          className="text-brand z-50 block md:hidden p-2 focus:outline-none"
          aria-label="Toggle menu">
          {isMenuOpen ? <FaXmark className="h-6 w-6" /> : <FaBars className="h-6 w-6" />}
        </button>
        <nav className="hidden md:block">
          <ul className="flex items-center gap-6 lg:gap-12 text-base font-normal">
            <li><Link href="/#team" className="inline-block transition-colors duration-500 hover:text-orange-brand">Команда</Link></li>
            <li><Link href="/#characters" className="inline-block transition-colors duration-500 hover:text-orange-brand">Персонажи</Link></li>
            <li><Link href="/#about" className="inline-block transition-colors duration-500 hover:text-orange-brand">Об игре</Link></li>
            <li><Link href="/#media" className="inline-block transition-colors duration-500 hover:text-orange-brand">Медиа</Link></li>
            <li><Link href="/#download" className="inline-flex h-12 w-40 items-center justify-center rounded-full border border-brand bg-brand font-extrabold text-white transition-all duration-500 hover:bg-white hover:text-brand">Скачать игру</Link></li>
          </ul>
        </nav>
        <div 
          className={`fixed inset-0 z-40 flex flex-col bg-white px-6 pt-24 pb-8 transition-all duration-300 md:hidden ${
            isMenuOpen 
              ? 'opacity-100 translate-y-0 visible pointer-events-auto' 
              : 'opacity-0 -translate-y-5 invisible pointer-events-none'}`}>
          <nav className="flex flex-col justify-between h-full">
            <ul className="flex flex-col gap-6 text-xl font-medium text-brand">
              <li><Link href="/#team" onClick={handleMenuLinkClick} className="block py-2 border-b border-gray-100">Команда</Link></li>
              <li><Link href="/#characters" onClick={handleMenuLinkClick} className="block py-2 border-b border-gray-100">Персонажи</Link></li>
              <li><Link href="/#about" onClick={handleMenuLinkClick} className="block py-2 border-b border-gray-100">Об игре</Link></li>
              <li><Link href="/#media" onClick={handleMenuLinkClick} className="block py-2 border-b border-gray-100">Медиа</Link></li>
            </ul>
            <div className="pt-6">
              <Link href="/#download" onClick={handleMenuLinkClick} className="flex h-14 w-full items-center justify-center rounded-full bg-brand font-extrabold text-white">
                Скачать игру
              </Link>
            </div>
          </nav>
        </div>
      </header>
      <section className="relative z-0 flex min-h-[500px] md:min-h-[600px] w-full items-center py-12">
        <Image src="/background.png" alt="background" fill sizes="100vw" priority className="-z-10 object-cover object-center pointer-events-none" />
        <div className="mx-auto w-full px-6 md:px-24">
          <div className="flex flex-col gap-6 max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-bold text-white whitespace-normal md:whitespace-nowrap leading-tight">ЭКСКУРСИЯ ПО МВЕК</h1>
            <p className="text-lg md:text-xl font-normal leading-relaxed md:leading-8 text-white">
              Первая интерактивная онлайн игра экскурсия по МВЕК, которая не просто показывает устройство колледжа изнутри, а обучает навигации через игровые механики.
            </p>
            <Link href="/#download" className="flex h-12 w-full sm:w-72 items-center justify-center gap-2 duration-500 rounded-full border border-white px-5 py-3 font-extrabold text-white transition-all hover:bg-white hover:text-brand">
              Скачать игру
            </Link>
          </div>
        </div>
      </section>
      <main className="flex-grow">
        <section className="relative z-0 flex w-full flex-col justify-between overflow-hidden bg-brand pt-16 md:pt-32 pb-12 md:pb-32" id="team">
          <svg viewBox="-71 -40 1582 613" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute left-1/2 top-1/2 -z-10 pointer-events-none opacity-50 md:opacity-100" style={{ width: '140%', height: 'auto', transform: 'translate(-50%, -50%)'}}>
             <path d="M-31 489.624C132.678 238.379 90.8589 10.7466 259.929 43.0485C429 75.3503 334.553 535.682 550.859 489.624C697.537 458.392 586.878 290.752 697.537 264.474C846.5 229.101 812.375 474.123 951.59 489.624C1160.74 512.913 1012.61 50.1204 1221.48 75.3503C1358.02 91.8445 1471 296.486 1471 296.486" stroke="#4C75A8" strokeWidth="65"/>
          </svg>
          <div className="mx-auto flex max-w-[700px] w-full flex-col items-center gap-4 md:gap-6 text-center text-white mb-10 md:mb-16 px-6">
            <h2 className="text-3xl md:text-5xl font-bold uppercase">КОМАНДА «ГИД-ИГРОК»</h2>
            <p className="text-base md:text-[18px] font-normal leading-relaxed max-w-[530px] w-full opacity-90">Ознакомьтесь с нашей командой!</p>
          </div>
          <div className="w-full overflow-hidden px-6 xl:px-[calc((100vw-1216px)/2)]" ref={teamRef}>
            <div className="flex gap-4 md:gap-6">
              {teamMembers.map((member) => (
                <div key={member.id} className="flex flex-col w-[280px] sm:w-[350px] md:w-[400px] h-[180px] md:h-[200px] rounded-[20px] md:rounded-[24px] p-6 md:p-8 gap-3 md:gap-4 shrink-0 bg-gray-light transition-transform duration-500 select-none hover:scale-[1.01]">
                  <div className="flex h-full items-center"><h3 className="text-lg md:text-xl font-bold leading-tight text-text-dark">{member.name}</h3></div>
                  <div className="flex flex-col justify-center text-sm md:text-xl font-normal leading-normal md:leading-8 text-text-muted">
                    <span className="font-bold">{member.role1}</span>
                    <span>{member.role2}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="mx-auto flex w-full max-w-[1216px] justify-end gap-3 px-6 xl:px-0 pt-6 md:pt-8">
            <button onClick={scrollTeamPrev} disabled={teamPrevDisabled} className="flex h-10 w-10 items-center justify-center rounded-full text-white hover:bg-white/10 disabled:opacity-40 duration-500 cursor-pointer"><FaArrowLeft className="h-5 w-5" /></button>
            <button onClick={scrollTeamNext} disabled={teamNextDisabled} className="flex h-10 w-10 items-center justify-center rounded-full text-white hover:bg-white/10 disabled:opacity-40 duration-500 cursor-pointer"><FaArrowRight className="h-5 w-5" /></button>
          </div>
        </section>
        <section className="bg-orange-brand py-16 md:py-24 text-white" id="characters">
          <div className="mx-auto w-full max-w-[1216px] px-6 xl:px-0">
            <div className="text-center flex flex-col gap-4">
              <h2 className="text-3xl md:text-5xl font-bold uppercase leading-tight">ПЕРСОНАЖИ</h2>
              <p className="text-base md:text-[18px] font-normal leading-relaxed opacity-90">Те, чьими глазами вы увидите этот колледж</p>
            </div>
            <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-16 mt-12 md:mt-16">
              {[ { src: "/vendy.png", name: "Венди" }, { src: "/security.png", name: "Охранник" } ].map((char, i) => (
                <div key={i} className="flex flex-col items-center gap-4 md:gap-6 w-full max-w-[490px]">
                  <div className="relative flex h-[350px] sm:h-[450px] md:h-[500px] w-full items-center justify-center rounded-[20px] md:rounded-[24px] bg-orange-card shadow-sm transition-transform duration-500 hover:scale-[1.01] p-4">
                    <Image src={char.src} alt={char.name} width={400} height={400} className="object-contain h-[280px] sm:h-[380px] md:h-[420px] w-auto" priority />
                  </div>
                  <span className="inline-flex h-12 w-40 items-center justify-center rounded-full bg-brand text-base font-bold text-white">{char.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="bg-white py-16 md:py-24 text-brand" id="about">
          <div className="mx-auto w-full max-w-[1216px] px-6 xl:px-0">
            <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-[0.5px] leading-tight text-brand">ОБ ИГРЕ</h2>
            <div className="mt-10 md:mt-16 flex flex-col gap-8 md:gap-12">
              <div className="flex flex-col gap-2 md:gap-3">
                <h3 className="text-2xl md:text-[28px] font-medium leading-snug text-brand">Механика</h3>
                <p className="text-base md:text-xl font-normal leading-relaxed md:leading-8 text-brand max-w-[850px]"><span className="font-bold">Управление</span>: пробел (прыжок), стрелка влево и стрелка вправо на клавиатуре (перемещение).</p>
              </div>
              <div className="flex flex-col gap-2 md:gap-3">
                <h3 className="text-2xl md:text-[28px] font-medium leading-snug text-brand">Уровни</h3>
                <ul className="flex flex-col gap-3 text-base md:text-xl font-normal leading-relaxed md:leading-8 text-brand max-w-[950px]">
                  <li><span className="font-bold">Первый уровень</span> – игрок входит в здание МВЕК.</li>
                  <li><span className="font-bold">Второй уровень</span> – первые исследования колледжа.</li>
                  <li><span className="font-bold">Третий уровень</span> – игрок всё дальше поднимается наверх по небольшому паркуру.</li>
                  <li><span className="font-bold">Четвёртый уровень</span> – абитуриент попадает в финальную фан-зону, где находится кабинет тьюторской.</li>
                </ul>
              </div>
              <div className="flex flex-col gap-2 md:gap-3">
                <h3 className="text-2xl md:text-[28px] font-medium leading-snug text-brand">Арт-дирекция</h3>
                <p className="text-base md:text-xl font-normal leading-relaxed md:leading-8 text-brand max-w-[900px]"><span className="font-bold">Реалистичная 2D-графика</span>, приближенная к векторной. Не перегруженная деталями, но хорошо передающая атмосферу колледжа.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-brand py-16 md:py-24 text-white overflow-hidden" id="media">
          <div className="mx-auto w-full max-w-[1216px] px-6 xl:px-0 relative">
            <button 
              onClick={scrollMediaPrev} 
              disabled={mediaPrevDisabled} 
              className="flex cursor-pointer duration-500 absolute left-4 md:left-0 md:-translate-x-1/2 top-1/2 -translate-y-1/2 z-10 h-10 w-10 md:h-12 md:w-12 rounded-full bg-black/60 items-center justify-center hover:bg-black disabled:opacity-40"
            >
              <FaArrowLeft className="h-4 w-4 md:h-5 md:w-5" />
            </button>
            <button 
              onClick={scrollMediaNext} 
              disabled={mediaNextDisabled} 
              className="flex cursor-pointer duration-500 absolute right-4 md:right-0 md:translate-x-1/2 top-1/2 -translate-y-1/2 z-10 h-10 w-10 md:h-12 md:w-12 rounded-full bg-black/60 items-center justify-center hover:bg-black disabled:opacity-40"
            >
              <FaArrowRight className="h-4 w-4 md:h-5 md:w-5" />
            </button>
            <div className="w-full overflow-hidden" ref={mediaRef}>
              <div className="flex gap-4 md:gap-6">
                {gameImages.map((src, idx) => (
                  <div key={idx} className="relative aspect-video w-[85%] md:w-[calc(50%-12px)] shrink-0 overflow-hidden rounded-[20px] md:rounded-[24px] bg-black/80">
                    <Image src={src} alt={`${idx + 1}`} fill sizes="(max-width: 768px) 85vw, 50vw" loading={idx === 0 ? "eager" : "lazy"} priority={idx === 0} className="object-contain transition-transform duration-500 hover:scale-[1.02]"  />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>  
      </main>

      <footer className="bg-white py-12 md:py-16 border-t border-gray-light">
        <div className="mx-auto w-full max-w-[1320px] px-6 flex flex-col items-center text-center">
          <Link href="/"><Image src="/logo.png" alt="Logo" width={60} height={56} className="h-12 w-auto md:h-14" /></Link>
          <p className="text-base font-light text-text-gray max-w-[320px] my-8 md:my-12 text-left">Вдохновляйте, учитесь, растите. Мы здесь, чтобы помочь вам.</p>
          <div className="w-full border-t border-gray-100 pt-6"><p className="text-sm md:text-base text-left font-bold text-text-black">© 2026 MVEKtour</p></div>
        </div>
      </footer>
    </div>
  );
}