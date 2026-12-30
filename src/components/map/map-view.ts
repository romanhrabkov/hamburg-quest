'use client'

import { createContext, useContext } from 'react'

/** What the overview shows: the three routes, or every stop on them. */
interface MapView {
  places: boolean
  setPlaces: (places: boolean) => void
}

export const MapViewContext = createContext<MapView>({ places: false, setPlaces: () => {} })

export const useMapView = () => useContext(MapViewContext)
