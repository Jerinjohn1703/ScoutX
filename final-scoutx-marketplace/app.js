// ScoutX Web3 Deal Flow Marketplace JavaScript

// Sample Data
const sampleData = {
  startups: [
    {
      id: 1,
      name: "DecentraCred",
      tagline: "Decentralized Credit Scoring for Web3",
      description: "Revolutionary blockchain-based credit scoring system that uses on-chain activity to determine creditworthiness for DeFi lending protocols.",
      stage: "Seed",
      funding_target: "$2.5M",
      sector: "DeFi",
      founded: "2023",
      team_size: 8,
      logo: "🏦",
      founder: "Sarah Chen",
      location: "Singapore",
      traction: "50K+ users, $12M TVL"
    },
    {
      id: 2,
      name: "NFT Nexus",
      tagline: "Cross-Chain NFT Marketplace & Analytics",
      description: "Multi-blockchain NFT platform enabling seamless trading, analytics, and discovery across Ethereum, Polygon, and Solana ecosystems.",
      stage: "Series A",
      funding_target: "$8M",
      sector: "NFTs",
      founded: "2022",
      team_size: 15,
      logo: "🎨",
      founder: "Marcus Rodriguez",
      location: "Los Angeles",
      traction: "2M+ NFTs traded, $150M volume"
    },
    {
      id: 3,
      name: "GameDAO Protocol",
      tagline: "Decentralized Gaming Guilds & Governance",
      description: "Protocol for creating and managing decentralized gaming guilds with token-based governance and revenue sharing mechanisms.",
      stage: "Pre-Seed",
      funding_target: "$1.2M",
      sector: "GameFi",
      founded: "2024",
      team_size: 5,
      logo: "🎮",
      founder: "Alex Kim",
      location: "Seoul",
      traction: "25+ gaming guilds, 10K members"
    },
    {
      id: 4,
      name: "ZeroCarbon Chain",
      tagline: "Carbon Credit Marketplace on Blockchain",
      description: "Transparent carbon credit trading platform using blockchain for verification and fractional ownership of environmental assets.",
      stage: "Seed",
      funding_target: "$3.5M",
      sector: "Climate",
      founded: "2023",
      team_size: 12,
      logo: "🌱",
      founder: "Dr. Elena Vasquez",
      location: "Berlin",
      traction: "$25M carbon credits tokenized"
    },
    {
      id: 5,
      name: "MetaIdentity",
      tagline: "Self-Sovereign Digital Identity Solutions",
      description: "Decentralized identity protocol enabling users to control their digital identity across Web3 applications and services.",
      stage: "Series A",
      funding_target: "$6M",
      sector: "Identity",
      founded: "2022",
      team_size: 18,
      logo: "🆔",
      founder: "James Thompson",
      location: "London",
      traction: "1M+ verified identities"
    }
  ]
};

// Application State
let currentUser = {
  role: 'investor',
  name: 'John Doe',
  connected: false
};

let filteredDeals = [...sampleData.startups];
let bookmarkedDeals = new Set();

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
  setupEventListeners();
  renderDeals();
  updateUserInterface();
});

function initializeApp() {
  // Show home page by default
  showPage('home');
  
  // Set default dashboard
  showDashboard(currentUser.role);
  
  // Update navigation
  updateNavigation();
}

function setupEventListeners() {
  // Navigation links
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const page = e.target.dataset.page;
      if (page) {
        showPage(page);
        updateNavigation();
      }
    });
  });

  // Logo click to go home
  document.querySelector('.logo').addEventListener('click', (e) => {
    e.preventDefault();
    showPage('home');
    updateNavigation();
  });

  // Role selection cards
  document.querySelectorAll('.role-card').forEach(card => {
    card.addEventListener('click', (e) => {
      const role = card.dataset.role;
      if (role) {
        selectRole(role);
      }
    });
  });

  // Role buttons in cards
  document.querySelectorAll('.role-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const roleCard = btn.closest('.role-card');
      if (roleCard) {
        const role = roleCard.dataset.role;
        if (role) {
          if (role === 'investor') {
            showPage('deals');
          } else {
            selectRole(role);
          }
          updateNavigation();
        }
      }
    });
  });

  // Wallet connection
  const walletBtn = document.querySelector('.wallet-connect');
  if (walletBtn) {
    walletBtn.addEventListener('click', connectWallet);
  }

  // Search functionality
  const searchInput = document.querySelector('.search-input');
  if (searchInput) {
    searchInput.addEventListener('input', handleSearch);
  }

  // Filter functionality
  const stageFilter = document.getElementById('stage-filter');
  const sectorFilter = document.getElementById('sector-filter');
  
  if (stageFilter) stageFilter.addEventListener('change', handleFilter);
  if (sectorFilter) sectorFilter.addEventListener('change', handleFilter);

  // Modal functionality
  setupModalListeners();

  // Role selection modal buttons
  document.querySelectorAll('.role-option-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const role = btn.dataset.role;
      if (role) {
        selectRole(role);
        closeModal('role-modal');
      }
    });
  });

  // Quick action buttons
  setupQuickActions();
}

function setupModalListeners() {
  // Close modal listeners
  document.querySelectorAll('.modal-close').forEach(closeBtn => {
    closeBtn.addEventListener('click', (e) => {
      const modal = e.target.closest('.modal');
      if (modal) {
        closeModal(modal.id);
      }
    });
  });

  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      const modal = e.target.closest('.modal');
      if (modal) {
        closeModal(modal.id);
      }
    });
  });

  // Prevent modal close when clicking inside modal content
  document.querySelectorAll('.modal-content').forEach(content => {
    content.addEventListener('click', (e) => {
      e.stopPropagation();
    });
  });
}

function showPage(pageId) {
  // Hide all pages
  const allPages = document.querySelectorAll('.page');
  allPages.forEach(page => {
    page.classList.remove('active');
  });

  // Show selected page
  const targetPage = document.getElementById(`${pageId}-page`);
  if (targetPage) {
    targetPage.classList.add('active');
    
    // If showing deals page, make sure deals are rendered
    if (pageId === 'deals') {
      renderDeals();
    }
  }
}

function updateNavigation() {
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
  });

  // Add active class to current page link
  const currentPage = getCurrentPage();
  const currentPageLink = document.querySelector(`.nav-link[data-page="${currentPage}"]`);
  if (currentPageLink) {
    currentPageLink.classList.add('active');
  }
}

function getCurrentPage() {
  const activePage = document.querySelector('.page.active');
  if (activePage) {
    return activePage.id.replace('-page', '');
  }
  return 'home';
}

function selectRole(role) {
  currentUser.role = role;
  currentUser.connected = true;
  updateUserInterface();
  showDashboard(role);
  showPage('dashboard');
  updateNavigation();
  
  // Show toast notification
  showToast(`Welcome! You're now logged in as a ${role.charAt(0).toUpperCase() + role.slice(1)}`);
}

function showDashboard(role) {
  // Hide all dashboards
  const allDashboards = document.querySelectorAll('.dashboard-content');
  allDashboards.forEach(dashboard => {
    dashboard.classList.remove('active');
  });

  // Show selected dashboard
  const targetDashboard = document.getElementById(`${role}-dashboard`);
  if (targetDashboard) {
    targetDashboard.classList.add('active');
  }

  // Update role indicator
  const roleIndicator = document.getElementById('current-user-role');
  if (roleIndicator) {
    roleIndicator.textContent = role.charAt(0).toUpperCase() + role.slice(1);
  }
}

function updateUserInterface() {
  const walletButton = document.querySelector('.wallet-connect');
  const userProfile = document.querySelector('.user-profile');
  const userName = document.querySelector('.user-name');
  const userRole = document.querySelector('.user-role');

  if (currentUser.connected) {
    if (walletButton) walletButton.classList.add('hidden');
    if (userProfile) userProfile.classList.remove('hidden');
    if (userName) userName.textContent = currentUser.name;
    if (userRole) userRole.textContent = currentUser.role.charAt(0).toUpperCase() + currentUser.role.slice(1);
  } else {
    if (walletButton) walletButton.classList.remove('hidden');
    if (userProfile) userProfile.classList.add('hidden');
  }
}

function connectWallet() {
  // Show loading state
  const walletBtn = document.querySelector('.wallet-connect');
  if (walletBtn) {
    walletBtn.textContent = 'Connecting...';
    walletBtn.disabled = true;
  }
  
  showToast('Connecting to wallet...');
  
  setTimeout(() => {
    currentUser.connected = true;
    updateUserInterface();
    showToast('Wallet connected successfully! 🎉');
    
    // Reset button
    if (walletBtn) {
      walletBtn.textContent = 'Connect Wallet';
      walletBtn.disabled = false;
    }
    
    // Show role selection modal
    showModal('role-modal');
  }, 2000);
}

function renderDeals() {
  const dealsGrid = document.getElementById('deals-grid');
  if (!dealsGrid) return;

  dealsGrid.innerHTML = '';

  if (filteredDeals.length === 0) {
    dealsGrid.innerHTML = '<p style="text-align: center; color: var(--web3-gray-light); grid-column: 1 / -1;">No deals found matching your criteria.</p>';
    return;
  }

  filteredDeals.forEach(deal => {
    const dealCard = createDealCard(deal);
    dealsGrid.appendChild(dealCard);
  });
}

function createDealCard(deal) {
  const card = document.createElement('div');
  card.className = 'deal-card';
  card.dataset.dealId = deal.id;
  
  const isBookmarked = bookmarkedDeals.has(deal.id);
  const bookmarkIcon = isBookmarked ? '⭐' : '☆';
  
  card.innerHTML = `
    <div class="deal-card-header">
      <div class="deal-card-logo">${deal.logo}</div>
      <div class="deal-card-info">
        <div class="deal-card-name">${deal.name}</div>
        <div class="deal-card-tagline">${deal.tagline}</div>
      </div>
      <button class="bookmark-btn" onclick="toggleBookmark(${deal.id}, event)">${bookmarkIcon}</button>
    </div>
    <div class="deal-card-body">
      <p class="deal-card-description">${deal.description.substring(0, 120)}...</p>
      <div class="deal-card-metrics">
        <div class="deal-metric">
          <div class="deal-metric-label">Stage</div>
          <div class="deal-metric-value">
            <span class="deal-stage">${deal.stage}</span>
          </div>
        </div>
        <div class="deal-metric">
          <div class="deal-metric-label">Target</div>
          <div class="deal-metric-value">${deal.funding_target}</div>
        </div>
        <div class="deal-metric">
          <div class="deal-metric-label">Sector</div>
          <div class="deal-metric-value">${deal.sector}</div>
        </div>
        <div class="deal-metric">
          <div class="deal-metric-label">Team</div>
          <div class="deal-metric-value">${deal.team_size} people</div>
        </div>
      </div>
    </div>
  `;

  // Add click listener to show deal details
  card.addEventListener('click', (e) => {
    if (!e.target.closest('.bookmark-btn')) {
      showDealModal(deal);
    }
  });

  return card;
}

function toggleBookmark(dealId, event) {
  event.stopPropagation();
  
  const button = event.target;
  
  if (bookmarkedDeals.has(dealId)) {
    bookmarkedDeals.delete(dealId);
    button.textContent = '☆';
    showToast('Removed from bookmarks');
  } else {
    bookmarkedDeals.add(dealId);
    button.textContent = '⭐';
    showToast('Added to bookmarks');
  }
}

function showDealModal(deal) {
  const modal = document.getElementById('deal-modal');
  if (!modal) return;

  // Populate modal content
  const elements = {
    'modal-logo': deal.logo,
    'modal-title': deal.name,
    'modal-tagline': deal.tagline,
    'modal-description': deal.description,
    'modal-stage': deal.stage,
    'modal-target': deal.funding_target,
    'modal-sector': deal.sector,
    'modal-team': `${deal.team_size} people`,
    'modal-founder': deal.founder,
    'modal-location': deal.location
  };

  Object.entries(elements).forEach(([id, content]) => {
    const element = document.getElementById(id);
    if (element) {
      element.textContent = content;
    }
  });

  showModal('deal-modal');
}

function showModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }
}

function handleSearch(e) {
  const query = e.target.value.toLowerCase().trim();
  
  filteredDeals = sampleData.startups.filter(deal => {
    return deal.name.toLowerCase().includes(query) ||
           deal.tagline.toLowerCase().includes(query) ||
           deal.description.toLowerCase().includes(query) ||
           deal.sector.toLowerCase().includes(query);
  });
  
  applyCurrentFilters();
  renderDeals();
}

function handleFilter() {
  applyCurrentFilters();
  renderDeals();
}

function applyCurrentFilters() {
  const stageFilter = document.getElementById('stage-filter');
  const sectorFilter = document.getElementById('sector-filter');
  
  let deals = [...sampleData.startups];
  
  // Apply search filter first
  const searchInput = document.querySelector('.search-input');
  if (searchInput && searchInput.value.trim()) {
    const query = searchInput.value.toLowerCase().trim();
    deals = deals.filter(deal => {
      return deal.name.toLowerCase().includes(query) ||
             deal.tagline.toLowerCase().includes(query) ||
             deal.description.toLowerCase().includes(query) ||
             deal.sector.toLowerCase().includes(query);
    });
  }
  
  // Apply stage filter
  if (stageFilter && stageFilter.value) {
    deals = deals.filter(deal => {
      return deal.stage.toLowerCase().replace(' ', '-') === stageFilter.value;
    });
  }
  
  // Apply sector filter
  if (sectorFilter && sectorFilter.value) {
    deals = deals.filter(deal => {
      return deal.sector.toLowerCase() === sectorFilter.value;
    });
  }
  
  filteredDeals = deals;
}

function setupQuickActions() {
  // Submit new project button
  const submitBtn = document.querySelector('.quick-actions .btn--primary');
  if (submitBtn) {
    submitBtn.addEventListener('click', () => {
      showToast('Opening project submission form...');
      setTimeout(() => {
        showToast('Project submission form would open here in full version');
      }, 1000);
    });
  }
  
  // Update pitch deck button
  const updateBtn = document.querySelector('.quick-actions .btn--outline');
  if (updateBtn) {
    updateBtn.addEventListener('click', () => {
      showToast('Opening pitch deck editor...');
      setTimeout(() => {
        showToast('Pitch deck update form would open here in full version');
      }, 1000);
    });
  }

  // Connect buttons in deal modal
  document.addEventListener('click', (e) => {
    if (e.target.textContent === 'Connect') {
      e.preventDefault();
      showToast('Connection request sent! 🤝');
    }
  });
}

function showToast(message) {
  // Create toast element
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  toast.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    background: linear-gradient(135deg, #1DE9B6 0%, #0A84FF 100%);
    color: white;
    padding: 1rem 1.5rem;
    border-radius: 8px;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
    z-index: 10000;
    font-weight: 600;
    transform: translateX(400px);
    transition: transform 0.3s ease;
  `;
  
  document.body.appendChild(toast);
  
  // Animate in
  setTimeout(() => {
    toast.style.transform = 'translateX(0)';
  }, 100);
  
  // Animate out and remove
  setTimeout(() => {
    toast.style.transform = 'translateX(400px)';
    setTimeout(() => {
      if (document.body.contains(toast)) {
        document.body.removeChild(toast);
      }
    }, 300);
  }, 3000);
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
  // Escape key to close modals
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal:not(.hidden)').forEach(modal => {
      closeModal(modal.id);
    });
  }
  
  // Ctrl/Cmd + K for search focus
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    e.preventDefault();
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
      searchInput.focus();
    }
  }
});

// Simulate real-time updates
function simulateRealTimeUpdates() {
  const activities = [
    "🚀 New startup ZenithDAO just submitted their pitch deck",
    "💰 Blockchain Ventures invested $3M in CryptoHealth", 
    "🔍 Scout Emma Wilson referred AiChain to multiple investors",
    "⭐ MetaVerse Studios received 15 new investor bookmarks",
    "💼 New investor Quantum Capital joined the platform"
  ];
  
  setInterval(() => {
    if (Math.random() > 0.8) { // 20% chance every 15 seconds
      const randomActivity = activities[Math.floor(Math.random() * activities.length)];
      showToast(randomActivity);
    }
  }, 15000);
}

// Start real-time simulation after page load
setTimeout(simulateRealTimeUpdates, 10000);

// Export functions for global access
window.toggleBookmark = toggleBookmark;
window.showDealModal = showDealModal;
window.selectRole = selectRole;