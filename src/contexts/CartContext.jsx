import { createContext, useContext, useState, useEffect } from 'react'

const CartContext = createContext()

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}

// GAIA Applications data
export const gaiaApps = {
  'gaia-magnetics': {
    id: 'gaia-magnetics',
    name: 'GAIA-Magnetics',
    status: 'live',
    shortDescription: 'Physics-driven magnetic data interpretation and processing',
    description: 'GAIA-Magnetics applies hybrid inference combining physics-based models with data-driven enhancement for magnetic survey interpretation. It handles corrections, interpolation, and uncertainty quantification for professional geophysical workflows.',
    useCases: [
      'Mineral exploration and target delineation',
      'Geological mapping and structure identification',
      'Environmental and engineering site characterization',
      'Regional crustal studies'
    ],
    inputs: [
      'Magnetic survey data (total field or component measurements)',
      'Survey geometry and acquisition parameters',
      'Optional: Existing correction information'
    ],
    outputs: [
      'Corrected and processed magnetic grids',
      'Uncertainty estimates for all derived products',
      'Quality assessment reports',
      'Export-ready professional deliverables'
    ],
    tiers: {
      lite: {
        name: 'Lite',
        price: 299,
        period: 'month',
        description: 'For straightforward magnetic surveys with standard processing needs',
        features: [
          'Pre-corrected data input only',
          'Default inference configuration',
          'Standard output formats',
          'Email support'
        ],
        limits: [
          'Up to 100,000 data points per job',
          'Basic correction options'
        ]
      },
      pro: {
        name: 'Pro',
        price: 799,
        period: 'month',
        description: 'For complex surveys requiring full configuration control',
        features: [
          'Raw or corrected data input',
          'Full inference component control',
          'Advanced correction options',
          'Extended output formats',
          'Priority support'
        ],
        limits: [
          'Up to 1,000,000 data points per job',
          'Full geometry specification'
        ]
      },
      enterprise: {
        name: 'Enterprise',
        price: null,
        period: 'month',
        description: 'For institutional deployments and high-volume workflows',
        features: [
          'All Pro features',
          'Custom processing limits',
          'Dedicated support',
          'API access',
          'Audit logging'
        ],
        limits: [
          'Custom limits',
          'Dedicated infrastructure'
        ]
      }
    }
  },
  'gaia-gravity': {
    id: 'gaia-gravity',
    name: 'GAIA-Gravity',
    status: 'coming-soon',
    shortDescription: 'Gravity data processing and interpretation with terrain corrections',
    description: 'GAIA-Gravity provides physics-based gravity data processing including terrain corrections, Bouguer anomaly computation, and regional-residual separation with full uncertainty propagation.',
    useCases: [
      'Basin analysis and depth estimation',
      'Structural geology mapping',
      'Mineral exploration support',
      'Infrastructure and geotechnical surveys'
    ],
    inputs: [
      'Gravity survey measurements',
      'Elevation data and terrain models',
      'Survey metadata'
    ],
    outputs: [
      'Corrected gravity anomalies',
      'Terrain correction grids',
      'Uncertainty estimates'
    ],
    tiers: null // Not available yet
  },
  'gaia-ip': {
    id: 'gaia-ip',
    name: 'GAIA-IP',
    status: 'planned',
    shortDescription: 'Induced polarization data inversion and interpretation',
    description: 'GAIA-IP will provide advanced induced polarization data processing and inversion capabilities for mineral exploration and environmental applications.',
    useCases: [
      'Mineral exploration targeting',
      'Environmental contamination mapping',
      'Geotechnical investigations'
    ],
    inputs: [
      'IP survey data',
      'Electrode configurations',
      'Survey geometry'
    ],
    outputs: [
      'Chargeability models',
      'Resistivity sections',
      'Interpretation aids'
    ],
    tiers: null // Not available yet
  },
  'gaia-em': {
    id: 'gaia-em',
    name: 'GAIA-EM',
    status: 'planned',
    shortDescription: 'Electromagnetic survey processing and conductivity modeling',
    description: 'GAIA-EM will handle time-domain and frequency-domain electromagnetic data for conductivity mapping and depth sounding applications.',
    useCases: [
      'Groundwater exploration',
      'Mineral exploration',
      'Environmental mapping'
    ],
    inputs: [
      'EM survey data',
      'System parameters',
      'Survey configuration'
    ],
    outputs: [
      'Conductivity models',
      'Depth sections',
      'Anomaly maps'
    ],
    tiers: null // Not available yet
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    // Load from localStorage if available
    const saved = typeof window !== 'undefined' ? localStorage.getItem('terracode-cart') : null
    return saved ? JSON.parse(saved) : []
  })

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem('terracode-cart', JSON.stringify(items))
  }, [items])

  const addItem = (appId, tierId) => {
    const app = gaiaApps[appId]
    if (!app || app.status !== 'live') return false
    
    // Check if already in cart
    const existingIndex = items.findIndex(item => item.appId === appId)
    
    if (existingIndex >= 0) {
      // Update tier if already in cart
      const newItems = [...items]
      newItems[existingIndex] = { appId, tierId }
      setItems(newItems)
    } else {
      // Add new item
      setItems([...items, { appId, tierId }])
    }
    return true
  }

  const removeItem = (appId) => {
    setItems(items.filter(item => item.appId !== appId))
  }

  const updateTier = (appId, tierId) => {
    setItems(items.map(item => 
      item.appId === appId ? { ...item, tierId } : item
    ))
  }

  const clearCart = () => {
    setItems([])
  }

  const isInCart = (appId) => {
    return items.some(item => item.appId === appId)
  }

  const getItemTier = (appId) => {
    const item = items.find(item => item.appId === appId)
    return item ? item.tierId : null
  }

  const getTotal = () => {
    return items.reduce((total, item) => {
      const app = gaiaApps[item.appId]
      if (!app || !app.tiers || !app.tiers[item.tierId]) return total
      const tier = app.tiers[item.tierId]
      return total + (tier.price || 0)
    }, 0)
  }

  const getCartDetails = () => {
    return items.map(item => {
      const app = gaiaApps[item.appId]
      const tier = app?.tiers?.[item.tierId]
      return {
        ...item,
        app,
        tier,
        price: tier?.price || 0
      }
    })
  }

  const value = {
    items,
    addItem,
    removeItem,
    updateTier,
    clearCart,
    isInCart,
    getItemTier,
    getTotal,
    getCartDetails,
    itemCount: items.length
  }

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  )
}

export default CartContext
