/* Reusable presentational primitives for Destinations */

export function Sdiv({ icon }) {
  return <div className="dst sdiv anim"><i className={`fas ${icon}`} /></div>;
}

export function Si({ color, tag, title, sub, count, countLabel }) {
  return (
    <div className="dst si anim">
      <div>
        <div className="si-eye">
          <div className="si-dot" style={{ background: color }} />
          <span className="si-tag" style={{ color }}>{tag}</span>
        </div>
        <h2 className="si-h" dangerouslySetInnerHTML={{ __html: title }} />
        <p className="si-p">{sub}</p>
      </div>
      {count && (
        <div className="si-badge">
          <span className="si-badge-n" style={{ color }}>{count}</span>
          <span className="si-badge-l">{countLabel}</span>
        </div>
      )}
    </div>
  );
}

export function Badge({ color, label }) {
  return (
    <div className="dc-badge">
      <div className="dc-badge-dot" style={{ background: color }} />
      <span className="dc-badge-lbl" style={{ color }}>{label}</span>
    </div>
  );
}

export function When({ text }) {
  return (
    <div className="dc-when">
      <i className="fas fa-sun" />
      <span dangerouslySetInnerHTML={{ __html: text }} />
    </div>
  );
}

export function Cta() {
  return (
    <div className="dc-cta">
      <span className="dc-more">Explore <i className="fas fa-arrow-right" /></span>
      <button className="dc-plan" onClick={e => e.stopPropagation()}>
        <i className="fas fa-paper-plane" /> Plan
      </button>
    </div>
  );
}

export function CtaLight() {
  return (
    <div className="dc-cta">
      <span className="dc-more" style={{ color: 'var(--teal)' }}>Explore <i className="fas fa-arrow-right" /></span>
      <button className="dc-plan" onClick={e => e.stopPropagation()}>
        <i className="fas fa-paper-plane" /> Plan Trip
      </button>
    </div>
  );
}

export function DarkCard({ id, img, h, badge, badgeColor, region, name, tagline, chips, when: whenText, onOpen, children }) {
  return (
    <div className="dc" onClick={() => onOpen && onOpen(id)}>
      <div className={`dc-img ${h}`}>
        <img src={img} alt={name} />
        <div className="dc-img-ov" />
        <Badge color={badgeColor || 'var(--cu)'} label={badge} />
        <button className="dc-save" onClick={e => e.stopPropagation()}><i className="far fa-heart" /></button>
      </div>
      <div className="dc-body">
        <div className="dc-region"><i className="fas fa-map-marker-alt" />{region}</div>
        <div className="dc-name">{name}</div>
        <div className="dc-tagline">{tagline}</div>
        {chips && <div className="dc-chips">{chips.map(c => <div key={c} className="dc-chip">{c}</div>)}</div>}
        {whenText && <When text={whenText} />}
        {children || <Cta />}
      </div>
    </div>
  );
}

export function LightCard({ id, img, h, badge, badgeColor, region, name, tagline, chips, when: whenText, onOpen }) {
  return (
    <div className="lc" onClick={() => onOpen && onOpen(id)}>
      <div className={`dc-img ${h}`}>
        <img src={img} alt={name} />
        <div className="dc-img-ov" />
        <Badge color={badgeColor || 'var(--cu)'} label={badge} />
        <button className="dc-save" onClick={e => e.stopPropagation()}><i className="far fa-heart" /></button>
      </div>
      <div className="dc-body">
        <div className="dc-region"><i className="fas fa-map-marker-alt" />{region}</div>
        <div className="dc-name">{name}</div>
        <div className="dc-tagline">{tagline}</div>
        {chips && <div className="dc-chips">{chips.map(c => <div key={c} className="dc-chip">{c}</div>)}</div>}
        {whenText && <When text={whenText} />}
        <CtaLight />
      </div>
    </div>
  );
}

export function Svp({ icon, iconStyle, title, sub, count, children }) {
  return (
    <div className="svp anim mt">
      <div className="svp-header">
        <div className="svp-hl">
          <div className="svp-icon" style={iconStyle}><i className={`fas ${icon}`} /></div>
          <div>
            <div className="svp-ttl">{title}</div>
            <div className="svp-sub">{sub}</div>
          </div>
        </div>
        <div className="svp-count">{count}</div>
      </div>
      <div className="svp-grid">{children}</div>
    </div>
  );
}

export function Svc({ img, num, name, typeColor, typeLabel, desc, facts, best, planLabel }) {
  return (
    <div className="svc">
      <div className="svc-img">
        <img src={img} alt={name} />
        <div className="svc-img-ov" />
        <div className="svc-num">{num}</div>
      </div>
      <div className="svc-body">
        <div className="svc-name">{name}</div>
        <div className="svc-type">
          <div className="svc-type-dot" style={{ background: typeColor }} />
          <span className="svc-type-lbl" style={{ color: typeColor }}>{typeLabel}</span>
        </div>
        <p className="svc-desc">{desc}</p>
        {facts && (
          <div className="svc-facts">
            {facts.map((f, i) => (
              <div key={i} className="svc-fact">
                <i className={`fas ${f.icon}`} />
                <strong>{f.v}</strong>&nbsp;{f.l}
              </div>
            ))}
          </div>
        )}
        <div className="svc-best"><i className="fas fa-sun" />{best}</div>
        <div className="svc-foot">
          <span className="svc-plan">{planLabel || 'Plan Visit'} <i className="fas fa-arrow-right" /></span>
        </div>
      </div>
    </div>
  );
}

export function ImmCard({ bg, color, eyeLabel, title, desc, chips, num, rtag, onOpen, id }) {
  return (
    <div className="ic anim mt" onClick={() => onOpen && onOpen(id)}>
      <div className="ic-bg" style={{ backgroundImage: `url('${bg}')` }} />
      <div className="ic-ov" />
      <div className="ic-body">
        <div className="ic-eye">
          <div className="ic-eye-dot" style={{ background: color }} />
          <span className="ic-eye-lbl" style={{ color }}>{eyeLabel}</span>
        </div>
        <h3 className="ic-title" dangerouslySetInnerHTML={{ __html: title }} />
        <p className="ic-desc">{desc}</p>
        <div className="ic-chips">{chips.map(c => <div key={c} className="ic-chip">{c}</div>)}</div>
        <div className="ic-btns">
          <div className="ic-btn p"><i className="fas fa-eye" /> Explore</div>
          <div className="ic-btn s"><i className="fas fa-paper-plane" /> Plan Trip</div>
        </div>
      </div>
      {num && <div className="ic-num">{num}</div>}
      {rtag && <div className="ic-rtag">{rtag}</div>}
    </div>
  );
}

export function ExpCard({ img, catIcon, catColor, catLabel, name, desc, best, onOpen, id }) {
  return (
    <div className="exp-c" onClick={() => onOpen && onOpen(id)}>
      <div className="exp-img"><img src={img} alt={name} /></div>
      <div className="exp-body">
        <div className="exp-cat">
          <i className={`fas ${catIcon}`} style={{ color: catColor }} />
          <span style={{ color: catColor }}>{catLabel}</span>
        </div>
        <div className="exp-name">{name}</div>
        <div className="exp-desc">{desc}</div>
        <div className="exp-ft">
          <span className="exp-best"><i className="fas fa-sun" />{best}</span>
          <span className="exp-arr"><i className="fas fa-arrow-right" /></span>
        </div>
      </div>
    </div>
  );
}
