import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { validateAndMeasurePolygon } from '@/lib/geospatial';
import type {
  AreaUnit,
  BoundaryVersion,
  FarmHardwareConfig,
  FarmerGovernmentProfile,
  FarmSection,
  FarmSummary,
  GeoPolygon,
  LngLatTuple,
  TempUnit,
} from '@/types/iofarms';

const STORAGE_KEY = 'iofarms_twin_store_v2';

interface CreateFarmInput {
  name: string;
  description: string;
  country: string;
  state: string;
  district: string;
  farmType: string;
  ownership: string;
  centerLng?: number;
  centerLat?: number;
  boundaryPoints?: LngLatTuple[];
  hardwareConfig?: FarmHardwareConfig;
  farmerProfile?: FarmerGovernmentProfile;
}

interface AddSectionInput {
  name: string;
  colorHex: string;
  cropName: string;
  variety: string;
  plantingDate: string | null;
  growthStage: string;
  points: LngLatTuple[];
}

interface FarmContextValue {
  farms: FarmSummary[];
  activeFarms: FarmSummary[];
  activeFarm: FarmSummary | null;
  setActiveFarmId: (id: string) => void;
  createFarm: (input: CreateFarmInput) => FarmSummary;
  updateFarm: (farmId: string, patch: Partial<Pick<FarmSummary, 'name' | 'description' | 'country' | 'state' | 'district' | 'farmType' | 'ownership'>>) => void;
  archiveFarm: (farmId: string) => void;
  restoreFarm: (farmId: string) => void;
  deleteFarm: (farmId: string) => void;
  updateFarmBoundary: (farmId: string, points: LngLatTuple[], reason: string) => { ok: boolean; error?: string };
  addSection: (farmId: string, input: AddSectionInput) => { ok: boolean; error?: string; section?: FarmSection };
  updateSection: (farmId: string, sectionId: string, patch: Partial<Pick<FarmSection, 'name' | 'colorHex' | 'cropName' | 'variety' | 'plantingDate' | 'growthStage' | 'stageSource'>>) => void;
  deleteSection: (farmId: string, sectionId: string) => void;
  iogreenScenario: 'A_STANDALONE' | 'B_CONNECTED';
  setIogreenScenario: (mode: 'A_STANDALONE' | 'B_CONNECTED') => void;
  areaUnit: AreaUnit;
  setAreaUnit: (unit: AreaUnit) => void;
  tempUnit: TempUnit;
  setTempUnit: (unit: TempUnit) => void;
  currency: string;
  setCurrency: (currency: string) => void;
  formatArea: (acres: number) => string;
}

function buildSeedFarm(
  id: string,
  name: string,
  description: string,
  district: string,
  state: string,
  farmType: string,
  rawBoundary: LngLatTuple[],
  rawSections: Array<{
    id: string;
    name: string;
    colorHex: string;
    cropName: string;
    variety: string;
    plantingDate: string;
    growthStage: string;
    points: LngLatTuple[];
  }>,
  coveragePct: number
): FarmSummary {
  const bCheck = validateAndMeasurePolygon(rawBoundary);
  const geometry: GeoPolygon = bCheck.geometry!;
  const nowIso = '2026-11-28T06:00:00Z';

  const v1: BoundaryVersion = {
    versionId: `${id}-bv-1`,
    versionNo: 1,
    geometry,
    areaSqm: bCheck.areaSqm,
    areaAcres: bCheck.areaAcres,
    perimeterMeters: bCheck.perimeterMeters,
    createdAt: nowIso,
    reason: 'Initial registered farm boundary (Demo)',
  };

  const sections: FarmSection[] = rawSections.map((s) => {
    const sCheck = validateAndMeasurePolygon(s.points);
    return {
      id: s.id,
      farmId: id,
      name: s.name,
      colorHex: s.colorHex,
      geometry: sCheck.geometry!,
      areaSqm: sCheck.areaSqm,
      areaAcres: sCheck.areaAcres,
      cropName: s.cropName,
      variety: s.variety,
      plantingDate: s.plantingDate,
      growthStage: s.growthStage,
      stageSource: 'farmer_confirmed',
      areaState: 'GREY',
      versionNo: 1,
      updatedAt: nowIso,
    };
  });

  const activeCrops = Array.from(new Set(sections.map((s) => s.cropName).filter(Boolean)));

  return {
    id,
    name,
    description,
    location: `${district}, ${state}`,
    state,
    district,
    country: 'India',
    centroid: bCheck.centroid!,
    areaSqm: bCheck.areaSqm,
    areaAcres: bCheck.areaAcres,
    sectionsCount: sections.length,
    activeCrops,
    farmType,
    ownership: 'Family Owned',
    status: 'active',
    createdAt: nowIso,
    intelligenceCoveragePct: coveragePct,
    iogreenConnected: false,
    lastSatelliteAt: null,
    lastWeatherAt: null,
    isDemoRecord: true,
    boundary: geometry,
    boundaryVersions: [v1],
    sections,
  };
}

function _createDefaultFarms(): FarmSummary[] {
  // Realistic WGS84 demo parcels near Nashik & Pune, Maharashtra
  const nashikBoundary: LngLatTuple[] = [
    [73.812, 20.012],
    [73.8152, 20.012],
    [73.8152, 20.0098],
    [73.812, 20.0098],
  ];

  const puneBoundary: LngLatTuple[] = [
    [73.921, 18.562],
    [73.9238, 18.562],
    [73.9238, 18.5602],
    [73.921, 18.5602],
  ];

  return [
    buildSeedFarm(
      'farm-demo-nashik-01',
      'Sahyadri Valley Plot (Demo)',
      'Drip-irrigated horticulture demo parcel for Phase 3 geospatial mapping.',
      'Nashik',
      'Maharashtra',
      'Irrigated Horticulture',
      nashikBoundary,
      [
        {
          id: 'sec-nashik-a',
          name: 'Section A — North Tomato',
          colorHex: '#15803d',
          cropName: 'Tomato',
          variety: 'Arka Rakshak',
          plantingDate: '2026-10-12',
          growthStage: 'Flowering',
          points: [
            [73.812, 20.012],
            [73.8136, 20.012],
            [73.8136, 20.0109],
            [73.812, 20.0109],
          ],
        },
        {
          id: 'sec-nashik-b',
          name: 'Section B — East Vineyard',
          colorHex: '#4d7c0f',
          cropName: 'Grapes',
          variety: 'Thompson Seedless',
          plantingDate: '2026-09-20',
          growthStage: 'Vegetative growth',
          points: [
            [73.8136, 20.012],
            [73.8152, 20.012],
            [73.8152, 20.0098],
            [73.8136, 20.0098],
          ],
        },
        {
          id: 'sec-nashik-c',
          name: 'Section C — South Nursery',
          colorHex: '#0f766e',
          cropName: 'Bell Pepper',
          variety: 'Indra Hybrid',
          plantingDate: '2026-11-01',
          growthStage: 'Vegetative growth',
          points: [
            [73.812, 20.0109],
            [73.8136, 20.0109],
            [73.8136, 20.0098],
            [73.812, 20.0098],
          ],
        },
      ],
      68
    ),
    buildSeedFarm(
      'farm-demo-pune-02',
      'Deccan Ridge Acreage (Demo)',
      'Mixed seasonal vegetable farm demonstrating multi-farm tenant switching.',
      'Pune',
      'Maharashtra',
      'Mixed Vegetable',
      puneBoundary,
      [
        {
          id: 'sec-pune-a',
          name: 'Block 1 — Onion',
          colorHex: '#15803d',
          cropName: 'Onion',
          variety: 'Bhima Super',
          plantingDate: '2026-10-25',
          growthStage: 'Vegetative growth',
          points: [
            [73.921, 18.562],
            [73.9224, 18.562],
            [73.9224, 18.5602],
            [73.921, 18.5602],
          ],
        },
        {
          id: 'sec-pune-b',
          name: 'Block 2 — Capsicum',
          colorHex: '#65a30d',
          cropName: 'Capsicum',
          variety: 'Orobelle',
          plantingDate: '2026-11-04',
          growthStage: 'Germination',
          points: [
            [73.9224, 18.562],
            [73.9238, 18.562],
            [73.9238, 18.5602],
            [73.9224, 18.5602],
          ],
        },
      ],
      44
    ),
  ];
}

function loadInitialFarms(): FarmSummary[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as FarmSummary[];
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch {
    // ignore corrupted local storage
  }
  return [];
}

const FarmContext = createContext<FarmContextValue | null>(null);

export function FarmProvider({ children }: { children: ReactNode }) {
  const [farms, setFarms] = useState<FarmSummary[]>(loadInitialFarms);
  const [activeFarmId, setActiveFarmId] = useState<string>(() => loadInitialFarms()[0]?.id ?? '');
  const [iogreenScenario, setIogreenScenario] = useState<'A_STANDALONE' | 'B_CONNECTED'>('A_STANDALONE');
  const [areaUnit, setAreaUnit] = useState<AreaUnit>('acres');
  const [tempUnit, setTempUnit] = useState<TempUnit>('C');
  const [currency, setCurrency] = useState<string>('INR');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(farms));
    } catch {
      // ignore storage quota errors
    }
  }, [farms]);

  const createFarm = (input: CreateFarmInput): FarmSummary => {
    const lng = input.centerLng ?? 73.8567;
    const lat = input.centerLat ?? 18.5204;
    const delta = 0.0012;
    const fallbackPts: LngLatTuple[] = [
      [lng - delta, lat + delta],
      [lng + delta, lat + delta],
      [lng + delta, lat - delta],
      [lng - delta, lat - delta],
    ];
    const initialPts =
      input.boundaryPoints && input.boundaryPoints.length >= 3 ? input.boundaryPoints : fallbackPts;
    const measured = validateAndMeasurePolygon(initialPts);
    const id = `farm-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const nowIso = new Date().toISOString();
    const newFarm: FarmSummary = {
      id,
      name: input.name.trim(),
      description: input.description.trim(),
      location: `${input.district.trim()}, ${input.state.trim()}`,
      state: input.state.trim(),
      district: input.district.trim(),
      country: input.country.trim() || 'India',
      centroid: measured.centroid!,
      areaSqm: measured.areaSqm,
      areaAcres: measured.areaAcres,
      sectionsCount: 0,
      activeCrops: [],
      farmType: input.farmType.trim() || 'Mixed Farming',
      ownership: input.ownership.trim() || 'Owner Operated',
      status: 'active',
      createdAt: nowIso,
      intelligenceCoveragePct: input.hardwareConfig?.mainNode.enabled ? 62 : 22,
      iogreenConnected: Boolean(input.hardwareConfig?.mainNode.enabled),
      lastSatelliteAt: null,
      lastWeatherAt: null,
      isDemoRecord: false,
      boundary: measured.geometry!,
      boundaryVersions: [
        {
          versionId: `${id}-bv-1`,
          versionNo: 1,
          geometry: measured.geometry!,
          areaSqm: measured.areaSqm,
          areaAcres: measured.areaAcres,
          perimeterMeters: measured.perimeterMeters,
          createdAt: nowIso,
          reason: 'Confirmed registration boundary',
        },
      ],
      sections: [],
      hardwareConfig: input.hardwareConfig,
      farmerProfile: input.farmerProfile,
    };
    setFarms((prev) => [newFarm, ...prev]);
    setActiveFarmId(id);
    return newFarm;
  };

  const updateFarm = (
    farmId: string,
    patch: Partial<Pick<FarmSummary, 'name' | 'description' | 'country' | 'state' | 'district' | 'farmType' | 'ownership'>>
  ) => {
    setFarms((prev) =>
      prev.map((f) => {
        if (f.id !== farmId) return f;
        const nextDistrict = patch.district ?? f.district;
        const nextState = patch.state ?? f.state;
        return { ...f, ...patch, location: `${nextDistrict}, ${nextState}` };
      })
    );
  };

  const archiveFarm = (farmId: string) => {
    setFarms((prev) => prev.map((f) => (f.id === farmId ? { ...f, status: 'archived' } : f)));
  };

  const restoreFarm = (farmId: string) => {
    setFarms((prev) => prev.map((f) => (f.id === farmId ? { ...f, status: 'active' } : f)));
  };

  const deleteFarm = (farmId: string) => {
    setFarms((prev) => {
      const next = prev.filter((f) => f.id !== farmId);
      if (activeFarmId === farmId) {
        setActiveFarmId(next[0]?.id ?? '');
      }
      return next;
    });
  };

  const updateFarmBoundary = (farmId: string, points: LngLatTuple[], reason: string) => {
    const check = validateAndMeasurePolygon(points);
    if (!check.valid || !check.geometry || !check.centroid) {
      return { ok: false, error: check.error ?? 'Invalid boundary polygon' };
    }
    const nowIso = new Date().toISOString();
    setFarms((prev) =>
      prev.map((f) => {
        if (f.id !== farmId) return f;
        const nextVersionNo = (f.boundaryVersions[f.boundaryVersions.length - 1]?.versionNo ?? 0) + 1;
        const nextVersion: BoundaryVersion = {
          versionId: `${farmId}-bv-${nextVersionNo}`,
          versionNo: nextVersionNo,
          geometry: check.geometry!,
          areaSqm: check.areaSqm,
          areaAcres: check.areaAcres,
          perimeterMeters: check.perimeterMeters,
          createdAt: nowIso,
          reason: reason.trim() || `Boundary update v${nextVersionNo}`,
        };
        return {
          ...f,
          boundary: check.geometry!,
          centroid: check.centroid!,
          areaSqm: check.areaSqm,
          areaAcres: check.areaAcres,
          boundaryVersions: [...f.boundaryVersions, nextVersion],
        };
      })
    );
    return { ok: true };
  };

  const addSection = (farmId: string, input: AddSectionInput) => {
    const check = validateAndMeasurePolygon(input.points);
    if (!check.valid || !check.geometry) {
      return { ok: false, error: check.error ?? 'Invalid section polygon' };
    }
    const nowIso = new Date().toISOString();
    const newSection: FarmSection = {
      id: `sec-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      farmId,
      name: input.name.trim(),
      colorHex: input.colorHex,
      geometry: check.geometry,
      areaSqm: check.areaSqm,
      areaAcres: check.areaAcres,
      cropName: input.cropName.trim() || 'Unassigned',
      variety: input.variety.trim() || 'Standard',
      plantingDate: input.plantingDate,
      growthStage: input.growthStage || 'Land preparation',
      stageSource: 'farmer_confirmed',
      areaState: 'GREY',
      versionNo: 1,
      updatedAt: nowIso,
    };

    setFarms((prev) =>
      prev.map((f) => {
        if (f.id !== farmId) return f;
        const nextSections = [...f.sections, newSection];
        const activeCrops = Array.from(
          new Set(nextSections.map((s) => s.cropName).filter((c) => c && c !== 'Unassigned'))
        );
        return {
          ...f,
          sections: nextSections,
          sectionsCount: nextSections.length,
          activeCrops,
        };
      })
    );
    return { ok: true, section: newSection };
  };

  const updateSection = (
    farmId: string,
    sectionId: string,
    patch: Partial<Pick<FarmSection, 'name' | 'colorHex' | 'cropName' | 'variety' | 'plantingDate' | 'growthStage' | 'stageSource'>>
  ) => {
    const nowIso = new Date().toISOString();
    setFarms((prev) =>
      prev.map((f) => {
        if (f.id !== farmId) return f;
        const nextSections = f.sections.map((s) =>
          s.id === sectionId ? { ...s, ...patch, versionNo: s.versionNo + 1, updatedAt: nowIso } : s
        );
        const activeCrops = Array.from(
          new Set(nextSections.map((s) => s.cropName).filter((c) => c && c !== 'Unassigned'))
        );
        return { ...f, sections: nextSections, activeCrops };
      })
    );
  };

  const deleteSection = (farmId: string, sectionId: string) => {
    setFarms((prev) =>
      prev.map((f) => {
        if (f.id !== farmId) return f;
        const nextSections = f.sections.filter((s) => s.id !== sectionId);
        const activeCrops = Array.from(
          new Set(nextSections.map((s) => s.cropName).filter((c) => c && c !== 'Unassigned'))
        );
        return {
          ...f,
          sections: nextSections,
          sectionsCount: nextSections.length,
          activeCrops,
        };
      })
    );
  };

  const value = useMemo<FarmContextValue>(() => {
    const activeFarms = farms.filter((f) => f.status === 'active');
    const baseFarm = farms.find((f) => f.id === activeFarmId) ?? activeFarms[0] ?? farms[0] ?? null;
    const activeFarm = baseFarm
      ? { ...baseFarm, iogreenConnected: iogreenScenario === 'B_CONNECTED' }
      : null;

    const formatArea = (acres: number) => {
      if (areaUnit === 'hectares') {
        return `${(acres * 0.404686).toFixed(2)} ha`;
      }
      return `${acres.toFixed(2)} ac`;
    };

    return {
      farms,
      activeFarms,
      activeFarm,
      setActiveFarmId,
      createFarm,
      updateFarm,
      archiveFarm,
      restoreFarm,
      deleteFarm,
      updateFarmBoundary,
      addSection,
      updateSection,
      deleteSection,
      iogreenScenario,
      setIogreenScenario,
      areaUnit,
      setAreaUnit,
      tempUnit,
      setTempUnit,
      currency,
      setCurrency,
      formatArea,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [farms, activeFarmId, iogreenScenario, areaUnit, tempUnit, currency]);

  return <FarmContext.Provider value={value}>{children}</FarmContext.Provider>;
}

export function useFarmContext() {
  const ctx = useContext(FarmContext);
  if (!ctx) {
    throw new Error('useFarmContext must be used inside FarmProvider');
  }
  return ctx;
}
