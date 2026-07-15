import React, { useState } from 'react';
import data from './portfolio-data.json';

export default function App() {
  const [trainingYear, setTrainingYear] = useState('All');
  const [awardYear, setAwardYear] = useState('All');
  const [workYear, setWorkYear] = useState('All');

  // ขยายฐานข้อมูลปีของคุณสรวุฒิให้ครบถ้วนตั้งแต่ 2018 - 2026
  const years = [
    'All',
    '2026',
    '2025',
    '2024',
    '2023',
    '2022',
    '2021',
    '2020',
    '2019',
    '2018',
  ];

  const filteredTrainings =
    trainingYear === 'All'
      ? data.trainings
      : data.trainings.filter((item) => item.year.toString() === trainingYear);

  const filteredAwards =
    awardYear === 'All'
      ? data.awards
      : data.awards.filter((item) => item.year.toString() === awardYear);

  const filteredWorks =
    workYear === 'All'
      ? data.works
      : data.works.filter((item) => item.year.toString() === workYear);

  return (
    <div className="bg-slate-50 text-slate-900 h-screen w-screen p-6 flex flex-col justify-between font-sans overflow-hidden">
      {/* HEADER */}
      <header className="h-[8vh] flex justify-between items-center border-b border-slate-200">
        <h1 className="text-xl font-bold tracking-tight text-slate-800">
          Curriculum Vitae
        </h1>
        <p className="text-sm text-slate-500 font-medium">
          Minimal Portfolio Dashboard
        </p>
      </header>

      {/* MAIN BENTO GRID */}
      <main className="h-[84vh] grid grid-cols-1 md:grid-cols-3 gap-6 my-4">
        {/* กล่องซ้ายสุด: Profile & CV */}
        <section className="bg-white rounded-2xl border border-slate-200 flex flex-col h-full overflow-hidden shadow-sm relative">
          <div className="flex-1 flex flex-col justify-between p-6 pb-24 overflow-hidden">
            <div className="relative flex flex-col items-center w-full">
              <div className="w-full h-[380px] bg-slate-100 rounded-2xl overflow-hidden shadow-inner flex justify-center items-start pt-4">
                <img
                  src={data.profile.avatar}
                  alt={data.profile.name}
                  className="w-70 h-auto object-cover rounded-xl"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              </div>
              <div className="bg-white/70 backdrop-blur-sm border border-slate-100 rounded-xl p-4 shadow-md w-[92%] -mt-16 text-center z-10">
                <h2 className="text-base font-bold text-slate-800">
                  {data.profile.name}
                </h2>
                <p className="text-xs font-semibold text-slate-600 mt-1">
                  {data.profile.role}
                </p>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  {data.profile.organization}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-xs font-bold text-slate-400 tracking-wider uppercase mb-2">
                Skills & Abilities
              </h3>
              <ul className="space-y-2">
                {data.profile.skills.map((skill, index) => (
                  <li
                    key={index}
                    className="text-xs text-slate-700 flex items-start gap-2 leading-relaxed"
                  >
                    <span className="text-blue-500 font-bold">-</span>
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 w-full bg-white p-4 border-t border-slate-100 z-20">
            <a
              href={`mailto:${data.profile.email}`}
              className="text-xs text-blue-600 hover:underline flex items-center gap-2 font-medium"
            >
              ✉️ {data.profile.email}
            </a>
          </div>
        </section>

        {/* กล่องกลาง: อบรม / สัมมนา (พร้อมแถบเลือกปีเลื่อนสไลด์ได้) */}
        <section className="bg-white p-6 rounded-2xl border border-slate-200 flex flex-col h-full overflow-hidden shadow-sm">
          <div className="flex justify-between items-center mb-4 gap-2">
            <h2 className="text-sm font-bold text-slate-800 flex-shrink-0">
              📁 อบรม / สัมมนา
            </h2>
            {/* แถบปีแบบซ่อน Scrollbar เลื่อนซ้ายขวาได้อิสระ */}
            <div className="flex gap-1 bg-slate-100 p-1 rounded-lg text-[10px] font-medium overflow-x-auto whitespace-nowrap max-w-[140px] md:max-w-[180px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {years.map((year) => {
                const isAll = year === 'All';
                return (
                  <button
                    key={year}
                    onClick={() => setTrainingYear(year)}
                    className={`px-2 py-0.5 rounded-md transition-all flex-shrink-0 ${
                      isAll ? 'sticky left-0 bg-slate-100 z-10 font-bold' : ''
                    } ${
                      trainingYear === year
                        ? 'bg-white shadow-sm text-blue-600 font-bold'
                        : 'text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    {year}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto pr-1 space-y-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {filteredTrainings.map((item, index) => (
              <div
                key={index}
                className="border-l-2 border-slate-200 pl-4 py-0.5 hover:border-blue-500 transition-colors"
              >
                <span className="text-[9px] font-bold text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded-md">
                  {item.year}
                </span>
                <p className="text-xs font-semibold text-slate-800 mt-1 leading-relaxed">
                  {item.title}
                </p>
                <p className="text-[11px] text-slate-400 mt-0.5">{item.org}</p>
              </div>
            ))}
          </div>
        </section>

        {/* กล่องขวาสุด: แบ่งครึ่งบน-ล่าง */}
        <div className="flex flex-col gap-6 h-full overflow-hidden">
          {/* ครึ่งบน: รางวัลและความสำเร็จ */}
          <section className="bg-white p-5 rounded-2xl border border-slate-200 flex flex-col h-[48%] overflow-hidden shadow-sm">
            <div className="flex justify-between items-center mb-3 gap-2">
              <h2 className="text-sm font-bold text-slate-800 flex-shrink-0">
                🏆 รางวัลและความสำเร็จ
              </h2>
              <div className="flex gap-1 bg-slate-100 p-1 rounded-lg text-[10px] font-medium overflow-x-auto whitespace-nowrap max-w-[140px] md:max-w-[180px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {years.map((year) => {
                  const isAll = year === 'All';
                  return (
                    <button
                      key={year}
                      onClick={() => setTrainingYear(year)}
                      className={`px-2 py-0.5 rounded-md transition-all flex-shrink-0 ${
                        isAll ? 'sticky left-0 bg-slate-100 z-10 font-bold' : ''
                      } ${
                        awardYear === year
                          ? 'bg-white shadow-sm text-blue-600 font-bold'
                          : 'text-slate-500 hover:text-slate-900'
                      }`}
                    >
                      {year}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto pr-1 space-y-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {filteredAwards.map((award, index) => (
                <div
                  key={index}
                  className="bg-slate-50 p-2.5 rounded-xl border border-slate-100"
                >
                  <span className="text-[9px] font-bold text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded-md">
                    {award.year}
                  </span>
                  <p className="text-xs font-bold text-slate-800 mt-0.5 leading-relaxed">
                    {award.title}
                  </p>
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    {award.org}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* ครึ่งล่าง: ผลงาน / การพัฒนา */}
          <section className="bg-white p-5 rounded-2xl border border-slate-200 flex flex-col h-[48%] overflow-hidden shadow-sm">
            <div className="flex justify-between items-center mb-3 gap-2">
              <h2 className="text-sm font-bold text-slate-800 flex-shrink-0">
                🚀 ผลงาน / การพัฒนา
              </h2>
              <div className="flex gap-1 bg-slate-100 p-1 rounded-lg text-[10px] font-medium overflow-x-auto whitespace-nowrap max-w-[140px] md:max-w-[180px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {years.map((year) => {
                  const isAll = year === 'All';
                  return (
                    <button
                      key={year}
                      onClick={() => setTrainingYear(year)}
                      className={`px-2 py-0.5 rounded-md transition-all flex-shrink-0 ${
                        isAll ? 'sticky left-0 bg-slate-100 z-10 font-bold' : ''
                      } ${
                        workYear === year
                          ? 'bg-white shadow-sm text-blue-600 font-bold'
                          : 'text-slate-500 hover:text-slate-900'
                      }`}
                    >
                      {year}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto pr-1 space-y-3.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {filteredWorks.map((work, index) => (
                <div
                  key={index}
                  className="border-l-2 border-slate-200 pl-4 py-0.5 hover:border-emerald-500 transition-colors"
                >
                  <span className="text-[9px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-md">
                    {work.year}
                  </span>
                  <h4 className="text-xs font-semibold text-slate-800 mt-1 leading-relaxed">
                    {work.title}
                  </h4>
                  <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
                    {work.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="h-[2vh] text-center text-[10px] text-slate-400 border-t border-slate-100 pt-1">
        © 2026 {data.profile.name}. ข้อมูลอัปเดตอัตโนมัติรายปี
      </footer>
    </div>
  );
}
