import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  AlertTriangle,
  Compass,
  Edit3,
  Layers,
  MapPin,
  MousePointerClick,
  RotateCcw,
  Search,
  Trash2,
  Undo2,
} from 'lucide-react';
import type { CalculatorCity } from '../store/leadStore';
import type { SurveyBooking } from '../types/solar';
import { useToast } from './ToastContext';

export interface LatLngPoint {
  lat: number;
  lng: number;
}

export interface DemoAddressResult {
  label: string;
  city: CalculatorCity;
  customCity?: string;
  center: LatLngPoint;
  sampleRoofSqM: number;
}

export const DEMO_ADDRESSES: DemoAddressResult[] = [
  {
    label: 'Krishna Nagar, Mathura, Uttar Pradesh',
    city: 'Mathura',
    center: { lat: 27.4924, lng: 77.6737 },
    sampleRoofSqM: 60,
  },
  {
    label: 'Vasant Kunj Sector B, New Delhi',
    city: 'Delhi',
    center: { lat: 28.5293, lng: 77.1526 },
    sampleRoofSqM: 85,
  },
  {
    label: 'Dayal Bagh, Agra, Uttar Pradesh',
    city: 'Agra',
    center: { lat: 27.2266, lng: 78.0124 },
    sampleRoofSqM: 72,
  },
  {
    label: 'Gomti Nagar, Lucknow, Uttar Pradesh',
    city: 'Lucknow',
    center: { lat: 26.8548, lng: 81.0079 },
    sampleRoofSqM: 95,
  },
  {
    label: 'Indiranagar 100ft Rd, Bengaluru',
    city: 'Other',
    customCity: 'Bengaluru',
    center: { lat: 12.9784, lng: 77.6408 },
    sampleRoofSqM: 110,
  },
];

// Create a rectangular polygon of exact target area (in m²) around center
export function buildSampleRoofPolygon(center: LatLngPoint, areaSqM: number): LatLngPoint[] {
  const aspect = 1.25; // width : height
  const heightM = Math.sqrt(areaSqM / aspect);
  const widthM = areaSqM / heightM;
  const latDegPerM = 1 / 111320;
  const lngDegPerM = 1 / (111320 * Math.cos((center.lat * Math.PI) / 180));

  const dLat = (heightM / 2) * latDegPerM;
  const dLng = (widthM / 2) * lngDegPerM;

  return [
    { lat: center.lat + dLat, lng: center.lng - dLng },
    { lat: center.lat + dLat, lng: center.lng + dLng },
    { lat: center.lat - dLat, lng: center.lng + dLng },
    { lat: center.lat - dLat, lng: center.lng - dLng },
  ];
}

// Spherical geodesic area in m² (Shoelace on projected equirectangular meters for small rooftops)
export function computePolygonAreaSqM(points: LatLngPoint[]): number {
  if (points.length < 3) return 0;
  const refLat = points[0].lat;
  const mPerDegLat = 111320;
  const mPerDegLng = 111320 * Math.cos((refLat * Math.PI) / 180);

  let sum = 0;
  for (let i = 0; i < points.length; i++) {
    const j = (i + 1) % points.length;
    const x1 = points[i].lng * mPerDegLng;
    const y1 = points[i].lat * mPerDegLat;
    const x2 = points[j].lng * mPerDegLng;
    const y2 = points[j].lat * mPerDegLat;
    sum += x1 * y2 - x2 * y1;
  }
  return Math.round(Math.abs(sum) / 2);
}

// Point-in-polygon check for rendering visual solar panels inside any drawn polygon
function isPointInPolygon(lat: number, lng: number, poly: LatLngPoint[]): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i].lng;
    const yi = poly[i].lat;
    const xj = poly[j].lng;
    const yj = poly[j].lat;
    const intersect =
      yi > lat !== yj > lat && lng < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-12) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

// Generate visual panel rectangles (lat/lng corners) inside the drawn roof polygon
function computePanelRectangles(
  poly: LatLngPoint[],
  targetPanels: number,
  maxPanels: number
): LatLngPoint[][] {
  if (poly.length < 3 || targetPanels <= 0) return [];
  const count = Math.min(targetPanels, Math.max(1, maxPanels));

  const lats = poly.map((p) => p.lat);
  const lngs = poly.map((p) => p.lng);
  const minLat = Math.min(...lats);
  const maxLat = Math.max(...lats);
  const minLng = Math.min(...lngs);
  const maxLng = Math.max(...lngs);
  const midLat = (minLat + maxLat) / 2;

  const latDegPerM = 1 / 111320;
  const lngDegPerM = 1 / (111320 * Math.cos((midLat * Math.PI) / 180));

  // Panel physical footprint ~ 2.0m x 1.13m + small aisle spacing
  const pH = 1.95 * latDegPerM;
  const pW = 1.15 * lngDegPerM;
  const gapLat = 0.28 * latDegPerM;
  const gapLng = 0.22 * lngDegPerM;

  const rects: LatLngPoint[][] = [];
  for (let lat = maxLat - pH * 0.7; lat > minLat + pH * 0.5; lat -= pH + gapLat) {
    for (let lng = minLng + pW * 0.6; lng < maxLng - pW * 0.5; lng += pW + gapLng) {
      if (rects.length >= count) break;
      const cLat = lat - pH / 2;
      const cLng = lng + pW / 2;
      if (
        isPointInPolygon(cLat, cLng, poly) &&
        isPointInPolygon(lat - pH * 0.15, lng + pW * 0.15, poly) &&
        isPointInPolygon(lat - pH * 0.85, lng + pW * 0.85, poly)
      ) {
        rects.push([
          { lat, lng },
          { lat, lng: lng + pW },
          { lat: lat - pH, lng: lng + pW },
          { lat: lat - pH, lng },
        ]);
      }
    }
    if (rects.length >= count) break;
  }
  return rects;
}

interface RoofMapperProps {
  city: CalculatorCity;
  roofAreaSqM: number;
  usableFactor: number;
  recommendedPanels: number;
  maxPanels: number;
  roofType: SurveyBooking['roofType'];
  onRoofTypeChange: (roofType: SurveyBooking['roofType']) => void;
  onRoofAreaChange: (areaSqM: number) => void;
  onSelectAddressCity: (city: CalculatorCity, customCity?: string) => void;
}

const ROOF_TYPES: SurveyBooking['roofType'][] = [
  'RCC Flat Roof',
  'Elevated Pergola',
  'Metal Tin Shed',
  'Sloped Tile Roof',
];

export function RoofMapper({
  roofAreaSqM,
  usableFactor,
  recommendedPanels,
  maxPanels,
  roofType,
  onRoofTypeChange,
  onRoofAreaChange,
  onSelectAddressCity,
}: RoofMapperProps) {
  const { showToast } = useToast();

  const [searchText, setSearchText] = useState('Krishna Nagar, Mathura, Uttar Pradesh');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [mapCenter, setMapCenter] = useState<LatLngPoint>(DEMO_ADDRESSES[0].center);
  const [points, setPoints] = useState<LatLngPoint[]>(() =>
    buildSampleRoofPolygon(DEMO_ADDRESSES[0].center, 60)
  );
  const [mode, setMode] = useState<'view' | 'draw' | 'edit'>('edit');
  const [mapView, setMapView] = useState<'satellite' | 'fallback'>('satellite');
  const [tileWarning, setTileWarning] = useState(false);

  // Leaflet refs
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const leafletMapRef = useRef<L.Map | null>(null);
  const polygonLayerRef = useRef<L.LayerGroup | null>(null);
  const modeRef = useRef(mode);
  modeRef.current = mode;

  // Fallback SVG interaction ref
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [draggingIdx, setDraggingIdx] = useState<number | null>(null);

  const usableSqM = Number((roofAreaSqM * usableFactor).toFixed(1));
  const roofAreaSqFt = Math.round(roofAreaSqM * 10.7639);
  const usableSqFt = Math.round(usableSqM * 10.7639);

  const panelRects = useMemo(
    () => computePanelRectangles(points, recommendedPanels, maxPanels),
    [points, recommendedPanels, maxPanels]
  );

  // Update parent roof area whenever polygon points change (when >=3 points)
  const syncAreaFromPoints = useCallback(
    (nextPoints: LatLngPoint[]) => {
      if (nextPoints.length >= 3) {
        const area = Math.max(10, computePolygonAreaSqM(nextPoints));
        onRoofAreaChange(area);
      } else {
        onRoofAreaChange(0);
      }
    },
    [onRoofAreaChange]
  );

  // Initialize Leaflet Map
  useEffect(() => {
    if (mapView !== 'satellite' || !mapContainerRef.current) return;
    if (leafletMapRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [mapCenter.lat, mapCenter.lng],
      zoom: 20,
      maxZoom: 21,
      minZoom: 15,
      zoomControl: true,
    });

    let errorCount = 0;
    const tileLayer = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      {
        attribution: 'Satellite Imagery © Esri',
        maxZoom: 21,
        maxNativeZoom: 19,
      }
    );

    tileLayer.on('tileerror', () => {
      errorCount += 1;
      if (errorCount >= 3) {
        setTileWarning(true);
        setMapView('fallback');
      }
    });

    tileLayer.addTo(map);
    const group = L.layerGroup().addTo(map);
    polygonLayerRef.current = group;
    leafletMapRef.current = map;

    map.on('click', (e: L.LeafletMouseEvent) => {
      if (modeRef.current !== 'draw') return;
      const newPt = { lat: e.latlng.lat, lng: e.latlng.lng };
      setPoints((prev) => {
        const next = [...prev, newPt];
        syncAreaFromPoints(next);
        return next;
      });
    });

    return () => {
      map.remove();
      leafletMapRef.current = null;
      polygonLayerRef.current = null;
    };
  }, [mapView, syncAreaFromPoints]);

  // Pan Leaflet map when center updates
  useEffect(() => {
    if (leafletMapRef.current) {
      leafletMapRef.current.setView([mapCenter.lat, mapCenter.lng], 20, { animate: true });
    }
  }, [mapCenter]);

  // Render polygon, panel overlay, and editable vertex markers on Leaflet
  useEffect(() => {
    const group = polygonLayerRef.current;
    if (!group || mapView !== 'satellite') return;
    group.clearLayers();

    if (points.length >= 2) {
      if (points.length >= 3) {
        L.polygon(
          points.map((p) => [p.lat, p.lng] as [number, number]),
          {
            color: '#F59E0B',
            weight: 2.5,
            fillColor: '#0B3D2E',
            fillOpacity: 0.35,
          }
        ).addTo(group);

        // Draw solar panels inside polygon
        panelRects.forEach((rect) => {
          L.polygon(
            rect.map((p) => [p.lat, p.lng] as [number, number]),
            {
              color: '#E0F2FE',
              weight: 1,
              fillColor: '#0F172A',
              fillOpacity: 0.88,
            }
          ).addTo(group);
        });
      } else {
        L.polyline(
          points.map((p) => [p.lat, p.lng] as [number, number]),
          { color: '#F59E0B', weight: 2.5, dashArray: '5,5' }
        ).addTo(group);
      }
    }

    // Vertex markers (draggable in edit mode)
    points.forEach((pt, idx) => {
      const markerIcon = L.divIcon({
        className: 'custom-roof-vertex',
        html: `<div style="width:14px;height:14px;border-radius:9999px;background:#F59E0B;border:2px solid #ffffff;box-shadow:0 1px 4px rgba(0,0,0,0.5);cursor:${
          mode === 'edit' ? 'grab' : 'pointer'
        };"></div>`,
        iconSize: [14, 14],
        iconAnchor: [7, 7],
      });

      const marker = L.marker([pt.lat, pt.lng], {
        icon: markerIcon,
        draggable: mode === 'edit',
      });

      if (mode === 'edit') {
        marker.on('dragend', () => {
          const pos = marker.getLatLng();
          setPoints((prev) => {
            const next = prev.map((item, i) =>
              i === idx ? { lat: pos.lat, lng: pos.lng } : item
            );
            syncAreaFromPoints(next);
            return next;
          });
        });
      }
      marker.addTo(group);
    });
  }, [points, panelRects, mode, mapView, syncAreaFromPoints]);

  // Coordinate conversions for Fallback Aerial CAD Canvas (~36m x 26m viewport around mapCenter)
  const fallbackBounds = useMemo(() => {
    const latSpan = 30 / 111320;
    const lngSpan = 40 / (111320 * Math.cos((mapCenter.lat * Math.PI) / 180));
    return {
      minLat: mapCenter.lat - latSpan / 2,
      maxLat: mapCenter.lat + latSpan / 2,
      minLng: mapCenter.lng - lngSpan / 2,
      maxLng: mapCenter.lng + lngSpan / 2,
    };
  }, [mapCenter]);

  const latLngToSvg = (pt: LatLngPoint) => {
    const x =
      ((pt.lng - fallbackBounds.minLng) / (fallbackBounds.maxLng - fallbackBounds.minLng)) *
      400;
    const y =
      ((fallbackBounds.maxLat - pt.lat) / (fallbackBounds.maxLat - fallbackBounds.minLat)) *
      300;
    return { x, y };
  };

  const svgToLatLng = (x: number, y: number): LatLngPoint => {
    const lng =
      fallbackBounds.minLng + (x / 400) * (fallbackBounds.maxLng - fallbackBounds.minLng);
    const lat =
      fallbackBounds.maxLat - (y / 300) * (fallbackBounds.maxLat - fallbackBounds.minLat);
    return { lat, lng };
  };

  const getSvgCoords = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return { x: 200, y: 150 };
    const x = Math.max(0, Math.min(400, ((e.clientX - rect.left) / rect.width) * 400));
    const y = Math.max(0, Math.min(300, ((e.clientY - rect.top) / rect.height) * 300));
    return { x, y };
  };

  const handleFallbackClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (mode !== 'draw') return;
    const { x, y } = getSvgCoords(e);
    const next = [...points, svgToLatLng(x, y)];
    setPoints(next);
    syncAreaFromPoints(next);
  };

  const handleFallbackMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (draggingIdx === null || mode !== 'edit') return;
    const { x, y } = getSvgCoords(e);
    const moved = svgToLatLng(x, y);
    setPoints((prev) => {
      const next = prev.map((p, i) => (i === draggingIdx ? moved : p));
      syncAreaFromPoints(next);
      return next;
    });
  };

  const handleSelectAddress = (addr: DemoAddressResult) => {
    setSearchText(addr.label);
    setShowSuggestions(false);
    setMapCenter(addr.center);
    const poly = buildSampleRoofPolygon(addr.center, addr.sampleRoofSqM);
    setPoints(poly);
    onRoofAreaChange(addr.sampleRoofSqM);
    onSelectAddressCity(addr.city, addr.customCity);
    setMode('edit');
    showToast({
      type: 'info',
      title: `Centered on ${addr.customCity ?? addr.city}`,
      description: `Loaded ${addr.sampleRoofSqM} m² sample roof polygon. Drag vertices or redraw.`,
    });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchText.trim().toLowerCase();
    const match = DEMO_ADDRESSES.find((a) => a.label.toLowerCase().includes(q));
    if (match) {
      handleSelectAddress(match);
    } else if (q) {
      // Demo search fallback for custom address
      const shiftedCenter = {
        lat: 27.4924 + (q.length % 5) * 0.002,
        lng: 77.6737 + (q.length % 7) * 0.002,
      };
      setMapCenter(shiftedCenter);
      const poly = buildSampleRoofPolygon(shiftedCenter, 60);
      setPoints(poly);
      onRoofAreaChange(60);
      setShowSuggestions(false);
      showToast({
        type: 'info',
        title: 'Demo address pinplaced',
        description: `Showing estimated 60 m² roof outline for "${searchText}". Draw your exact roof.`,
      });
    }
  };

  const handleUndo = () => {
    if (points.length === 0) return;
    const next = points.slice(0, -1);
    setPoints(next);
    syncAreaFromPoints(next);
  };

  const handleClear = () => {
    setPoints([]);
    onRoofAreaChange(0);
    setMode('draw');
    showToast({
      type: 'info',
      title: 'Roof polygon cleared',
      description: 'Click points on the map to draw your roof boundary.',
    });
  };

  const handleResetDemoRoof = () => {
    const poly = buildSampleRoofPolygon(mapCenter, 60);
    setPoints(poly);
    onRoofAreaChange(60);
    setMode('edit');
    showToast({
      type: 'success',
      title: 'Loaded 60 m² sample roof',
      description: '45 m² usable space • fits up to 17 panels.',
    });
  };

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 space-y-5">
      {/* Header & Map Mode Switch */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0B3D2E]">
            <Compass className="h-3.5 w-3.5 text-[#F59E0B]" />
            Step 1 • Roof Mapper
          </span>
          <h2 className="text-lg font-extrabold text-[#0F172A]">
            Pin Your Address &amp; Map Your Roof
          </h2>
        </div>

        <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1 text-xs font-bold">
          <button
            type="button"
            onClick={() => setMapView('satellite')}
            className={`rounded-lg px-3 py-1.5 transition-colors ${
              mapView === 'satellite'
                ? 'bg-[#0B3D2E] text-white'
                : 'text-slate-600 hover:text-[#0F172A]'
            }`}
          >
            Satellite Map
          </button>
          <button
            type="button"
            onClick={() => setMapView('fallback')}
            className={`rounded-lg px-3 py-1.5 transition-colors ${
              mapView === 'fallback'
                ? 'bg-[#0B3D2E] text-white'
                : 'text-slate-600 hover:text-[#0F172A]'
            }`}
          >
            Aerial Grid
          </button>
        </div>
      </div>

      {/* Address Search */}
      <form onSubmit={handleSearchSubmit} className="relative">
        <div className="flex gap-2">
          <div className="relative flex-1 min-w-0">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchText}
              onFocus={() => setShowSuggestions(true)}
              onChange={(e) => {
                setSearchText(e.target.value);
                setShowSuggestions(true);
              }}
              placeholder="Search address (e.g. Mathura, Delhi, Agra, Lucknow)..."
              className="w-full rounded-xl border border-slate-200 pl-10 pr-3 py-2.5 text-sm outline-none focus:border-[#0B3D2E]"
            />
          </div>
          <button
            type="submit"
            className="rounded-xl bg-[#0B3D2E] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#14533F]"
          >
            Locate
          </button>
        </div>

        {showSuggestions && (
          <div className="absolute left-0 right-0 top-full z-30 mt-1.5 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl">
            <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Demo Indian Roof Presets
            </div>
            {DEMO_ADDRESSES.map((addr) => (
              <button
                key={addr.label}
                type="button"
                onClick={() => handleSelectAddress(addr)}
                className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs hover:bg-[#E0F2FE]/60"
              >
                <span className="flex items-center gap-2 font-semibold text-[#0F172A]">
                  <MapPin className="h-3.5 w-3.5 text-[#F59E0B]" />
                  {addr.label}
                </span>
                <span className="text-[11px] font-bold text-[#0B3D2E]">
                  {addr.sampleRoofSqM} m²
                </span>
              </button>
            ))}
            <button
              type="button"
              onClick={() => setShowSuggestions(false)}
              className="mt-1 w-full rounded-lg py-1 text-center text-[11px] font-semibold text-slate-400 hover:text-slate-600"
            >
              Close suggestions
            </button>
          </div>
        )}
      </form>

      {/* Toolbar: Draw / Edit / Undo / Clear / Delete */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setMode(mode === 'draw' ? 'edit' : 'draw')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition-all ${
              mode === 'draw'
                ? 'bg-[#F59E0B] text-[#0F172A] shadow-sm'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
            }`}
          >
            <MousePointerClick className="h-3.5 w-3.5" />
            {mode === 'draw' ? 'Drawing: Click Map' : 'Draw Roof'}
          </button>

          <button
            type="button"
            onClick={() => setMode('edit')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition-all ${
              mode === 'edit'
                ? 'bg-[#0B3D2E] text-white shadow-sm'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
            }`}
          >
            <Edit3 className="h-3.5 w-3.5" />
            Edit Corners
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={handleUndo}
            disabled={points.length === 0}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40"
            title="Undo last point"
          >
            <Undo2 className="h-3.5 w-3.5" />
            Undo
          </button>
          <button
            type="button"
            onClick={handleClear}
            disabled={points.length === 0}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 disabled:opacity-40"
            title="Delete polygon"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Delete
          </button>
          <button
            type="button"
            onClick={handleResetDemoRoof}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-[#0B3D2E] hover:bg-emerald-50"
            title="Load 60 m² Sample Roof"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            60 m² Demo
          </button>
        </div>
      </div>

      {/* Tile fallback notice */}
      {tileWarning && (
        <div className="flex items-center justify-between gap-2 rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-2 text-xs text-amber-900">
          <span className="flex items-center gap-1.5">
            <AlertTriangle className="h-4 w-4 text-[#F59E0B]" />
            Satellite tiles blocked or offline — switched to interactive Aerial CAD Grid.
          </span>
          <button
            type="button"
            onClick={() => {
              setTileWarning(false);
              setMapView('satellite');
            }}
            className="font-bold underline"
          >
            Retry Tiles
          </button>
        </div>
      )}

      {/* Map Viewport */}
      <div className="relative h-[320px] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-900">
        {mapView === 'satellite' ? (
          <div ref={mapContainerRef} className="h-full w-full z-10" />
        ) : (
          /* Attractive Interactive Aerial Demo Map Fallback */
          <svg
            ref={svgRef}
            viewBox="0 0 400 300"
            onClick={handleFallbackClick}
            onMouseMove={handleFallbackMouseMove}
            onMouseUp={() => setDraggingIdx(null)}
            onMouseLeave={() => setDraggingIdx(null)}
            className={`h-full w-full select-none ${
              mode === 'draw' ? 'cursor-crosshair' : 'cursor-default'
            }`}
          >
            {/* Rich aerial urban plot texture */}
            <defs>
              <pattern id="aerialGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path
                  d="M 20 0 L 0 0 0 20"
                  fill="none"
                  stroke="rgba(224,242,254,0.08)"
                  strokeWidth="0.7"
                />
              </pattern>
            </defs>
            <rect width="400" height="300" fill="#132A22" />
            <rect width="400" height="300" fill="url(#aerialGrid)" />

            {/* Surrounding street & neighboring rooftops for realism */}
            <rect x="0" y="252" width="400" height="32" fill="#1E293B" />
            <line
              x1="0"
              y1="268"
              x2="400"
              y2="268"
              stroke="#94A3B8"
              strokeDasharray="10 8"
              strokeWidth="1.2"
              opacity="0.4"
            />
            {/* Main concrete terrace block backdrop */}
            <rect
              x="95"
              y="60"
              width="210"
              height="165"
              rx="4"
              fill="#334155"
              stroke="#475569"
              strokeWidth="1.5"
            />
            {/* Parapet & water tank visual hint */}
            <rect x="104" y="68" width="24" height="20" rx="3" fill="#475569" />
            <circle cx="116" cy="78" r="6" fill="#64748B" />
            {/* Neighbor buildings */}
            <rect x="20" y="55" width="60" height="140" rx="4" fill="#1E293B" opacity="0.8" />
            <rect x="322" y="70" width="62" height="150" rx="4" fill="#1E293B" opacity="0.8" />
            {/* Trees */}
            <circle cx="52" cy="224" r="14" fill="#166534" opacity="0.85" />
            <circle cx="352" cy="40" r="16" fill="#15803D" opacity="0.8" />

            {/* Drawn Roof Polygon */}
            {points.length >= 2 && (
              <polygon
                points={points
                  .map((p) => {
                    const { x, y } = latLngToSvg(p);
                    return `${x},${y}`;
                  })
                  .join(' ')}
                fill="rgba(11, 61, 46, 0.55)"
                stroke="#F59E0B"
                strokeWidth="2.4"
              />
            )}

            {/* Visual Solar Panel Layout inside Polygon */}
            {panelRects.map((rect, idx) => (
              <polygon
                key={idx}
                points={rect
                  .map((p) => {
                    const { x, y } = latLngToSvg(p);
                    return `${x},${y}`;
                  })
                  .join(' ')}
                fill="#0F172A"
                stroke="#E0F2FE"
                strokeWidth="0.9"
              />
            ))}

            {/* Draggable Vertex Handles */}
            {points.map((pt, idx) => {
              const { x, y } = latLngToSvg(pt);
              return (
                <circle
                  key={idx}
                  cx={x}
                  cy={y}
                  r={6}
                  fill="#F59E0B"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                  className={mode === 'edit' ? 'cursor-grab' : ''}
                  onMouseDown={(e) => {
                    if (mode === 'edit') {
                      e.stopPropagation();
                      setDraggingIdx(idx);
                    }
                  }}
                />
              );
            })}

            {/* Compass & Scale Bar */}
            <g transform="translate(362, 24)">
              <circle r="14" fill="rgba(15,23,42,0.75)" stroke="rgba(255,255,255,0.25)" />
              <text
                x="0"
                y="4"
                textAnchor="middle"
                fill="#F59E0B"
                fontSize="10"
                fontWeight="bold"
              >
                N ↑
              </text>
            </g>
            <g transform="translate(18, 286)">
              <line x1="0" y1="0" x2="60" y2="0" stroke="#FFFFFF" strokeWidth="2" />
              <text x="0" y="-5" fill="#E2E8F0" fontSize="9" fontWeight="bold">
                ~6 m Scale
              </text>
            </g>
          </svg>
        )}

        {/* Map Overlay Hint */}
        <div className="pointer-events-none absolute bottom-3 left-3 z-20 rounded-xl bg-slate-950/80 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur">
          {mode === 'draw'
            ? `Click points to trace roof (${points.length} pts placed)`
            : `Drag amber corners to resize • ${panelRects.length} panels previewed`}
        </div>
      </div>

      {/* Roof Area Metrics + Roof Type */}
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5">
          <p className="text-[11px] font-bold uppercase text-slate-400">Total Roof Area</p>
          <p className="mt-1 text-base font-extrabold text-[#0F172A]">
            {roofAreaSqM} m²{' '}
            <span className="text-xs font-semibold text-slate-500">
              ({roofAreaSqFt.toLocaleString('en-IN')} sq ft)
            </span>
          </p>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-3.5">
          <p className="text-[11px] font-bold uppercase text-[#0B3D2E]">
            Usable Area ({Math.round(usableFactor * 100)}%)
          </p>
          <p className="mt-1 text-base font-extrabold text-[#0B3D2E]">
            {usableSqM} m²{' '}
            <span className="text-xs font-semibold text-emerald-800/75">
              ({usableSqFt.toLocaleString('en-IN')} sq ft)
            </span>
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-3">
          <label className="flex items-center gap-1 text-[11px] font-bold uppercase text-slate-400">
            <Layers className="h-3 w-3 text-[#F59E0B]" />
            Roof Type
          </label>
          <select
            value={roofType}
            onChange={(e) => onRoofTypeChange(e.target.value as SurveyBooking['roofType'])}
            className="mt-1 w-full bg-transparent text-xs font-bold text-[#0F172A] outline-none"
          >
            {ROOF_TYPES.map((rt) => (
              <option key={rt} value={rt}>
                {rt}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Distinct Estimated Measurement Notice */}
      <p className="rounded-xl bg-[#E0F2FE]/55 px-3.5 py-2 text-[11px] font-medium text-[#0B3D2E]">
        <span className="font-bold">Estimated Map Measurement:</span> Satellite polygon &amp;
        panel layout are preliminary estimates. Final roof geometry &amp; shadow clearance are
        confirmed during the physical site survey.
      </p>
    </div>
  );
}
