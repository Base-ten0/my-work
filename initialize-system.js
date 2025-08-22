// Initialize the multi-election system with sample data
function initializeSystem() {
    console.log("Initializing Multi-Election System...");
    
    // Sample elections
    const sampleElections = [
        {
            id: "national-2025",
            name: "National Presidential Election 2025",
            type: "national",
            status: "active",
            startDate: "2025-01-15",
            endDate: "2025-01-30",
            candidates: [
                {
                    id: "c1",
                    name: "John K. Doe",
                    party: "Green Party",
                    position: "President",
                    image: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSI0NSIgZmlsbD0iIzAwN2E1ZSIvPjx0ZXh0IHg9IjUwIiB5PSI1NSIgZm9udC1zaXplPSIxMiIgZmlsbD0id2hpdGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiPkpLPC90ZXh0Pjwvc3ZnPg==",
                    votes: 0
                },
                {
                    id: "c2",
                    name: "Sarah M. Johnson",
                    party: "Democratic Alliance",
                    position: "President",
                    image: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSI0NSIgZmlsbD0iI2NlMTEyNiIvPjx0ZXh0IHg9IjUwIiB5PSI1NSIgZm9udC1zaXplPSIxMiIgZmlsbD0id2hpdGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiPlNKPC90ZXh0Pjwvc3ZnPg==",
                    votes: 0
                },
                {
                    id: "c3",
                    name: "Michael R. Brown",
                    party: "Progressive Movement",
                    position: "President",
                    image: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSI0NSIgZmlsbD0iI2ZjZDExNiIvPjx0ZXh0IHg9IjUwIiB5PSI1NSIgZm9udC1zaXplPSIxMiIgZmlsbD0iIzMzMyIgdGV4dC1hbmNob3I9Im1pZGRsZSI+TUI8L3RleHQ+PC9zdmc+",
                    votes: 0
                }
            ]
        },
        {
            id: "school-council-2025",
            name: "School Council Election 2025",
            type: "school",
            status: "active",
            startDate: "2025-02-01",
            endDate: "2025-02-15",
            candidates: [
                {
                    id: "s1",
                    name: "Emma Wilson",
                    party: "Student Voice",
                    position: "President",
                    image: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSI0NSIgZmlsbD0iIzAwN2E1ZSIvPjx0ZXh0IHg9IjUwIiB5PSI1NSIgZm9udC1zaXplPSIxMiIgZmlsbD0id2hpdGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiPkVXPC90ZXh0Pjwvc3ZnPg==",
                    votes: 0
                },
                {
                    id: "s2",
                    name: "David Chen",
                    party: "Future Leaders",
                    position: "President",
                    image: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSI0NSIgZmlsbD0iI2NlMTEyNiIvPjx0ZXh0IHg9IjUwIiB5PSI1NSIgZm9udC1zaXplPSIxMiIgZmlsbD0id2hpdGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiPkRDPC90ZXh0Pjwvc3ZnPg==",
                    votes: 0
                }
            ]
        },
        {
            id: "local-municipal-2025",
            name: "Local Municipal Election 2025",
            type: "local",
            status: "draft",
            startDate: "2025-03-01",
            endDate: "2025-03-15",
            candidates: [
                {
                    id: "l1",
                    name: "Maria Garcia",
                    party: "Community First",
                    position: "Mayor",
                    image: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSI0NSIgZmlsbD0iIzAwN2E1ZSIvPjx0ZXh0IHg9IjUwIiB5PSI1NSIgZm9udC1zaXplPSIxMiIgZmlsbD0id2hpdGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiPk1HPC90ZXh0Pjwvc3ZnPg==",
                    votes: 0
                }
            ]
        }
    ];

    // Save to localStorage
    localStorage.setItem("elections", JSON.stringify(sampleElections));
    
    // Initialize admin credentials
    const admins = [
        { username: "admin", password: "admin123", role: "admin" }
    ];
    localStorage.setItem("admins", JSON.stringify(admins));
    
    // Initialize team members
    const team = [
        {
            name: "System Administrator",
            role: "Election Manager",
            image: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSI0NSIgZmlsbD0iIzAwN2E1ZSIvPjx0ZXh0IHg9IjUwIiB5PSI1NSIgZm9udC1zaXplPSIxMiIgZmlsbD0id2hpdGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiPlNBPC90ZXh0Pjwvc3ZnPg=="
        }
    ];
    localStorage.setItem("team", JSON.stringify(team));
    
    console.log("System initialized successfully!");
    console.log("Sample elections created: National, School, and Local");
    console.log("Admin credentials: username='admin', password='admin123'");
}

// Run initialization
initializeSystem();
