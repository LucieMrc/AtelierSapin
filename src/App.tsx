import React, { useEffect, useRef, useState } from 'react';
import { Moon, RotateCcw, Sun, Undo2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { TreeSvg } from './components/TreeSvg';
import {
  CategoryColorIcon,
  CategoryGarlandIcon,
  CategoryOrnamentIcon,
  CategoryShapeIcon,
  CategoryStarIcon,
  ColorSwatchSvg,
  GarlandOptionSvg,
  OrnamentOptionSvg,
  ShapeSilhouetteSvg,
  StarOptionSvg,
} from './components/TreeMiniIcons';
import {
  ActiveTool,
  BackdropMode,
  CategoryId,
  DrawnGarland,
  GARLAND_OPTIONS,
  ORNAMENT_OPTIONS,
  PlacedOrnament,
  PlacedStar,
  STAR_OPTIONS,
  SvgPoint,
  TREE_COLORS,
  TREE_SHAPES,
  TreeColor,
  TreeShape,
} from './types/tree';

interface DecorationSnapshot {
  placedStar: PlacedStar | null;
  placedOrnaments: PlacedOrnament[];
  drawnGarlands: DrawnGarland[];
}

interface TreeState extends DecorationSnapshot {
  shape: TreeShape;
  color: TreeColor;
  backdrop: BackdropMode;
}

const DEFAULT_STATE: TreeState = {
  shape: 'large',
  color: 'vert-fonce',
  placedStar: null,
  placedOrnaments: [],
  drawnGarlands: [],
  backdrop: 'clair',
};

const STORAGE_KEY = 'atelier-sapin-config-v4';

function loadInitialState(): TreeState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<TreeState>;
    return {
      shape: TREE_SHAPES.some((s) => s.id === parsed.shape)
        ? (parsed.shape as TreeShape)
        : DEFAULT_STATE.shape,
      color: TREE_COLORS.some((c) => c.id === parsed.color)
        ? (parsed.color as TreeColor)
        : DEFAULT_STATE.color,
      placedStar: parsed.placedStar ?? null,
      placedOrnaments: Array.isArray(parsed.placedOrnaments)
        ? parsed.placedOrnaments
        : [],
      drawnGarlands: Array.isArray(parsed.drawnGarlands)
        ? parsed.drawnGarlands
        : [],
      backdrop: parsed.backdrop === 'nuit' ? 'nuit' : 'clair',
    };
  } catch {
    return DEFAULT_STATE;
  }
}

interface RadialOptionItem {
  id: string;
  label: string;
  selected: boolean;
  onSelect: () => void;
  icon: React.ReactNode;
}

const DESKTOP_OFFSETS: Record<CategoryId, Array<{ dx: number; dy: number }>> = {
  etoile: [
    { dx: -78, dy: -16 },
    { dx: 0, dy: -56 },
    { dx: 78, dy: -16 },
  ],
  forme: [
    { dx: -60, dy: -56 },
    { dx: -84, dy: 0 },
    { dx: -60, dy: 56 },
  ],
  couleur: [
    { dx: -44, dy: -74 },
    { dx: -82, dy: -26 },
    { dx: -82, dy: 26 },
    { dx: -44, dy: 74 },
  ],
  guirlandes: [
    { dx: 60, dy: -56 },
    { dx: 84, dy: 0 },
    { dx: 60, dy: 56 },
  ],
  boules: [
    { dx: 44, dy: -74 },
    { dx: 82, dy: -26 },
    { dx: 82, dy: 26 },
    { dx: 44, dy: 74 },
  ],
};

const MOBILE_OFFSETS: Record<CategoryId, Array<{ dx: number; dy: number }>> = {
  forme: [
    { dx: -10, dy: -82 },
    { dx: 46, dy: -68 },
    { dx: 82, dy: -18 },
  ],
  couleur: [
    { dx: -60, dy: -68 },
    { dx: -20, dy: -100 },
    { dx: 32, dy: -94 },
    { dx: 72, dy: -54 },
  ],
  etoile: [
    { dx: -64, dy: -58 },
    { dx: 0, dy: -88 },
    { dx: 64, dy: -58 },
  ],
  guirlandes: [
    { dx: -64, dy: -58 },
    { dx: 0, dy: -88 },
    { dx: 64, dy: -58 },
  ],
  boules: [
    { dx: -86, dy: -16 },
    { dx: -70, dy: -66 },
    { dx: -30, dy: -100 },
    { dx: 14, dy: -78 },
  ],
};

const ORNAMENT_RADII = [10, 7.5, 11.5, 8.5, 12.5, 9];

export default function App() {
  const [state, setState] = useState<TreeState>(loadInitialState);
  const [undoStack, setUndoStack] = useState<DecorationSnapshot[]>([]);
  const [openCategory, setOpenCategory] = useState<CategoryId | null>(null);
  const [activeTool, setActiveTool] = useState<ActiveTool>(null);
  const [inProgressGarland, setInProgressGarland] = useState<DrawnGarland | null>(null);
  const isDrawingRef = useRef(false);
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenCategory(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const isNight = state.backdrop === 'nuit';

  const hasDecorations =
    state.placedStar !== null ||
    state.placedOrnaments.length > 0 ||
    state.drawnGarlands.length > 0;

  const isModified =
    state.shape !== DEFAULT_STATE.shape ||
    state.color !== DEFAULT_STATE.color ||
    state.backdrop !== DEFAULT_STATE.backdrop ||
    hasDecorations;

  const pushUndoSnapshot = (current: TreeState) => {
    setUndoStack((prev) => [
      ...prev.slice(-24),
      {
        placedStar: current.placedStar,
        placedOrnaments: current.placedOrnaments,
        drawnGarlands: current.drawnGarlands,
      },
    ]);
  };

  const handleUndo = () => {
    setUndoStack((prev) => {
      if (prev.length === 0) return prev;
      const last = prev[prev.length - 1];
      setState((curr) => ({
        ...curr,
        placedStar: last.placedStar,
        placedOrnaments: last.placedOrnaments,
        drawnGarlands: last.drawnGarlands,
      }));
      return prev.slice(0, -1);
    });
  };

  const handleReset = () => {
    setState(DEFAULT_STATE);
    setUndoStack([]);
    setActiveTool(null);
    setOpenCategory(null);
    setInProgressGarland(null);
  };

  const clientToSvgPoint = (clientX: number, clientY: number): SvgPoint | null => {
    const svg = svgRef.current;
    if (!svg) return null;
    const ctm = svg.getScreenCTM();
    if (ctm) {
      const pt = svg.createSVGPoint();
      pt.x = clientX;
      pt.y = clientY;
      const transformed = pt.matrixTransform(ctm.inverse());
      return {
        x: Math.max(8, Math.min(432, transformed.x)),
        y: Math.max(8, Math.min(527, transformed.y)),
      };
    }
    const rect = svg.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    return {
      x: Math.max(8, Math.min(432, ((clientX - rect.left) / rect.width) * 440)),
      y: Math.max(8, Math.min(527, ((clientY - rect.top) / rect.height) * 535)),
    };
  };

  const handleSvgPointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    e.stopPropagation();
    if (openCategory !== null) {
      setOpenCategory(null);
    }
    if (!activeTool) return;

    const pt = clientToSvgPoint(e.clientX, e.clientY);
    if (!pt) return;

    if (activeTool.type === 'star') {
      setState((curr) => {
        pushUndoSnapshot(curr);
        return {
          ...curr,
          placedStar: { style: activeTool.style, x: pt.x, y: pt.y },
        };
      });
      return;
    }

    if (activeTool.type === 'ornament') {
      setState((curr) => {
        pushUndoSnapshot(curr);
        const idx = curr.placedOrnaments.length;
        const newOrb: PlacedOrnament = {
          id: `orb-${Date.now()}-${idx}`,
          style: activeTool.style,
          x: pt.x,
          y: pt.y,
          r: ORNAMENT_RADII[idx % ORNAMENT_RADII.length],
          colorIndex: idx,
        };
        return {
          ...curr,
          placedOrnaments: [...curr.placedOrnaments, newOrb],
        };
      });
      return;
    }

    if (activeTool.type === 'garland') {
      e.currentTarget.setPointerCapture(e.pointerId);
      isDrawingRef.current = true;
      setInProgressGarland({
        id: `garland-${Date.now()}`,
        style: activeTool.style,
        points: [pt],
      });
    }
  };

  const handleSvgPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!isDrawingRef.current || activeTool?.type !== 'garland') return;
    const pt = clientToSvgPoint(e.clientX, e.clientY);
    if (!pt) return;

    setInProgressGarland((prev) => {
      if (!prev) return prev;
      const lastPt = prev.points[prev.points.length - 1];
      if (lastPt && Math.hypot(pt.x - lastPt.x, pt.y - lastPt.y) < 4) {
        return prev;
      }
      return {
        ...prev,
        points: [...prev.points, pt],
      };
    });
  };

  const commitInProgressGarland = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    setInProgressGarland((stroke) => {
      if (stroke && stroke.points.length >= 2) {
        setState((curr) => {
          pushUndoSnapshot(curr);
          return {
            ...curr,
            drawnGarlands: [...curr.drawnGarlands, stroke],
          };
        });
      }
      return null;
    });
  };

  const handleSvgPointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    commitInProgressGarland();
  };

  const handleSvgPointerCancel = (e: React.PointerEvent<SVGSVGElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    commitInProgressGarland();
  };

  const getOptionsForCategory = (cat: CategoryId): RadialOptionItem[] => {
    if (cat === 'forme') {
      return TREE_SHAPES.map((opt) => ({
        id: opt.id,
        label: opt.label,
        selected: state.shape === opt.id,
        onSelect: () => {
          setState((prev) => ({ ...prev, shape: opt.id }));
          setActiveTool(null);
        },
        icon: <ShapeSilhouetteSvg shape={opt.id} active={state.shape === opt.id} />,
      }));
    }
    if (cat === 'couleur') {
      return TREE_COLORS.map((opt) => ({
        id: opt.id,
        label: opt.label,
        selected: state.color === opt.id,
        onSelect: () => {
          setState((prev) => ({ ...prev, color: opt.id }));
          setActiveTool(null);
        },
        icon: <ColorSwatchSvg color={opt.id} />,
      }));
    }
    if (cat === 'etoile') {
      return STAR_OPTIONS.map((opt) => ({
        id: opt.id,
        label: opt.label,
        selected: activeTool?.type === 'star' && activeTool.style === opt.id,
        onSelect: () => {
          setActiveTool({ type: 'star', style: opt.id });
          setOpenCategory(null);
        },
        icon: <StarOptionSvg styleId={opt.id} />,
      }));
    }
    if (cat === 'guirlandes') {
      return GARLAND_OPTIONS.map((opt) => ({
        id: opt.id,
        label: opt.label,
        selected: activeTool?.type === 'garland' && activeTool.style === opt.id,
        onSelect: () => {
          setActiveTool({ type: 'garland', style: opt.id });
          setOpenCategory(null);
        },
        icon: <GarlandOptionSvg styleId={opt.id} />,
      }));
    }
    return ORNAMENT_OPTIONS.map((opt) => ({
      id: opt.id,
      label: opt.label,
      selected: activeTool?.type === 'ornament' && activeTool.style === opt.id,
      onSelect: () => {
        setActiveTool({ type: 'ornament', style: opt.id });
        setOpenCategory(null);
      },
      icon: <OrnamentOptionSvg styleId={opt.id} />,
    }));
  };

  const toggleCategory = (cat: CategoryId) => {
    setOpenCategory((prev) => (prev === cat ? null : cat));
  };

  const renderCategoryTrigger = (
    cat: CategoryId,
    label: string,
    icon: React.ReactNode,
    isToolActive: boolean,
    offsets: Array<{ dx: number; dy: number }>,
    isMobile = false
  ) => {
    const isOpen = openCategory === cat;
    const options = isOpen ? getOptionsForCategory(cat) : [];

    return (
      <div
        className="flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative flex items-center justify-center">
          {/* Round Icon-Only Radial Options */}
          <AnimatePresence>
            {isOpen &&
              options.map((opt, idx) => {
                const pos = offsets[idx] ?? { dx: 0, dy: -70 };
                return (
                  <motion.button
                    key={opt.id}
                    type="button"
                    initial={{ opacity: 0, scale: 0.6, x: 0, y: 0 }}
                    animate={{ opacity: 1, scale: 1, x: pos.dx, y: pos.dy }}
                    exit={{ opacity: 0, scale: 0.6, x: 0, y: 0 }}
                    transition={{
                      duration: 0.18,
                      delay: idx * 0.02,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    onClick={opt.onSelect}
                    aria-pressed={opt.selected}
                    aria-label={opt.label}
                    className={`absolute left-1/2 top-1/2 -ml-6 -mt-6 z-30 w-12 h-12 rounded-full flex items-center justify-center transition-transform hover:scale-105 active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F5E25] ${
                      opt.selected
                        ? isNight
                          ? 'bg-[#264139] ring-2 ring-[#F4B22A] shadow-md'
                          : 'bg-white ring-2 ring-[#2F5E25] shadow-md'
                        : isNight
                          ? 'bg-[#1F342E] hover:bg-[#29443C] shadow-sm'
                          : 'bg-white hover:bg-[#FAF8F4] shadow-sm'
                    }`}
                  >
                    {opt.icon}
                  </motion.button>
                );
              })}
          </AnimatePresence>

          {/* Background-Free Larger Category Icon Trigger */}
          <button
            type="button"
            onClick={() => toggleCategory(cat)}
            aria-expanded={isOpen}
            aria-label={label}
            className={`relative z-20 flex items-center justify-center bg-transparent transition-transform duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F5E25] ${
              isMobile ? 'w-12 h-12' : 'w-16 h-16'
            } ${
              isOpen || isToolActive
                ? 'scale-112'
                : 'hover:scale-108 active:scale-95'
            }`}
          >
            {icon}
          </button>
        </div>

        <span
          className={`mt-1 text-xs font-medium tracking-wide whitespace-nowrap transition-opacity ${
            isOpen || isToolActive ? 'opacity-100 font-semibold' : 'opacity-80'
          } ${isNight ? 'text-[#E3ECE6]' : 'text-[#283B24]'}`}
        >
          {label}
        </span>
      </div>
    );
  };

  return (
    <div
      onClick={() => setOpenCategory(null)}
      className={`h-dvh w-screen overflow-hidden flex flex-col select-none transition-colors duration-300 ${
        isNight ? 'bg-[#162621] text-[#F1F5F2]' : 'bg-[#F7F5F0] text-[#1E2B1D]'
      }`}
    >
      {/* Subtle full-screen floor horizon */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-x-0 bottom-0 h-[21dvh] transition-colors duration-300 ${
          isNight ? 'bg-[#111E1A]' : 'bg-[#EFECE4]'
        }`}
      />

      {/* Minimal Futura Header (no export button) */}
      <header
        onClick={(e) => e.stopPropagation()}
        className="relative z-30 w-full h-12 shrink-0 px-5 sm:px-8 flex items-center justify-between gap-4"
      >
        <h1 className="font-display text-xl sm:text-2xl font-semibold tracking-wide whitespace-nowrap shrink-0">
          Atelier Sapin
        </h1>

        <div className="flex items-center gap-1.5 shrink-0">
          {undoStack.length > 0 && (
            <button
              type="button"
              onClick={handleUndo}
              aria-label="Annuler la dernière action"
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                isNight
                  ? 'text-[#E3ECE6] hover:bg-[#233A33]'
                  : 'text-[#283B24] hover:bg-[#EAE6DC]'
              }`}
            >
              <Undo2 className="w-4.5 h-4.5" aria-hidden="true" />
            </button>
          )}

          {isModified && (
            <button
              type="button"
              onClick={handleReset}
              aria-label="Réinitialiser le sapin"
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                isNight
                  ? 'text-[#E3ECE6] hover:bg-[#233A33]'
                  : 'text-[#283B24] hover:bg-[#EAE6DC]'
              }`}
            >
              <RotateCcw className="w-4.5 h-4.5" aria-hidden="true" />
            </button>
          )}

          <button
            type="button"
            onClick={() =>
              setState((prev) => ({
                ...prev,
                backdrop: prev.backdrop === 'clair' ? 'nuit' : 'clair',
              }))
            }
            aria-label={isNight ? 'Passer en mode jour' : 'Passer en mode nuit'}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
              isNight
                ? 'text-[#F4B22A] hover:bg-[#233A33]'
                : 'text-[#283B24] hover:bg-[#EAE6DC]'
            }`}
          >
            {isNight ? (
              <Sun className="w-4.5 h-4.5" aria-hidden="true" />
            ) : (
              <Moon className="w-4.5 h-4.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {/* Main Full-Screen Interactive Stage */}
      <main className="relative z-10 flex-1 min-h-0 w-full max-w-5xl mx-auto flex flex-col md:block px-3 sm:px-6">
        {/* Center Sapin SVG */}
        <div className="flex-1 min-h-0 w-full h-full flex items-center justify-center md:pt-36 md:pb-4">
          <div className="h-full max-h-[58dvh] md:max-h-[65dvh] w-auto aspect-[440/535] flex items-center justify-center">
            <TreeSvg
              svgRef={svgRef}
              shape={state.shape}
              color={state.color}
              placedStar={state.placedStar}
              placedOrnaments={state.placedOrnaments}
              drawnGarlands={state.drawnGarlands}
              inProgressGarland={inProgressGarland}
              activeTool={activeTool}
              backdrop={state.backdrop}
              onSvgPointerDown={handleSvgPointerDown}
              onSvgPointerMove={handleSvgPointerMove}
              onSvgPointerUp={handleSvgPointerUp}
              onSvgPointerCancel={handleSvgPointerCancel}
              className="w-full h-full"
            />
          </div>
        </div>

        {/* DESKTOP: Surrounding Background-Free Larger Icons */}
        <div className="hidden md:block">
          {/* Top above tree: Étoile */}
          <div className="absolute top-[52px] left-1/2 -translate-x-1/2 z-30">
            {renderCategoryTrigger(
              'etoile',
              'Étoile',
              <CategoryStarIcon className="w-15 h-15" />,
              activeTool?.type === 'star',
              DESKTOP_OFFSETS.etoile
            )}
          </div>

          {/* Left upper: Forme */}
          <div className="absolute top-[34%] left-[104px] lg:left-[132px] -translate-y-1/2 z-30">
            {renderCategoryTrigger(
              'forme',
              'Forme',
              <CategoryShapeIcon className="w-16 h-16" />,
              false,
              DESKTOP_OFFSETS.forme
            )}
          </div>

          {/* Left lower: Couleurs */}
          <div className="absolute top-[66%] left-[104px] lg:left-[132px] -translate-y-1/2 z-30">
            {renderCategoryTrigger(
              'couleur',
              'Couleurs',
              <CategoryColorIcon className="w-16 h-16" />,
              false,
              DESKTOP_OFFSETS.couleur
            )}
          </div>

          {/* Right upper: Guirlandes */}
          <div className="absolute top-[34%] right-[104px] lg:right-[132px] -translate-y-1/2 z-30">
            {renderCategoryTrigger(
              'guirlandes',
              'Guirlandes',
              <CategoryGarlandIcon className="w-16 h-16" />,
              activeTool?.type === 'garland',
              DESKTOP_OFFSETS.guirlandes
            )}
          </div>

          {/* Right lower: Boules */}
          <div className="absolute top-[66%] right-[104px] lg:right-[132px] -translate-y-1/2 z-30">
            {renderCategoryTrigger(
              'boules',
              'Boules',
              <CategoryOrnamentIcon className="w-16 h-16" />,
              activeTool?.type === 'ornament',
              DESKTOP_OFFSETS.boules
            )}
          </div>
        </div>

        {/* MOBILE: Bottom 5-Icon Dock Below Tree */}
        <nav
          aria-label="Outils de personnalisation"
          className="md:hidden shrink-0 w-full max-w-md mx-auto pb-3 pt-1 z-30"
        >
          <div className="grid grid-cols-5 gap-1 items-end">
            {renderCategoryTrigger(
              'forme',
              'Forme',
              <CategoryShapeIcon className="w-12 h-12" />,
              false,
              MOBILE_OFFSETS.forme,
              true
            )}
            {renderCategoryTrigger(
              'couleur',
              'Couleurs',
              <CategoryColorIcon className="w-12 h-12" />,
              false,
              MOBILE_OFFSETS.couleur,
              true
            )}
            {renderCategoryTrigger(
              'etoile',
              'Étoile',
              <CategoryStarIcon className="w-12 h-12" />,
              activeTool?.type === 'star',
              MOBILE_OFFSETS.etoile,
              true
            )}
            {renderCategoryTrigger(
              'guirlandes',
              'Guirlandes',
              <CategoryGarlandIcon className="w-12 h-12" />,
              activeTool?.type === 'garland',
              MOBILE_OFFSETS.guirlandes,
              true
            )}
            {renderCategoryTrigger(
              'boules',
              'Boules',
              <CategoryOrnamentIcon className="w-12 h-12" />,
              activeTool?.type === 'ornament',
              MOBILE_OFFSETS.boules,
              true
            )}
          </div>
        </nav>
      </main>
    </div>
  );
}
