import svgPaths from "./svg-mjfsxtaquu";
import imgImage1 from "../assets/61d0a6ca2e1d4c81ddf58561114c855d488a4aa7.png";

function Linkedin({ className }: { className?: string }) {
  return (
    <a className={className} data-name="linkedin" href="https://www.linkedin.com/in/%E5%AD%90%E8%8F%81-%E6%B1%AA-95b52a209/">
      <div className="absolute bg-[#1275b1] inset-[6.25%] rounded-[105px]" data-name="bg" />
      <div className="absolute bottom-[31.25%] left-[28.13%] right-1/4 top-1/4" data-name="linked_in">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 23 21">
          <g id="linked_in">
            <path d={svgPaths.p47d3500} fill="var(--fill-0, white)" />
            <path d={svgPaths.pec85900} fill="var(--fill-0, white)" />
            <path d={svgPaths.p38cebfc0} fill="var(--fill-0, white)" />
          </g>
        </svg>
      </div>
    </a>
  );
}

function Behance({ className }: { className?: string }) {
  return (
    <a className={className} data-name="behance" href="https://www.behance.net/kke2580c02a">
      <div className="absolute inset-[6.25%]" data-name="bg">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 42 42">
          <circle cx="21" cy="21" fill="var(--fill-0, #105DFB)" id="bg" r="21" />
        </svg>
      </div>
      <div className="absolute inset-[30.45%_20.41%_30.66%_21.49%]" data-name="behance">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28 19">
          <g id="behance">
            <path clipRule="evenodd" d={svgPaths.pbc4b640} fill="var(--fill-0, white)" fillRule="evenodd" />
            <path clipRule="evenodd" d={svgPaths.p15cd0800} fill="var(--fill-0, white)" fillRule="evenodd" />
            <path d={svgPaths.p180b2500} fill="var(--fill-0, white)" />
          </g>
        </svg>
      </div>
    </a>
  );
}

function FluentMail48Filled({ className }: { className?: string }) {
  return (
    <div className={className} data-name="fluent:mail-48-filled">
      <div className="absolute inset-[18.75%_10.42%]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 15">
          <path d={svgPaths.pa6a9280} fill="var(--fill-0, black)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute contents left-[156px] top-[140px]">
      <div className="absolute left-[156px] size-[104px] top-[140px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 104 104">
          <circle cx="52" cy="52" fill="var(--fill-0, #FFCD4C)" id="Ellipse 6" r="52" />
        </svg>
      </div>
      <div className="absolute left-[197px] size-[240px] top-[174px]" data-name="image 1">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage1} />
      </div>
      <div className="absolute left-[379px] size-[42px] top-[372px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 42 42">
          <circle cx="21" cy="21" fill="var(--fill-0, #FFCD4C)" id="Ellipse 7" r="21" />
        </svg>
      </div>
    </div>
  );
}

function CiLocation() {
  return (
    <div className="absolute left-0 size-[24px] top-0" data-name="ci:location">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="ci:location">
          <path d={svgPaths.p4957b30} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function MaterialSymbolsSchoolRounded() {
  return (
    <div className="absolute left-0 size-[24px] top-[80px]" data-name="material-symbols:school-rounded">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="material-symbols:school-rounded">
          <path d={svgPaths.p3d3ec500} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame5() {
  return (
    <div className="absolute h-[104px] left-[144px] top-[438px] w-[305px]">
      <FluentMail48Filled className="absolute left-0 size-[24px] top-[40px]" />
      <p className="absolute font-['Noto_Sans:Regular',sans-serif] font-normal leading-[normal] left-[40px] text-[16px] text-black text-nowrap top-px whitespace-pre" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        Taipei City, Taiwan
      </p>
      <p className="absolute font-['Noto_Sans:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[normal] left-[40px] text-[16px] text-black text-nowrap top-[81px] whitespace-pre" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{`世新大學數位多媒體設計學系  遊戲組`}</p>
      <a className="[white-space-collapse:collapse] absolute block font-['Noto_Sans:Regular',sans-serif] font-normal leading-[0] left-[40px] text-[16px] text-black text-nowrap top-[41px]" href="mailto:kke258080@gmail.com" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        <p className="[text-decoration-skip-ink:none] [text-underline-position:from-font] cursor-pointer decoration-solid leading-[normal] underline whitespace-pre">kke258080@gmail.com</p>
      </a>
      <CiLocation />
      <MaterialSymbolsSchoolRounded />
    </div>
  );
}

function Frame() {
  return (
    <div className="absolute h-[30px] left-[543px] top-[432px] w-[305px]">
      <p className="absolute font-['Noto_Sans:SemiBold','Noto_Sans_JP:Bold',sans-serif] font-semibold leading-[30px] left-[30px] text-[20px] text-black text-nowrap top-0 whitespace-pre" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        100人以上企業跨部門合作
      </p>
      <div className="absolute left-0 size-[22px] top-[4px]">
        <div className="absolute bottom-[9.55%] left-[2.45%] right-[2.45%] top-0">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21 20">
            <path d={svgPaths.p1e8b800} fill="var(--fill-0, #FFCD4C)" id="Star 1" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function LaptopLineStreamlineMingcute() {
  return (
    <div className="absolute left-[8px] overflow-clip size-[24px] top-[2px]" data-name="Laptop-Line--Streamline-Mingcute">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Group">
          <g id="Vector"></g>
          <path clipRule="evenodd" d={svgPaths.p19ed9380} fill="var(--fill-0, black)" fillRule="evenodd" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Frame4() {
  return (
    <div className="absolute left-[calc(50%+5px)] size-[40px] top-1/2 translate-x-[-50%] translate-y-[-50%]">
      <LaptopLineStreamlineMingcute />
      <p className="absolute bottom-[14px] font-['Noto_Sans:Bold',sans-serif] font-bold leading-[normal] left-[20.5px] text-[10px] text-black text-center text-nowrap translate-x-[-50%] translate-y-[100%] whitespace-pre" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        PC
      </p>
    </div>
  );
}

function Smartphone() {
  return (
    <div className="absolute left-[8px] size-[24px] top-[2px]" data-name="smartphone">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="smartphone">
          <path d={svgPaths.p295519f0} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M12 16.1H12.009" id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" />
        </g>
      </svg>
    </div>
  );
}

function Frame3() {
  return (
    <div className="absolute left-[calc(50%+61px)] size-[40px] top-1/2 translate-x-[-50%] translate-y-[-50%]">
      <Smartphone />
      <p className="absolute bottom-[14px] font-['Noto_Sans:Bold',sans-serif] font-bold leading-[normal] left-[20px] text-[10px] text-black text-center text-nowrap translate-x-[-50%] translate-y-[100%] whitespace-pre" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        Mobile
      </p>
    </div>
  );
}

function Tablet() {
  return (
    <div className="absolute left-1/2 size-[24px] top-[2px] translate-x-[-50%]" data-name="tablet">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="tablet">
          <path d={svgPaths.p3ae4ac10} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M12 17.4H12.009" id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
        </g>
      </svg>
    </div>
  );
}

function Frame2() {
  return (
    <div className="absolute left-[calc(50%+117px)] size-[40px] top-1/2 translate-x-[-50%] translate-y-[-50%]">
      <Tablet />
      <p className="absolute bottom-[14px] font-['Noto_Sans:Bold',sans-serif] font-bold leading-[normal] left-[19.5px] text-[10px] text-black text-center text-nowrap translate-x-[-50%] translate-y-[100%] whitespace-pre" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        Tablet
      </p>
    </div>
  );
}

function Tv() {
  return (
    <div className="absolute left-[8px] size-[24px] top-[2px]" data-name="tv">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="tv">
          <path d={svgPaths.p4103a00} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M17 2L12 7L7 2" id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Frame1() {
  return (
    <div className="absolute left-[calc(50%+173px)] size-[40px] top-1/2 translate-x-[-50%] translate-y-[-50%]">
      <Tv />
      <p className="absolute bottom-[14px] font-['Noto_Sans:Bold',sans-serif] font-bold leading-[normal] left-[20.5px] text-[10px] text-black text-center text-nowrap translate-x-[-50%] translate-y-[100%] whitespace-pre" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        TV
      </p>
    </div>
  );
}

function Frame6() {
  return (
    <div className="absolute h-[40px] left-[543px] top-[478px] w-[386px]">
      <p className="absolute font-['Noto_Sans:SemiBold','Noto_Sans_JP:Bold',sans-serif] font-semibold leading-[30px] left-[30px] text-[20px] text-black text-nowrap top-[5px] whitespace-pre" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        載具設計經驗：
      </p>
      <div className="absolute left-0 size-[22px] top-[9px]">
        <div className="absolute bottom-[9.55%] left-[2.45%] right-[2.45%] top-0">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21 20">
            <path d={svgPaths.p1e8b800} fill="var(--fill-0, #FFCD4C)" id="Star 1" />
          </svg>
        </div>
      </div>
      <Frame4 />
      <Frame3 />
      <Frame2 />
      <Frame1 />
    </div>
  );
}

function Earth2LineStreamlineMingcute() {
  return (
    <div className="absolute left-1/2 overflow-clip size-[24px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="Earth-2-Line--Streamline-Mingcute">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Group">
          <g id="Vector"></g>
          <path clipRule="evenodd" d={svgPaths.p12333d00} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Website() {
  return (
    <a className="absolute block cursor-pointer left-[722px] size-[42px] top-[556px]" data-name="website" href="https://tinawang-portfolio.surge.sh/">
      <div className="absolute bg-black inset-0 rounded-[105px]" data-name="bg" />
      <Earth2LineStreamlineMingcute />
      <p className="absolute font-['Noto_Sans:Regular',sans-serif] font-normal leading-[normal] left-[-13px] text-[#999999] text-[12px] text-nowrap top-[calc(50%+21px)] whitespace-pre" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        Old website
      </p>
    </a>
  );
}

function Group1() {
  return (
    <div className="absolute contents left-[755px] top-[16px]">
      <div className="absolute h-0 left-[755px] top-[40px] w-[302px]">
        <div className="absolute bottom-0 left-0 right-0 top-[-1px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 302 1">
            <line id="Line 1" stroke="var(--stroke-0, #999999)" x2="302" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <p className="absolute font-['Noto_Sans:SemiBold','Noto_Sans_JP:Bold',sans-serif] font-semibold leading-[normal] left-[1120px] text-[#dedede] text-[30px] text-nowrap top-[20px] whitespace-pre" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        個人簡介
      </p>
      <p className="absolute font-['Noto_Sans:Display_Condensed_Italic',sans-serif] font-normal italic leading-[normal] left-[1073px] text-[#dedede] text-[36px] text-nowrap top-[16px] whitespace-pre" style={{ fontVariationSettings: "'CTGR' 100, 'wdth' 75" }}>
        01
      </p>
    </div>
  );
}

function IndexItem() {
  return (
    <div className="content-stretch flex h-[60px] items-center relative shrink-0" data-name="index_item">
      <div className="flex flex-col font-['Noto_Sans:SemiBold','Noto_Sans_JP:Bold',sans-serif] font-semibold h-[60px] justify-center leading-[0] relative shrink-0 text-[20px] text-black text-center w-[120px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        <p className="leading-[normal]">個人簡介</p>
      </div>
      <div className="h-[6px] relative shrink-0 w-[24px]">
        <div className="absolute bottom-[-25%] left-0 right-[-12.62%] top-[-15.15%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28 9">
            <path d={svgPaths.p37950400} id="Vector 541" stroke="var(--stroke-0, black)" strokeWidth="3" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function IndexItem1() {
  return (
    <div className="content-stretch flex h-[60px] items-center relative shrink-0" data-name="index_item">
      <div className="flex flex-col font-['Noto_Sans:SemiBold','Noto_Sans_JP:Bold',sans-serif] font-semibold h-[60px] justify-center leading-[0] relative shrink-0 text-[20px] text-center text-white w-[120px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        <p className="leading-[normal]">工作經歷</p>
      </div>
      <div className="h-[6px] relative shrink-0 w-[24px]">
        <div className="absolute bottom-[-16.67%] left-0 right-[-8.41%] top-[-10.1%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27 8">
            <path d={svgPaths.p501c300} id="Vector 541" stroke="var(--stroke-0, white)" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function IndexItem2() {
  return (
    <div className="content-stretch flex h-[60px] items-center relative shrink-0" data-name="index_item">
      <div className="flex flex-col font-['Noto_Sans:SemiBold','Noto_Sans_JP:Bold',sans-serif] font-semibold h-[60px] justify-center leading-[0] relative shrink-0 text-[20px] text-center text-white w-[120px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        <p className="leading-[normal]">人格特質</p>
      </div>
      <div className="h-[6px] relative shrink-0 w-[24px]">
        <div className="absolute bottom-[-16.67%] left-0 right-[-8.41%] top-[-10.1%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27 8">
            <path d={svgPaths.p501c300} id="Vector 541" stroke="var(--stroke-0, white)" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function IndexItem3() {
  return (
    <div className="content-stretch flex h-[60px] items-center relative shrink-0" data-name="index_item">
      <div className="flex flex-col font-['Noto_Sans:SemiBold','Noto_Sans_JP:Bold',sans-serif] font-semibold h-[60px] justify-center leading-[0] relative shrink-0 text-[20px] text-center text-white w-[120px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        <p className="leading-[normal]">自我覺察</p>
      </div>
      <div className="h-[6px] relative shrink-0 w-[24px]">
        <div className="absolute bottom-[-16.67%] left-0 right-[-8.41%] top-[-10.1%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27 8">
            <path d={svgPaths.p501c300} id="Vector 541" stroke="var(--stroke-0, white)" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function IndexItem4() {
  return (
    <div className="content-stretch flex h-[60px] items-center relative shrink-0" data-name="index_item">
      <div className="flex flex-col font-['Noto_Sans:SemiBold','Noto_Sans_JP:Bold',sans-serif] font-semibold h-[60px] justify-center leading-[0] relative shrink-0 text-[20px] text-center text-white w-[120px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        <p className="leading-[normal]">專業技術</p>
      </div>
      <div className="h-[6px] relative shrink-0 w-[24px]">
        <div className="absolute bottom-[-16.67%] left-0 right-[-8.41%] top-[-10.1%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27 8">
            <path d={svgPaths.p501c300} id="Vector 541" stroke="var(--stroke-0, white)" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function IndexItem5() {
  return (
    <div className="content-stretch flex h-[60px] items-center relative shrink-0" data-name="index_item">
      <div className="flex flex-col font-['Noto_Sans:SemiBold','Noto_Sans_JP:Bold',sans-serif] font-semibold h-[60px] justify-center leading-[0] relative shrink-0 text-[20px] text-center text-white w-[120px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        <p className="leading-[normal]">載具經驗</p>
      </div>
      <div className="h-[6px] relative shrink-0 w-[24px]">
        <div className="absolute bottom-[-16.67%] left-0 right-[-8.41%] top-[-10.1%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27 8">
            <path d={svgPaths.p501c300} id="Vector 541" stroke="var(--stroke-0, white)" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function IndexItem6() {
  return (
    <div className="content-stretch flex h-[60px] items-center relative shrink-0" data-name="index_item">
      <div className="flex flex-col font-['Noto_Sans:SemiBold','Noto_Sans_JP:Bold',sans-serif] font-semibold h-[60px] justify-center leading-[0] relative shrink-0 text-[20px] text-center text-white w-[120px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        <p className="leading-[normal]">作品總覽</p>
      </div>
    </div>
  );
}

function Index() {
  return (
    <div className="absolute bg-[#ffcd4c] bottom-[24px] box-border content-stretch flex items-center left-1/2 px-[40px] py-0 rounded-[40px] shadow-[2px_4px_24px_0px_rgba(0,0,0,0.15)] translate-x-[-50%]" data-name="index">
      <IndexItem />
      <IndexItem1 />
      <IndexItem2 />
      <IndexItem3 />
      <IndexItem4 />
      <IndexItem5 />
      <IndexItem6 />
    </div>
  );
}

export default function Component() {
  return (
    <div className="bg-white relative size-full" data-name="個人簡介">
      <Group />
      <p className="absolute font-['Noto_Sans:Regular',sans-serif] font-normal leading-[normal] left-[543px] text-[18px] text-black text-nowrap top-[146px] whitespace-pre" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{`Senior UIUX & Visual designer`}</p>
      <Frame5 />
      <p className="absolute font-['Noto_Sans:SemiBold','Noto_Sans_JP:Bold',sans-serif] font-semibold leading-[normal] left-[543px] text-[48px] text-black text-nowrap top-[195px] whitespace-pre" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        汪子菁
      </p>
      <p className="absolute font-['Noto_Sans:Regular',sans-serif] font-normal leading-[normal] left-[705px] text-[32px] text-black text-nowrap top-[216px] whitespace-pre" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        Tina Wang
      </p>
      <p className="absolute font-['Noto_Sans:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[36px] left-[543px] text-[18px] text-black top-[284px] w-[593px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        擁有知名線上串流影音平台（手機、網頁、電視等）跨載具設計經驗，並具備從0到1產品規劃，包含使用者情境分析、跨部門需求溝通、文件規格撰寫、與研發部門協作及產品迭代優化分析。
      </p>
      <Frame />
      <Frame6 />
      <Behance className="absolute block cursor-pointer left-[543px] size-[48px] top-[553px]" />
      <Linkedin className="absolute block cursor-pointer left-[631px] size-[48px] top-[553px]" />
      <Website />
      <Group1 />
      <Index />
    </div>
  );
}