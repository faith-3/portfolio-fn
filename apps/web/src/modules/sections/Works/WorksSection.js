import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const projects = [
    { title: 'Portfolio Website', description: 'Personal site showcasing projects and writing.' },
    { title: 'E‑commerce API', description: 'RESTful backend with authentication and payments.' },
    { title: 'Chat App', description: 'Realtime messaging using websockets.' },
    { title: 'Analytics Dashboard', description: 'Charts and insights with role-based access.' },
    { title: 'Task Manager', description: 'Kanban-style tasks with drag-and-drop.' },
    { title: 'Blog CMS', description: 'Markdown editor with image uploads.' }
];
export function WorksSection() {
    return (_jsx("section", { id: "works", className: "min-h-screen bg-black text-white px-6 py-20", children: _jsxs("div", { className: "max-w-6xl mx-auto", children: [_jsx("h3", { className: "text-sm text-slate-400 mb-6", children: "Projects" }), _jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6", children: projects.map((p, idx) => (_jsxs("article", { className: `h-56 rounded-2xl bg-white/5 p-5 flex flex-col items-center justify-center text-center gap-2 transition hover:shadow-[0_10px_40px_-10px_rgba(255,122,0,0.25)] ${idx === 0 || p.title === 'Task Manager' || p.title === 'Chat App' ? 'ring-1 ring-brand-accent/60' : ''} hover:ring-1 hover:ring-brand-accent/40 hover:-translate-y-0.5`, children: [_jsx("h4", { className: "text-lg font-semibold mb-1 uppercase tracking-wide", children: p.title }), _jsx("p", { className: "text-slate-300 text-sm max-w-[22ch]", children: p.description })] }, idx))) })] }) }));
}
