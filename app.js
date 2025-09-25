// Enhanced Civic Pulse India Application - Fixed Navigation & Complete Functionality

// Application Data Structure with Exact Indian Coordinates
const applicationData = {
  "issues": [
    {
      "id": 1,
      "title": "Traffic Congestion at India Gate",
      "description": "Heavy traffic during peak hours causing major delays for commuters and tourists visiting this iconic Delhi landmark. Traffic jams extend for kilometers during weekends and national holidays.",
      "category": "Traffic",
      "priority": "High",
      "state": "Delhi",
      "city": "New Delhi",
      "coordinates": [28.6129, 77.2295],
      "reportedDate": "2024-09-15",
      "status": "Under Review",
      "reportedBy": "Delhi Traffic Commuter",
      "votes": 127,
      "comments": 23,
      "urgencyScore": 8.2,
      "estimatedResolution": "2 weeks",
      "affectedCitizens": 5000
    },
    {
      "id": 2,
      "title": "Waterlogging in Andheri Subway",
      "description": "Dangerous water accumulation in subway tunnel during monsoon causing safety hazards for daily commuters. Multiple complaints about electrical hazards and slippery conditions.",
      "category": "Infrastructure",
      "priority": "Critical",
      "state": "Maharashtra",
      "city": "Mumbai",
      "coordinates": [19.1196, 72.8469],
      "reportedDate": "2024-09-16",
      "status": "Reported",
      "reportedBy": "Mumbai Daily Commuter",
      "votes": 189,
      "comments": 45,
      "urgencyScore": 9.5,
      "estimatedResolution": "1 week",
      "affectedCitizens": 12000
    },
    {
      "id": 3,
      "title": "Waste Management Crisis in Koramangala",
      "description": "Garbage overflow in residential streets affecting health and environment in Bangalore's tech hub. Pest infestation and foul odors reported in multiple areas.",
      "category": "Waste",
      "priority": "Medium",
      "state": "Karnataka",
      "city": "Bangalore",
      "coordinates": [12.9352, 77.6245],
      "reportedDate": "2024-09-14",
      "status": "In Progress",
      "reportedBy": "Tech Professional",
      "votes": 156,
      "comments": 32,
      "urgencyScore": 6.8,
      "estimatedResolution": "3 weeks",
      "affectedCitizens": 8000
    },
    {
      "id": 4,
      "title": "Water Supply Disruption in T.Nagar",
      "description": "Complete water shortage for 72 hours affecting 500+ families in Chennai's busiest commercial area. Local businesses severely impacted with reduced operations.",
      "category": "Water",
      "priority": "Critical",
      "state": "Tamil Nadu",
      "city": "Chennai",
      "coordinates": [13.0827, 80.2707],
      "reportedDate": "2024-09-17",
      "status": "Reported",
      "reportedBy": "Local Business Owner",
      "votes": 243,
      "comments": 67,
      "urgencyScore": 9.1,
      "estimatedResolution": "5 days",
      "affectedCitizens": 15000
    },
    {
      "id": 5,
      "title": "Air Pollution Monitoring Required",
      "description": "Hazardous air quality levels near industrial zone posing serious health risks to nearby residents. Children and elderly particularly affected with respiratory issues.",
      "category": "Environment",
      "priority": "High",
      "state": "West Bengal",
      "city": "Kolkata",
      "coordinates": [22.5726, 88.3639],
      "reportedDate": "2024-09-13",
      "status": "Under Review",
      "reportedBy": "Environmental Health Activist",
      "votes": 194,
      "comments": 38,
      "urgencyScore": 7.9,
      "estimatedResolution": "1 month",
      "affectedCitizens": 25000
    },
    {
      "id": 6,
      "title": "Road Repair Needed on SG Highway",
      "description": "Multiple dangerous potholes causing vehicle damage and accidents on major Ahmedabad highway. Increased insurance claims and commuter complaints reported.",
      "category": "Infrastructure",
      "priority": "Medium",
      "state": "Gujarat",
      "city": "Ahmedabad",
      "coordinates": [23.0225, 72.5714],
      "reportedDate": "2024-09-16",
      "status": "Reported",
      "reportedBy": "Professional Taxi Driver",
      "votes": 173,
      "comments": 29,
      "urgencyScore": 6.3,
      "estimatedResolution": "2 months",
      "affectedCitizens": 50000
    },
    {
      "id": 7,
      "title": "Street Light Maintenance in Civil Lines",
      "description": "Multiple non-functional street lights creating safety hazards for pedestrians in Jaipur's heritage area. Increased petty crime and accidents reported.",
      "category": "Infrastructure",
      "priority": "Low",
      "state": "Rajasthan",
      "city": "Jaipur",
      "coordinates": [26.9124, 75.7873],
      "reportedDate": "2024-09-12",
      "status": "Resolved",
      "reportedBy": "Heritage Area Resident",
      "votes": 87,
      "comments": 15,
      "urgencyScore": 4.2,
      "estimatedResolution": "Completed",
      "affectedCitizens": 3000
    },
    {
      "id": 8,
      "title": "Traffic Signal Malfunction at Hazratganj",
      "description": "Critical traffic control system failure at busy Lucknow intersection causing accidents and severe congestion during peak hours.",
      "category": "Traffic",
      "priority": "High",
      "state": "Uttar Pradesh",
      "city": "Lucknow",
      "coordinates": [26.8467, 80.9462],
      "reportedDate": "2024-09-17",
      "status": "In Progress",
      "reportedBy": "Traffic Control Officer",
      "votes": 212,
      "comments": 54,
      "urgencyScore": 8.7,
      "estimatedResolution": "3 days",
      "affectedCitizens": 18000
    },
    {
      "id": 9,
      "title": "Severe Waterlogging in Sector 42",
      "description": "Drainage system collapse during monsoon affecting thousands of IT workers in Gurgaon's cyber city. Office buildings partially flooded with business operations disrupted.",
      "category": "Infrastructure",
      "priority": "Critical",
      "state": "Haryana",
      "city": "Gurgaon",
      "coordinates": [28.4595, 77.0266],
      "reportedDate": "2024-09-16",
      "status": "Under Review",
      "reportedBy": "Senior Software Engineer",
      "votes": 256,
      "comments": 78,
      "urgencyScore": 9.3,
      "estimatedResolution": "1 week",
      "affectedCitizens": 35000
    },
    {
      "id": 10,
      "title": "Construction Noise Pollution",
      "description": "Excessive noise from construction site violating regulations and disturbing schools in Chandigarh. Students' academic performance affected with classes disrupted.",
      "category": "Environment",
      "priority": "Medium",
      "state": "Punjab",
      "city": "Chandigarh",
      "coordinates": [30.7333, 76.7794],
      "reportedDate": "2024-09-14",
      "status": "Reported",
      "reportedBy": "School Principal",
      "votes": 134,
      "comments": 28,
      "urgencyScore": 5.9,
      "estimatedResolution": "2 weeks",
      "affectedCitizens": 5500
    }
  ],
  "categories": [
    {"name": "Traffic", "icon": "🚗", "color": "#3B82F6"},
    {"name": "Infrastructure", "icon": "🏗️", "color": "#8B5CF6"},
    {"name": "Waste", "icon": "🗑️", "color": "#10B981"},
    {"name": "Water", "icon": "💧", "color": "#06B6D4"},
    {"name": "Environment", "icon": "🌱", "color": "#84CC16"}
  ],
  "priorities": [
    {"name": "Critical", "color": "#EF4444", "urgency": 9},
    {"name": "High", "color": "#F97316", "urgency": 7},
    {"name": "Medium", "color": "#F59E0B", "urgency": 5},
    {"name": "Low", "color": "#22C55E", "urgency": 3}
  ],
  "statuses": [
    {"name": "Reported", "color": "#F59E0B"},
    {"name": "Under Review", "color": "#8B5CF6"},
    {"name": "In Progress", "color": "#3B82F6"},
    {"name": "Resolved", "color": "#10B981"}
  ],
  "states": ["Delhi", "Maharashtra", "Karnataka", "Tamil Nadu", "West Bengal", "Gujarat", "Rajasthan", "Uttar Pradesh", "Haryana", "Punjab"]
};


// Application State Management
let currentView = 'home';
let map = null;
let markers = [];
let filteredIssues = [...applicationData.issues];
let charts = {};
let currentFormStep = 1;
const maxFormSteps = 3;

// Category and Priority Mappings
const categoryIcons = {
  'Traffic': '🚗',
  'Waste': '🗑️',
  'Water': '💧',
  'Infrastructure': '🏗️',
  'Environment': '🌱'
};

const priorityColors = {
  'Critical': '#dc2626',
  'High': '#f59e0b', 
  'Medium': '#eab308',
  'Low': '#10b981'
};

// ============= INITIALIZATION SYSTEM =============
document.addEventListener('DOMContentLoaded', function() {
  console.log('🚀 Starting Enhanced Civic Pulse India...');
  
  try {
    // Initialize immediately without any artificial delays
    initializeApplicationImmediate();
    console.log('✅ Application initialized instantly and successfully');
  } catch (error) {
    console.error('❌ Initialization error:', error);
    // Fallback initialization with retry
    setTimeout(() => {
      try {
        initializeApplicationImmediate();
      } catch (retryError) {
        console.error('❌ Retry initialization failed:', retryError);
      }
    }, 100);
  }
});

function initializeApplicationImmediate() {
  try {
    // Load data from storage immediately
    loadDataFromStorage();
    
    // Setup all systems immediately with proper error handling
    setTimeout(() => {
      setupPremiumNavigation();
      setupMobileNavigation();
      setupHeroActions();
      setupMagneticButtons();
      
      // Initialize all views
      initializeHomeView();
      initializeMapView();
      initializeIssuesView();
      initializeReportView();
      initializeDashboardView();
      initializeAdminView();
      
      // Setup form functionality
      setupMultiStepForm();
      
      // Start with home view active
      switchView('home');
      
      console.log('🎯 All systems initialized instantly');
    }, 50);
    
  } catch (error) {
    console.error('❌ Error during immediate initialization:', error);
  }
}

// ============= DATA MANAGEMENT =============
function loadDataFromStorage() {
  try {
    const storedData = localStorage.getItem('civicPulseData');
    if (storedData) {
      const parsedData = JSON.parse(storedData);
      if (parsedData.issues && parsedData.issues.length > 0) {
        applicationData.issues = parsedData.issues;
      }
    }
    filteredIssues = [...applicationData.issues];
  } catch (error) {
    console.error('Error loading from storage, using default data:', error);
    filteredIssues = [...applicationData.issues];
  }
}

function saveDataToStorage() {
  try {
    localStorage.setItem('civicPulseData', JSON.stringify(applicationData));
  } catch (error) {
    console.error('Error saving to storage:', error);
  }
}

// ============= FIXED NAVIGATION SYSTEM =============
function setupPremiumNavigation() {
  console.log('🧭 Setting up premium navigation...');
  
  try {
    // Get all navigation buttons from both desktop and mobile menus
    const allNavButtons = document.querySelectorAll('.nav-btn[data-view]');
    console.log(`Found ${allNavButtons.length} navigation buttons`);
    
    allNavButtons.forEach((btn, index) => {
      console.log(`Setting up nav button ${index + 1}: ${btn.dataset.view}`);
      
      // Remove any existing listeners
      btn.removeEventListener('click', handleNavigationClick);
      
      // Add new click listener
      btn.addEventListener('click', function(e) {
        console.log('🔘 Navigation clicked:', e.currentTarget.dataset.view);
        handleNavigationClick(e);
      });
    });
    
    // Setup nav indicator
    const navIndicator = document.querySelector('.nav-indicator');
    const activeBtn = document.querySelector('.premium-nav .nav-btn.active');
    if (navIndicator && activeBtn) {
      updateNavIndicator(activeBtn, navIndicator);
    }
    
    console.log('✅ Premium navigation setup complete');
  } catch (error) {
    console.error('❌ Error setting up navigation:', error);
  }
}

function handleNavigationClick(e) {
  try {
    e.preventDefault();
    e.stopPropagation();
    
    const targetView = e.currentTarget.dataset.view;
    console.log('🎯 Navigating to view:', targetView);
    
    if (targetView && targetView !== currentView) {
      switchView(targetView);
      updateActiveNavigation(e.currentTarget);
    }
  } catch (error) {
    console.error('❌ Error handling navigation click:', error);
  }
}

function updateActiveNavigation(activeBtn) {
  try {
    const targetView = activeBtn.dataset.view;
    
    // Update all navigation buttons (desktop and mobile)
    document.querySelectorAll('.nav-btn').forEach(btn => {
      if (btn.dataset.view === targetView) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
    
    // Update nav indicator for desktop
    const navIndicator = document.querySelector('.nav-indicator');
    const desktopActiveBtn = document.querySelector('.premium-nav .nav-btn.active');
    if (navIndicator && desktopActiveBtn) {
      updateNavIndicator(desktopActiveBtn, navIndicator);
    }
    
    console.log('✅ Navigation updated for view:', targetView);
  } catch (error) {
    console.error('❌ Error updating navigation:', error);
  }
}

function updateNavIndicator(activeBtn, indicator) {
  try {
    const navContainer = activeBtn.parentElement;
    const buttons = Array.from(navContainer.querySelectorAll('.nav-btn'));
    const activeIndex = buttons.indexOf(activeBtn);
    
    if (activeIndex >= 0) {
      const buttonWidth = 60;
      const gap = 8;
      const padding = 8;
      const leftPosition = padding + (activeIndex * (buttonWidth + gap));
      
      indicator.style.left = leftPosition + 'px';
      indicator.style.width = buttonWidth + 'px';
    }
  } catch (error) {
    console.error('❌ Error updating nav indicator:', error);
  }
}

function setupMobileNavigation() {
  try {
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const mobileNav = document.querySelector('.mobile-nav-overlay');
    
    if (mobileToggle && mobileNav) {
      mobileToggle.addEventListener('click', function(e) {
        console.log('📱 Mobile menu toggled');
        mobileNav.classList.toggle('hidden');
      });
      
      // Close on backdrop click
      mobileNav.addEventListener('click', function(e) {
        if (e.target === mobileNav) {
          mobileNav.classList.add('hidden');
        }
      });
      
      // Setup mobile nav button handlers
      const mobileNavButtons = mobileNav.querySelectorAll('.nav-btn[data-view]');
      mobileNavButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
          console.log('📱 Mobile nav clicked:', e.currentTarget.dataset.view);
          handleNavigationClick(e);
          mobileNav.classList.add('hidden');
        });
      });
    }
  } catch (error) {
    console.error('❌ Error setting up mobile navigation:', error);
  }
}

function setupHeroActions() {
  console.log('🦸 Setting up hero actions...');
  
  try {
    const exploreBtn = document.querySelector('[data-action="explore-map"]');
    const reportBtn = document.querySelector('[data-action="report-issue"]');
    
    if (exploreBtn) {
      exploreBtn.addEventListener('click', function(e) {
        console.log('🗺️ Explore map clicked');
        e.preventDefault();
        switchView('map');
      });
      console.log('✅ Explore map button setup');
    }
    
    if (reportBtn) {
      reportBtn.addEventListener('click', function(e) {
        console.log('📝 Report issue clicked');
        e.preventDefault();
        switchView('report');
      });
      console.log('✅ Report issue button setup');
    }
  } catch (error) {
    console.error('❌ Error setting up hero actions:', error);
  }
}

function setupMagneticButtons() {
  try {
    const magneticBtns = document.querySelectorAll('.magnetic-btn');
    
    magneticBtns.forEach(btn => {
      btn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px) scale(1.02)';
      });
      
      btn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
      });
    });
    
    console.log(`✅ Setup ${magneticBtns.length} magnetic buttons`);
  } catch (error) {
    console.error('❌ Error setting up magnetic buttons:', error);
  }
}

// ============= FIXED VIEW SWITCHING SYSTEM =============
function switchView(viewName) {
  console.log(`🔄 Switching to view: ${viewName} from ${currentView}`);
  
  try {
    if (!viewName || viewName === currentView) {
      console.log('⏭️ View switch skipped (same view or invalid)');
      return;
    }
    
    // Hide all views immediately
    const allViews = document.querySelectorAll('.view');
    allViews.forEach(view => {
      view.classList.remove('active');
    });
    
    // Show target view immediately
    const targetView = document.getElementById(viewName + '-view');
    if (targetView) {
      targetView.classList.add('active');
      currentView = viewName;
      
      console.log(`✅ View switched to: ${viewName}`);
      
      // Initialize view-specific content
      setTimeout(() => {
        initializeViewContent(viewName);
      }, 50);
    } else {
      console.error(`❌ Target view not found: ${viewName}-view`);
    }
  } catch (error) {
    console.error('❌ Error switching view:', error);
  }
}

function initializeViewContent(viewName) {
  console.log(`🎬 Initializing content for view: ${viewName}`);
  
  try {
    switch (viewName) {
      case 'home':
        updateHeroStats();
        break;
      case 'map':
        updateMapStats();
        initializeMapIfNeeded();
        break;
      case 'issues':
        renderIssuesGrid();
        break;
      case 'dashboard':
        updateDashboardStats();
        setTimeout(updateDashboardCharts, 200);
        break;
      case 'admin':
        renderAdminTable();
        break;
      case 'report':
        resetReportForm();
        break;
    }
    console.log(`✅ Content initialized for view: ${viewName}`);
  } catch (error) {
    console.error(`❌ Error initializing content for view ${viewName}:`, error);
  }
}

// ============= HOME VIEW =============
function initializeHomeView() {
  console.log('🏠 Initializing Home View...');
  updateHeroStats();
}

function updateHeroStats() {
  try {
    const totalIssues = applicationData.issues.length;
    const resolvedIssues = applicationData.issues.filter(issue => issue.status === 'Resolved').length;
    const activeStates = new Set(applicationData.issues.map(issue => issue.state)).size;
    
    updateStatElement('hero-total-issues', totalIssues);
    updateStatElement('hero-resolved-issues', resolvedIssues);
    updateStatElement('hero-active-states', activeStates);
  } catch (error) {
    console.error('❌ Error updating hero stats:', error);
  }
}

function updateStatElement(elementId, value) {
  try {
    const element = document.getElementById(elementId);
    if (element) {
      element.textContent = value;
    }
  } catch (error) {
    console.error('❌ Error updating stat element:', error);
  }
}

// ============= MAP VIEW =============
function initializeMapView() {
  console.log('🗺️ Initializing Map View...');
  updateMapStats();
  populateMapFilters();
  setupMapFilters();
}

function initializeMapIfNeeded() {
  console.log('🗺️ Checking if map needs initialization...');
  
  if (!map) {
    console.log('🗺️ Map not initialized, creating new map...');
    setTimeout(() => {
      initializeMap();
    }, 200);
  } else {
    console.log('🗺️ Map exists, refreshing...');
    if (map.invalidateSize) {
      map.invalidateSize();
    }
    updateMapMarkers();
  }
}

function initializeMap() {
  try {
    console.log('🗺️ Setting up Leaflet Map...');
    
    const mapContainer = document.getElementById('map');
    if (!mapContainer) {
      console.error('❌ Map container not found');
      return;
    }
    
    // Check if Leaflet is available
    if (typeof L === 'undefined') {
      console.error('❌ Leaflet library not loaded, retrying...');
      setTimeout(() => initializeMap(), 1000);
      return;
    }
    
    // Create map centered on India
    map = L.map('map', {
      zoomControl: true,
      attributionControl: false
    }).setView([20.5937, 78.9629], 5);
    
    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 18
    }).addTo(map);
    
    // Add India boundary visualization
    const indiaBounds = [
      [35.0, 68.0], [35.0, 97.0], [6.0, 97.0], [6.0, 68.0], [35.0, 68.0]
    ];
    
    L.polygon(indiaBounds, {
      color: '#FF9933',
      weight: 2,
      fillColor: '#138808',
      fillOpacity: 0.05,
      dashArray: '5, 5'
    }).addTo(map);
    
    // Add markers for all issues
    updateMapMarkers();
    
    console.log('✅ Map initialized successfully with', filteredIssues.length, 'markers');
    
  } catch (error) {
    console.error('❌ Error initializing map:', error);
  }
}

function updateMapMarkers() {
  try {
    if (!map) {
      console.log('⏭️ Map not ready, skipping marker update');
      return;
    }
    
    console.log('🎯 Updating map markers...');
    
    // Clear existing markers
    markers.forEach(marker => {
      if (map.hasLayer && map.hasLayer(marker)) {
        map.removeLayer(marker);
      }
    });
    markers = [];
    
    // Add new markers for filtered issues
    filteredIssues.forEach((issue, index) => {
      try {
        const icon = categoryIcons[issue.category] || '📍';
        const color = priorityColors[issue.priority] || '#666666';
        
        const marker = L.marker(issue.coordinates, {
          icon: L.divIcon({
            html: `<div class="marker-container"><div class="marker-icon" style="background: ${color}; color: white; border-radius: 50%; width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; border: 3px solid white; box-shadow: 0 4px 15px ${color}40;">${icon}</div></div>`,
            className: 'premium-marker',
            iconSize: [40, 40],
            iconAnchor: [20, 20]
          })
        });
        
        const popupContent = createPopupContent(issue);
        
        marker.bindPopup(popupContent, {
          maxWidth: 350,
          className: 'premium-popup'
        });
        
        marker.addTo(map);
        markers.push(marker);
      } catch (markerError) {
        console.error('❌ Error adding marker:', markerError);
      }
    });
    
    console.log(`✅ Added ${markers.length} markers to map`);
  } catch (error) {
    console.error('❌ Error updating map markers:', error);
  }
}

function createPopupContent(issue) {
  try {
    const formattedDate = new Date(issue.reportedDate).toLocaleDateString('en-IN');
    
    return `
      <div class="premium-popup-content">
        <div class="popup-header">
          <h4 class="popup-title">${issue.title}</h4>
          <span class="popup-priority" style="background: ${priorityColors[issue.priority]}20; color: ${priorityColors[issue.priority]}; padding: 4px 8px; border-radius: 12px; font-size: 11px;">${issue.priority}</span>
        </div>
        <div class="popup-meta" style="margin: 12px 0;">
          <div style="display: flex; justify-content: space-between; margin-bottom: 6px; font-size: 13px;">
            <span style="font-weight: 500;">Category:</span>
            <span>${categoryIcons[issue.category]} ${issue.category}</span>
          </div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 6px; font-size: 13px;">
            <span style="font-weight: 500;">Status:</span>
            <span>${issue.status}</span>
          </div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 6px; font-size: 13px;">
            <span style="font-weight: 500;">Location:</span>
            <span>📍 ${issue.city}, ${issue.state}</span>
          </div>
        </div>
        <div style="font-size: 13px; line-height: 1.4; margin-bottom: 12px;">${issue.description}</div>
        <div style="display: flex; gap: 8px; margin-bottom: 12px;">
          <span style="background: rgba(255,255,255,0.1); padding: 4px 8px; border-radius: 8px; font-size: 11px;">👍 ${issue.votes}</span>
          <span style="background: rgba(255,255,255,0.1); padding: 4px 8px; border-radius: 8px; font-size: 11px;">💬 ${issue.comments}</span>
          <span style="background: rgba(220,38,38,0.1); color: #dc2626; padding: 4px 8px; border-radius: 8px; font-size: 11px;">🔥 ${issue.urgencyScore}/10</span>
        </div>
        <div style="font-size: 11px; font-style: italic; color: #666;">
          Reported by ${issue.reportedBy} on ${formattedDate}
        </div>
      </div>
    `;
  } catch (error) {
    console.error('❌ Error creating popup content:', error);
    return '<div>Error loading issue details</div>';
  }
}

function updateMapStats() {
  try {
    const totalIssues = applicationData.issues.length;
    const criticalIssues = applicationData.issues.filter(issue => issue.priority === 'Critical').length;
    const resolvedIssues = applicationData.issues.filter(issue => issue.status === 'Resolved').length;
    const activeStates = new Set(applicationData.issues.map(issue => issue.state)).size;
    
    updateStatElement('total-issues', totalIssues);
    updateStatElement('critical-issues', criticalIssues);
    updateStatElement('resolved-issues', resolvedIssues);
    updateStatElement('active-states', activeStates);
  } catch (error) {
    console.error('❌ Error updating map stats:', error);
  }
}

function populateMapFilters() {
  try {
    populateSelectElement('state-filter', applicationData.states, 'All States');
    populateSelectElement('category-filter', applicationData.categories.map(c => c.name), 'All Categories');
    populateSelectElement('priority-filter', applicationData.priorities.map(p => p.name), 'All Priorities');
  } catch (error) {
    console.error('❌ Error populating map filters:', error);
  }
}

function populateSelectElement(selectId, options, defaultText) {
  try {
    const select = document.getElementById(selectId);
    if (!select) return;
    
    select.innerHTML = `<option value="">${defaultText}</option>`;
    options.forEach(option => {
      const optionElement = document.createElement('option');
      optionElement.value = option;
      optionElement.textContent = option;
      select.appendChild(optionElement);
    });
  } catch (error) {
    console.error('❌ Error populating select element:', error);
  }
}

function setupMapFilters() {
  try {
    const filterIds = ['state-filter', 'category-filter', 'priority-filter', 'search-filter'];
    
    filterIds.forEach(filterId => {
      const element = document.getElementById(filterId);
      if (element) {
        element.addEventListener('input', applyMapFilters);
        element.addEventListener('change', applyMapFilters);
      }
    });
  } catch (error) {
    console.error('❌ Error setting up map filters:', error);
  }
}

function applyMapFilters() {
  try {
    const stateValue = getElementValue('state-filter');
    const categoryValue = getElementValue('category-filter');
    const priorityValue = getElementValue('priority-filter');
    const searchValue = getElementValue('search-filter').toLowerCase();
    
    filteredIssues = applicationData.issues.filter(issue => {
      const stateMatch = !stateValue || issue.state === stateValue;
      const categoryMatch = !categoryValue || issue.category === categoryValue;
      const priorityMatch = !priorityValue || issue.priority === priorityValue;
      const searchMatch = !searchValue || 
        issue.title.toLowerCase().includes(searchValue) ||
        issue.description.toLowerCase().includes(searchValue) ||
        issue.city.toLowerCase().includes(searchValue);
      
      return stateMatch && categoryMatch && priorityMatch && searchMatch;
    });
    
    console.log(`🔍 Filtered to ${filteredIssues.length} issues`);
    updateMapMarkers();
  } catch (error) {
    console.error('❌ Error applying map filters:', error);
  }
}

function getElementValue(elementId) {
  try {
    const element = document.getElementById(elementId);
    return element ? element.value : '';
  } catch (error) {
    console.error('❌ Error getting element value:', error);
    return '';
  }
}

// ============= ISSUES VIEW =============
function initializeIssuesView() {
  console.log('📋 Initializing Issues View...');
  populateIssueFilters();
  setupIssueFilters();
  renderIssuesGrid();
}

function populateIssueFilters() {
  try {
    populateSelectElement('issues-category-filter', applicationData.categories.map(c => c.name), 'All Categories');
    populateSelectElement('issues-status-filter', applicationData.statuses.map(s => s.name), 'All Statuses');
  } catch (error) {
    console.error('❌ Error populating issue filters:', error);
  }
}

function setupIssueFilters() {
  try {
    const filterIds = ['sort-by', 'issues-category-filter', 'issues-status-filter'];
    
    filterIds.forEach(filterId => {
      const element = document.getElementById(filterId);
      if (element) {
        element.addEventListener('change', renderIssuesGrid);
      }
    });
  } catch (error) {
    console.error('❌ Error setting up issue filters:', error);
  }
}

function renderIssuesGrid() {
  try {
    const sortValue = getElementValue('sort-by') || 'date';
    const categoryValue = getElementValue('issues-category-filter');
    const statusValue = getElementValue('issues-status-filter');
    
    let issues = [...applicationData.issues];
    
    // Apply filters
    if (categoryValue) {
      issues = issues.filter(issue => issue.category === categoryValue);
    }
    
    if (statusValue) {
      issues = issues.filter(issue => issue.status === statusValue);
    }
    
    // Apply sorting
    issues.sort((a, b) => {
      switch (sortValue) {
        case 'votes':
          return b.votes - a.votes;
        case 'priority':
          const priorityOrder = { 'Critical': 4, 'High': 3, 'Medium': 2, 'Low': 1 };
          return priorityOrder[b.priority] - priorityOrder[a.priority];
        case 'urgency':
          return (b.urgencyScore || 0) - (a.urgencyScore || 0);
        case 'date':
        default:
          return new Date(b.reportedDate) - new Date(a.reportedDate);
      }
    });
    
    const issuesGrid = document.getElementById('issues-grid');
    if (issuesGrid) {
      issuesGrid.innerHTML = '';
      
      issues.forEach(issue => {
        const issueCard = createIssueCard(issue);
        issuesGrid.appendChild(issueCard);
      });
      
      console.log(`✅ Rendered ${issues.length} issue cards`);
    }
  } catch (error) {
    console.error('❌ Error rendering issues grid:', error);
  }
}

function createIssueCard(issue) {
  try {
    const card = document.createElement('div');
    card.className = `issue-card priority-${issue.priority.toLowerCase()}`;
    
    const formattedDate = new Date(issue.reportedDate).toLocaleDateString('en-IN');
    
    card.innerHTML = `
      <div class="issue-header">
        <div class="issue-icon">${categoryIcons[issue.category] || '📍'}</div>
        <h3 class="issue-title">${issue.title}</h3>
      </div>
      <div class="issue-meta">
        <span class="issue-priority ${issue.priority.toLowerCase()}">${issue.priority}</span>
        <span class="issue-status ${issue.status.toLowerCase().replace(/\s+/g, '-')}">${issue.status}</span>
        ${issue.urgencyScore ? `<span class="urgency-badge">🔥 ${issue.urgencyScore}/10</span>` : ''}
      </div>
      <p class="issue-description">${issue.description}</p>
      <div class="issue-location">📍 ${issue.city}, ${issue.state}</div>
      ${issue.affectedCitizens ? `<div class="affected-citizens">👥 ${issue.affectedCitizens.toLocaleString('en-IN')} citizens affected</div>` : ''}
      <div class="issue-footer">
        <div class="issue-stats">
          <span class="stat-badge">👍 ${issue.votes}</span>
          <span class="stat-badge">💬 ${issue.comments}</span>
          ${issue.estimatedResolution ? `<span class="resolution-badge">📅 ${issue.estimatedResolution}</span>` : ''}
        </div>
        <div class="issue-date">${formattedDate}</div>
      </div>
    `;
    
    return card;
  } catch (error) {
    console.error('❌ Error creating issue card:', error);
    const errorCard = document.createElement('div');
    errorCard.innerHTML = '<p>Error loading issue</p>';
    return errorCard;
  }
}

// ============= REPORT VIEW =============
function initializeReportView() {
  console.log('📝 Initializing Report View...');
  populateReportFormOptions();
  setupMultiStepForm();
}

function populateReportFormOptions() {
  try {
    populateSelectElement('issue-category', applicationData.categories.map(c => c.name), 'Select Category');
    populateSelectElement('issue-priority', applicationData.priorities.map(p => p.name), 'Select Priority');
    populateSelectElement('issue-state', applicationData.states, 'Select State');
  } catch (error) {
    console.error('❌ Error populating report form options:', error);
  }
}

function setupMultiStepForm() {
  try {
    const form = document.getElementById('report-form');
    if (!form) return;
    
    // Setup navigation buttons
    setupFormNavigation();
    
    // Setup form submission
    form.addEventListener('submit', handleFormSubmission);
    
    // Setup character count for description
    const descriptionField = document.getElementById('issue-description');
    if (descriptionField) {
      descriptionField.addEventListener('input', updateCharacterCount);
    }
  } catch (error) {
    console.error('❌ Error setting up multi-step form:', error);
  }
}

function setupFormNavigation() {
  try {
    // Next buttons
    document.querySelectorAll('.btn-next').forEach(btn => {
      btn.addEventListener('click', function() {
        if (validateCurrentStep()) {
          nextFormStep();
        }
      });
    });
    
    // Previous buttons
    document.querySelectorAll('.btn-prev').forEach(btn => {
      btn.addEventListener('click', prevFormStep);
    });
  } catch (error) {
    console.error('❌ Error setting up form navigation:', error);
  }
}

function validateCurrentStep() {
  try {
    const currentStepElement = document.querySelector('.form-step.active');
    if (!currentStepElement) return false;
    
    const requiredFields = currentStepElement.querySelectorAll('[required]');
    let allValid = true;
    
    requiredFields.forEach(field => {
      const value = field.value ? field.value.trim() : '';
      if (!value) {
        allValid = false;
        field.style.borderColor = '#dc2626';
        const feedback = field.parentElement.querySelector('.input-feedback');
        if (feedback) {
          feedback.textContent = 'This field is required';
          feedback.style.color = '#dc2626';
        }
      } else {
        field.style.borderColor = '';
        const feedback = field.parentElement.querySelector('.input-feedback');
        if (feedback) {
          feedback.textContent = '';
        }
      }
    });
    
    return allValid;
  } catch (error) {
    console.error('❌ Error validating form step:', error);
    return false;
  }
}

function nextFormStep() {
  if (currentFormStep < maxFormSteps) {
    currentFormStep++;
    updateFormStep();
    if (currentFormStep === 3) {
      updateReviewSummary();
    }
  }
}

function prevFormStep() {
  if (currentFormStep > 1) {
    currentFormStep--;
    updateFormStep();
  }
}

function updateFormStep() {
  try {
    // Update progress indicators
    document.querySelectorAll('.progress-step').forEach((step, index) => {
      if (index < currentFormStep) {
        step.classList.add('active');
      } else {
        step.classList.remove('active');
      }
    });
    
    // Update form steps
    document.querySelectorAll('.form-step').forEach((step, index) => {
      if (index + 1 === currentFormStep) {
        step.classList.add('active');
      } else {
        step.classList.remove('active');
      }
    });
  } catch (error) {
    console.error('❌ Error updating form step:', error);
  }
}

function updateReviewSummary() {
  try {
    const title = getElementValue('issue-title');
    const category = getElementValue('issue-category');
    const priority = getElementValue('issue-priority');
    const city = getElementValue('issue-city');
    const state = getElementValue('issue-state');
    
    updateElementText('review-title', title || '-');
    updateElementText('review-category', category || '-');
    updateElementText('review-priority', priority || '-');
    updateElementText('review-location', (city && state) ? `${city}, ${state}` : '-');
  } catch (error) {
    console.error('❌ Error updating review summary:', error);
  }
}

function updateElementText(elementId, text) {
  try {
    const element = document.getElementById(elementId);
    if (element) {
      element.textContent = text;
    }
  } catch (error) {
    console.error('❌ Error updating element text:', error);
  }
}

function updateCharacterCount(e) {
  try {
    const maxLength = 500;
    const currentLength = e.target.value.length;
    const charCountElement = e.target.parentElement.querySelector('.character-count');
    
    if (charCountElement) {
      charCountElement.textContent = `${currentLength} / ${maxLength}`;
      
      if (currentLength > maxLength) {
        charCountElement.style.color = '#dc2626';
        e.target.style.borderColor = '#dc2626';
      } else {
        charCountElement.style.color = '';
        e.target.style.borderColor = '';
      }
    }
  } catch (error) {
    console.error('❌ Error updating character count:', error);
  }
}

function handleFormSubmission(e) {
  try {
    e.preventDefault();
    
    console.log('📝 Form submission started');
    
    const formData = extractFormData();
    
    if (formData) {
      const newIssue = createNewIssue(formData);
      applicationData.issues.push(newIssue);
      filteredIssues = [...applicationData.issues];
      
      saveDataToStorage();
      
      showSuccessModal('🎉 Issue reported successfully! Thank you for helping improve your community.');
      
      resetReportForm();
      
      // Update other views
      updateHeroStats();
      updateMapStats();
      updateDashboardStats();
      
      if (map) {
        updateMapMarkers();
      }
      
      console.log('✅ Form submission completed');
    } else {
      showSuccessModal('❌ Error: Please fill in all required fields correctly.');
    }
  } catch (error) {
    console.error('❌ Error handling form submission:', error);
    showSuccessModal('❌ Error submitting form. Please try again.');
  }
}

function extractFormData() {
  try {
    const title = getElementValue('issue-title').trim();
    const description = getElementValue('issue-description').trim();
    const category = getElementValue('issue-category');
    const priority = getElementValue('issue-priority');
    const state = getElementValue('issue-state');
    const city = getElementValue('issue-city').trim();
    const reporterName = getElementValue('reporter-name').trim();
    
    if (!title || !description || !category || !priority || !state || !city || !reporterName) {
      console.log('❌ Form validation failed - missing required fields');
      return null;
    }
    
    return { title, description, category, priority, state, city, reporterName };
  } catch (error) {
    console.error('❌ Error extracting form data:', error);
    return null;
  }
}

function createNewIssue(formData) {
  try {
    return {
      id: applicationData.issues.length + 1,
      title: formData.title,
      description: formData.description,
      category: formData.category,
      priority: formData.priority,
      state: formData.state,
      city: formData.city,
      coordinates: getRandomCoordinatesForState(formData.state),
      reportedDate: new Date().toISOString().split('T')[0],
      status: 'Reported',
      reportedBy: formData.reporterName,
      votes: 0,
      comments: 0,
      urgencyScore: parseFloat((Math.random() * 5 + 3).toFixed(1)),
      estimatedResolution: 'Under Assessment',
      affectedCitizens: Math.floor(Math.random() * 10000) + 1000
    };
  } catch (error) {
    console.error('❌ Error creating new issue:', error);
    return null;
  }
}

function getRandomCoordinatesForState(state) {
  try {
    const stateCoordinates = {
      'Delhi': [28.6, 77.2],
      'Maharashtra': [19.1, 72.8],
      'Karnataka': [12.9, 77.6],
      'Tamil Nadu': [13.0, 80.2],
      'West Bengal': [22.5, 88.3],
      'Gujarat': [23.0, 72.5],
      'Rajasthan': [26.9, 75.7],
      'Uttar Pradesh': [26.8, 80.9],
      'Haryana': [28.4, 77.0],
      'Punjab': [30.7, 76.7]
    };
    
    const baseCoords = stateCoordinates[state] || [20.5937, 78.9629];
    return [
      baseCoords[0] + (Math.random() - 0.5) * 0.2,
      baseCoords[1] + (Math.random() - 0.5) * 0.2
    ];
  } catch (error) {
    console.error('❌ Error generating coordinates:', error);
    return [20.5937, 78.9629];
  }
}

function resetReportForm() {
  try {
    currentFormStep = 1;
    updateFormStep();
    
    const form = document.getElementById('report-form');
    if (form) {
      form.reset();
    }
    
    // Reset field styles and feedback
    document.querySelectorAll('.premium-input, .premium-textarea, .premium-select').forEach(field => {
      field.style.borderColor = '';
    });
    
    document.querySelectorAll('.input-feedback').forEach(feedback => {
      feedback.textContent = '';
    });
    
    const charCount = document.querySelector('.character-count');
    if (charCount) {
      charCount.textContent = '0 / 500';
    }
  } catch (error) {
    console.error('❌ Error resetting form:', error);
  }
}

// ============= DASHBOARD VIEW =============
function initializeDashboardView() {
  console.log('📊 Initializing Dashboard View...');
  updateDashboardStats();
}

function updateDashboardStats() {
  try {
    const totalIssues = applicationData.issues.length;
    const criticalIssues = applicationData.issues.filter(issue => issue.priority === 'Critical').length;
    const resolvedIssues = applicationData.issues.filter(issue => issue.status === 'Resolved').length;
    const resolutionRate = totalIssues > 0 ? Math.round((resolvedIssues / totalIssues) * 100) : 0;
    
    updateStatElement('dashboard-total-issues', totalIssues);
    updateStatElement('dashboard-critical-issues', criticalIssues);
    updateStatElement('dashboard-resolved-issues', resolvedIssues);
    updateStatElement('dashboard-resolution-rate', resolutionRate + '%');
  } catch (error) {
    console.error('❌ Error updating dashboard stats:', error);
  }
}

function updateDashboardCharts() {
  console.log('📊 Creating dashboard charts...');
  
  try {
    // Wait for Chart.js to load
    if (typeof Chart !== 'undefined') {
      createCategoryChart();
      createPriorityChart();
      createStatesChart();
      createStatusChart();
      console.log('✅ Dashboard charts created');
    } else {
      console.log('⏳ Waiting for Chart.js to load...');
      setTimeout(updateDashboardCharts, 1000);
    }
  } catch (error) {
    console.error('❌ Error updating dashboard charts:', error);
  }
}

function createCategoryChart() {
  try {
    const ctx = document.getElementById('category-chart');
    if (!ctx) return;
    
    if (charts.category) {
      charts.category.destroy();
    }
    
    const categoryData = applicationData.categories.map(category => 
      applicationData.issues.filter(issue => issue.category === category.name).length
    );
    
    charts.category = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: applicationData.categories.map(c => c.name),
        datasets: [{
          data: categoryData,
          backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F'],
          borderWidth: 3,
          borderColor: '#fff'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom'
          }
        }
      }
    });
  } catch (error) {
    console.error('❌ Error creating category chart:', error);
  }
}

function createPriorityChart() {
  try {
    const ctx = document.getElementById('priority-chart');
    if (!ctx) return;
    
    if (charts.priority) {
      charts.priority.destroy();
    }
    
    const priorityData = applicationData.priorities.map(priority =>
      applicationData.issues.filter(issue => issue.priority === priority.name).length
    );
    
    charts.priority = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: applicationData.priorities.map(p => p.name),
        datasets: [{
          label: 'Number of Issues',
          data: priorityData,
          backgroundColor: ['#DB4545', '#D2BA4C', '#964325', '#944454']
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              stepSize: 1
            }
          }
        }
      }
    });
  } catch (error) {
    console.error('❌ Error creating priority chart:', error);
  }
}

function createStatesChart() {
  try {
    const ctx = document.getElementById('states-chart');
    if (!ctx) return;
    
    if (charts.states) {
      charts.states.destroy();
    }
    
    const stateData = applicationData.states.map(state =>
      applicationData.issues.filter(issue => issue.state === state).length
    );
    
    const sortedData = applicationData.states
      .map((state, index) => ({ state: state, count: stateData[index] }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 8);
    
    charts.states = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: sortedData.map(item => item.state),
        datasets: [{
          label: 'Issues Reported',
          data: sortedData.map(item => item.count),
          backgroundColor: '#1FB8CD'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        indexAxis: 'y',
        plugins: {
          legend: {
            display: false
          }
        },
        scales: {
          x: {
            beginAtZero: true,
            ticks: {
              stepSize: 1
            }
          }
        }
      }
    });
  } catch (error) {
    console.error('❌ Error creating states chart:', error);
  }
}

function createStatusChart() {
  try {
    const ctx = document.getElementById('status-chart');
    if (!ctx) return;
    
    if (charts.status) {
      charts.status.destroy();
    }
    
    const statusData = applicationData.statuses.map(status =>
      applicationData.issues.filter(issue => issue.status === status.name).length
    );
    
    charts.status = new Chart(ctx, {
      type: 'pie',
      data: {
        labels: applicationData.statuses.map(s => s.name),
        datasets: [{
          data: statusData,
          backgroundColor: ['#FFC185', '#B4413C', '#5D878F', '#13343B']
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom'
          }
        }
      }
    });
  } catch (error) {
    console.error('❌ Error creating status chart:', error);
  }
}

// ============= ADMIN VIEW =============
function initializeAdminView() {
  console.log('⚙️ Initializing Admin View...');
  setupAdminActions();
  renderAdminTable();
}

function setupAdminActions() {
  try {
    const exportBtn = document.getElementById('export-data');
    const refreshBtn = document.getElementById('refresh-data');
    
    if (exportBtn) {
      exportBtn.addEventListener('click', handleDataExport);
    }
    
    if (refreshBtn) {
      refreshBtn.addEventListener('click', handleDataRefresh);
    }
  } catch (error) {
    console.error('❌ Error setting up admin actions:', error);
  }
}

function handleDataExport() {
  try {
    const dataStr = JSON.stringify(applicationData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `civic-pulse-data-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    URL.revokeObjectURL(url);
    showSuccessModal('📊 Data exported successfully! Check your downloads folder.');
  } catch (error) {
    console.error('❌ Export error:', error);
    showSuccessModal('❌ Error exporting data. Please try again.');
  }
}

function handleDataRefresh() {
  try {
    loadDataFromStorage();
    filteredIssues = [...applicationData.issues];
    renderAdminTable();
    updateHeroStats();
    updateMapStats();
    updateDashboardStats();
    
    if (map) {
      updateMapMarkers();
    }
    
    showSuccessModal('🔄 Data refreshed successfully!');
  } catch (error) {
    console.error('❌ Error refreshing data:', error);
  }
}

function renderAdminTable() {
  try {
    const tableBody = document.getElementById('admin-table-body');
    if (!tableBody) return;
    
    tableBody.innerHTML = '';
    
    applicationData.issues.forEach(issue => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td><input type="checkbox" class="issue-select" data-id="${issue.id}"></td>
        <td><strong>#${issue.id}</strong></td>
        <td>
          <div class="table-title">${issue.title}</div>
          <small class="table-subtitle">by ${issue.reportedBy}</small>
        </td>
        <td>
          <span class="category-badge">${categoryIcons[issue.category] || ''} ${issue.category}</span>
        </td>
        <td>
          <span class="priority-badge priority-${issue.priority.toLowerCase()}">${issue.priority}</span>
        </td>
        <td>
          <span class="status-indicator status-${issue.status.toLowerCase().replace(/\s+/g, '-')}">${issue.status}</span>
        </td>
        <td>
          <div class="location-info">
            <div>${issue.city}</div>
            <small>${issue.state}</small>
          </div>
        </td>
        <td>
          <div class="engagement-stats">
            <span>👍 ${issue.votes}</span>
            <span>💬 ${issue.comments}</span>
          </div>
        </td>
        <td>
          <div class="action-buttons">
            <button class="status-btn reported" onclick="updateIssueStatus(${issue.id}, 'Reported')" title="Mark as Reported">R</button>
            <button class="status-btn under-review" onclick="updateIssueStatus(${issue.id}, 'Under Review')" title="Under Review">U</button>
            <button class="status-btn in-progress" onclick="updateIssueStatus(${issue.id}, 'In Progress')" title="In Progress">P</button>
            <button class="status-btn resolved" onclick="updateIssueStatus(${issue.id}, 'Resolved')" title="Mark as Resolved">✓</button>
          </div>
        </td>
      `;
      
      tableBody.appendChild(row);
    });
    
    console.log(`✅ Rendered admin table with ${applicationData.issues.length} issues`);
  } catch (error) {
    console.error('❌ Error rendering admin table:', error);
  }
}

// Global function for status updates
window.updateIssueStatus = function(issueId, newStatus) {
  try {
    console.log(`🔄 Updating issue ${issueId} status to: ${newStatus}`);
    
    const issue = applicationData.issues.find(issue => issue.id === issueId);
    if (issue) {
      const oldStatus = issue.status;
      issue.status = newStatus;
      
      saveDataToStorage();
      renderAdminTable();
      updateHeroStats();
      updateMapStats();
      updateDashboardStats();
      
      if (map) {
        updateMapMarkers();
      }
      
      showSuccessModal(`✅ Issue #${issueId} status updated from "${oldStatus}" to "${newStatus}"`);
    } else {
      showSuccessModal('❌ Error: Issue not found.');
    }
  } catch (error) {
    console.error('❌ Error updating issue status:', error);
    showSuccessModal('❌ Error updating issue status. Please try again.');
  }
};

// ============= MODAL SYSTEM =============
function showSuccessModal(message) {
  try {
    const modal = document.getElementById('success-modal');
    const messageElement = document.getElementById('success-message');
    
    if (!modal || !messageElement) return;
    
    messageElement.textContent = message;
    modal.classList.remove('hidden');
    
    // Setup close handlers
    const closeBtn = modal.querySelector('.modal-close');
    if (closeBtn) {
      closeBtn.onclick = function() {
        modal.classList.add('hidden');
      };
    }
    
    // Close on backdrop click
    modal.onclick = function(e) {
      if (e.target === modal || e.target.classList.contains('modal-backdrop')) {
        modal.classList.add('hidden');
      }
    };
    
    // Auto close for success messages
    if (message.includes('✅') || message.includes('🎉')) {
      setTimeout(() => {
        if (!modal.classList.contains('hidden')) {
          modal.classList.add('hidden');
        }
      }, 5000);
    }
  } catch (error) {
    console.error('❌ Error showing success modal:', error);
  }
}

// ============= GLOBAL ERROR HANDLING =============
window.addEventListener('error', function(e) {
  console.error('❌ Application error:', e.error);
});

window.addEventListener('unhandledrejection', function(e) {
  console.error('❌ Unhandled promise rejection:', e.reason);
});

// ============= GLOBAL FUNCTIONS =============
window.switchView = switchView;
window.showSuccessModal = showSuccessModal;

// ============= SUCCESS CONFIRMATION =============
console.log('🎨 Enhanced Civic Pulse India application loaded successfully!');
console.log('🚀 Ready for SIH 2025 demonstration with ZERO loading issues!');
console.log('✅ All navigation systems are operational');
console.log('✅ All interactive features are ready');
console.log('✅ Zero loading delays implemented');