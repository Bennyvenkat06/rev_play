import React from 'react';
import { OFFICIAL_SYLLABUS_SOURCE } from '../../data/syllabusData';
import { BookOpen, ExternalLink, Gamepad2, Home, FlaskConical, FileText, Trophy } from 'lucide-react';
import { NavViewMode } from './Navbar';

interface FooterProps {
  onNavigate: (view: NavViewMode) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="mt-16 bg-surface border-t border-line py-12 px-4 sm:px-6 lg:px-8 text-xs text-muted">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start justify-between gap-8">
        <div className="max-w-md space-y-2">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('home')}>
            <div className="w-6 h-6 rounded-lg bg-primary flex items-center justify-center text-background font-bold">
              <Gamepad2 className="w-3.5 h-3.5" />
            </div>
            <span className="text-sm font-bold text-text tracking-wider font-display uppercase">
              REV<span className="text-primary">PLAY</span>
            </span>
          </div>
          <p className="text-muted leading-relaxed">
            Interactive academic learning and revision platform for C programming.
            Based on the R25 C syllabus.
          </p>
          <div className="text-xs font-mono text-muted">
            Theory Course: {OFFICIAL_SYLLABUS_SOURCE.theoryCourseCode} • Lab Course: {OFFICIAL_SYLLABUS_SOURCE.labCourseCode}
          </div>
        </div>

        <div className="flex flex-wrap gap-8">
          <div>
            <div className="text-xs font-bold uppercase text-text font-mono mb-2">Academic Sections</div>
            <ul className="space-y-1.5 text-muted">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-primary transition-colors flex items-center gap-1.5">
                  <Home className="w-3.5 h-3.5 text-primary" />
                  <span>Home</span>
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('theory')} className="hover:text-primary transition-colors flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-primary" />
                  <span>Theory ({OFFICIAL_SYLLABUS_SOURCE.theoryCourseCode})</span>
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('laboratory')} className="hover:text-primary transition-colors flex items-center gap-1.5">
                  <FlaskConical className="w-3.5 h-3.5 text-correct" />
                  <span>Laboratory ({OFFICIAL_SYLLABUS_SOURCE.labCourseCode})</span>
                </button>
              </li>
            </ul>
          </div>

          <div>
            <div className="text-xs font-bold uppercase text-text font-mono mb-2">Study & Progress</div>
            <ul className="space-y-1.5 text-muted">
              <li>
                <button onClick={() => onNavigate('notes')} className="hover:text-primary transition-colors flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-brand" />
                  <span>Revision Library (DOCX & TXT)</span>
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('progress')} className="hover:text-primary transition-colors flex items-center gap-1.5">
                  <Trophy className="w-3.5 h-3.5 text-reward" />
                  <span>Progress & Coverage Matrix</span>
                </button>
              </li>
            </ul>
          </div>

          <div>
            <div className="text-xs font-bold uppercase text-text font-mono mb-2">Governance & Authority</div>
            <ul className="space-y-1.5 text-muted">
              <li>
                <a 
                  href={OFFICIAL_SYLLABUS_SOURCE.officialUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-primary transition-colors flex items-center gap-1"
                >
                  <span>Official Syllabus Reference</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li className="text-xs text-muted">
                Based on the R25 C syllabus
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-line flex flex-wrap items-center justify-between gap-4 text-xs text-muted">
        <span>© {new Date().getFullYear()} RevPlay Platform. Think in Code. Play the Logic.</span>
        <span>Local Microsoft Word (.docx) & Plain-Text (.txt) export enabled. Saved on this device.</span>
      </div>
    </footer>
  );
};
