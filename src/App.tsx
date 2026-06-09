import React, { useState, useEffect, useCallback, useRef } from "react";

// === ICONOS SVG PERSONALIZADOS (Evitan errores de importación en CodeSandbox) ===
const ChevronLeft = ({ className = "w-6 h-6" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
    className={className}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15.75 19.5L8.25 12l7.5-7.5"
    />
  </svg>
);

const ChevronRight = ({ className = "w-6 h-6" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
    className={className}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M8.25 4.5l7.5 7.5-7.5 7.5"
    />
  </svg>
);

const Play = ({ className = "w-6 h-6" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="currentColor"
    viewBox="0 0 24 24"
    className={className}
  >
    <path d="M8 5v14l11-7z" />
  </svg>
);

const Pause = ({ className = "w-6 h-6" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="currentColor"
    viewBox="0 0 24 24"
    className={className}
  >
    <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
  </svg>
);

const Upload = ({ className = "w-6 h-6" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
    className={className}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
    />
  </svg>
);

const Settings = ({ className = "w-6 h-6" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
    className={className}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.43l-1.003.828c-.293.241-.438.613-.43.992a7.723 7.723 0 010 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.43l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.991l-1.004-.827a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.645-.869l.214-1.28z"
    />
    <circle cx={12} cy={12} r={3} />
  </svg>
);

const ImageIcon = ({ className = "w-6 h-6" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
    className={className}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
    />
  </svg>
);

const Edit2 = ({ className = "w-6 h-6" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
    className={className}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10"
    />
  </svg>
);

const Check = ({ className = "w-6 h-6" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
    className={className}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M4.5 12.75l6 6 9-13.5"
    />
  </svg>
);

const X = ({ className = "w-6 h-6" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
    className={className}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M6 18L18 6M6 6l12 12"
    />
  </svg>
);

const Trash2 = ({ className = "w-6 h-6" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
    className={className}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M14.74 9l-.346 9m-4.788 0L9.24 9m4.788 0a.5.5 0 01.75.45v.07a16.007 16.007 0 01-2.4 1.15m-1.92 0L10.1 5.37a.5.5 0 00-.7-.4L4.82 5h14.36M15 8.25V18a3 3 0 01-6 0V8.25m-9 0h18"
    />
  </svg>
);

const Calendar = ({ className = "w-6 h-6" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
    className={className}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5"
    />
  </svg>
);

const Users = ({ className = "w-6 h-6" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
    className={className}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.115a4.125 4.125 0 01-7.5 0c0-.115.003-.23.008-.345m0 0a8.96 8.96 0 002.3-.372 8.967 8.967 0 004.12-.952 4.125 4.125 0 00-7.533-2.493M11.5 13a3.5 3.5 0 11-7 0 3.5 3.5 0 017 0zm6.5-1.5a3 3 0 11-6 0 3 3 0 016 0z"
    />
  </svg>
);

const Folder = ({ className = "w-6 h-6" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
    className={className}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M2.25 12.75V12A2.25 2.25 0 014.5 9.75h15A2.25 2.25 0 0121.75 12v.75m-19.5 0A2.25 2.25 0 004.5 15h15a2.25 2.25 0 002.25-2.25m-19.5 0v.25A2.25 2.25 0 004.5 18h15a2.25 2.25 0 002.25-2.25v-.25m-19.5 0V7.5A2.25 2.25 0 014.5 5.25h4.156c.552 0 1.077.24 1.438.66l1.22 1.464a.75.75 0 00.563.266h5.373a2.25 2.25 0 012.25 2.25v1.375"
    />
  </svg>
);

const Grid = ({ className = "w-6 h-6" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
    className={className}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z"
    />
  </svg>
);

const Video = ({ className = "w-6 h-6" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
    className={className}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
    />
  </svg>
);

const Sparkles = ({ className = "w-6 h-6" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
    className={className}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9.813 15.904L9 21L8.188 15.904L3 15L8.188 14.096L9 9L9.813 14.096L15 15L9.813 15.904z"
    />
  </svg>
);

const Music = ({ className = "w-6 h-6" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
    className={className}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9 9l10-2v11a3 3 0 11-4-2.83V5.41l10-2v11a3 3 0 11-4-2.83"
    />
  </svg>
);

const Clock = ({ className = "w-6 h-6" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
    className={className}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
);

const Heart = ({ className = "w-6 h-6" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
    className={className}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
    />
  </svg>
);

const Tag = ({ className = "w-6 h-6" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
    className={className}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9.53 16.122l5.657-5.656a3 3 0 114.243-4.243l-5.657 5.656a3 3 0 11-4.243 4.243zm0 0L3.873 10.46a3 3 0 010-4.243l5.657-5.657a3 3 0 014.243 0l5.657 5.657a3 3 0 010 4.243l-5.657 5.657a3 3 0 01-4.243 0z"
    />
  </svg>
);

const Volume2 = ({ className = "w-6 h-6" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
    className={className}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z"
    />
  </svg>
);

const CheckSquare = ({ className = "w-6 h-6" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
    className={className}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
);

const Square = ({ className = "w-6 h-6" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
    className={className}
  >
    <rect
      x={3}
      y={3}
      width={18}
      height={18}
      rx={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Maximize2 = ({ className = "w-6 h-6" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
    className={className}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3.75 3.75h4.5m0-4.5v4.5m12 0h-4.5m0 0v-4.5m0 16.5h4.5m0 0V15.75M3.75 15.75h4.5m0 0v4.5m12-12l-5.25 5.25m-6.75 6.75l5.25-5.25"
    />
  </svg>
);

const Minimize2 = ({ className = "w-6 h-6" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
    className={className}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9 9V3.75m0 5.25H3.75m16.5 0H15m0 0V3.75m-6 16.5V15m0 0H3.75m16.5 0h-5.25m0 0v5.25"
    />
  </svg>
);

const Eye = ({ className = "w-6 h-6" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
    className={className}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
    />
    <circle cx={12} cy={12} r={3} />
  </svg>
);

const EyeOff = ({ className = "w-6 h-6" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
    className={className}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88"
    />
  </svg>
);

const Database = ({ className = "w-6 h-6" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
    className={className}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75m-16.5-3.75v3.75"
    />
  </svg>
);

// Imágenes de prueba iniciales robustas y optimizadas
const defaultImages = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?auto=format&fit=crop&q=80&w=1200",
    title: "Aventura en la Montaña",
    date: "2026-01-15",
    album: "Viajes",
    people: [],
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800",
    title: "Retrato de Juan",
    date: "2026-02-10",
    album: "Amigos",
    people: ["Juan"],
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800",
    title: "Retrato de Sofía",
    date: "2026-03-05",
    album: "Familia",
    people: ["Sofía"],
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1200",
    title: "Celebración de Cumpleaños",
    date: "2026-04-20",
    album: "Eventos",
    people: ["Juan", "Sofía"],
  },
  {
    id: 5,
    url: "https://images.unsplash.com/photo-1682687220063-4742bd7fd538?auto=format&fit=crop&q=80&w=1200",
    title: "Atardecer Dorado",
    date: "2026-05-18",
    album: "Viajes",
    people: [],
  },
];

export default function App() {
  const [images, setImages] = useState(defaultImages);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [transitionType, setTransitionType] = useState("kenburns"); // fade, slide, zoom, kenburns
  const [direction, setDirection] = useState("right");
  const [animationKey, setAnimationKey] = useState(0);
  const fileInputRef = useRef(null);
  const audioInputRef = useRef(null);
  const mainViewerRef = useRef(null); // Ref para el modo pantalla completa

  // Navegación de Pestañas
  const [activeTab, setActiveTab] = useState("gallery"); // gallery, manager, timeline, collage

  // Control de visibilidad de barra lateral
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Pantalla completa de HTML5
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Estado para importar desde Google Drive
  const [driveUrlInput, setDriveUrlInput] = useState("");
  const [drivePhotoTitle, setDrivePhotoTitle] = useState("");
  const [showDriveModal, setShowDriveModal] = useState(false);

  // Estado de edición de metadatos de fotos
  const [editingImageId, setEditingImageId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDate, setEditDate] = useState("");
  const [editAlbum, setEditAlbum] = useState("");
  const [editPeople, setEditPeople] = useState("");

  // Filtros activos
  const [selectedAlbum, setSelectedAlbum] = useState("Todos");
  const [peopleFilter, setPeopleFilter] = useState("Todos"); // Todos, Solo1, Multi, Nadie
  const [searchQuery, setSearchQuery] = useState("");

  // Control de fotos seleccionadas expresamente por el usuario
  const [selectedPhotoIds, setSelectedPhotoIds] = useState(
    defaultImages.map((img) => img.id)
  );

  // Audio Personalizado y Modo Película
  const [enableMovieMode, setEnableMovieMode] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [customAudioUrl, setCustomAudioUrl] = useState(null);
  const [customAudioName, setCustomAudioName] = useState("");
  const [audioSourceType, setAudioSourceType] = useState("synth"); // synth, custom

  const audioCtxRef = useRef(null);
  const synthIntervalRef = useRef(null);
  const audioPlayerRef = useRef(null);

  // Configuración del Collage
  const [collageStyle, setCollageStyle] = useState("grid"); // grid, polaroid, clean

  // Carga automática de Tailwind CSS
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://cdn.tailwindcss.com";
    script.async = true;
    document.head.appendChild(script);
    return () => {
      document.head.removeChild(script);
    };
  }, []);

  // Escuchar cambios de fullscreen del sistema para mantener sincronizado el estado del botón
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () =>
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  // Asegurar que las nuevas imágenes subidas queden seleccionadas por defecto
  useEffect(() => {
    setSelectedPhotoIds((prev) => {
      const currentIds = images.map((img) => img.id);
      const newIds = currentIds.filter((id) => !prev.includes(id));
      if (newIds.length > 0) {
        return [...prev, ...newIds];
      }
      return prev;
    });
  }, [images]);

  // Sintetizador de Música de Fondo (Piano Ambient) nativo
  const startAmbientSynth = () => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext ||
        window.webkitAudioContext)();
    }

    const ctx = audioCtxRef.current;
    if (ctx.state === "suspended") {
      ctx.resume();
    }

    const chords = [
      [261.63, 329.63, 392.0, 493.88], // Cmaj7 (Do, Mi, Sol, Si)
      [293.66, 349.23, 440.0, 587.33], // Dm7 (Re, Fa, La, Re)
      [349.23, 440.0, 523.25, 587.33], // Fmaj7 (Fa, La, Do, Re)
      [392.0, 493.88, 587.33, 659.25], // G6 (Sol, Si, Re, Mi)
    ];

    let chordIndex = 0;

    const playChord = () => {
      const now = ctx.currentTime;
      const notes = chords[chordIndex];

      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gainNode = ctx.createGain();

        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, now);

        // Efecto lo-fi suave con vibrato lento
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        lfo.frequency.value = 1.5;
        lfoGain.gain.value = 2;
        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);
        lfo.start(now);

        // Envolvente de piano/pad ambiental
        gainNode.gain.setValueAtTime(0, now);
        gainNode.gain.linearRampToValueAtTime(0.05, now + 1.5 + idx * 0.2);
        gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 5);

        osc.connect(gainNode);
        gainNode.connect(ctx.destination);

        osc.start(now);
        osc.stop(now + 6);
      });

      chordIndex = (chordIndex + 1) % chords.length;
    };

    playChord();
    synthIntervalRef.current = setInterval(playChord, 5000);
    setIsMusicPlaying(true);
  };

  const stopAmbientSynth = () => {
    if (synthIntervalRef.current) {
      clearInterval(synthIntervalRef.current);
    }
    setIsMusicPlaying(false);
  };

  // Manejar reproducción del Audio Custom
  const playCustomAudio = () => {
    if (audioPlayerRef.current) {
      audioPlayerRef.current
        .play()
        .then(() => {
          setIsMusicPlaying(true);
        })
        .catch((err) => console.log("Audio play blocked", err));
    }
  };

  const pauseCustomAudio = () => {
    if (audioPlayerRef.current) {
      audioPlayerRef.current.pause();
      setIsMusicPlaying(false);
    }
  };

  // Controlar música cuando cambia el modo película o play/pause general
  useEffect(() => {
    if (enableMovieMode && isPlaying) {
      if (audioSourceType === "synth") {
        pauseCustomAudio();
        startAmbientSynth();
      } else if (audioSourceType === "custom" && customAudioUrl) {
        stopAmbientSynth();
        playCustomAudio();
      }
    } else {
      stopAmbientSynth();
      pauseCustomAudio();
    }
    return () => {
      stopAmbientSynth();
      pauseCustomAudio();
    };
  }, [enableMovieMode, isPlaying, audioSourceType, customAudioUrl]);

  // Manejar subida de archivo de música
  const handleAudioUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const objectUrl = URL.createObjectURL(file);
    setCustomAudioUrl(objectUrl);
    setCustomAudioName(file.name.replace(/\.[^/.]+$/, ""));
    setAudioSourceType("custom");
  };

  // Filtrado inteligente + Selección manual de fotos
  const filteredImages = images.filter((img) => {
    // 1. Filtrado de Selección Manual
    const isManuallySelected = selectedPhotoIds.includes(img.id);
    if (!isManuallySelected) return false;

    // 2. Filtrado de búsqueda
    const matchesSearch =
      img.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (img.album &&
        img.album.toLowerCase().includes(searchQuery.toLowerCase()));

    // 3. Filtrado de álbumes
    const matchesAlbum =
      selectedAlbum === "Todos" || img.album === selectedAlbum;

    // 4. Filtrado de personas de forma segura
    const peopleCount = img.people ? img.people.length : 0;
    let matchesPeople = true;
    if (peopleFilter === "Solo1") {
      matchesPeople = peopleCount === 1;
    } else if (peopleFilter === "Multi") {
      matchesPeople = peopleCount > 1;
    } else if (peopleFilter === "Nadie") {
      matchesPeople = peopleCount === 0;
    }

    return matchesSearch && matchesAlbum && matchesPeople;
  });

  // Garantizar índice de imagen seguro para evitar crashes de pantalla en blanco
  const safeCurrentIndex =
    currentIndex < filteredImages.length ? currentIndex : 0;
  const currentImage = filteredImages[safeCurrentIndex] || null;

  // Funciones de navegación del reproductor utilizando índice seguro
  const nextImage = useCallback(() => {
    if (filteredImages.length === 0) return;
    setDirection("right");
    setAnimationKey((prev) => prev + 1);
    setCurrentIndex((prevIndex) =>
      prevIndex >= filteredImages.length - 1 ? 0 : prevIndex + 1
    );
  }, [filteredImages.length]);

  const prevImage = useCallback(() => {
    if (filteredImages.length === 0) return;
    setDirection("left");
    setAnimationKey((prev) => prev + 1);
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? filteredImages.length - 1 : prevIndex - 1
    );
  }, [filteredImages.length]);

  // Ajustar índice actual si cambia el tamaño de los filtros
  useEffect(() => {
    if (currentIndex >= filteredImages.length) {
      setCurrentIndex(0);
    }
  }, [filteredImages.length, currentIndex]);

  // Loop de reproducción automática de imágenes
  useEffect(() => {
    let interval;
    if (isPlaying && filteredImages.length > 0) {
      const delay = enableMovieMode
        ? 6000
        : transitionType === "kenburns"
        ? 5000
        : 3500;
      interval = setInterval(() => {
        nextImage();
      }, delay);
    }
    return () => clearInterval(interval);
  }, [
    isPlaying,
    nextImage,
    transitionType,
    enableMovieMode,
    filteredImages.length,
  ]);

  // Carga de nuevas fotos
  const handleFileUpload = (event) => {
    const files = Array.from(event.target.files);
    if (files.length === 0) return;

    const newImages = files.map((file, index) => {
      const cleanName = file.name.replace(/\.[^/.]+$/, "");
      const newId = Date.now() + index;
      return {
        id: newId,
        url: URL.createObjectURL(file),
        title: cleanName,
        date: new Date().toISOString().split("T")[0],
        album: "Sin Álbum",
        people: [],
      };
    });

    setImages((prev) => [...prev, ...newImages]);
    setAnimationKey((prev) => prev + 1);
  };

  // Eliminar una foto de forma definitiva
  const deleteImage = (idToDelete) => {
    const updated = images.filter((img) => img.id !== idToDelete);
    setImages(updated);
    setSelectedPhotoIds((prev) => prev.filter((id) => id !== idToDelete));
    if (currentIndex >= updated.length && updated.length > 0) {
      setCurrentIndex(0);
    }
  };

  // Iniciar edición de una foto
  const startEditing = (img) => {
    setEditingImageId(img.id);
    setEditTitle(img.title);
    setEditDate(img.date || "");
    setEditAlbum(img.album || "");
    setEditPeople(img.people ? img.people.join(", ") : "");
  };

  // Guardar cambios de una foto
  const saveImageMetadata = (id) => {
    const peopleArray = editPeople
      ? editPeople
          .split(",")
          .map((p) => p.trim())
          .filter((p) => p !== "")
      : [];

    setImages((prev) =>
      prev.map((img) => {
        if (img.id === id) {
          return {
            ...img,
            title: editTitle,
            date: editDate,
            album: editAlbum || "Sin Álbum",
            people: peopleArray,
          };
        }
        return img;
      })
    );
    setEditingImageId(null);
  };

  // Alternar selección de foto individual para la presentación
  const togglePhotoSelection = (id) => {
    setSelectedPhotoIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  // Alternar seleccionar todas / ninguna
  const toggleSelectAllPhotos = () => {
    if (selectedPhotoIds.length === images.length) {
      setSelectedPhotoIds([]);
    } else {
      setSelectedPhotoIds(images.map((img) => img.id));
    }
  };

  // Importar desde Google Drive con conversión de enlace compartible a descarga directa
  const handleGoogleDriveImport = () => {
    if (!driveUrlInput.trim()) return;

    let directUrl = driveUrlInput.trim();

    // Convertir enlace clásico de compartir de Drive en enlace directo de carga
    // Ejemplo: https://drive.google.com/file/d/ID_DE_LA_FOTO/view?usp=sharing
    const driveRegex = /\/file\/d\/([a-zA-Z0-9_-]+)\//;
    const match = directUrl.match(driveRegex);

    if (match && match[1]) {
      const fileId = match[1];
      directUrl = `https://lh3.googleusercontent.com/d/${fileId}=w1000?authuser=0`;
    }

    const newPhoto = {
      id: Date.now(),
      url: directUrl,
      title: drivePhotoTitle.trim() || "Foto de Google Drive",
      date: new Date().toISOString().split("T")[0],
      album: "Google Drive",
      people: [],
    };

    setImages((prev) => [...prev, newPhoto]);
    setDriveUrlInput("");
    setDrivePhotoTitle("");
    setShowDriveModal(false);
  };

  // Activar Pantalla Completa mediante la API de HTML5 en el contenedor
  const toggleFullscreen = () => {
    if (!mainViewerRef.current) return;

    if (!document.fullscreenElement) {
      mainViewerRef.current
        .requestFullscreen()
        .then(() => {
          setIsFullscreen(true);
        })
        .catch((err) => {
          console.error("Error intentando activar pantalla completa:", err);
        });
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  // Obtener lista única de álbumes para los filtros
  const uniqueAlbums = [
    "Todos",
    ...new Set(images.map((img) => img.album).filter(Boolean)),
  ];

  // Obtener clase de animación
  const getAnimationClass = () => {
    if (enableMovieMode) return "anim-ken-burns";
    if (transitionType === "fade") return "anim-fade";
    if (transitionType === "zoom") return "anim-zoom";
    if (transitionType === "kenburns") return "anim-ken-burns";
    if (transitionType === "slide") {
      return direction === "right" ? "anim-slide-right" : "anim-slide-left";
    }
    return "";
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-200 font-sans p-4 md:p-8 flex flex-col items-center">
      {/* Etiqueta HTML Audio oculta para música personalizada */}
      {customAudioUrl && (
        <audio
          ref={audioPlayerRef}
          src={customAudioUrl}
          loop
          className="hidden"
        />
      )}

      {/* Estilos CSS Dinámicos */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes zoomIn {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        @keyframes slideInRight {
          from { transform: translateX(30px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideInLeft {
          from { transform: translateX(-30px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes kenBurns {
          0% { opacity: 0; transform: scale(1.03); }
          8% { opacity: 1; transform: scale(1.03); }
          100% { opacity: 1; transform: scale(1.15) translate(-1%, -1%); }
        }
        @keyframes filmGrain {
          0%, 100% { transform: translate(0, 0); }
          10% { transform: translate(-1%, -1%); }
          30% { transform: translate(-2%, -2%); }
          50% { transform: translate(-1%, 1%); }
          70% { transform: translate(1%, -2%); }
          90% { transform: translate(-2%, 1%); }
        }

        .anim-fade { animation: fadeIn 0.8s ease-in-out forwards; }
        .anim-zoom { animation: zoomIn 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards; }
        .anim-slide-right { animation: slideInRight 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) forwards; }
        .anim-slide-left { animation: slideInLeft 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) forwards; }
        .anim-ken-burns { animation: kenBurns 8s ease-out forwards; }

        .film-dust::after {
          content: "";
          position: absolute;
          inset: 0;
          background-image: radial-gradient(circle, rgba(255,255,255,0.15) 1px, transparent 1px);
          background-size: 150px 150px;
          opacity: 0.3;
          pointer-events: none;
          z-index: 25;
          animation: filmGrain 0.5s steps(6) infinite;
        }
      `}</style>

      {/* Encabezado Principal */}
      <header className="w-full max-w-6xl flex flex-col md:flex-row items-center justify-between mb-6 gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-2xl shadow-lg shadow-blue-500/20">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-300">
              Galería AMP
            </h1>
            <p className="text-sm font-medium text-neutral-400 tracking-wide">
              Memoria viva
            </p>
          </div>
        </div>

        {/* Barra de Navegación de Pestañas */}
        <div className="flex bg-neutral-900/90 p-1.5 rounded-2xl border border-neutral-800 text-sm font-medium shadow-inner">
          <button
            onClick={() => setActiveTab("gallery")}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
              activeTab === "gallery"
                ? "bg-blue-600 text-white shadow-lg"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            <Video className="w-4 h-4" />
            <span>Presentación</span>
          </button>
          <button
            onClick={() => setActiveTab("manager")}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
              activeTab === "manager"
                ? "bg-blue-600 text-white shadow-lg"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            <Grid className="w-4 h-4" />
            <span>Organizar</span>
          </button>
          <button
            onClick={() => setActiveTab("timeline")}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
              activeTab === "timeline"
                ? "bg-blue-600 text-white shadow-lg"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>Línea de Tiempo</span>
          </button>
          <button
            onClick={() => setActiveTab("collage")}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
              activeTab === "collage"
                ? "bg-blue-600 text-white shadow-lg"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            <Heart className="w-4 h-4" />
            <span>Collage</span>
          </button>
        </div>
      </header>

      {/* Botón Flotante para Importar de Drive (Disponible en toda la app) */}
      <div className="w-full max-w-6xl flex justify-end mb-2 gap-2">
        <button
          onClick={() => setShowDriveModal(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-neutral-900 border border-neutral-800 hover:bg-neutral-800 rounded-xl text-xs text-blue-400 font-semibold transition-all"
        >
          <Database className="w-3.5 h-3.5" />
          <span>Importar de Google Drive</span>
        </button>

        {/* Botón para Ocultar/Mostrar Barra de herramientas */}
        {(activeTab === "gallery" || activeTab === "manager") && (
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-neutral-900 border border-neutral-800 hover:bg-neutral-800 rounded-xl text-xs text-neutral-300 font-semibold transition-all"
            title={
              isSidebarOpen ? "Ocultar herramientas" : "Mostrar herramientas"
            }
          >
            {isSidebarOpen ? (
              <EyeOff className="w-3.5 h-3.5" />
            ) : (
              <Eye className="w-3.5 h-3.5" />
            )}
            <span>
              {isSidebarOpen ? "Ocultar Herramientas" : "Mostrar Herramientas"}
            </span>
          </button>
        )}
      </div>

      {/* Contenido según Pestaña seleccionada */}
      <div className="w-full max-w-6xl flex flex-col lg:flex-row gap-6 items-start relative">
        {/* PANEL LATERAL DE FILTROS & SELECCIÓN DE FOTOS (Colapsable) */}
        {(activeTab === "gallery" || activeTab === "manager") &&
          isSidebarOpen && (
            <aside className="w-full lg:w-72 bg-neutral-900/50 border border-neutral-800 rounded-3xl p-5 flex flex-col gap-6 shrink-0 backdrop-blur-md animate-fade">
              {/* SELECCIONAR FOTOS PARA LA PELÍCULA */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-400 flex items-center gap-2">
                    <CheckSquare className="w-3.5 h-3.5 text-blue-400" />{" "}
                    Seleccionar fotos
                  </h3>
                  <button
                    onClick={toggleSelectAllPhotos}
                    className="text-[10px] text-blue-500 hover:underline font-semibold"
                  >
                    {selectedPhotoIds.length === images.length
                      ? "Ninguna"
                      : "Todas"}
                  </button>
                </div>

                {/* Lista pequeña con scroll de las imágenes cargadas con checkbox */}
                <div className="max-h-40 overflow-y-auto bg-neutral-950/60 rounded-xl p-2 border border-neutral-850 flex flex-col gap-1.5 scrollbar-thin">
                  {images.map((img) => {
                    const isChecked = selectedPhotoIds.includes(img.id);
                    return (
                      <div
                        key={img.id}
                        onClick={() => togglePhotoSelection(img.id)}
                        className="flex items-center gap-2 p-1 hover:bg-neutral-900 rounded-lg cursor-pointer transition-colors text-xs"
                      >
                        <button className="text-neutral-400 hover:text-blue-500">
                          {isChecked ? (
                            <CheckSquare className="w-4 h-4 text-blue-500" />
                          ) : (
                            <Square className="w-4 h-4" />
                          )}
                        </button>
                        <img
                          src={img.url}
                          className="w-6 h-6 object-cover rounded"
                          alt=""
                        />
                        <span className="truncate text-neutral-300 flex-1">
                          {img.title}
                        </span>
                      </div>
                    );
                  })}
                </div>
                <p className="text-[10px] text-neutral-500 mt-1">
                  Marcadas para mostrar: {selectedPhotoIds.length} de{" "}
                  {images.length} fotos.
                </p>
              </div>

              {/* ÁLBUMES */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-400 mb-3 flex items-center gap-2">
                  <Folder className="w-3.5 h-3.5" /> Álbumes
                </h3>
                <div className="flex flex-col gap-1">
                  {uniqueAlbums.map((album) => (
                    <button
                      key={album}
                      onClick={() => setSelectedAlbum(album)}
                      className={`w-full text-left px-3 py-2 rounded-xl text-sm transition-all ${
                        selectedAlbum === album
                          ? "bg-blue-600/25 text-blue-400 font-semibold"
                          : "text-neutral-400 hover:bg-neutral-800"
                      }`}
                    >
                      {album === "Todos"
                        ? "📂 Todos los Álbumes"
                        : `📁 ${album}`}
                    </button>
                  ))}
                </div>
              </div>

              {/* PERSONAS */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-400 mb-3 flex items-center gap-2">
                  <Users className="w-3.5 h-3.5" /> Filtro de Personas
                </h3>
                <div className="flex flex-col gap-1 text-sm">
                  <button
                    onClick={() => setPeopleFilter("Todos")}
                    className={`w-full text-left px-3 py-2 rounded-xl transition-all ${
                      peopleFilter === "Todos"
                        ? "bg-blue-600/25 text-blue-400 font-semibold"
                        : "text-neutral-400 hover:bg-neutral-800"
                    }`}
                  >
                    👥 Mostrar todos
                  </button>
                  <button
                    onClick={() => setPeopleFilter("Solo1")}
                    className={`w-full text-left px-3 py-2 rounded-xl transition-all ${
                      peopleFilter === "Solo1"
                        ? "bg-blue-600/25 text-blue-400 font-semibold"
                        : "text-neutral-400 hover:bg-neutral-800"
                    }`}
                  >
                    👤 Solo 1 persona etiquetada
                  </button>
                  <button
                    onClick={() => setPeopleFilter("Multi")}
                    className={`w-full text-left px-3 py-2 rounded-xl transition-all ${
                      peopleFilter === "Multi"
                        ? "bg-blue-600/25 text-blue-400 font-semibold"
                        : "text-neutral-400 hover:bg-neutral-800"
                    }`}
                  >
                    👨‍👩‍👧‍👦 Fotos Grupales
                  </button>
                  <button
                    onClick={() => setPeopleFilter("Nadie")}
                    className={`w-full text-left px-3 py-2 rounded-xl transition-all ${
                      peopleFilter === "Nadie"
                        ? "bg-blue-600/25 text-blue-400 font-semibold"
                        : "text-neutral-400 hover:bg-neutral-800"
                    }`}
                  >
                    🏞️ Sin Personas (Paisajes)
                  </button>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-400 mb-2">
                  Búsqueda rápida
                </h3>
                <input
                  type="text"
                  placeholder="Buscar título o etiqueta..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-neutral-800 border border-neutral-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              {/* Añadir Fotos locales */}
              <button
                onClick={() => fileInputRef.current?.click()}
                className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 transition-all text-white font-semibold rounded-2xl shadow-lg shadow-blue-500/10 text-sm"
              >
                <Upload className="w-4 h-4" />
                <span>Añadir Fotos Locales</span>
              </button>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileUpload}
                accept="image/*"
                multiple
                className="hidden"
              />
            </aside>
          )}

        {/* ÁREA CENTRAL PRINCIPAL */}
        <div className="flex-1 w-full transition-all duration-300">
          {/* 1. PRESENTACIÓN (GALERÍA) */}
          {activeTab === "gallery" && (
            <div className="flex flex-col gap-6 w-full animate-fade">
              {/* Ajustes de Transición & Modo Película con Carga de Música */}
              <div className="flex flex-col gap-4 bg-neutral-900/40 border border-neutral-800 p-4 rounded-3xl w-full">
                {/* Primera Línea: Efecto y Toggle Película */}
                <div className="flex flex-wrap justify-between items-center gap-3">
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-neutral-400 font-semibold flex items-center gap-1">
                      <Settings className="w-3.5 h-3.5" /> Efecto:
                    </span>
                    <select
                      className="bg-neutral-800 border border-neutral-700 text-xs px-3 py-1.5 rounded-xl font-medium focus:outline-none text-white cursor-pointer"
                      value={transitionType}
                      onChange={(e) => setTransitionType(e.target.value)}
                      disabled={enableMovieMode}
                    >
                      <option value="kenburns">Ken Burns (Efecto Video)</option>
                      <option value="fade">Desvanecer (Fade)</option>
                      <option value="slide">Deslizar (Slide)</option>
                      <option value="zoom">Acercar (Zoom)</option>
                    </select>
                  </div>

                  <button
                    onClick={() => setEnableMovieMode(!enableMovieMode)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                      enableMovieMode
                        ? "bg-gradient-to-r from-amber-500 to-red-500 text-black shadow-lg"
                        : "bg-neutral-850 text-neutral-300 hover:bg-neutral-800"
                    }`}
                  >
                    <Music
                      className={`w-3.5 h-3.5 ${
                        isMusicPlaying ? "animate-bounce" : ""
                      }`}
                    />
                    <span>
                      {enableMovieMode
                        ? "Modo Película: ACTIVO"
                        : "Activar Modo Película"}
                    </span>
                  </button>
                </div>

                {/* Subir Canción (Sólo visible si Modo Película está activo) */}
                {enableMovieMode && (
                  <div className="bg-neutral-950/60 rounded-2xl p-4 border border-neutral-850 flex flex-col md:flex-row items-center justify-between gap-4 transition-all">
                    <div className="flex flex-col gap-1">
                      <p className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                        <Volume2 className="w-4 h-4" /> Banda Sonora de la
                        Película
                      </p>
                      <p className="text-[11px] text-neutral-400">
                        {audioSourceType === "synth"
                          ? "Sonando: Música Ambiental de Piano (Sintetizada por código)"
                          : `Sonando canción: "${
                              customAudioName || "Audio Subido"
                            }"`}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      {/* Alternador de fuente de audio */}
                      <select
                        className="bg-neutral-800 border border-neutral-750 text-[11px] px-2.5 py-1.5 rounded-lg text-white font-medium focus:outline-none"
                        value={audioSourceType}
                        onChange={(e) => setAudioSourceType(e.target.value)}
                      >
                        <option value="synth">Ambiental (Generador)</option>
                        {customAudioUrl && (
                          <option value="custom">Mi Canción Subida</option>
                        )}
                      </select>

                      {/* Botón para subir audio */}
                      <button
                        onClick={() => audioInputRef.current?.click()}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-neutral-800 hover:bg-neutral-750 text-[11px] font-semibold rounded-lg transition-colors"
                      >
                        <Upload className="w-3.5 h-3.5 text-neutral-400" />
                        <span>Subir MP3 / Canción</span>
                      </button>
                      <input
                        type="file"
                        ref={audioInputRef}
                        onChange={handleAudioUpload}
                        accept="audio/*"
                        className="hidden"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Visor de Imágenes Principal (Con soporte de pantalla completa) */}
              <div
                ref={mainViewerRef}
                className={`w-full relative group rounded-3xl overflow-hidden bg-black shadow-2xl border border-neutral-800 aspect-[4/3] md:aspect-[21/9] ${
                  enableMovieMode ? "film-dust" : ""
                }`}
              >
                {currentImage ? (
                  <>
                    <div
                      className="absolute inset-0 w-full h-full overflow-hidden"
                      key={`${currentImage.id}-${animationKey}`}
                    >
                      {/* Fondo Borroso para fotos verticales */}
                      <div
                        className="absolute inset-0 w-full h-full bg-cover bg-center blur-3xl opacity-40 scale-110"
                        style={{ backgroundImage: `url(${currentImage.url})` }}
                      />

                      {/* Imagen Principal */}
                      <img
                        src={currentImage.url}
                        alt={currentImage.title}
                        className={`absolute inset-0 w-full h-full object-contain z-10 ${getAnimationClass()}`}
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none z-20" />
                    </div>

                    {/* Controles del Reproductor (Izquierda/Derecha) */}
                    <button
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-black/40 hover:bg-black/70 text-white rounded-full backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-300 z-30"
                    >
                      <ChevronLeft className="w-6 h-6" />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-black/40 hover:bg-black/70 text-white rounded-full backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-300 z-30"
                    >
                      <ChevronRight className="w-6 h-6" />
                    </button>

                    {/* Boton de Pantalla Completa (Superior Derecha) */}
                    <button
                      onClick={toggleFullscreen}
                      className="absolute top-6 right-20 p-3 bg-black/40 hover:bg-blue-600 text-white rounded-full backdrop-blur-md transition-all duration-300 shadow-lg z-30"
                      title={
                        isFullscreen
                          ? "Salir de pantalla completa"
                          : "Pantalla completa"
                      }
                    >
                      {isFullscreen ? (
                        <Minimize2 className="w-5 h-5" />
                      ) : (
                        <Maximize2 className="w-5 h-5" />
                      )}
                    </button>

                    {/* Botón Central Play/Pause (Superior Derecha) */}
                    <button
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="absolute top-6 right-6 p-3 bg-black/40 hover:bg-blue-600 text-white rounded-full backdrop-blur-md transition-all duration-300 shadow-lg z-30"
                    >
                      {isPlaying ? (
                        <Pause className="w-5 h-5" />
                      ) : (
                        <Play className="w-5 h-5 ml-1" />
                      )}
                    </button>

                    {/* Letrero "Graba Memoria / Modo Cine" */}
                    {enableMovieMode && isPlaying && (
                      <div className="absolute top-6 left-6 flex items-center gap-2 bg-red-600/85 text-white text-xs font-bold tracking-widest uppercase px-3 py-1.5 rounded-lg backdrop-blur-md z-30 animate-pulse">
                        <span className="w-2 h-2 rounded-full bg-white block animate-ping"></span>
                        <span>Graba Memoria • Rec</span>
                      </div>
                    )}

                    {/* Metadatos en pantalla de la foto actual */}
                    <div className="absolute bottom-6 left-8 right-16 z-30">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        {currentImage.album && (
                          <span className="bg-blue-600/30 text-blue-300 text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-md backdrop-blur-md border border-blue-500/25">
                            {currentImage.album}
                          </span>
                        )}
                        {currentImage.date && (
                          <span className="bg-neutral-800/80 text-neutral-300 text-[10px] font-medium px-2 py-0.5 rounded-md backdrop-blur-md flex items-center gap-1 border border-neutral-700/50">
                            <Calendar className="w-3 h-3" /> {currentImage.date}
                          </span>
                        )}
                      </div>
                      <h2 className="text-xl md:text-3xl font-bold text-white drop-shadow-lg truncate">
                        {currentImage.title}
                      </h2>
                      {currentImage.people &&
                        currentImage.people.length > 0 && (
                          <div className="flex items-center gap-1.5 mt-2">
                            <Users className="w-3.5 h-3.5 text-neutral-400" />
                            <p className="text-xs text-neutral-300">
                              Etiquetados: {currentImage.people.join(", ")}
                            </p>
                          </div>
                        )}
                      <p className="text-xs text-neutral-400 mt-2">
                        Foto {safeCurrentIndex + 1} de {filteredImages.length}
                      </p>
                    </div>
                  </>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-neutral-500 p-8 text-center bg-neutral-900/40">
                    <ImageIcon className="w-16 h-16 mb-4 opacity-50 text-blue-500" />
                    <h3 className="text-lg font-semibold text-neutral-300 mb-1">
                      No hay fotos seleccionadas
                    </h3>
                    <p className="text-sm max-w-sm">
                      Asegúrate de marcar fotos en la lista de selección manual
                      en el panel izquierdo.
                    </p>
                  </div>
                )}
              </div>

              {/* Miniaturas de Fotos Filtradas */}
              {filteredImages.length > 0 && (
                <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide">
                  {filteredImages.map((img, idx) => (
                    <button
                      key={img.id}
                      onClick={() => {
                        setDirection(idx > safeCurrentIndex ? "right" : "left");
                        setCurrentIndex(idx);
                        setAnimationKey((prev) => prev + 1);
                      }}
                      className={`relative flex-shrink-0 w-24 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                        safeCurrentIndex === idx
                          ? "border-blue-500 shadow-lg scale-105"
                          : "border-transparent opacity-40 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={img.url}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 2. GESTOR / ORGANIZAR */}
          {activeTab === "manager" && (
            <div className="bg-neutral-900/30 border border-neutral-800 rounded-3xl p-6 animate-fade">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-lg font-bold text-white">
                    Administrador de Recuerdos
                  </h2>
                  <p className="text-xs text-neutral-400">
                    Edita datos, personas, fechas, álbumes y borra las imágenes.
                  </p>
                </div>
                <div className="text-sm bg-neutral-800/80 px-3 py-1.5 rounded-xl border border-neutral-700 text-neutral-300 font-medium">
                  {filteredImages.length} Foto(s) activas
                </div>
              </div>

              {filteredImages.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredImages.map((img) => {
                    const isEditing = editingImageId === img.id;
                    return (
                      <div
                        key={img.id}
                        className="bg-neutral-900 border border-neutral-800/80 rounded-2xl p-4 flex gap-4 items-start relative group/card hover:border-neutral-700/50 transition-all"
                      >
                        {/* Previsualización */}
                        <div className="w-24 h-24 rounded-xl overflow-hidden shrink-0 bg-neutral-850 relative">
                          <img
                            src={img.url}
                            alt=""
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Campos editables o informativos */}
                        <div className="flex-1 min-w-0">
                          {isEditing ? (
                            <div className="flex flex-col gap-2 text-xs">
                              <input
                                type="text"
                                value={editTitle}
                                onChange={(e) => setEditTitle(e.target.value)}
                                className="bg-neutral-800 border border-neutral-700 rounded-lg px-2 py-1 text-white text-sm font-semibold focus:outline-none"
                                placeholder="Nombre de la foto"
                              />
                              <div className="grid grid-cols-2 gap-2">
                                <input
                                  type="date"
                                  value={editDate}
                                  onChange={(e) => setEditDate(e.target.value)}
                                  className="bg-neutral-800 border border-neutral-700 rounded-lg px-2 py-1 text-white focus:outline-none"
                                />
                                <input
                                  type="text"
                                  value={editAlbum}
                                  onChange={(e) => setEditAlbum(e.target.value)}
                                  className="bg-neutral-800 border border-neutral-700 rounded-lg px-2 py-1 text-white focus:outline-none"
                                  placeholder="Álbum"
                                />
                              </div>
                              <input
                                type="text"
                                value={editPeople}
                                onChange={(e) => setEditPeople(e.target.value)}
                                className="bg-neutral-800 border border-neutral-700 rounded-lg px-2 py-1 text-white focus:outline-none"
                                placeholder="Personas (ej. Juan, Sofía)"
                              />
                              <div className="flex gap-2 justify-end mt-1">
                                <button
                                  onClick={() => saveImageMetadata(img.id)}
                                  className="px-2.5 py-1.5 bg-green-600 hover:bg-green-500 text-white font-medium rounded-lg flex items-center gap-1 transition-colors"
                                >
                                  <Check className="w-3.5 h-3.5" /> Guardar
                                </button>
                                <button
                                  onClick={() => setEditingImageId(null)}
                                  className="px-2.5 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 font-medium rounded-lg flex items-center gap-1 transition-colors"
                                >
                                  <X className="w-3.5 h-3.5" /> Cancelar
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div className="flex flex-col h-full justify-between">
                              <div>
                                <h3 className="font-semibold text-white text-base truncate pr-6">
                                  {img.title}
                                </h3>
                                <div className="flex flex-wrap gap-1.5 mt-2">
                                  {img.album && (
                                    <span className="bg-blue-600/10 text-blue-400 border border-blue-500/20 text-[10px] uppercase font-bold px-1.5 py-0.5 rounded-md">
                                      {img.album}
                                    </span>
                                  )}
                                  {img.date && (
                                    <span className="bg-neutral-800 text-neutral-400 text-[10px] px-1.5 py-0.5 rounded-md flex items-center gap-1">
                                      <Calendar className="w-2.5 h-2.5" />{" "}
                                      {img.date}
                                    </span>
                                  )}
                                </div>
                                {img.people && img.people.length > 0 ? (
                                  <div className="flex items-center gap-1 mt-2.5">
                                    <Tag className="w-3 h-3 text-neutral-500" />
                                    <p className="text-xs text-neutral-400 truncate">
                                      {img.people.join(", ")}
                                    </p>
                                  </div>
                                ) : (
                                  <p className="text-[11px] text-neutral-600 mt-2.5 italic">
                                    Sin personas etiquetadas
                                  </p>
                                )}
                              </div>

                              {/* Botones de acción rápida */}
                              <div className="flex gap-2 mt-4">
                                <button
                                  onClick={() => startEditing(img)}
                                  className="px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors"
                                >
                                  <Edit2 className="w-3 h-3" /> Editar Info
                                </button>
                                <button
                                  onClick={() => deleteImage(img.id)}
                                  className="px-3 py-1.5 bg-red-900/20 hover:bg-red-600 hover:text-white text-red-400 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all"
                                  title="Eliminar Foto"
                                >
                                  <Trash2 className="w-3 h-3" /> Eliminar
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-12 text-neutral-500">
                  No hay fotos para mostrar en el filtro seleccionado.
                </div>
              )}
            </div>
          )}

          {/* 3. LÍNEA DEL TIEMPO */}
          {activeTab === "timeline" && (
            <div className="bg-neutral-900/30 border border-neutral-800 rounded-3xl p-6 animate-fade">
              <div className="mb-8">
                <h2 className="text-lg font-bold text-white">
                  Línea del Tiempo de Momentos
                </h2>
                <p className="text-xs text-neutral-400">
                  Orden cronológico de fotos activas seleccionadas.
                </p>
              </div>

              {filteredImages.length > 0 ? (
                <div className="relative border-l border-neutral-800 ml-4 md:ml-32 pl-6 md:pl-8 flex flex-col gap-8 pb-4">
                  {[...filteredImages]
                    .sort(
                      (a, b) => new Date(a.date || 0) - new Date(b.date || 0)
                    )
                    .map((img) => (
                      <div
                        key={img.id}
                        className="relative group/timeline-item"
                      >
                        <div className="absolute -left-[31px] md:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-blue-600 border-4 border-neutral-950 group-hover/timeline-item:scale-125 transition-all shadow-md shadow-blue-500" />

                        <div className="hidden md:block absolute -left-36 w-24 text-right text-sm font-semibold text-neutral-400 pt-1">
                          {img.date || "Sin Fecha"}
                        </div>

                        <div className="bg-neutral-900/80 hover:bg-neutral-900 border border-neutral-800/80 rounded-2xl p-4 md:p-5 flex flex-col sm:flex-row gap-5 hover:border-neutral-700/50 transition-all max-w-2xl">
                          <div className="w-full sm:w-40 h-32 rounded-xl overflow-hidden shrink-0 bg-neutral-950 relative">
                            <img
                              src={img.url}
                              alt=""
                              className="w-full h-full object-cover"
                            />
                          </div>

                          <div className="flex-1 flex flex-col justify-between">
                            <div>
                              <span className="block md:hidden text-xs font-semibold text-blue-400 mb-1">
                                {img.date || "Sin Fecha"}
                              </span>
                              <h3 className="text-lg font-bold text-white">
                                {img.title}
                              </h3>
                              <p className="text-xs text-neutral-400 mt-1">
                                Álbum:{" "}
                                <span className="text-neutral-300 font-medium">
                                  {img.album || "Sin álbum"}
                                </span>
                              </p>
                            </div>

                            {img.people && img.people.length > 0 ? (
                              <div className="mt-4 flex flex-wrap gap-1 items-center">
                                <Users className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                                <span className="text-xs text-neutral-300">
                                  Con {img.people.join(", ")}
                                </span>
                              </div>
                            ) : (
                              <p className="text-[11px] text-neutral-500 mt-4 italic">
                                No se etiquetó a nadie en este momento
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              ) : (
                <div className="text-center py-12 text-neutral-500">
                  Selecciona y filtra fotos en la barra lateral para ver tu
                  línea de tiempo de momentos importantes.
                </div>
              )}
            </div>
          )}

          {/* 4. COLLAGE */}
          {activeTab === "collage" && (
            <div className="bg-neutral-900/30 border border-neutral-800 rounded-3xl p-6 animate-fade">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <div>
                  <h2 className="text-lg font-bold text-white">
                    Creador de Collages Instantáneos
                  </h2>
                  <p className="text-xs text-neutral-400">
                    Tus fotos activas organizadas en una composición.
                  </p>
                </div>

                <div className="flex bg-neutral-850 p-1 rounded-xl border border-neutral-700 text-xs">
                  <button
                    onClick={() => setCollageStyle("grid")}
                    className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                      collageStyle === "grid"
                        ? "bg-blue-600 text-white"
                        : "text-neutral-400 hover:text-white"
                    }`}
                  >
                    Mosaico Moderno
                  </button>
                  <button
                    onClick={() => setCollageStyle("polaroid")}
                    className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                      collageStyle === "polaroid"
                        ? "bg-blue-600 text-white"
                        : "text-neutral-400 hover:text-white"
                    }`}
                  >
                    Estilo Polaroid
                  </button>
                  <button
                    onClick={() => setCollageStyle("clean")}
                    className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                      collageStyle === "clean"
                        ? "bg-blue-600 text-white"
                        : "text-neutral-400 hover:text-white"
                    }`}
                  >
                    Galería Limpia
                  </button>
                </div>
              </div>

              {filteredImages.length > 0 ? (
                <div className="p-4 bg-neutral-950 border border-neutral-800 rounded-2xl overflow-hidden min-h-[400px] flex items-center justify-center">
                  {collageStyle === "grid" && (
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 w-full max-w-4xl">
                      {filteredImages.slice(0, 6).map((img, i) => (
                        <div
                          key={img.id}
                          className={`relative rounded-xl overflow-hidden group bg-neutral-900 border border-neutral-800 ${
                            i === 0
                              ? "col-span-2 row-span-2 aspect-video"
                              : "aspect-square"
                          }`}
                        >
                          <img
                            src={img.url}
                            alt=""
                            className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                          />
                          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3 pt-8 opacity-0 group-hover:opacity-100 transition-opacity">
                            <h4 className="text-sm font-semibold text-white truncate">
                              {img.title}
                            </h4>
                            <p className="text-[10px] text-neutral-300">
                              {img.date}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {collageStyle === "polaroid" && (
                    <div className="flex flex-wrap justify-center gap-6 py-6 w-full max-w-4xl">
                      {filteredImages.slice(0, 4).map((img, index) => {
                        const rotations = [
                          "-rotate-3",
                          "rotate-2",
                          "-rotate-1",
                          "rotate-3",
                        ];
                        const rot = rotations[index % rotations.length];
                        return (
                          <div
                            key={img.id}
                            className={`bg-white text-black p-3 pb-6 rounded shadow-2xl max-w-[220px] transform ${rot} hover:rotate-0 hover:scale-105 transition-all duration-300`}
                          >
                            <div className="w-full aspect-square overflow-hidden bg-neutral-100 border border-neutral-200">
                              <img
                                src={img.url}
                                alt=""
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="mt-3 font-medium text-center">
                              <p className="text-xs font-bold text-neutral-800 truncate px-1">
                                {img.title}
                              </p>
                              <p className="text-[9px] text-neutral-400 font-sans mt-0.5">
                                {img.date || "Recuerdo Inolvidable"}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {collageStyle === "clean" && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl">
                      {filteredImages.slice(0, 4).map((img) => (
                        <div
                          key={img.id}
                          className="group flex flex-col bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden hover:border-neutral-700 transition-all"
                        >
                          <div className="aspect-[3/4] overflow-hidden bg-neutral-950">
                            <img
                              src={img.url}
                              alt=""
                              className="w-full h-full object-cover group-hover:scale-102 transition-all duration-300"
                            />
                          </div>
                          <div className="p-3">
                            <h4 className="text-sm font-bold text-white truncate">
                              {img.title}
                            </h4>
                            <p className="text-[10px] text-neutral-500 mt-1">
                              {img.date}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-12 text-neutral-500">
                  Selecciona y filtra fotos en la barra lateral para generar
                  composiciones de collage.
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* MODAL DE IMPORTACIÓN DE GOOGLE DRIVE */}
      {showDriveModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 animate-fade">
          <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-3xl w-full max-w-md shadow-2xl relative">
            <button
              onClick={() => setShowDriveModal(false)}
              className="absolute top-4 right-4 text-neutral-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2.5 mb-4 text-blue-400">
              <Database className="w-6 h-6" />
              <h3 className="text-lg font-bold text-white">
                Importar desde Google Drive
              </h3>
            </div>

            <p className="text-xs text-neutral-400 mb-4 leading-relaxed">
              Para importar, asegúrate de que la foto en Google Drive tenga el
              acceso de compartición configurado en
              <span className="text-white font-semibold">
                {" "}
                "Cualquier persona con el enlace"
              </span>
              . Copia el enlace y pégalo aquí.
            </p>

            <div className="flex flex-col gap-3">
              <div>
                <label className="text-[11px] font-bold text-neutral-400 block mb-1">
                  Nombre de la Foto
                </label>
                <input
                  type="text"
                  placeholder="Ej. Cumpleaños de Mamá"
                  value={drivePhotoTitle}
                  onChange={(e) => setDrivePhotoTitle(e.target.value)}
                  className="w-full bg-neutral-800 border border-neutral-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-neutral-400 block mb-1">
                  Enlace para compartir de Google Drive
                </label>
                <input
                  type="text"
                  placeholder="https://drive.google.com/file/d/..."
                  value={driveUrlInput}
                  onChange={(e) => setDriveUrlInput(e.target.value)}
                  className="w-full bg-neutral-800 border border-neutral-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="flex gap-2 justify-end mt-2">
                <button
                  onClick={() => setShowDriveModal(false)}
                  className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-xs font-semibold rounded-xl text-neutral-300"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleGoogleDriveImport}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-xs font-semibold rounded-xl text-white shadow-lg shadow-blue-600/10"
                >
                  Importar Foto
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
