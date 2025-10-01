import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
const slides = [
    { school: 'RWANDA CODING ACADEMY (GRADUATED 2025)', level: 'Advanced Level' },
    { school: 'LYCEE NOTRE DAME DE CITEAUX (GRADUATED 2022)', level: 'O Level' },
    { school: 'KEYSTONE SCHOOL (GRADUATED 2018)', level: 'Upper Primary' },
    { school: 'LA PROMISE SCHOOL (2016)', level: 'Primary & Nursery' }
];
export function TimelineSection() {
    const [index, setIndex] = useState(0);
    const go = (dir) => {
        setIndex(i => (i + dir + slides.length) % slides.length);
    };
    return (_jsx("section", { id: "timeline", className: "min-h-screen bg-black text-white px-6 py-20", children: _jsxs("div", { className: "max-w-6xl mx-auto", children: [_jsx("h3", { className: "text-sm text-slate-400 mb-6", children: "Educational Background" }), _jsx("div", { className: "rounded-2xl border border-brand-accent/60 p-10 min-h-[260px] flex items-center justify-center", children: _jsxs("div", { className: "text-center", children: [_jsx("div", { className: "text-2xl md:text-3xl mb-6 uppercase tracking-wide", children: slides[index].school }), _jsx("div", { className: "text-slate-300", children: slides[index].level })] }) }), _jsxs("div", { className: "mt-4 flex items-center justify-center gap-4", children: [_jsx("button", { onClick: () => go(1), className: "text-brand-accent text-sm", children: "\u2190" }), _jsx("div", { className: "flex gap-2", children: slides.map((_, i) => (_jsx("span", { className: `w-2 h-2 rounded-full ${i === index ? 'bg-brand-accent' : 'bg-white/20'}` }, i))) }), _jsx("button", { onClick: () => go(-1), className: "text-brand-accent text-sm", children: "\u2192" })] })] }) }));
}
