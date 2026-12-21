import { useState, useEffect, useLayoutEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import { rangeToOffsets, captureContext, snapToWords, blockBoundaries, HIGHLIGHT_COLORS } from '../utils/explanationHighlights';

// Formatting written into the question itself renders as one of these. Used
// only to decide whether to OFFER the remove button — what actually comes off
// is worked out from the stored string, not from the DOM.
const FORMAT_TAGS = 'strong, b, em, i, u';

// Swatch backgrounds (the 4 offered colours). Kept readable on both themes via CSS
// (.hl marks force dark text on the bright highlight).
const SWATCH = { yellow: '#fdcb6e', green: '#55efc4', pink: '#fd79a8', blue: '#74b9ff', purple: '#a29bfe' };

// ── "Keep on" mode ──────────────────────────────────────────────────────────
// Pin a colour or Bold/Italic and every later selection gets it straight away,
// with no toolbar click. Shared by every toolbar on the page (stem and
// explanation) and remembered across questions until turned off.
const STICKY_KEY = 'mr_hl_sticky';
const STICKY_NAMES = { bold: 'Bold', italic: 'Italic', yellow: 'Yellow', green: 'Green', pink: 'Pink', blue: 'Blue', purple: 'Purple' };
let sticky = (() => {
  try {
    const v = JSON.parse(localStorage.getItem(STICKY_KEY) || 'null');
    return v && (v.color || v.format) ? v : null;
  } catch { return null; }
})();
const stickyListeners = new Set();
function setSticky(v) {
  sticky = v;
  try { v ? localStorage.setItem(STICKY_KEY, JSON.stringify(v)) : localStorage.removeItem(STICKY_KEY); } catch { /* private mode */ }
  stickyListeners.forEach(fn => fn());
}
// Only one mounted toolbar draws the "on" pill, however many are on the page.
const pillOwners = [];

/**
 * Floating colour toolbar shown on a text selection WITHIN the explanation.
 * Selections that bleed into options / why-wrong / stem are rejected by
 * rangeToOffsets (container.contains check). Picking a colour captures the
 * visible-text offsets + drift context and calls onCreate. If the selection
 * overlaps an existing highlight, a remove (✕) action is also shown.
 */
export default function ExplanationHighlightToolbar({ containerRef, highlights, onCreate, onRemoveRange, onDeleteText = null, onUnformat = null, allowFormat = false, closeToSelection = false, rejectSelector = null }) {
  const [popup, setPopup] = useState(null);
  // Cutting text out of the question is the one action here that cannot be
  // undone from the bar, so it asks twice: the first press arms it and says
  // so, the second does it. Reset whenever the bar closes, so an armed bin
  // never carries over to the next selection.
  const [cutArmed, setCutArmed] = useState(false);
  const pointerDownRef = useRef(false);
  const settleRef = useRef(null);
  const rafRef = useRef(0);
  const barRef = useRef(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [, rerender] = useState(0);
  const [pinArmed, setPinArmed] = useState(false); // the next pick becomes "keep on"
  const idRef = useRef(null);
  if (!idRef.current) idRef.current = {};
  useEffect(() => {
    const me = idRef.current;
    const bump = () => rerender(n => n + 1);
    stickyListeners.add(bump);
    pillOwners.push(me);
    stickyListeners.forEach(fn => fn());
    return () => {
      stickyListeners.delete(bump);
      const i = pillOwners.indexOf(me);
      if (i !== -1) pillOwners.splice(i, 1);
      stickyListeners.forEach(fn => fn());
    };
  }, []);

  // An armed bin must not survive the bar it was armed in: the next
  // selection would be one press from being deleted.
  useEffect(() => { if (!popup) setCutArmed(false); }, [popup]);

  // Latest callbacks for the document listeners below, which bind once.
  const onCreateRef = useRef(onCreate);
  onCreateRef.current = onCreate;
  const allowFormatRef = useRef(allowFormat);
  allowFormatRef.current = allowFormat;

  // Measure the bar whenever it (re)appears or its contents change (the ✕
  // remove button comes and goes), so placement uses its real width/height.
  const hasPopup = !!popup;
  const overlaps = !!popup?.overlaps || !!popup?.formatted;
  useLayoutEffect(() => {
    const el = barRef.current;
    if (!el) { if (size.w) setSize({ w: 0, h: 0 }); return; }
    const r = el.getBoundingClientRect();
    if (Math.round(r.width) !== size.w || Math.round(r.height) !== size.h) {
      setSize({ w: Math.round(r.width), h: Math.round(r.height) });
    }
  }, [hasPopup, overlaps, allowFormat, size.w, size.h]);

  // The seams cost a walk of the container and a computed style per element,
  // and this runs on every selection change AND on scroll — so the answer is
  // kept until the container or its text actually changes.
  const boundsRef = useRef({ el: null, text: null, bounds: [0] });
  const boundsFor = useCallback((container, text) => {
    const cache = boundsRef.current;
    if (cache.el === container && cache.text === text) return cache.bounds;
    const bounds = blockBoundaries(container);
    boundsRef.current = { el: container, text, bounds };
    return bounds;
  }, []);

  const computeFromSelection = useCallback(() => {
    const container = containerRef?.current;
    if (!container || typeof window === 'undefined') return null;
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0 || sel.isCollapsed) return null;
    const range = sel.getRangeAt(0);
    const offsets = rangeToOffsets(container, range);
    if (!offsets) return null; // collapsed or bleeding outside the container
    // v1 stem authoring: reject selections that touch a lab box / table (prose-only).
    if (rejectSelector) {
      const blocks = container.querySelectorAll(rejectSelector);
      for (const el of blocks) { if (range.intersectsNode(el)) return null; }
    }
    const rect = range.getBoundingClientRect();
    if (!rect || (rect.width === 0 && rect.height === 0)) return null;

    // Whole words, always. Letting go of the mouse a letter early used to
    // colour "ardiomyopath" and leave you to try again; the range is widened
    // to the words it touches before it is used for anything — the colour,
    // the overlap test, the cut and the unformat alike.
    //
    // Bounded by the rendered blocks, because the visible string runs one
    // straight into the next: a heading and its paragraph are two <p>s on
    // screen but no separator at all in the text, so without this, widening
    // "Some" reached back through the end of the heading above it.
    const visible = container.textContent || '';
    const snapped = snapToWords(visible, offsets.start, offsets.end, boundsFor(container, visible));

    const overlaps = (highlights || []).some((h) => h.start < snapped.end && h.end > snapped.start);
    // Is any of this bold/italic/underlined on screen? Formatting written
    // into the question renders exactly like a saved format span, so this
    // cannot tell them apart — and does not need to: the handler clears
    // whichever of the two is actually there.
    let formatted = false;
    if (onUnformat) {
      for (const el of container.querySelectorAll(FORMAT_TAGS)) {
        if (range.intersectsNode(el)) { formatted = true; break; }
      }
    }
    return {
      start: snapped.start,
      end: snapped.end,
      overlaps,
      formatted,
      x: rect.left + rect.width / 2,
      y: rect.top,
      yBottom: rect.bottom, // used when there is no room above (see render)
    };
  }, [containerRef, highlights, rejectSelector, boundsFor]);

  // Apply a colour/format to a computed selection.
  const applyTo = useCallback((sel, action) => {
    const container = containerRef?.current;
    if (!container || !sel) return;
    const visible = container.textContent || ''; // === toVisibleText (invariant)
    const ctx = captureContext(visible, sel.start, sel.end, 30);
    onCreateRef.current({ start: sel.start, end: sel.end, ...action, ...ctx });
    window.getSelection()?.removeAllRanges();
    setPopup(null);
  }, [containerRef]);

  useEffect(() => {
    const show = () => {
      const next = computeFromSelection();
      // Keep-on mode: apply straight away instead of offering the bar. Never
      // mid-drag (a scroll while sweeping would fire this), and a pinned
      // Bold/Italic only where this toolbar is allowed to format.
      if (next && sticky && !pointerDownRef.current && (sticky.color || allowFormatRef.current)) {
        applyTo(next, sticky.color ? { color: sticky.color } : { format: sticky.format });
        return;
      }
      setPopup(next);
    };
    const inToolbar = (e) => !!(e.target?.closest && e.target.closest('.expl-hl-toolbar'));

    // Pointer events rather than mouse events: on a phone a tap produces no
    // mousedown/mouseup at all in some browsers, so the mouse-only listeners
    // this used to have meant the toolbar simply never appeared on mobile.
    function onPointerDown(e) {
      if (inToolbar(e)) return;
      pointerDownRef.current = true;
      setPopup(null); // a new selection/tap elsewhere dismisses the toolbar
    }
    function onPointerUp(e) {
      pointerDownRef.current = false;
      if (inToolbar(e)) return;
      setTimeout(show, 0); // let the selection settle before measuring
    }

    // The other half of the mobile fix. Touch selections are made with the OS's
    // own drag handles, which are not page content — dragging them fires NO
    // pointerup on the document, so waiting for one leaves the toolbar hidden
    // forever. Showing it once the selection stops changing is the only signal
    // that survives. Suppressed while a pointer is down so a desktop click-drag
    // doesn't pop the toolbar up mid-sweep; onPointerUp covers that case.
    function onSelectionChange() {
      clearTimeout(settleRef.current);
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed) { setPopup(null); return; }
      const coarsePointer = typeof window !== 'undefined'
        && typeof window.matchMedia === 'function'
        && window.matchMedia('(pointer: coarse)').matches;
      settleRef.current = setTimeout(() => {
        if (!pointerDownRef.current) show();
      }, coarsePointer ? 700 : 250);
    }

    // Follow the selection instead of dismissing. Dismissing was fine on
    // desktop but bad on mobile, where selecting text often nudges the page:
    // the toolbar vanished and could never come back, because an unchanged
    // selection fires no further selectionchange.
    function onScroll() {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(show);
    }

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('pointerup', onPointerUp);
    document.addEventListener('pointercancel', onPointerUp);
    document.addEventListener('selectionchange', onSelectionChange);
    window.addEventListener('scroll', onScroll, true);
    return () => {
      clearTimeout(settleRef.current);
      cancelAnimationFrame(rafRef.current);
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('pointercancel', onPointerUp);
      document.removeEventListener('selectionchange', onSelectionChange);
      window.removeEventListener('scroll', onScroll, true);
    };
  }, [computeFromSelection, applyTo]);

  // What is selected RIGHT NOW wins over what was selected when the bar
  // appeared. On a phone the selection is dragged out with the OS's own
  // handles, which fire no pointer events on the document: the bar could still
  // be holding the single word a double-tap started with, so bolding a
  // sentence bolded only its first word. Tapping a button cannot collapse the
  // selection (pointerdown is prevented), so re-reading it here is safe.
  const liveSelection = () => computeFromSelection() || popup;

  const pick = (color) => {
    const sel = liveSelection();
    if (!sel) return;
    if (pinArmed) { setSticky({ color }); setPinArmed(false); }
    applyTo(sel, { color });
  };

  const pickFormat = (format) => {
    const sel = liveSelection();
    if (!sel) return;
    if (pinArmed) { setSticky({ format }); setPinArmed(false); }
    applyTo(sel, { format });
  };

  // Shown while keep-on mode is active, so it is never on without the player
  // being able to see it (and turn it off).
  const stickyName = sticky ? STICKY_NAMES[sticky.color || sticky.format] : '';
  const pill = sticky && pillOwners[0] === idRef.current
    ? createPortal(
      <div className="expl-hl-sticky" role="status">
        <span
          className={`expl-hl-sticky-chip${sticky.format ? ' is-format' : ''}`}
          style={sticky.color ? { background: SWATCH[sticky.color] } : undefined}
        >
          {sticky.format === 'bold' ? <strong>B</strong> : sticky.format === 'italic' ? <em>I</em> : null}
        </span>
        <span>Auto-{stickyName.toLowerCase()} on — everything you select gets it</span>
        <button type="button" className="expl-hl-sticky-off" onClick={() => setSticky(null)}>Turn off</button>
      </div>,
      document.body,
    )
    : null;

  const deleteText = () => {
    const sel = liveSelection();
    if (!sel || !onDeleteText) return;
    if (!cutArmed) { setCutArmed(true); return; }
    setCutArmed(false);
    // The visible text goes with the offsets. They were measured against it,
    // and the handler needs it to work out how this region's renderer relates
    // to the stored string — the stem shows markup literally, the explanation
    // parses it, and a cut that guesses wrong removes the wrong words.
    const container = containerRef?.current;
    onDeleteText(sel.start, sel.end, container?.textContent || '');
    window.getSelection()?.removeAllRanges();
    setPopup(null);
  };

  // Clearing formatting off the selection, from both places it can come
  // from: a saved highlight row, and markup in the question's own text. Both
  // are tried because on screen they are indistinguishable — whichever is
  // not there is a no-op.
  const removeOverlap = () => {
    const sel = liveSelection();
    if (!sel) return;
    if (sel.overlaps) onRemoveRange(sel.start, sel.end);
    if (sel.formatted && onUnformat) {
      onUnformat(sel.start, sel.end, containerRef?.current?.textContent || '');
    }
    window.getSelection()?.removeAllRanges();
    setPopup(null);
  };

  if (!popup) return pill;

  // Placed directly UNDER the selection, on every device (it used to float above
  // on desktop and dock to the bottom of the screen on touch, which put it far
  // from the text being highlighted). Below also keeps clear of the OS's own
  // Copy / Look Up callout, which phones put above a selection.
  //
  // The bar's real size is measured after it mounts (size state), so it can be
  // kept fully on screen horizontally, and flipped above the selection only when
  // there isn't room for it below.
  const coarse = typeof window !== 'undefined'
    && typeof window.matchMedia === 'function'
    && window.matchMedia('(pointer: coarse)').matches;
  // Touch selections have drag handles hanging under the last line; leave room
  // so the bar isn't sitting on top of them. Either way it drops well clear of
  // the next line or two, so the sentence right under the selection can still
  // be selected without the bar in the way.
  const GAP = closeToSelection ? (coarse ? 28 : 8) : (coarse ? 64 : 52);
  const EDGE = 8;
  const vw = typeof window !== 'undefined' ? window.innerWidth : 0;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 0;
  const w = size.w || 0;
  const h = size.h || 0;
  let left = popup.x - w / 2;
  if (vw && w) left = Math.min(Math.max(left, EDGE), Math.max(EDGE, vw - EDGE - w));
  let top = popup.yBottom + GAP;
  if (vh && h && top + h > vh - EDGE) {
    const above = popup.y - GAP - h;
    top = above >= EDGE ? above : Math.max(EDGE, vh - EDGE - h);
  }
  // Until measured, render invisibly at the target so the measurement is real.
  const style = { left, top, visibility: w ? 'visible' : 'hidden' };

  // PORTALLED TO <body>. The toolbar is position:fixed, and a fixed element is
  // positioned against the nearest ancestor carrying a transform, filter,
  // backdrop-filter or perspective — not the viewport. In the play screen it
  // renders inside .round-result, which runs an animation on `transform`, under
  // ancestors that use backdrop-filter. So "fixed to the bottom of the screen"
  // was resolving to the bottom of that tall panel: on a phone the colour bar
  // appeared far down the page instead of on screen.
  //
  // Rendering into <body> puts it outside every one of those containing blocks,
  // and keeps it correct against any future CSS on the play screen.
  return (<>{pill}{createPortal(
    <div
      ref={barRef}
      className="expl-hl-toolbar"
      style={style}
      // pointerdown, not mousedown: on touch this is what stops the tap from
      // collapsing the selection (and unmounting the toolbar) before the click
      // lands. Preventing pointerdown still leaves click to fire, so onClick
      // below — and keyboard activation — keep working.
      onPointerDown={(e) => e.preventDefault()}
    >
      {HIGHLIGHT_COLORS.map((c) => (
        <button
          key={c}
          type="button"
          className="expl-hl-swatch"
          title={`Highlight ${c}`}
          style={{ background: SWATCH[c] }}
          onClick={() => pick(c)}
        />
      ))}
      {allowFormat && (
        <>
          <span className="expl-hl-divider" />
          <button type="button" className="expl-hl-fmt" title="Bold (official)" onClick={() => pickFormat('bold')}>
            <strong>B</strong>
          </button>
          <button type="button" className="expl-hl-fmt" title="Italic (official)" onClick={() => pickFormat('italic')}>
            <em>I</em>
          </button>
        </>
      )}
      {(popup.overlaps || popup.formatted) && (
        <button
          type="button"
          className="expl-hl-remove"
          title={popup.overlaps
            ? 'Remove the highlight here'
            : 'Remove the bold / italic / underline here (saved for everyone)'}
          onClick={removeOverlap}
        >
          ✕
        </button>
      )}
      {/* Deleting the selected words from the question itself — not a
          highlight on it. Only for someone who can write to the bank, and it
          takes two presses. */}
      {onDeleteText && (
        <>
          <span className="expl-hl-divider" />
          <button
            type="button"
            className={`expl-hl-cut${cutArmed ? ' is-armed' : ''}`}
            aria-pressed={cutArmed}
            title={cutArmed
              ? 'Press again to delete the selected text from this question for everyone'
              : 'Delete the selected text from this question (saved for everyone)'}
            onClick={deleteText}
          >
            🗑{cutArmed && <span className="expl-hl-cut-text">delete?</span>}
          </button>
        </>
      )}
      <span className="expl-hl-divider" />
      <button
        type="button"
        className={`expl-hl-pin${pinArmed ? ' is-armed' : ''}`}
        aria-pressed={pinArmed}
        title={pinArmed
          ? 'Now pick a colour or B/I — it will apply to everything you select until you turn it off'
          : 'Keep on: pin a colour or B/I so every selection gets it automatically'}
        onClick={() => setPinArmed(a => !a)}
      >
        📌{pinArmed && <span className="expl-hl-pin-text">pick one</span>}
      </button>
    </div>,
    document.body
  )}</>);
}
