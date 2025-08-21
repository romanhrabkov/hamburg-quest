// Utility functions for handling Leaflet map initialization issues in development

export const clearMapContainer = (containerId?: string) => {
  if (typeof window === 'undefined') return

  // Clear specific container or all leaflet containers
  const selector = containerId ? `#${containerId}` : '.leaflet-container'
  const containers = document.querySelectorAll(selector)
  
  containers.forEach(container => {
    // Remove any existing leaflet instances
    if (container) {
      container.innerHTML = ''
      // Remove leaflet-specific classes that might cause conflicts
      container.classList.remove('leaflet-container', 'leaflet-touch', 'leaflet-fade-anim', 'leaflet-grab', 'leaflet-touch-grab', 'leaflet-touch-drag')
    }
  })
}

export const generateMapKey = () => {
  // Generate a unique key for map instances to prevent conflicts
  return `map-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}

export const isClient = () => {
  return typeof window !== 'undefined'
}
