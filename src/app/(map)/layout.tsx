import { MapStage } from '@/components/map/map-stage'

/** Shared by all map pages, so the map keeps its state between them. */
export default function MapLayout({ children }: { children: React.ReactNode }) {
  return <MapStage>{children}</MapStage>
}
