import { useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin, Phone, Clock } from 'lucide-react';
import type { Branch } from '../types/lms';

interface ResolvedLocation {
  branchId: number;
  lat: number;
  lng: number;
  formattedAddress: string;
}

interface MapCanvasProps {
  branches: Branch[];
  activeBranchId: number;
  onSelectBranch: (id: number) => void;
}

function BranchMapCanvas({ branches, activeBranchId, onSelectBranch }: MapCanvasProps) {
  const placesLib = useMapsLibrary('places');
  const map = useMap();
  const [resolved, setResolved] = useState<Record<number, ResolvedLocation>>({});
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [loadingPlaces, setLoadingPlaces] = useState(false);

  const lastFetchedKeyRef = useRef<string>('');
  const inFlightRef = useRef<{ key: string; promise: Promise<void> } | null>(null);

  const branchQueryKey = branches.map((b) => `${b.id}:${b.mapQuery}`).join('|');

  useEffect(() => {
    if (!placesLib || !branchQueryKey) return;
    if (lastFetchedKeyRef.current === branchQueryKey) return;

    let cancelled = false;

    const runLookup = async () => {
      setLoadingPlaces(true);
      setLookupError(null);
      const nextMap: Record<number, ResolvedLocation> = {};

      try {
        for (const branch of branches) {
          const { places } = await placesLib.Place.searchByText({
            textQuery: branch.mapQuery,
            fields: ['displayName', 'location', 'formattedAddress'],
            maxResultCount: 1,
          });
          const match = places?.[0];
          if (match?.location) {
            nextMap[branch.id] = {
              branchId: branch.id,
              lat: match.location.lat(),
              lng: match.location.lng(),
              formattedAddress: match.formattedAddress || branch.address,
            };
          }
        }
        if (!cancelled) {
          lastFetchedKeyRef.current = branchQueryKey;
          setResolved(nextMap);
        }
      } catch (err) {
        console.error('Places API lookup failed:', err);
        const msg = String(err);
        if (msg.includes('RESOURCE_EXHAUSTED') || msg.includes('429') || msg.includes('OVER_QUERY_LIMIT')) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        if (!cancelled) {
          lastFetchedKeyRef.current = branchQueryKey;
          setLookupError('Live map pin lookup is temporarily unavailable. Use the Google Maps direction links below.');
        }
      } finally {
        if (!cancelled) {
          setLoadingPlaces(false);
        }
      }
    };

    if (!inFlightRef.current || inFlightRef.current.key !== branchQueryKey) {
      const promise = runLookup();
      inFlightRef.current = { key: branchQueryKey, promise };
    }

    return () => {
      cancelled = true;
    };
  }, [placesLib, branchQueryKey, branches]);

  const activeResolved = resolved[activeBranchId] || Object.values(resolved)[0];

  useEffect(() => {
    if (map && activeResolved) {
      map.panTo({ lat: activeResolved.lat, lng: activeResolved.lng });
      map.setZoom(14);
    }
  }, [map, activeResolved]);

  const activeBranch = branches.find((b) => b.id === activeBranchId) || branches[0];

  return (
    <div className="relative w-full h-[420px] rounded-2xl overflow-hidden border border-[#071B49]/12 dark:border-white/15 bg-[#EAF2FF] dark:bg-[#071B49]">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        defaultZoom={12}
        defaultCenter={activeResolved ? { lat: activeResolved.lat, lng: activeResolved.lng } : { lat: 28.4, lng: 77.3 }}
        gestureHandling="cooperative"
        className="w-full h-full"
      >
        {branches.map((branch) => {
          const loc = resolved[branch.id];
          if (!loc) return null;
          const isSelected = branch.id === activeBranchId;
          return (
            <AdvancedMarker
              key={branch.id}
              position={{ lat: loc.lat, lng: loc.lng }}
              title={branch.name}
              onClick={() => onSelectBranch(branch.id)}
            >
              <Pin
                background={isSelected ? '#D9AD45' : '#071B49'}
                borderColor="#FFFFFF"
                glyphColor={isSelected ? '#030B20' : '#D9AD45'}
              />
            </AdvancedMarker>
          );
        })}

        {activeBranch && activeResolved && (
          <InfoWindow
            position={{ lat: activeResolved.lat, lng: activeResolved.lng }}
            pixelOffset={[0, -34]}
          >
            <div className="p-1 max-w-[230px] text-[#071B49]">
              <p className="font-semibold text-xs leading-snug">{activeBranch.name}</p>
              <p className="text-[11px] text-slate-600 mt-1">{activeBranch.address}</p>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(activeBranch.mapQuery)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#071B49] underline mt-1.5"
              >
                Open in Google Maps
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>

      {loadingPlaces && (
        <div className="absolute top-3 left-3 px-3 py-1.5 rounded-lg bg-[#071B49]/90 text-white text-xs font-medium">
          Locating verified Faridabad branches...
        </div>
      )}
      {lookupError && (
        <div className="absolute bottom-3 left-3 right-3 px-3 py-2 rounded-lg bg-[#071B49]/90 text-white text-xs">
          {lookupError}
        </div>
      )}
    </div>
  );
}

interface BranchMapProps {
  branches: Branch[];
}

export function BranchMap({ branches }: BranchMapProps) {
  const [activeBranchId, setActiveBranchId] = useState<number>(branches[0]?.id ?? 0);
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  useEffect(() => {
    if (branches.length > 0 && !branches.some((b) => b.id === activeBranchId)) {
      setActiveBranchId(branches[0].id);
    }
  }, [branches, activeBranchId]);

  if (branches.length === 0) {
    return null;
  }

  const activeBranch = branches.find((b) => b.id === activeBranchId) || branches[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div className="lg:col-span-5 flex flex-col gap-4">
        {branches.map((branch) => {
          const isSelected = branch.id === activeBranchId;
          return (
            <button
              key={branch.id}
              type="button"
              onClick={() => setActiveBranchId(branch.id)}
              className={`text-left p-5 rounded-3xl transition-all cursor-pointer border ${
                isSelected
                  ? 'bg-gradient-to-br from-[#0B2A6B] via-[#071B49] to-[#051436] text-white border-[#258BFF]/70 shadow-[0_18px_40px_-14px_rgba(37,139,255,0.55),inset_0_1px_0_rgba(185,229,255,0.35)]'
                  : 'bubble-card bubble-card-hover text-[#071B49] dark:text-white'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className={`text-xs font-semibold ${isSelected ? 'text-[#B9E5FF]' : 'text-[#0B63F6] dark:text-[#B9E5FF]'}`}>
                    {branch.isPrimary ? 'Main Campus' : 'Campus Branch'}
                  </p>
                  <h3 className="font-display text-base font-bold mt-0.5">{branch.name}</h3>
                </div>
                <MapPin
                  className={`w-5 h-5 shrink-0 ${isSelected ? 'text-[#F4CE6A]' : 'text-[#258BFF] dark:text-[#B9E5FF]'}`}
                  aria-hidden="true"
                />
              </div>

              <p className={`text-sm mt-2.5 leading-relaxed ${isSelected ? 'text-slate-200' : 'text-slate-600 dark:text-slate-300'}`}>
                {branch.address}
              </p>

              <div className={`mt-4 pt-3 border-t flex flex-wrap items-center justify-between gap-2 text-xs ${isSelected ? 'border-white/15 text-slate-200' : 'border-[#071B49]/10 dark:border-[#B9E5FF]/15 text-slate-600 dark:text-slate-300'}`}>
                <span className="inline-flex items-center gap-1.5 font-mono-tabular">
                  <Phone className="w-3.5 h-3.5 text-[#D9AD45]" />
                  {branch.phone}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#D9AD45]" />
                  {branch.timings}
                </span>
              </div>

              <div className="mt-3">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(branch.mapQuery)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold underline-offset-4 hover:underline ${
                    isSelected ? 'text-[#F4CE6A]' : 'text-[#0B63F6] dark:text-[#B9E5FF]'
                  }`}
                >
                  <span>Get Directions on Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </button>
          );
        })}
      </div>

      <div className="lg:col-span-7 bubble-card rounded-3xl p-2">
        {apiKey ? (
          <APIProvider apiKey={apiKey} language="en" region="IN">
            <BranchMapCanvas
              branches={branches}
              activeBranchId={activeBranchId}
              onSelectBranch={setActiveBranchId}
            />
          </APIProvider>
        ) : (
          <div className="relative w-full h-[420px] rounded-2xl overflow-hidden border border-white/15 bg-[#071B49]">
            <iframe
              title={`Map of ${activeBranch.name}`}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(activeBranch.mapQuery)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        )}
      </div>
    </div>
  );
}
