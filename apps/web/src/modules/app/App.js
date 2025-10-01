import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Sidebar } from '../shared/Sidebar/Sidebar';
import { useReveal } from '../shared/useReveal';
import { HeroSection } from '../sections/Hero/HeroSection';
import { SecondSection } from '../sections/Second/SecondSection';
import { TechSection } from '../sections/Tech/TechSection';
import { TimelineSection } from '../sections/Timeline/TimelineSection';
import { WorksSection } from '../sections/Works/WorksSection';
import { ContactSection } from '../sections/Contact/ContactSection';
import { BlogsSection } from '../sections/Blogs/BlogsSection';
export function App() {
    useReveal();
    return (_jsxs("div", { className: "min-h-screen flex bg-slate-50", children: [_jsx(Sidebar, {}), _jsxs("main", { className: "flex-1", children: [_jsx("div", { className: "reveal", children: _jsx(HeroSection, {}) }), _jsx("div", { className: "reveal", children: _jsx(SecondSection, {}) }), _jsx("div", { className: "reveal", children: _jsx(TechSection, {}) }), _jsx("div", { className: "reveal", children: _jsx(TimelineSection, {}) }), _jsx("div", { className: "reveal", children: _jsx(WorksSection, {}) }), _jsx("div", { className: "reveal", children: _jsx(BlogsSection, {}) }), _jsx("div", { className: "reveal", children: _jsx(ContactSection, {}) })] })] }));
}
