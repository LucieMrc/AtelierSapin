import React from 'react';
import {
  GarlandStyle,
  OrnamentStyle,
  StarStyle,
  TreeColor,
  TreeShape,
} from '../types/tree';

export const ShapeSilhouetteSvg: React.FC<{
  shape: TreeShape;
  active?: boolean;
}> = ({ shape, active = true }) => {
  const fill = active ? '#2F5E25' : '#657369';
  const trunkFill = active ? '#D85337' : '#9AA39C';

  if (shape === 'fin') {
    return (
      <svg viewBox="0 0 40 48" className="w-7 h-8 shrink-0" aria-hidden="true">
        <rect x="17" y="38" width="6" height="7" rx="2.5" fill={trunkFill} />
        <path
          d="M20 4 C22 10, 24 14, 27 16 C29 15, 29 12, 27.5 11.5 C26.5 12, 27 14, 28 14 C30 14, 30 18, 25 19 L22.5 19 C25 23, 27.5 26, 30 27.5 C32 26, 32 23.5, 30.5 23 C29.5 23.5, 30 25, 31 25 C33 25.5, 32.5 29.5, 27 30 L24 30 C27 34, 29.5 36.5, 31.5 37.5 C33.5 36, 33.5 33.5, 32 33 C31 33.5, 31.5 35, 32.5 35 C34.5 35.5, 34 39.5, 28 40 Q20 41, 12 40 C6 39.5, 5.5 35.5, 7.5 35 C8.5 35, 9 33.5, 8 33 C6.5 33.5, 6.5 36, 8.5 37.5 C10.5 36.5, 13 34, 16 30 L13 30 C7.5 29.5, 7 25.5, 9 25 C10 25, 10.5 23.5, 9.5 23 C8 23.5, 8 26, 10 27.5 C12.5 26, 15 23, 17.5 19 L15 19 C10 18, 10 14, 12 14 C13 14, 13.5 12, 12.5 11.5 C11 12, 11 15, 13 16 C16 14, 18 10, 20 4 Z"
          fill={fill}
        />
      </svg>
    );
  }

  if (shape === 'large') {
    return (
      <svg viewBox="0 0 48 48" className="w-8 h-8 shrink-0" aria-hidden="true">
        <rect x="20" y="38" width="8" height="7" rx="3" fill={trunkFill} />
        <path
          d="M24 8 C27 14, 31 17, 35 19 C38 18, 38 14.5, 36 14 C34.8 14.5, 35.5 16.5, 36.8 16.5 C39 16.5, 39 21.5, 32.5 22 L28.5 22 C33 26, 36.5 28.5, 40 29.5 C43 28, 43 24.5, 41 24 C39.8 24.5, 40.5 26.5, 41.8 26.5 C44 27, 43.5 32, 35.5 32.5 L30.5 32.5 C35 36, 38.5 38, 42.5 38.5 C45 37, 45 33.5, 43 33 C41.8 33.5, 42.5 35.5, 43.8 35.5 C46 36, 45.5 41, 36.5 41 Q24 42.5, 11.5 41 C2.5 41, 2 36, 4.2 35.5 C5.5 35.5, 6.2 33.5, 5 33 C3 33.5, 3 37, 5.5 38.5 C9.5 38, 13 36, 17.5 32.5 L12.5 32.5 C4.5 32, 4 27, 6.2 26.5 C7.5 26.5, 8.2 24.5, 7 24 C5 24.5, 5 28, 8 29.5 C11.5 28.5, 15 26, 19.5 22 L15.5 22 C9 21.5, 9 16.5, 11.2 16.5 C12.5 16.5, 13.2 14.5, 12 14 C10 14.5, 10 18, 13 19 C17 17, 21 14, 24 8 Z"
          fill={fill}
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 40 48" className="w-7 h-8 shrink-0" aria-hidden="true">
      <rect x="17" y="39" width="6" height="6" rx="2.5" fill={trunkFill} />
      <path
        d="M20.5 2 C22 7, 24 10, 26.5 11.5 C28 10.5, 28 8.5, 26.8 8.2 C26 8.6, 26.5 10, 27.3 10 C29 10, 29 13.5, 24.5 14 L22.5 14 C25 17, 27 19.5, 29 20.5 C30.8 19.5, 30.8 17, 29.5 16.6 C28.6 17, 29.2 18.5, 30 18.5 C31.8 18.8, 31.4 22.5, 26.5 23 L24 23 C26.8 26.5, 29 28.5, 31.5 29.5 C33.2 28.5, 33.2 26, 32 25.6 C31 26, 31.6 27.5, 32.4 27.5 C34.2 27.8, 33.8 31.5, 28 32 L25 32 C28 35, 30.5 37, 33 38 C34.8 36.8, 34.8 34.5, 33.5 34 C32.5 34.5, 33.2 36, 34 36 C35.8 36.4, 35.4 40.2, 29 40.5 Q20 41.5, 11 40.5 C4.6 40.2, 4.2 36.4, 6 36 C6.8 36, 7.5 34.5, 6.5 34 C5.2 34.5, 5.2 36.8, 7 38 C9.5 37, 12 35, 15 32 L12 32 C6.2 31.5, 5.8 27.8, 7.6 27.5 C8.4 27.5, 9 26, 8 25.6 C6.8 26, 6.8 28.5, 8.5 29.5 C11 28.5, 13.2 26.5, 16 23 L13.5 23 C8.6 22.5, 8.2 18.8, 10 18.5 C10.8 18.5, 11.4 17, 10.5 16.6 C9.2 17, 9.2 19.5, 11 20.5 C13 19.5, 15 17, 17.5 14 L15.5 14 C11 13.5, 11 10, 12.7 10 C13.5 10, 14 8.6, 13.2 8.2 C12 8.5, 12 10.5, 13.5 11.5 C16 10, 18 7, 20.5 2 Z"
        fill={fill}
      />
    </svg>
  );
};

export const ColorSwatchSvg: React.FC<{ color: TreeColor }> = ({ color }) => {
  if (color === 'vert-fonce') {
    return (
      <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" aria-hidden="true">
        <circle cx="18" cy="18" r="15" fill="#2F5E25" />
      </svg>
    );
  }
  if (color === 'vert-clair') {
    return (
      <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" aria-hidden="true">
        <circle cx="18" cy="18" r="15" fill="#5A9A49" />
      </svg>
    );
  }
  if (color === 'blanc') {
    return (
      <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" aria-hidden="true">
        <circle cx="18" cy="18" r="15" fill="#DCE5DD" />
        <circle cx="18" cy="18" r="11.5" fill="#FFFFFF" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" aria-hidden="true">
      <circle cx="18" cy="18" r="15" fill="#2F5E25" />
      <path d="M5.5 13 C9 10, 13 8, 18 8 C23 8, 27 10, 30.5 13 Q24 16.5, 18 14 Q12 16.5, 5.5 13 Z" fill="#FFFFFF" />
      <circle cx="13" cy="22" r="2.2" fill="#FFFFFF" />
      <circle cx="23" cy="24" r="2.6" fill="#FFFFFF" />
    </svg>
  );
};

export const StarOptionSvg: React.FC<{ styleId: StarStyle }> = ({ styleId }) => {
  if (styleId === 'doree') {
    return (
      <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" aria-hidden="true">
        <path
          d="M18 4 L21.8 12.6 L31 13.6 L24.1 19.9 L26.1 29 L18 24.3 L9.9 29 L11.9 19.9 L5 13.6 L14.2 12.6 Z"
          fill="#F4B22A"
        />
      </svg>
    );
  }
  if (styleId === 'polaire') {
    return (
      <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" aria-hidden="true">
        <path
          d="M18 3 L20.5 12.5 L28.5 7.5 L23.5 15.5 L33 18 L23.5 20.5 L28.5 28.5 L20.5 23.5 L18 33 L15.5 23.5 L7.5 28.5 L12.5 20.5 L3 18 L12.5 15.5 L7.5 7.5 L15.5 12.5 Z"
          fill="#F9D356"
        />
        <circle cx="18" cy="18" r="3.5" fill="#FFF3B8" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" aria-hidden="true">
      <path
        d="M18 4 L21.8 12.6 L31 13.6 L24.1 19.9 L26.1 29 L18 24.3 L9.9 29 L11.9 19.9 L5 13.6 L14.2 12.6 Z"
        fill="#DF5135"
      />
    </svg>
  );
};

export const GarlandOptionSvg: React.FC<{ styleId: GarlandStyle }> = ({ styleId }) => {
  if (styleId === 'ruban-rouge') {
    return (
      <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" aria-hidden="true">
        <path
          d="M4 13 Q18 22, 32 13 L32 18 Q18 27, 4 18 Z"
          fill="#DF5135"
        />
        <path
          d="M5 22 Q18 29, 31 21 L31 25.5 Q18 33.5, 5 26.5 Z"
          fill="#DF5135"
        />
      </svg>
    );
  }
  if (styleId === 'perles-or') {
    return (
      <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" aria-hidden="true">
        <circle cx="6" cy="15" r="3.2" fill="#F4B22A" />
        <circle cx="12" cy="19.5" r="2.6" fill="#FAD06C" />
        <circle cx="18" cy="21.5" r="3.4" fill="#F4B22A" />
        <circle cx="24" cy="19.5" r="2.6" fill="#FAD06C" />
        <circle cx="30" cy="15" r="3.2" fill="#F4B22A" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" aria-hidden="true">
      <path d="M4 14 Q18 23, 32 14 L32 16.5 Q18 25.5, 4 16.5 Z" fill="#2F5E25" />
      <circle cx="8" cy="20" r="3.2" fill="#FFE270" />
      <circle cx="18" cy="24" r="3.4" fill="#FFB946" />
      <circle cx="28" cy="20" r="3.2" fill="#FFE270" />
    </svg>
  );
};

export const OrnamentOptionSvg: React.FC<{ styleId: OrnamentStyle }> = ({ styleId }) => {
  if (styleId === 'dorees') {
    return (
      <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" aria-hidden="true">
        <circle cx="13" cy="14" r="6" fill="#F5A623" />
        <circle cx="24" cy="22" r="7" fill="#F9C04E" />
        <circle cx="11" cy="25" r="4" fill="#F5A623" />
      </svg>
    );
  }
  if (styleId === 'rouges') {
    return (
      <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" aria-hidden="true">
        <circle cx="13" cy="14" r="6" fill="#DF5135" />
        <circle cx="24" cy="22" r="7" fill="#EC6D52" />
        <circle cx="11" cy="25" r="4" fill="#DF5135" />
      </svg>
    );
  }
  if (styleId === 'multicolores') {
    return (
      <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" aria-hidden="true">
        <circle cx="12" cy="13" r="5.5" fill="#DF5135" />
        <circle cx="24" cy="14" r="5.5" fill="#F5A623" />
        <circle cx="13" cy="25" r="5.5" fill="#60AD92" />
        <circle cx="24" cy="24" r="5" fill="#E8BBA2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" aria-hidden="true">
      <circle cx="18" cy="18" r="15" fill="#DCE5DD" />
      <circle cx="13" cy="14" r="5.5" fill="#FFFFFF" />
      <circle cx="23" cy="22" r="6.5" fill="#F3F8FC" />
      <circle cx="11" cy="24" r="3.5" fill="#FFFFFF" />
    </svg>
  );
};

/* Larger Category Icons (no background) */
export const CategoryShapeIcon: React.FC<{ className?: string }> = ({
  className = 'w-14 h-14',
}) => (
  <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
    <rect x="17" y="31" width="6" height="6" rx="2.5" fill="#D85337" />
    <path
      d="M20 4 C22.5 10, 26 14.5, 30 16 C31.8 15.2, 31.8 12.5, 30.4 12.2 C29.4 12.6, 30 14.2, 31 14.2 C32.8 14.2, 32.5 18.2, 27 18.8 L24 18.8 C27.5 22.8, 30.5 25.5, 33.5 26.8 C35.2 25.6, 35.2 22.8, 33.8 22.5 C32.8 22.8, 33.5 24.5, 34.4 24.5 C36.2 24.8, 35.8 29, 29.5 29.5 Q20 31.8, 10.5 29.5 C4.2 29, 3.8 24.8, 5.6 24.5 C6.5 24.5, 7.2 22.8, 6.2 22.5 C4.8 22.8, 4.8 25.6, 6.5 26.8 C9.5 25.5, 12.5 22.8, 16 18.8 L13 18.8 C7.5 18.2, 7.2 14.2, 9 14.2 C10 14.2, 10.6 12.6, 9.6 12.2 C8.2 12.5, 8.2 15.2, 10 16 C14 14.5, 17.5 10, 20 4 Z"
      fill="#2F5E25"
    />
  </svg>
);

export const CategoryColorIcon: React.FC<{ className?: string }> = ({
  className = 'w-14 h-14',
}) => (
  <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
    <circle cx="14" cy="15" r="8" fill="#2F5E25" />
    <circle cx="26" cy="15" r="8" fill="#5A9A49" />
    <circle cx="20" cy="26" r="8" fill="#D5E0D7" />
    <circle cx="20" cy="26" r="5.5" fill="#FFFFFF" />
  </svg>
);

export const CategoryStarIcon: React.FC<{ className?: string }> = ({
  className = 'w-14 h-14',
}) => (
  <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
    <path
      d="M20 4 L24.4 13.8 L35 15 L27.1 22.2 L29.4 32.8 L20 27.4 L10.6 32.8 L12.9 22.2 L5 15 L15.6 13.8 Z"
      fill="#F4B22A"
    />
  </svg>
);

export const CategoryGarlandIcon: React.FC<{ className?: string }> = ({
  className = 'w-14 h-14',
}) => (
  <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
    <path d="M4 13 Q20 25, 36 13 L36 19 Q20 31, 4 19 Z" fill="#DF5135" />
    <circle cx="10" cy="28" r="3" fill="#F4B22A" />
    <circle cx="20" cy="31" r="3.4" fill="#F4B22A" />
    <circle cx="30" cy="28" r="3" fill="#F4B22A" />
  </svg>
);

export const CategoryOrnamentIcon: React.FC<{ className?: string }> = ({
  className = 'w-14 h-14',
}) => (
  <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
    <rect x="17" y="5" width="6" height="4.5" rx="1.8" fill="#F4B22A" />
    <circle cx="20" cy="22.5" r="13" fill="#DF5135" />
    <circle cx="16" cy="18" r="2.8" fill="#F08069" />
  </svg>
);
