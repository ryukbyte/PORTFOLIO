import { useState } from 'react';
import { ArrowUpRight, FileText, FolderOpen, Layers, Plus, Sparkles, Trash2 } from 'lucide-react';
import GlassPanel from '../components/ui/GlassPanel';
import GlassPill from '../components/ui/GlassPill';
import FileTile from '../components/ui/FileTile';
import FolderPanel from '../components/ui/FolderPanel';
import RowPill from '../components/ui/RowPill';
import AccordionPill from '../components/ui/AccordionPill';
import Reveal from '../components/ui/Reveal';
import ResumeButton from '../components/ResumeButton';
import './StyleGuidePage.css';

export default function StyleGuidePage() {
  const [activeRow, setActiveRow] = useState('id-row');
  const [openAccordion, setOpenAccordion] = useState('leadership');

  return (
    <main id="main-content" className="section-container styleguide-page">
      <Reveal>
        <header className="styleguide-section">
          <p className="eyebrow-label">DEV ONLY · /__styleguide</p>
          <h1 className="section-heading">Glass Primitives &amp; Tokens</h1>
          <p className="body-copy">
            Visual check of the botanical glassmorphism system, typography, tactile tiles, folder
            panels, orbs, and buttons over the live backdrop.
          </p>
        </header>
      </Reveal>

      <section className="styleguide-section">
        <div className="styleguide-section__head">
          <p className="eyebrow-label">01 / Typography</p>
        </div>
        <GlassPanel className="styleguide-panel-pad">
          <p className="mono-label">Space Mono Label · 01 / VISUAL COMMUNICATION</p>
          <p className="display-headline">REALITY</p>
          <p className="editorial-serif styleguide-quote">
            Cormorant Garamond Editorial Pull-Quote
          </p>
          <p className="body-copy styleguide-copy">
            Space Grotesk body copy on frosted botanical glass maintains crisp readability using
            deep leaf ink.
          </p>
        </GlassPanel>
      </section>

      <section className="styleguide-section">
        <div className="styleguide-section__head">
          <p className="eyebrow-label">02 / Panels, Pills, Orbs &amp; Buttons</p>
        </div>
        <GlassPanel interactive className="styleguide-panel-pad">
          <div className="styleguide-flex-wrap">
            <GlassPill className="styleguide-pill-pad">
              <span className="mono-caption">Glass Pill</span>
            </GlassPill>
            <GlassPill deep className="styleguide-pill-pad">
              <span>Deep Glass Pill</span>
            </GlassPill>
            <span className="glass-orb" aria-hidden="true">
              <Plus size={18} />
            </span>
            <button type="button" className="bio-btn">
              Default Button
            </button>
            <button type="button" className="bio-btn bio-btn--sage">
              Sage Button
            </button>
            <ResumeButton />
          </div>
        </GlassPanel>
      </section>

      <section className="styleguide-section">
        <div className="styleguide-section__head">
          <p className="eyebrow-label">03 / Tactile File Tiles</p>
        </div>
        <div className="styleguide-grid-tiles">
          <FileTile
            variant="green"
            badge="UX"
            title="UI/UX Design"
            subtitle="Intuitive interfaces"
            icon={<ArrowUpRight size={16} />}
            onClick={() => {}}
          />
          <FileTile
            variant="rose"
            badge="PDF"
            title="Resume"
            subtitle="Vidula Saravanan"
            icon={<ArrowUpRight size={16} />}
            onClick={() => {}}
          />
          <FileTile
            variant="green"
            badge="3D"
            title="Maya Works"
            subtitle="6 visualisations"
            icon={<Trash2 size={15} />}
          />
          <FileTile
            variant="empty"
            badge="NEW"
            title="Media Slot"
            subtitle="Drop asset here"
            icon={<Plus size={16} />}
          />
        </div>
      </section>

      <section className="styleguide-section styleguide-grid-2">
        <div>
          <div className="styleguide-section__head">
            <p className="eyebrow-label">04 / Folder Panel &amp; Row Pills</p>
          </div>
          <FolderPanel title="Experience">
            <div className="styleguide-row-stack">
              <RowPill
                active={activeRow === 'id-row'}
                badge="EXP"
                icon={<FileText size={15} />}
                label="IDAM The Space"
                meta="Feb – Mar 2025"
                showNode
                expanded={activeRow === 'id-row'}
                controlsId="sg-row-1"
                onClick={() => setActiveRow(activeRow === 'id-row' ? '' : 'id-row')}
              >
                <p className="body-copy">
                  Assisted in content creation for digital platforms and creative communication.
                </p>
              </RowPill>

              <RowPill
                active={activeRow === 'ejnar-row'}
                badge="EXP"
                icon={<FolderOpen size={15} />}
                label="Ejnar Studios"
                meta="Jan – Feb 2026"
                showNode
                expanded={activeRow === 'ejnar-row'}
                controlsId="sg-row-2"
                onClick={() => setActiveRow(activeRow === 'ejnar-row' ? '' : 'ejnar-row')}
              >
                <p className="body-copy">
                  Supported graphic design deliverables and video editing workflows.
                </p>
              </RowPill>
            </div>
          </FolderPanel>
        </div>

        <div>
          <div className="styleguide-section__head">
            <p className="eyebrow-label">05 / Deep Accordion Pills</p>
          </div>
          <div className="styleguide-row-stack">
            <AccordionPill
              id="sg-acc-1"
              title="Leadership & Initiatives"
              subtitle="2 initiatives"
              icon={<Sparkles size={16} />}
              open={openAccordion === 'leadership'}
              onToggle={() =>
                setOpenAccordion(openAccordion === 'leadership' ? '' : 'leadership')
              }
            >
              <p className="body-copy">
                NIMIR: Self-Defense Workshop and “Phone Detox” Campus Campaign.
              </p>
            </AccordionPill>

            <AccordionPill
              id="sg-acc-2"
              title="Awards"
              subtitle="1 award"
              icon={<Layers size={16} />}
              open={openAccordion === 'awards'}
              onToggle={() => setOpenAccordion(openAccordion === 'awards' ? '' : 'awards')}
            >
              <p className="body-copy">Best Performance Award — Sep 2023.</p>
            </AccordionPill>
          </div>
        </div>
      </section>
    </main>
  );
}
