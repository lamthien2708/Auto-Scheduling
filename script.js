// Station-specific configurations (enhanced with smart scheduling data)
const stationProfiles = {
    'SCL': {
        name: 'SCL',
        type: 'Post Processing',
        icon: 'fas fa-layer-group',
        color: 'bg-purple-500',
        priorities: ['Quality Control', 'Batch Optimization', 'Deadline Priority'],
        specialConstraints: {
            setupTime: 20,
            changeoverTime: 15,
            qualityCheckTime: 10,
            batchMinSize: 5,
            preferredBatchTypes: ['Post', 'PO'],
            skillRequirement: 'medium'
        },
        optimizationFocus: 'batch_quality',
        workingHours: { start: 7, end: 19 },
        capacity: 8,
        efficiency: 0.85,
        avgTaskDuration: 90 // minutes
    },
    'GMC': {
        name: 'GMC',
        type: 'Heavy Production',
        icon: 'fas fa-industry',
        color: 'bg-blue-500',
        priorities: ['Production Volume', 'Equipment Efficiency', 'Continuous Flow'],
        specialConstraints: {
            setupTime: 45,
            changeoverTime: 30,
            warmupTime: 20,
            cooldownTime: 15,
            minRunTime: 120,
            skillRequirement: 'high'
        },
        optimizationFocus: 'volume_efficiency',
        workingHours: { start: 6, end: 22 },
        capacity: 10,
        efficiency: 0.92,
        avgTaskDuration: 180 // minutes
    },
    'Offset': {
        name: 'Offset',
        type: 'Precision Printing',
        icon: 'fas fa-print',
        color: 'bg-indigo-500',
        priorities: ['Color Consistency', 'Material Efficiency', 'Customer Priority'],
        specialConstraints: {
            setupTime: 30,
            changeoverTime: 25,
            colorCalibrationTime: 15,
            materialWasteBuffer: 5,
            maxConsecutiveJobs: 8,
            skillRequirement: 'high',
            materialCompatibility: true
        },
        optimizationFocus: 'precision_quality',
        workingHours: { start: 8, end: 18 },
        capacity: 12,
        efficiency: 0.88,
        avgTaskDuration: 165 // minutes
    },
    'Coating': {
        name: 'Coating',
        type: 'Surface Treatment',
        icon: 'fas fa-cog',
        color: 'bg-green-500',
        priorities: ['Coating Uniformity', 'Drying Time', 'Chemical Efficiency'],
        specialConstraints: {
            setupTime: 35,
            changeoverTime: 40,
            dryingTime: 60,
            chemicalSetupTime: 20,
            environmentalBuffer: 10,
            skillRequirement: 'high'
        },
        optimizationFocus: 'chemical_efficiency',
        workingHours: { start: 7, end: 17 },
        capacity: 6,
        efficiency: 0.80,
        avgTaskDuration: 120 // minutes
    },
    'OPP Laminate': {
        name: 'OPP Laminate',
        type: 'Film Lamination',
        icon: 'fas fa-film',
        color: 'bg-teal-500',
        priorities: ['Adhesion Quality', 'Temperature Control', 'Film Waste Reduction'],
        specialConstraints: {
            setupTime: 25,
            changeoverTime: 20,
            temperatureStabilization: 30,
            filmWasteBuffer: 8,
            adhesionTestTime: 10,
            skillRequirement: 'medium'
        },
        optimizationFocus: 'adhesion_efficiency',
        workingHours: { start: 8, end: 18 },
        capacity: 8,
        efficiency: 0.82,
        avgTaskDuration: 140 // minutes
    }
};

// Enhanced mock data with better task distribution and metadata
const initialProjectsData = [
    {
        id: 1,
        name: "SCL",
        capacity: 8,
        tasks: [
            { 
                id: 't1', name: "Post", startYear: 2025, startMonth: 8, startDay: 7, duration: 2, color: "bg-purple-500", 
                startHour: 9, durationInMinutes: 120, soWS: "SCL-101", tgSX: "2h", priority: "High", 
                deadline: "2025-08-09", customerPriority: "VIP", status: "scheduled", khachHang: "NEWTOYO" 
            },
            { 
                id: 't2', name: "Post", startYear: 2025, startMonth: 8, startDay: 8, duration: 2, color: "bg-purple-500", 
                startHour: 11, durationInMinutes: 120, soWS: "SCL-102", tgSX: "2h", priority: "Medium", 
                deadline: "2025-08-10", status: "scheduled", khachHang: "MASAN" 
            },
            { 
                id: 't3', name: "PO", startYear: 2025, startMonth: 8, startDay: 9, duration: 1, color: "bg-orange-400", 
                startHour: 10, durationInMinutes: 60, soWS: "SCL-103", tgSX: "1h", priority: "Low", 
                deadline: "2025-08-11", status: "scheduled" 
            },
            { 
                id: 't4', name: "PO", startYear: 2025, startMonth: 8, startDay: 10, duration: 1, color: "bg-orange-400", 
                startHour: 14, durationInMinutes: 60, soWS: "SCL-104", tgSX: "1h", priority: "High", 
                deadline: "2025-08-12", status: "scheduled" 
            },
            { 
                id: 't5', name: "Post", startYear: 2025, startMonth: 8, startDay: 11, duration: 2, color: "bg-purple-500", 
                startHour: 8, durationInMinutes: 120, soWS: "SCL-105", tgSX: "2h", priority: "Medium", 
                deadline: "2025-08-13", status: "scheduled" 
            }
        ]
    },
    {
        id: 2,
        name: "GMC",
        capacity: 10,
        tasks: [
            { 
                id: 't6', name: "Production", startYear: 2025, startMonth: 8, startDay: 6, duration: 3, color: "bg-blue-500", 
                startHour: 10, durationInMinutes: 180, soWS: "GMC-201", tgSX: "3h", priority: "High", 
                deadline: "2025-08-09", volume: "Large Batch", status: "in-progress" 
            },
            { 
                id: 't7', name: "Production", startYear: 2025, startMonth: 8, startDay: 12, duration: 2, color: "bg-blue-500", 
                startHour: 9, durationInMinutes: 120, soWS: "GMC-202", tgSX: "2h", priority: "Medium", 
                deadline: "2025-08-15", status: "scheduled" 
            },
            { 
                id: 't8', name: "Post", startYear: 2025, startMonth: 8, startDay: 15, duration: 2, color: "bg-purple-500", 
                startHour: 13, durationInMinutes: 120, soWS: "GMC-203", tgSX: "2h", priority: "Low", 
                deadline: "2025-08-18", status: "scheduled" 
            }
        ]
    },
    {
        id: 3,
        name: "Offset",
        capacity: 12,
        tasks: [
            {
                id: 'o1',
                name: "25070883-0N006",
                startYear: 2025,
                startMonth: 8,
                startDay: 5,
                startHour: 9,
                durationInMinutes: 210,
                color: "bg-purple-500",
                soWS: "25070883-0N006",
                khachHang: "NEWTOYO",
                maSP: "TPN006-0010-02(TRA4)",
                slDatHang: "20,000",
                slGiay: "10,258",
                sm: "4-1",
                loaiGiay: "DHDGCA-350",
                khoXChat: "65.1 X 40.6",
                tgSX: "3.47h",
                priority: "High",
                deadline: "2025-08-06",
                colorCount: 4,
                paperType: "DHDGCA-350",
                status: "completed"
            },
            {
                id: 'o2',
                name: "25070974-0M006",
                startYear: 2025,
                startMonth: 8,
                startDay: 6,
                startHour: 13,
                durationInMinutes: 180,
                color: "bg-blue-500",
                soWS: "25070974-0M006",
                khachHang: "MASAN",
                maSP: "TPM009-0070-01",
                slDatHang: "12,000",
                slGiay: "6,207",
                sm: "5-2",
                loaiGiay: "DHDGCA-400",
                tgSX: "3h",
                priority: "Medium",
                deadline: "2025-08-07",
                colorCount: 2,
                paperType: "DHDGCA-400",
                status: "in-progress"
            },
            {
                id: 'o3',
                name: "25070482m-0M011",
                startYear: 2025,
                startMonth: 8,
                startDay: 8,
                startHour: 14,
                durationInMinutes: 120,
                color: "bg-purple-500",
                soWS: "25070482m-0M011",
                khachHang: "MDLZKIDO",
                maSP: "TPM011-0315-03(OPDA336BM1)",
                slDatHang: "45200",
                tgSX: "2h",
                priority: "Low",
                deadline: "2025-08-10",
                status: "scheduled"
            }
        ]
    },
    {
        id: 4,
        name: "Coating",
        capacity: 6,
        tasks: [
            { 
                id: 't13', name: "Production", startYear: 2025, startMonth: 8, startDay: 14, duration: 2, color: "bg-green-500", 
                startHour: 8, durationInMinutes: 120, soWS: "C-401", tgSX: "2h", priority: "Medium", 
                deadline: "2025-08-16", coatingType: "UV", status: "scheduled" 
            },
            { 
                id: 't14', name: "Post", startYear: 2025, startMonth: 8, startDay: 16, duration: 1, color: "bg-purple-500", 
                startHour: 10, durationInMinutes: 60, soWS: "C-402", tgSX: "1h", priority: "High", 
                deadline: "2025-08-17", coatingType: "Aqueous", status: "scheduled" 
            }
        ]
    },
    {
        id: 5,
        name: "OPP Laminate",
        capacity: 8,
        tasks: [
            { 
                id: 't16', name: "Post", startYear: 2025, startMonth: 8, startDay: 13, duration: 3, color: "bg-teal-500", 
                startHour: 9, durationInMinutes: 180, soWS: "OL-501", tgSX: "3h", priority: "High", 
                deadline: "2025-08-15", filmType: "Glossy", status: "scheduled" 
            },
            { 
                id: 't17', name: "A/V", startYear: 2025, startMonth: 8, startDay: 17, duration: 1, color: "bg-cyan-400", 
                startHour: 11, durationInMinutes: 60, soWS: "OL-502", tgSX: "1h", priority: "Medium", 
                deadline: "2025-08-18", filmType: "Matte", status: "scheduled" 
            }
        ]
    }
];

// Global state
let projectsData = JSON.parse(JSON.stringify(initialProjectsData));
let selectedTask = null;
let currentSchedulingMode = 'smart';
let schedulingOptions = {
    priority: 40,
    deadline: 30,
    efficiency: 20,
    quality: 10
};

// Enhanced timeline state
let timelineZoom = 1;
let timelineViewport = { start: 2025, end: 2029 };
let currentFilters = {
    priority: '',
    status: '',
    customer: ''
};

// Weekly view state
let selectedStationId = null;
let currentWeek = new Date();
let isWeeklyView = false;

// Timeline configuration
const years = [2025, 2026, 2027, 2028, 2029];
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const currentYear = new Date().getFullYear();
const currentMonth = new Date().getMonth();
const currentDay = new Date().getDate();

const daysOfWeek = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    updateTodayTime();
    // Update time every minute
    setInterval(updateTodayTime, 60000);
});

function initializeApp() {
    renderStationsList();
    renderTimeline();
    renderStationsConfig();
    positionTodayMarker();
    setupWeeklyView();
    updateTimelineStats();
    updateStationsOverview();
    generateSmartInsights();
    populateFilterOptions();
}

// Enhanced event listeners
function setupEventListeners() {
    // Get DOM elements
    const elements = {
        smartScheduleBtn: document.getElementById('smartScheduleBtn'),
        closeSchedulerModal: document.getElementById('closeSchedulerModal'),
        closeTaskModal: document.getElementById('closeTaskModal'),
        closeDayModal: document.getElementById('closeDayModal'),
        startSchedulingBtn: document.getElementById('startSchedulingBtn'),
        retrySchedulingBtn: document.getElementById('retrySchedulingBtn'),
        applyScheduleBtn: document.getElementById('applyScheduleBtn'),
        saveTaskBtn: document.getElementById('saveTaskBtn'),
        cancelTaskBtn: document.getElementById('cancelTaskBtn'),
        searchInput: document.getElementById('searchInput'),
        addStationBtn: document.getElementById('addStationBtn'),
        closeAddStationModal: document.getElementById('closeAddStationModal'),
        cancelAddStationBtn: document.getElementById('cancelAddStationBtn'),
        saveAddStationBtn: document.getElementById('saveAddStationBtn'),
        // NEW: Enhanced timeline controls
        zoomInBtn: document.getElementById('zoomInBtn'),
        zoomOutBtn: document.getElementById('zoomOutBtn'),
        fitToScreenBtn: document.getElementById('fitToScreenBtn'),
        goToTodayBtn: document.getElementById('goToTodayBtn'),
        filtersBtn: document.getElementById('filtersBtn'),
        clearFiltersBtn: document.getElementById('clearFiltersBtn'),
        saveViewBtn: document.getElementById('saveViewBtn'),
        // Filter controls
        priorityFilter: document.getElementById('priorityFilter'),
        statusFilter: document.getElementById('statusFilter'),
        customerFilter: document.getElementById('customerFilter')
    };

    // Existing event listeners
    if (elements.smartScheduleBtn) {
        elements.smartScheduleBtn.addEventListener('click', () => openModal('smartSchedulerModal'));
    }
    
    if (elements.closeSchedulerModal) {
        elements.closeSchedulerModal.addEventListener('click', () => closeModal('smartSchedulerModal'));
    }
    
    if (elements.closeTaskModal) {
        elements.closeTaskModal.addEventListener('click', () => closeModal('taskModal'));
    }
    
    if (elements.closeDayModal) {
        elements.closeDayModal.addEventListener('click', () => closeModal('daySummaryModal'));
    }
    
    if (elements.startSchedulingBtn) {
        elements.startSchedulingBtn.addEventListener('click', startSmartScheduling);
    }
    
    if (elements.retrySchedulingBtn) {
        elements.retrySchedulingBtn.addEventListener('click', retryScheduling);
    }
    
    if (elements.applyScheduleBtn) {
        elements.applyScheduleBtn.addEventListener('click', applySchedule);
    }
    
    if (elements.saveTaskBtn) {
        elements.saveTaskBtn.addEventListener('click', saveTask);
    }
    
    if (elements.cancelTaskBtn) {
        elements.cancelTaskBtn.addEventListener('click', () => closeModal('taskModal'));
    }
    
    if (elements.searchInput) {
        elements.searchInput.addEventListener('input', handleSearch);
    }

    // NEW: Enhanced timeline controls
    if (elements.zoomInBtn) {
        elements.zoomInBtn.addEventListener('click', zoomTimelineIn);
    }
    
    if (elements.zoomOutBtn) {
        elements.zoomOutBtn.addEventListener('click', zoomTimelineOut);
    }
    
    if (elements.fitToScreenBtn) {
        elements.fitToScreenBtn.addEventListener('click', fitTimelineToScreen);
    }
    
    if (elements.goToTodayBtn) {
        elements.goToTodayBtn.addEventListener('click', goToToday);
    }
    
    if (elements.filtersBtn) {
        elements.filtersBtn.addEventListener('click', toggleFiltersBar);
    }
    
    if (elements.clearFiltersBtn) {
        elements.clearFiltersBtn.addEventListener('click', clearAllFilters);
    }
    
    if (elements.saveViewBtn) {
        elements.saveViewBtn.addEventListener('click', saveCurrentView);
    }

    // Filter change listeners
    if (elements.priorityFilter) {
        elements.priorityFilter.addEventListener('change', applyFilters);
    }
    
    if (elements.statusFilter) {
        elements.statusFilter.addEventListener('change', applyFilters);
    }
    
    if (elements.customerFilter) {
        elements.customerFilter.addEventListener('change', applyFilters);
    }

    // Station and modal handlers (unchanged)
    if (elements.addStationBtn) {
        elements.addStationBtn.addEventListener('click', () => openModal('addStationModal'));
    }

    if (elements.closeAddStationModal) {
        elements.closeAddStationModal.addEventListener('click', () => closeModal('addStationModal'));
    }

    if (elements.cancelAddStationBtn) {
        elements.cancelAddStationBtn.addEventListener('click', () => closeModal('addStationModal'));
    }

    if (elements.saveAddStationBtn) {
        elements.saveAddStationBtn.addEventListener('click', saveNewStation);
    }
    
    // Mode selection buttons
    document.addEventListener('click', function(e) {
        if (e.target.closest('.mode-btn')) {
            const btn = e.target.closest('.mode-btn');
            document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentSchedulingMode = btn.dataset.mode;
            
            // Show/hide different sections based on mode
            toggleModeContent(currentSchedulingMode);
        }

        // Quick actions
        if (e.target.closest('.quick-action-btn')) {
            const btn = e.target.closest('.quick-action-btn');
            handleQuickAction(btn.dataset.action);
        }

        // View toggle buttons
        if (e.target.closest('.view-btn')) {
            const btn = e.target.closest('.view-btn');
            document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            switchView(btn.dataset.view);
        }
    });

// NEW: Function to toggle content based on scheduling mode
function toggleModeContent(mode) {
    const smartOptions = document.getElementById('smartOptions');
    const stationsConfig = document.querySelector('.section:has(#stationsConfig)');
    const manualSchedulingSection = document.getElementById('manualSchedulingSection');
    
    if (mode === 'smart') {
        // Show smart mode content
        if (smartOptions) smartOptions.style.display = 'block';
        if (stationsConfig) stationsConfig.style.display = 'block';
        if (manualSchedulingSection) manualSchedulingSection.style.display = 'none';
        
        // Update start button
        const startBtn = document.getElementById('startSchedulingBtn');
        if (startBtn) {
            startBtn.innerHTML = '<i class="fas fa-play"></i><span>Start Smart Scheduling</span>';
        }
        
        // Show smart features
        const smartFeatures = document.querySelector('.smart-features');
        if (smartFeatures) smartFeatures.style.display = 'block';
        
    } else if (mode === 'manual') {
        // Hide smart-specific content
        if (smartOptions) smartOptions.style.display = 'none';
        if (stationsConfig) stationsConfig.style.display = 'block'; // Still show stations but different behavior
        
        // Show/create manual scheduling section
        if (!manualSchedulingSection) {
            createManualSchedulingSection();
        } else {
            manualSchedulingSection.style.display = 'block';
        }
        
        // Update start button
        const startBtn = document.getElementById('startSchedulingBtn');
        if (startBtn) {
            startBtn.innerHTML = '<i class="fas fa-cog"></i><span>Configure Manual Schedule</span>';
        }
        
        // Hide smart features
        const smartFeatures = document.querySelector('.smart-features');
        if (smartFeatures) smartFeatures.style.display = 'none';
    }
}

// NEW: Create manual scheduling section
function createManualSchedulingSection() {
    const leftPanel = document.querySelector('.left-panel');
    if (!leftPanel) return;
    
    const manualSection = document.createElement('div');
    manualSection.className = 'section';
    manualSection.id = 'manualSchedulingSection';
    manualSection.innerHTML = `
        <h3><i class="fas fa-calendar-alt"></i>Manual Scheduling Options</h3>
        <div class="manual-controls">
            <div class="time-range-group">
                <h4>Scheduling Time Range</h4>
                <div class="date-range">
                    <div class="form-group">
                        <label class="form-label">Start Date</label>
                        <input type="date" id="manualStartDate" class="form-control" value="${new Date().toISOString().split('T')[0]}">
                    </div>
                    <div class="form-group">
                        <label class="form-label">End Date</label>
                        <input type="date" id="manualEndDate" class="form-control" value="${new Date(Date.now() + 30*24*60*60*1000).toISOString().split('T')[0]}">
                    </div>
                </div>
            </div>
            
            <div class="scheduling-rules">
                <h4>Scheduling Rules</h4>
                <div class="rule-options">
                    <div class="rule-group">
                        <label class="rule-label">
                            <input type="radio" name="schedulingRule" value="sequential" checked>
                            <span>Sequential Scheduling</span>
                            <p class="rule-desc">Schedule tasks one after another in order</p>
                        </label>
                    </div>
                    <div class="rule-group">
                        <label class="rule-label">
                            <input type="radio" name="schedulingRule" value="parallel">
                            <span>Parallel Scheduling</span>
                            <p class="rule-desc">Schedule tasks across multiple stations simultaneously</p>
                        </label>
                    </div>
                    <div class="rule-group">
                        <label class="rule-label">
                            <input type="radio" name="schedulingRule" value="priority-first">
                            <span>Priority-First Scheduling</span>
                            <p class="rule-desc">Schedule high-priority tasks first</p>
                        </label>
                    </div>
                </div>
            </div>
            
            <div class="station-working-hours">
                <h4>Station Working Hours</h4>
                <div class="working-hours-grid" id="workingHoursGrid">
                    <!-- Will be populated by JavaScript -->
                </div>
            </div>
            
            <div class="manual-constraints">
                <h4>Constraints</h4>
                <div class="constraint-options">
                    <label class="constraint-label">
                        <input type="checkbox" id="respectDeadlines" checked>
                        <span>Respect task deadlines</span>
                    </label>
                    <label class="constraint-label">
                        <input type="checkbox" id="avoidOverlaps" checked>
                        <span>Avoid time overlaps</span>
                    </label>
                    <label class="constraint-label">
                        <input type="checkbox" id="considerSetupTime">
                        <span>Include setup/changeover times</span>
                    </label>
                    <label class="constraint-label">
                        <input type="checkbox" id="balanceWorkload">
                        <span>Balance workload across stations</span>
                    </label>
                </div>
            </div>
        </div>
    `;
    
    // Insert before the smart options section
    const smartOptionsSection = document.getElementById('smartOptions');
    if (smartOptionsSection) {
        leftPanel.insertBefore(manualSection, smartOptionsSection);
    } else {
        leftPanel.appendChild(manualSection);
    }
    
    // Populate working hours grid
    populateWorkingHoursGrid();
}

// NEW: Populate working hours grid for manual mode
function populateWorkingHoursGrid() {
    const grid = document.getElementById('workingHoursGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    projectsData.forEach(project => {
        const profile = stationProfiles[project.name] || {};
        const workingHours = profile.workingHours || { start: 8, end: 17 };
        
        const stationDiv = document.createElement('div');
        stationDiv.className = 'working-hours-item';
        stationDiv.innerHTML = `
            <div class="station-working-header">
                <div class="station-icon ${profile.color}">
                    <i class="${profile.icon}"></i>
                </div>
                <span class="station-name">${project.name}</span>
            </div>
            <div class="time-inputs">
                <div class="time-input-group">
                    <label>Start:</label>
                    <input type="number" min="0" max="23" value="${workingHours.start}" 
                           class="time-input" data-station="${project.name}" data-type="start">
                </div>
                <div class="time-input-group">
                    <label>End:</label>
                    <input type="number" min="0" max="23" value="${workingHours.end}" 
                           class="time-input" data-station="${project.name}" data-type="end">
                </div>
            </div>
        `;
        
        grid.appendChild(stationDiv);
    });
}
    
    // Optimization sliders
    document.addEventListener('input', function(e) {
        if (e.target.classList.contains('slider')) {
            updateSliderValue(e);
        }
    });
    
    // Close modals on outside click
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            closeModal(e.target.id);
        }
    });

    // Task form updates
    document.addEventListener('input', function(e) {
        if (e.target.closest('#taskModal')) {
            updateTaskSummary();
        }
    });

    // Back to timeline button
    const backToTimelineBtn = document.getElementById('backToTimelineBtn');
    if (backToTimelineBtn) {
        backToTimelineBtn.addEventListener('click', showTimelineView);
    }
}

// NEW: Enhanced timeline functions
function updateTodayTime() {
    const todayTimeEl = document.getElementById('todayTime');
    if (todayTimeEl) {
        const now = new Date();
        todayTimeEl.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
}

function zoomTimelineIn() {
    timelineZoom = Math.min(timelineZoom * 1.5, 3);
    renderTimeline();
}

function zoomTimelineOut() {
    timelineZoom = Math.max(timelineZoom / 1.5, 0.5);
    renderTimeline();
}

function fitTimelineToScreen() {
    timelineZoom = 1;
    renderTimeline();
}

function goToToday() {
    const timelineContainer = document.getElementById('timelineContainer');
    if (timelineContainer) {
        const todayPosition = (currentYear - 2025) * 12 * 60 * timelineZoom + currentMonth * 60 * timelineZoom;
        timelineContainer.scrollLeft = todayPosition - timelineContainer.clientWidth / 2;
    }
}

function toggleFiltersBar() {
    const filtersBar = document.getElementById('filtersBar');
    if (filtersBar) {
        filtersBar.style.display = filtersBar.style.display === 'none' ? 'flex' : 'none';
    }
}

function populateFilterOptions() {
    // Populate customer filter
    const customerFilter = document.getElementById('customerFilter');
    if (customerFilter) {
        const customers = new Set();
        projectsData.forEach(project => {
            project.tasks.forEach(task => {
                if (task.khachHang) customers.add(task.khachHang);
            });
        });
        
        customers.forEach(customer => {
            const option = document.createElement('option');
            option.value = customer;
            option.textContent = customer;
            customerFilter.appendChild(option);
        });
    }
}

function applyFilters() {
    currentFilters.priority = document.getElementById('priorityFilter')?.value || '';
    currentFilters.status = document.getElementById('statusFilter')?.value || '';
    currentFilters.customer = document.getElementById('customerFilter')?.value || '';
    
    renderTimeline();
    updateTimelineStats();
}

function clearAllFilters() {
    document.getElementById('priorityFilter').value = '';
    document.getElementById('statusFilter').value = '';
    document.getElementById('customerFilter').value = '';
    currentFilters = { priority: '', status: '', customer: '' };
    applyFilters();
}

function saveCurrentView() {
    const viewData = {
        zoom: timelineZoom,
        viewport: timelineViewport,
        filters: currentFilters
    };
    localStorage.setItem('visingpack_saved_view', JSON.stringify(viewData));
    
    // Show feedback
    const btn = document.getElementById('saveViewBtn');
    const originalText = btn.textContent;
    btn.textContent = 'Saved!';
    btn.style.background = '#10b981';
    setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = '';
    }, 2000);
}

function handleQuickAction(action) {
    switch (action) {
        case 'optimize-current':
            optimizeCurrentSchedule();
            break;
        case 'resolve-conflicts':
            resolveSchedulingConflicts();
            break;
        case 'balance-workload':
            balanceWorkload();
            break;
    }
}

function switchView(view) {
    // For now, we'll show an alert. In a full implementation, 
    // this would switch between different view types
    switch (view) {
        case 'gantt':
            // Already showing gantt view
            break;
        case 'kanban':
            alert('Kanban view - Coming soon!');
            break;
        case 'calendar':
            alert('Calendar view - Coming soon!');
            break;
    }
}

// Enhanced render functions
function renderStationsList() {
    const container = document.getElementById('stationsList');
    if (!container) return;
    
    container.innerHTML = '';
    
    projectsData.forEach(project => {
        const profile = stationProfiles[project.name] || {};
        const stationElement = createStationElement(project, profile);
        container.appendChild(stationElement);
    });
}

function createStationElement(project, profile) {
    const div = document.createElement('div');
    div.className = 'station-item';
    if (selectedStationId === project.id) {
        div.classList.add('active');
    }
    
    // Calculate station metrics
    const activeTasks = project.tasks.filter(t => t.status !== 'completed').length;
    const criticalTasks = project.tasks.filter(t => t.priority === 'High' || t.priority === 'Critical').length;
    const utilization = Math.round((activeTasks / (profile.capacity || 8)) * 100);
    
    div.innerHTML = `
        <div class="station-info">
            <div class="station-icon ${profile.color || 'bg-gray-500'}">
                <i class="${profile.icon || 'fas fa-industry'}"></i>
            </div>
            <div class="station-details">
                <h3>${project.name}</h3>
                <p>${project.tasks.length} tasks • ${profile.type || 'Production'}</p>
                <div class="station-metrics">
                    <span class="metric ${utilization > 85 ? 'critical' : utilization > 70 ? 'warning' : 'normal'}">
                        ${utilization}% util
                    </span>
                    ${criticalTasks > 0 ? `<span class="metric critical">${criticalTasks} critical</span>` : ''}
                </div>
            </div>
        </div>
        <div class="station-actions">
            <button class="action-btn" onclick="editStation(${project.id})" title="Edit Station">
                <i class="fas fa-edit"></i>
            </button>
            <button class="action-btn" onclick="viewStationAnalytics(${project.id})" title="View Analytics">
                <i class="fas fa-chart-line"></i>
            </button>
            <button class="action-btn" onclick="deleteStation(${project.id})" title="Delete Station">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `;
    
    div.addEventListener('click', (e) => {
        if (e.target.closest('.action-btn')) return;
        selectStation(project.id);
    });
    
    return div;
}

function updateStationsOverview() {
    const totalTasks = projectsData.reduce((sum, project) => sum + project.tasks.length, 0);
    const activeTasks = projectsData.reduce((sum, project) => 
        sum + project.tasks.filter(t => t.status !== 'completed').length, 0
    );
    
    let totalUtilization = 0;
    let stationCount = 0;
    
    projectsData.forEach(project => {
        const profile = stationProfiles[project.name];
        if (profile) {
            const utilization = (project.tasks.filter(t => t.status !== 'completed').length / profile.capacity) * 100;
            totalUtilization += utilization;
            stationCount++;
        }
    });
    
    const avgUtilization = stationCount > 0 ? Math.round(totalUtilization / stationCount) : 0;
    
    const totalActiveTasksEl = document.getElementById('totalActiveTasks');
    const avgUtilizationEl = document.getElementById('avgUtilization');
    
    if (totalActiveTasksEl) totalActiveTasksEl.textContent = activeTasks;
    if (avgUtilizationEl) {
        avgUtilizationEl.textContent = `${avgUtilization}%`;
        avgUtilizationEl.className = `metric-value ${avgUtilization > 85 ? 'critical' : avgUtilization > 70 ? 'warning' : 'normal'}`;
    }
}

function generateSmartInsights() {
    const insights = [];
    
    // Analyze workload distribution
    const highUtilizationStations = projectsData.filter(project => {
        const profile = stationProfiles[project.name];
        if (!profile) return false;
        const utilization = (project.tasks.filter(t => t.status !== 'completed').length / profile.capacity) * 100;
        return utilization > 85;
    });
    
    if (highUtilizationStations.length > 0) {
        insights.push({
            type: 'warning',
            title: 'High Utilization Alert',
            message: `${highUtilizationStations.map(s => s.name).join(', ')} running at >85% capacity`,
            action: 'Consider load balancing'
        });
    }
    
    // Analyze upcoming deadlines
    const today = new Date();
    const upcomingDeadlines = [];
    
    projectsData.forEach(project => {
        project.tasks.forEach(task => {
            if (task.deadline && task.status !== 'completed') {
                const deadlineDate = new Date(task.deadline);
                const daysUntil = Math.ceil((deadlineDate - today) / (1000 * 60 * 60 * 24));
                if (daysUntil <= 3 && daysUntil >= 0) {
                    upcomingDeadlines.push({ task, daysUntil, station: project.name });
                }
            }
        });
    });
    
    if (upcomingDeadlines.length > 0) {
        insights.push({
            type: 'urgent',
            title: 'Upcoming Deadlines',
            message: `${upcomingDeadlines.length} tasks due within 3 days`,
            action: 'Review priority scheduling'
        });
    }
    
    // Analyze efficiency opportunities
    const inefficientStations = projectsData.filter(project => {
        const profile = stationProfiles[project.name];
        return profile && profile.efficiency < 0.85;
    });
    
    if (inefficientStations.length > 0) {
        insights.push({
            type: 'info',
            title: 'Efficiency Opportunity',
            message: `${inefficientStations.map(s => s.name).join(', ')} below 85% efficiency`,
            action: 'Run optimization analysis'
        });
    }
    
    // Render insights
    const insightsList = document.getElementById('insightsList');
    if (insightsList) {
        if (insights.length === 0) {
            insightsList.innerHTML = '<p class="no-insights">All systems running optimally</p>';
        } else {
            insightsList.innerHTML = insights.map(insight => `
                <div class="insight-item ${insight.type}">
                    <div class="insight-header">
                        <i class="fas ${insight.type === 'warning' ? 'fa-exclamation-triangle' : 
                                      insight.type === 'urgent' ? 'fa-clock' : 'fa-lightbulb'}"></i>
                        <span class="insight-title">${insight.title}</span>
                    </div>
                    <p class="insight-message">${insight.message}</p>
                    <button class="insight-action" onclick="handleInsightAction('${insight.action}')">
                        ${insight.action}
                    </button>
                </div>
            `).join('');
        }
    }
}

function handleInsightAction(action) {
    switch (action) {
        case 'Consider load balancing':
            openModal('smartSchedulerModal');
            break;
        case 'Review priority scheduling':
            // Focus on high priority filter
            document.getElementById('priorityFilter').value = 'High';
            applyFilters();
            break;
        case 'Run optimization analysis':
            openModal('smartSchedulerModal');
            break;
        default:
            console.log('Action:', action);
    }
}

function updateTimelineStats() {
    const totalTasks = projectsData.reduce((sum, project) => sum + project.tasks.length, 0);
    
    // Get tasks for this week
    const today = new Date();
    const weekStart = new Date(today);
    weekStart.setDate(today.getDate() - today.getDay() + 1); // Monday
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 6); // Sunday
    
    const thisWeekTasks = projectsData.reduce((sum, project) => {
        return sum + project.tasks.filter(task => {
            const taskDate = new Date(task.startYear, task.startMonth - 1, task.startDay);
            return taskDate >= weekStart && taskDate <= weekEnd;
        }).length;
    }, 0);
    
    // Get critical tasks (high priority or overdue)
    const criticalTasks = projectsData.reduce((sum, project) => {
        return sum + project.tasks.filter(task => {
            const isHighPriority = task.priority === 'High' || task.priority === 'Critical';
            let isOverdue = false;
            if (task.deadline) {
                const deadlineDate = new Date(task.deadline);
                isOverdue = deadlineDate < today && task.status !== 'completed';
            }
            return isHighPriority || isOverdue;
        }).length;
    }, 0);
    
    // Update UI
    const totalTasksEl = document.getElementById('timelineTotalTasks');
    const thisWeekEl = document.getElementById('timelineThisWeek');
    const criticalEl = document.getElementById('timelineCritical');
    
    if (totalTasksEl) totalTasksEl.textContent = totalTasks;
    if (thisWeekEl) thisWeekEl.textContent = thisWeekTasks;
    if (criticalEl) {
        criticalEl.textContent = criticalTasks;
        criticalEl.parentElement.className = `stat-item ${criticalTasks > 0 ? 'critical' : ''}`;
    }
}

// Enhanced timeline rendering
function renderTimeline() {
    renderTimelineHeader();
    renderTimelineContent();
    renderStationLabels();
}

function renderTimelineHeader() {
    const container = document.getElementById('timelineHeader');
    if (!container) return;
    
    container.innerHTML = '';
    
    years.forEach(year => {
        const yearDiv = document.createElement('div');
        yearDiv.className = 'year-header';
        yearDiv.style.minWidth = `${45 * timelineZoom}rem`;
        
        const yearTitle = document.createElement('div');
        yearTitle.className = 'year-title';
        yearTitle.textContent = year;
        
        const monthsRow = document.createElement('div');
        monthsRow.className = 'months-row';
        
        months.forEach((month, index) => {
            const monthCell = document.createElement('div');
            monthCell.className = 'month-cell';
            monthCell.style.minWidth = `${3.75 * timelineZoom}rem`;
            monthCell.textContent = month;
            
            // Highlight current month
            if (year === currentYear && index === currentMonth) {
                monthCell.classList.add('current-month');
            }
            
            monthsRow.appendChild(monthCell);
        });
        
        yearDiv.appendChild(yearTitle);
        yearDiv.appendChild(monthsRow);
        container.appendChild(yearDiv);
    });
}

function renderStationLabels() {
    const container = document.getElementById('stationLabels');
    if (!container) return;
    
    container.innerHTML = '';
    
    projectsData.forEach(project => {
        const profile = stationProfiles[project.name] || {};
        const labelDiv = document.createElement('div');
        labelDiv.className = 'station-label';
        
        // Calculate station status
        const activeTasks = project.tasks.filter(t => t.status !== 'completed').length;
        const utilization = Math.round((activeTasks / (profile.capacity || 8)) * 100);
        
        labelDiv.innerHTML = `
            <div class="station-label-content">
                <div class="station-icon ${profile.color || 'bg-gray-500'}">
                    <i class="${profile.icon || 'fas fa-industry'}"></i>
                </div>
                <div class="station-label-details">
                    <h4>${project.name}</h4>
                    <p>${profile.type || 'Production'}</p>
                    <div class="station-label-metrics">
                        <span class="utilization-badge ${utilization > 85 ? 'high' : utilization > 70 ? 'medium' : 'low'}">
                            ${utilization}%
                        </span>
                        <span class="tasks-count">${project.tasks.length} tasks</span>
                    </div>
                </div>
            </div>
        `;
        
        labelDiv.addEventListener('click', () => selectStation(project.id));
        container.appendChild(labelDiv);
    });
}

function renderTimelineContent() {
    const container = document.getElementById('timelineContent');
    if (!container) return;
    
    container.innerHTML = '';
    
    projectsData.forEach((project, projectIndex) => {
        const rowDiv = document.createElement('div');
        rowDiv.className = 'timeline-row';
        rowDiv.style.height = '4rem'; // Increased height for better visibility
        
        // Apply filters
        let filteredTasks = project.tasks;
        if (currentFilters.priority) {
            filteredTasks = filteredTasks.filter(t => t.priority === currentFilters.priority);
        }
        if (currentFilters.status) {
            filteredTasks = filteredTasks.filter(t => t.status === currentFilters.status);
        }
        if (currentFilters.customer) {
            filteredTasks = filteredTasks.filter(t => t.khachHang === currentFilters.customer);
        }
        
        // Group tasks by date
        const dailyTasks = groupTasksByDate(filteredTasks);
        
        Object.keys(dailyTasks).forEach(dateKey => {
            const tasksForDay = dailyTasks[dateKey];
            const taskBlock = createEnhancedTaskBlock(tasksForDay, dateKey);
            if (taskBlock) {
                rowDiv.appendChild(taskBlock);
            }
        });
        
        // Add conflict indicators
        const conflicts = detectTaskConflicts(project.tasks);
        conflicts.forEach(conflict => {
            const conflictIndicator = createConflictIndicator(conflict);
            rowDiv.appendChild(conflictIndicator);
        });
        
        container.appendChild(rowDiv);
    });
}

function createEnhancedTaskBlock(tasksForDay, dateKey) {
    const firstTask = tasksForDay[0];
    if (!firstTask) return null;
    
    const yearsIndex = years.indexOf(firstTask.startYear);
    if (yearsIndex === -1) return null;
    
    const daysInMonth = new Date(firstTask.startYear, firstTask.startMonth, 0).getDate();
    
    const leftPosition = (yearsIndex * 12 + firstTask.startMonth - 1) * 60 * timelineZoom + 
                       ((firstTask.startDay - 1) / daysInMonth) * 60 * timelineZoom;
    const width = Math.max(60 * timelineZoom / daysInMonth, 20);
    
    const totalTGSX = tasksForDay.reduce((sum, t) => {
        const tgSXValue = parseFloat(t.tgSX);
        return sum + (isNaN(tgSXValue) ? 0 : tgSXValue);
    }, 0).toFixed(1);
    
    const hasHighPriority = tasksForDay.some(t => t.priority === 'High' || t.priority === 'Critical');
    const hasVIP = tasksForDay.some(t => t.customerPriority === 'VIP');
    const isOverdue = tasksForDay.some(t => {
        if (t.deadline && t.status !== 'completed') {
            return new Date(t.deadline) < new Date();
        }
        return false;
    });
    const isToday = tasksForDay.some(t => {
        const taskDate = new Date(t.startYear, t.startMonth - 1, t.startDay);
        const today = new Date();
        return taskDate.toDateString() === today.toDateString();
    });
    
    const div = document.createElement('div');
    div.className = `task-block ${firstTask.color} ${hasHighPriority ? 'high-priority' : ''} ${hasVIP ? 'vip' : ''} ${isOverdue ? 'overdue' : ''} ${isToday ? 'today' : ''}`;
    div.style.left = `${leftPosition}px`;
    div.style.width = `${width}px`;
    
    // Enhanced tooltip
    const statusText = tasksForDay[0].status ? ` (${tasksForDay[0].status})` : '';
    div.title = `${tasksForDay.length} tasks, ${totalTGSX}h ${hasHighPriority ? '(High Priority)' : ''} ${hasVIP ? '(VIP)' : ''} ${isOverdue ? '(OVERDUE)' : ''} ${statusText}`;
    
    div.innerHTML = `
        <div class="task-block-content">
            <span class="task-count">${tasksForDay.length} WS</span>
            <span class="task-duration">${totalTGSX}h</span>
            <div class="task-indicators">
                ${hasHighPriority || hasVIP ? '<i class="fas fa-exclamation priority-indicator"></i>' : ''}
                ${isOverdue ? '<i class="fas fa-clock overdue-indicator"></i>' : ''}
                ${isToday ? '<i class="fas fa-dot-circle today-indicator"></i>' : ''}
            </div>
        </div>
    `;
    
    div.addEventListener('click', () => {
        showEnhancedDaySummary({
            year: firstTask.startYear,
            month: firstTask.startMonth,
            day: firstTask.startDay
        }, tasksForDay);
    });
    
    return div;
}

function detectTaskConflicts(tasks) {
    const conflicts = [];
    
    for (let i = 0; i < tasks.length; i++) {
        for (let j = i + 1; j < tasks.length; j++) {
            const task1 = tasks[i];
            const task2 = tasks[j];
            
            const date1 = new Date(task1.startYear, task1.startMonth - 1, task1.startDay);
            const date2 = new Date(task2.startYear, task2.startMonth - 1, task2.startDay);
            
            // Check for same day conflicts
            if (date1.toDateString() === date2.toDateString()) {
                const start1 = task1.startHour || 9;
                const end1 = start1 + Math.ceil(task1.durationInMinutes / 60);
                const start2 = task2.startHour || 9;
                const end2 = start2 + Math.ceil(task2.durationInMinutes / 60);
                
                // Check for time overlap
                if ((start1 < end2 && end1 > start2)) {
                    conflicts.push({
                        task1,
                        task2,
                        date: date1,
                        type: 'time_overlap'
                    });
                }
            }
        }
    }
    
    return conflicts;
}

function createConflictIndicator(conflict) {
    const yearsIndex = years.indexOf(conflict.date.getFullYear());
    const leftPosition = (yearsIndex * 12 + conflict.date.getMonth()) * 60 * timelineZoom + 
                        (conflict.date.getDate() / 31) * 60 * timelineZoom;
    
    const indicator = document.createElement('div');
    indicator.className = 'conflict-indicator';
    indicator.style.left = `${leftPosition}px`;
    indicator.title = `Scheduling conflict: ${conflict.task1.soWS || conflict.task1.name} vs ${conflict.task2.soWS || conflict.task2.name}`;
    indicator.innerHTML = '<i class="fas fa-exclamation-triangle"></i>';
    
    indicator.addEventListener('click', () => {
        alert(`Conflict detected:\n${conflict.task1.soWS || conflict.task1.name}\nvs\n${conflict.task2.soWS || conflict.task2.name}\n\nClick Smart Schedule to resolve conflicts.`);
    });
    
    return indicator;
}

function showEnhancedDaySummary(date, tasks) {
    const formattedDate = new Date(date.year, date.month - 1, date.day).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    const dayModalTitle = document.getElementById('dayModalTitle');
    const daySummaryContent = document.getElementById('daySummaryContent');
    
    if (dayModalTitle) {
        dayModalTitle.innerHTML = `<i class="fas fa-calendar"></i> ${formattedDate}`;
    }
    
    const totalTasks = tasks.length;
    const totalTGSXHours = tasks.reduce((sum, task) => {
        const tgSXValue = parseFloat(task.tgSX);
        return sum + (isNaN(tgSXValue) ? 0 : tgSXValue);
    }, 0).toFixed(2);
    
    const highPriorityTasks = tasks.filter(t => t.priority === 'High' || t.priority === 'Critical').length;
    const completedTasks = tasks.filter(t => t.status === 'completed').length;
    
    if (daySummaryContent) {
        daySummaryContent.innerHTML = `
            <div class="day-metrics">
                <div class="day-metric blue">
                    <span>Total tasks:</span>
                    <span>${totalTasks}</span>
                </div>
                <div class="day-metric green">
                    <span>Total hours:</span>
                    <span>${totalTGSXHours}h</span>
                </div>
                <div class="day-metric orange">
                    <span>High priority:</span>
                    <span>${highPriorityTasks}</span>
                </div>
                <div class="day-metric purple">
                    <span>Completed:</span>
                    <span>${completedTasks}</span>
                </div>
            </div>
            <div class="day-tasks">
                <h4>Tasks for this day:</h4>
                ${tasks.map(task => `
                    <div class="day-task ${task.status}" onclick="editTask('${task.id}')">
                        <div class="day-task-info">
                            <div class="task-color-dot ${task.color}"></div>
                            <div class="task-details">
                                <span class="task-name">${task.soWS || task.name}</span>
                                <span class="task-customer">${task.khachHang || 'No customer'}</span>
                            </div>
                            <div class="task-tags">
                                ${task.priority === 'High' || task.priority === 'Critical' ? '<span class="task-tag high">High</span>' : ''}
                                ${task.customerPriority === 'VIP' ? '<span class="task-tag vip">VIP</span>' : ''}
                                ${task.status ? `<span class="task-tag status">${task.status}</span>` : ''}
                            </div>
                        </div>
                        <div class="task-meta">
                            <span class="task-duration">${task.tgSX}</span>
                            <span class="task-time">${task.startHour || 9}:00</span>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }
    
    openModal('daySummaryModal');
}

// Weekly view functions (unchanged from original)
function setupWeeklyView() {
    updateWeekDisplay();
    
    const prevWeekBtn = document.getElementById('prevWeekBtn');
    const nextWeekBtn = document.getElementById('nextWeekBtn');
    
    if (prevWeekBtn) {
        prevWeekBtn.addEventListener('click', () => {
            currentWeek.setDate(currentWeek.getDate() - 7);
            updateWeekDisplay();
            if (selectedStationId && isWeeklyView) {
                renderWeeklySchedule(selectedStationId);
            }
        });
    }
    
    if (nextWeekBtn) {
        nextWeekBtn.addEventListener('click', () => {
            currentWeek.setDate(currentWeek.getDate() + 7);
            updateWeekDisplay();
            if (selectedStationId && isWeeklyView) {
                renderWeeklySchedule(selectedStationId);
            }
        });
    }
}

function selectStation(stationId) {
    selectedStationId = stationId;
    isWeeklyView = true;
    
    document.querySelectorAll('.station-item').forEach(item => {
        item.classList.remove('active');
    });
    document.querySelectorAll('.station-label').forEach(item => {
        item.classList.remove('active');
    });
    
    // Find and activate the clicked station
    const stationElements = document.querySelectorAll('.station-item, .station-label');
    stationElements.forEach((element, index) => {
        if (index < projectsData.length && projectsData[index].id === stationId) {
            element.classList.add('active');
        }
    });
    
    showWeeklyView(stationId);
}

function showWeeklyView(stationId) {
    const timelineContainer = document.getElementById('timelineContainer');
    const weeklyContainer = document.getElementById('weeklyContainer');
    
    if (timelineContainer) timelineContainer.style.display = 'none';
    if (weeklyContainer) {
        weeklyContainer.style.display = 'block';
        renderWeeklySchedule(stationId);
    }
}

function showTimelineView() {
    selectedStationId = null;
    isWeeklyView = false;
    
    document.querySelectorAll('.station-item').forEach(item => {
        item.classList.remove('active');
    });
    document.querySelectorAll('.station-label').forEach(item => {
        item.classList.remove('active');
    });
    
    const timelineContainer = document.getElementById('timelineContainer');
    const weeklyContainer = document.getElementById('weeklyContainer');
    
    if (weeklyContainer) weeklyContainer.style.display = 'none';
    if (timelineContainer) {
        timelineContainer.style.display = 'block';
        renderTimeline();
    }
}

// Enhanced smart scheduling functions
function optimizeCurrentSchedule() {
    // Quick optimization of current schedule
    openModal('smartSchedulerModal');
    setTimeout(() => {
        startSmartScheduling();
    }, 500);
}

function resolveSchedulingConflicts() {
    // Focus on resolving conflicts
    const conflicts = [];
    projectsData.forEach(project => {
        conflicts.push(...detectTaskConflicts(project.tasks));
    });
    
    if (conflicts.length === 0) {
        alert('No scheduling conflicts detected!');
        return;
    }
    
    alert(`Found ${conflicts.length} conflicts. Opening Smart Scheduler to resolve them.`);
    openModal('smartSchedulerModal');
}

function balanceWorkload() {
    // Balance workload across stations
    alert('Analyzing workload distribution and opening Smart Scheduler for load balancing.');
    openModal('smartSchedulerModal');
}

// Enhanced scheduler functions
async function startSmartScheduling() {
    const initialState = document.getElementById('initialState');
    const progressState = document.getElementById('progressState');
    const progressStep = document.getElementById('progressStep');
    const progressFill = document.getElementById('progressFill');
    const progressPercent = document.getElementById('progressPercent');
    
    if (initialState) initialState.classList.remove('active');
    if (progressState) progressState.classList.add('active');
    
    let steps;
    if (currentSchedulingMode === 'smart') {
        steps = [
            'Analyzing current schedule...',
            'Detecting capacity constraints...',
            'Evaluating task priorities...',
            'Checking deadline requirements...',
            'Applying station-specific rules...',
            'Optimizing for Offset precision...',
            'Balancing GMC heavy production...',
            'Quality batching for SCL...',
            'Chemical efficiency for Coating...',
            'Film optimization for OPP Laminate...',
            'Resolving scheduling conflicts...',
            'Final optimization pass...'
        ];
    } else {
        steps = [
            'Reading manual configuration...',
            'Validating scheduling rules...',
            'Checking time constraints...',
            'Applying working hours...',
            'Processing scheduling rules...',
            'Handling task dependencies...',
            'Checking for conflicts...',
            'Finalizing manual schedule...'
        ];
    }
    
    for (let i = 0; i < steps.length; i++) {
        const progress = ((i + 1) / steps.length) * 100;
        
        if (progressStep) progressStep.textContent = steps[i];
        if (progressFill) progressFill.style.width = `${progress}%`;
        if (progressPercent) progressPercent.textContent = `${Math.round(progress)}% complete`;
        
        await new Promise(resolve => setTimeout(resolve, currentSchedulingMode === 'smart' ? 600 : 400));
    }
    
    // Generate results based on mode
    let results;
    if (currentSchedulingMode === 'smart') {
        results = generateEnhancedSchedulingResults();
    } else {
        results = generateManualSchedulingResults();
    }
    
    displaySchedulingResults(results);
    
    if (progressState) progressState.classList.remove('active');
    const resultsState = document.getElementById('resultsState');
    if (resultsState) resultsState.classList.add('active');
}

// NEW: Generate manual scheduling results
function generateManualSchedulingResults() {
    const selectedStations = getSelectedStations();
    
    // Get manual configuration
    const startDate = document.getElementById('manualStartDate')?.value || new Date().toISOString().split('T')[0];
    const endDate = document.getElementById('manualEndDate')?.value || new Date(Date.now() + 30*24*60*60*1000).toISOString().split('T')[0];
    const schedulingRule = document.querySelector('input[name="schedulingRule"]:checked')?.value || 'sequential';
    
    const totalTasks = selectedStations.reduce((sum, s) => {
        const project = projectsData.find(p => p.name === s.name);
        return sum + (project?.tasks.length || 0);
    }, 0);
    
    const stationResults = selectedStations.map(station => {
        const profile = stationProfiles[station.name];
        const tasks = projectsData.find(p => p.name === station.name)?.tasks || [];
        
        // Simulate manual scheduling results
        const activeTasks = tasks.filter(t => t.status !== 'completed').length;
        const utilization = Math.round((activeTasks / profile.capacity) * 100);
        
        return {
            station: station.name,
            type: profile?.type || 'Unknown',
            optimization: `Manual (${schedulingRule})`,
            tasksScheduled: tasks.length,
            utilization: utilization,
            efficiency: Math.round(profile.efficiency * 100),
            specialMetric: getStationSpecialMetric(station.name, profile),
            conflicts: detectTaskConflicts(tasks).length,
            schedulingRule: schedulingRule
        };
    });
    
    const avgEfficiency = stationResults.reduce((sum, s) => sum + s.efficiency, 0) / stationResults.length;
    
    return {
        totalTasks,
        overallEfficiency: avgEfficiency,
        stationResults,
        conflicts: stationResults.reduce((sum, s) => sum + s.conflicts, 0),
        conflictsResolved: 0, // Manual mode doesn't auto-resolve
        suggestions: generateManualSuggestions(stationResults, schedulingRule),
        schedulingMode: 'manual',
        schedulingRule: schedulingRule,
        timeRange: `${startDate} to ${endDate}`
    };
}

// NEW: Generate manual scheduling suggestions
function generateManualSuggestions(stationResults, schedulingRule) {
    const suggestions = [];
    
    suggestions.push({
        type: 'info',
        station: 'Manual Configuration',
        message: `Using ${schedulingRule} scheduling approach`,
        impact: 'Medium'
    });
    
    stationResults.forEach(station => {
        if (station.conflicts > 0) {
            suggestions.push({
                type: 'warning',
                station: station.station,
                message: `${station.conflicts} scheduling conflicts detected - manual resolution required`,
                impact: 'High'
            });
        }
        
        if (station.utilization > 90) {
            suggestions.push({
                type: 'warning',
                station: station.station,
                message: `High utilization (${station.utilization}%) - consider adjusting working hours`,
                impact: 'High'
            });
        }
    });
    
    if (schedulingRule === 'sequential') {
        suggestions.push({
            type: 'optimization',
            station: 'All',
            message: 'Consider parallel scheduling to reduce overall completion time',
            impact: 'Medium'
        });
    }
    
    if (schedulingRule === 'parallel') {
        suggestions.push({
            type: 'optimization',
            station: 'All',
            message: 'Monitor for resource conflicts when running parallel tasks',
            impact: 'Medium'
        });
    }
    
    return suggestions;
}

function generateEnhancedSchedulingResults() {
    const selectedStations = getSelectedStations();
    const totalTasks = selectedStations.reduce((sum, s) => {
        const project = projectsData.find(p => p.name === s.name);
        return sum + (project?.tasks.length || 0);
    }, 0);
    
    // Enhanced conflict detection
    let totalConflicts = 0;
    selectedStations.forEach(station => {
        const project = projectsData.find(p => p.name === station.name);
        if (project) {
            totalConflicts += detectTaskConflicts(project.tasks).length;
        }
    });
    
    const stationResults = selectedStations.map(station => {
        const profile = stationProfiles[station.name];
        const tasks = projectsData.find(p => p.name === station.name)?.tasks || [];
        
        const activeTasks = tasks.filter(t => t.status !== 'completed').length;
        const utilization = Math.round((activeTasks / profile.capacity) * 100);
        const efficiency = Math.round((profile.efficiency * 100) + (Math.random() * 10 - 5)); // Simulate improvement
        
        return {
            station: station.name,
            type: profile?.type || 'Unknown',
            optimization: profile?.optimizationFocus || 'general',
            tasksScheduled: tasks.length,
            utilization: Math.min(utilization + Math.round(Math.random() * 15), 95), // Simulate optimization
            efficiency: Math.min(efficiency + Math.round(Math.random() * 10), 98),
            specialMetric: getStationSpecialMetric(station.name, profile),
            conflicts: Math.max(detectTaskConflicts(tasks).length - 1, 0) // Simulate conflict resolution
        };
    });
    
    const avgEfficiency = stationResults.reduce((sum, s) => sum + s.efficiency, 0) / stationResults.length;
    const resolvedConflicts = Math.max(totalConflicts - 1, 0);
    
    return {
        totalTasks,
        overallEfficiency: Math.round(avgEfficiency * 10) / 10,
        stationResults,
        conflicts: resolvedConflicts,
        conflictsResolved: totalConflicts - resolvedConflicts,
        suggestions: generateEnhancedSuggestions(stationResults),
        estimatedTimeSaved: Math.round(Math.random() * 4 + 2), // hours
        qualityImprovement: Math.round(Math.random() * 8 + 3) // percentage
    };
}

function generateEnhancedSuggestions(stationResults) {
    const suggestions = [];
    
    stationResults.forEach(station => {
        if (station.utilization > 90) {
            suggestions.push({
                type: 'warning',
                station: station.station,
                message: `Consider extending working hours or adding overtime capacity`,
                impact: 'High'
            });
        }
        if (station.efficiency < 85) {
            suggestions.push({
                type: 'optimization',
                station: station.station,
                message: `Review ${station.optimization} parameters for ${100 - station.efficiency}% improvement potential`,
                impact: 'Medium'
            });
        }
        if (station.conflicts > 0) {
            suggestions.push({
                type: 'conflict',
                station: station.station,
                message: `${station.conflicts} scheduling conflicts need manual review`,
                impact: 'High'
            });
        }
    });
    
    // General suggestions
    suggestions.push({
        type: 'optimization',
        station: 'All',
        message: 'Batch similar materials together to reduce setup times',
        impact: 'Medium'
    });
    
    suggestions.push({
        type: 'efficiency',
        station: 'GMC',
        message: 'Schedule continuous production during peak efficiency hours (6-14h)',
        impact: 'High'
    });
    
    return suggestions;
}

// Utility functions (continued from original)
function groupTasksByDate(tasks) {
    const dailyTasks = {};
    
    tasks.forEach(task => {
        const yearsIndex = years.indexOf(task.startYear);
        if (yearsIndex === -1) return;
        
        const dateKey = `${task.startYear}-${task.startMonth}-${task.startDay}`;
        if (!dailyTasks[dateKey]) {
            dailyTasks[dateKey] = [];
        }
        dailyTasks[dateKey].push(task);
    });
    
    return dailyTasks;
}

function positionTodayMarker() {
    const marker = document.getElementById('todayMarker');
    if (!marker) return;
    
    const leftPosition = (currentYear - 2025) * 12 * 60 * timelineZoom + currentMonth * 60 * timelineZoom;
    marker.style.left = `${leftPosition}px`;
    marker.style.transform = `scaleX(${timelineZoom})`;
}

// Modal and form handling (unchanged from original but enhanced)
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        
        if (modalId === 'smartSchedulerModal') {
            resetSchedulerState();
        }
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
    }
}

function resetSchedulerState() {
    const initialState = document.getElementById('initialState');
    const progressState = document.getElementById('progressState');
    const resultsState = document.getElementById('resultsState');
    
    if (initialState) initialState.classList.add('active');
    if (progressState) progressState.classList.remove('active');
    if (resultsState) resultsState.classList.remove('active');
}

// Continue with remaining functions...
function renderStationsConfig() {
    const container = document.getElementById('stationsConfig');
    if (!container) return;
    
    container.innerHTML = '';
    
    projectsData.forEach(project => {
        const profile = stationProfiles[project.name] || {};
        const configElement = createStationConfigElement(project, profile);
        container.appendChild(configElement);
    });
}

function createStationConfigElement(project, profile) {
    const div = document.createElement('div');
    div.className = 'station-config selected';
    div.innerHTML = `
        <div class="station-config-header">
            <div class="station-config-info">
                <input type="checkbox" checked data-station="${project.id}">
                <div class="station-config-icon ${profile.color || 'bg-gray-500'}">
                    <i class="${profile.icon || 'fas fa-industry'}"></i>
                </div>
                <div class="station-config-details">
                    <h4>${project.name}</h4>
                    <p>${profile.type || 'Production Station'}</p>
                </div>
            </div>
            <div class="station-config-stats">
                <div class="capacity">${profile.capacity || 8}h capacity</div>
                <div class="tasks">${project.tasks.length} tasks</div>
            </div>
        </div>
        ${profile.priorities ? `
        <div class="station-priorities">
            <h5>Station Priorities:</h5>
            <div class="priority-tags">
                ${profile.priorities.map(p => `<span class="priority-tag">${p}</span>`).join('')}
            </div>
        </div>
        ` : ''}
    `;
    
    const checkbox = div.querySelector('input[type="checkbox"]');
    checkbox.addEventListener('change', (e) => {
        if (e.target.checked) {
            div.classList.add('selected');
        } else {
            div.classList.remove('selected');
        }
    });
    
    return div;
}

function getSelectedStations() {
    const checkboxes = document.querySelectorAll('#stationsConfig input[type="checkbox"]:checked');
    return Array.from(checkboxes).map(cb => {
        const stationId = parseInt(cb.dataset.station);
        return projectsData.find(p => p.id === stationId);
    }).filter(Boolean);
}

function getStationSpecialMetric(stationName, profile) {
    switch (profile?.optimizationFocus) {
        case 'precision_quality':
            return { label: 'Color Consistency', value: '98.2%' };
        case 'volume_efficiency':
            return { label: 'Throughput Rate', value: '145 units/hr' };
        case 'batch_quality':
            return { label: 'Quality Score', value: '96.8%' };
        case 'chemical_efficiency':
            return { label: 'Chemical Usage', value: '92% efficient' };
        case 'adhesion_efficiency':
            return { label: 'Adhesion Rate', value: '99.1%' };
        default:
            return { label: 'Performance', value: '85%' };
    }
}

function displaySchedulingResults(results) {
    const overallMetrics = document.getElementById('overallMetrics');
    const stationResults = document.getElementById('stationResults');
    const recommendations = document.getElementById('recommendations');
    
    // Enhanced overall metrics
    if (overallMetrics) {
        overallMetrics.innerHTML = `
            <div class="metric-card blue">
                <div class="metric-value">${results.totalTasks}</div>
                <div class="metric-label">Total Tasks Optimized</div>
            </div>
            <div class="metric-card green">
                <div class="metric-value">${results.overallEfficiency}%</div>
                <div class="metric-label">Overall Efficiency</div>
            </div>
            <div class="metric-card purple">
                <div class="metric-value">${results.conflictsResolved || 0}</div>
                <div class="metric-label">Conflicts Resolved</div>
            </div>
            <div class="metric-card orange">
                <div class="metric-value">${results.estimatedTimeSaved || 0}h</div>
                <div class="metric-label">Time Saved</div>
            </div>
        `;
    }
    
    // Enhanced station results
    if (stationResults) {
        stationResults.innerHTML = `
            <h4>Station Performance</h4>
            ${results.stationResults.map(station => {
                const profile = stationProfiles[station.station] || {};
                return `
                    <div class="station-result">
                        <div class="station-result-header">
                            <div class="station-result-info">
                                <div class="station-result-icon ${profile.color || 'bg-gray-500'}">
                                    <i class="${profile.icon || 'fas fa-industry'}"></i>
                                </div>
                                <div class="station-result-details">
                                    <h5>${station.station}</h5>
                                    <p>${station.type}</p>
                                </div>
                            </div>
                            <div class="station-result-stats">
                                <div class="tasks">${station.tasksScheduled} tasks</div>
                                <div class="utilization ${station.utilization > 85 ? 'high' : 'normal'}">${station.utilization}% utilization</div>
                            </div>
                        </div>
                        <div class="station-result-metrics">
                            <div class="efficiency">
                                Efficiency: <span class="value ${station.efficiency > 90 ? 'excellent' : station.efficiency > 80 ? 'good' : 'needs-improvement'}">${station.efficiency}%</span>
                            </div>
                            <div class="special-metric">
                                ${station.specialMetric.label}: <span class="value">${station.specialMetric.value}</span>
                            </div>
                            ${station.conflicts > 0 ? `<div class="conflicts">⚠️ ${station.conflicts} conflicts remaining</div>` : ''}
                        </div>
                    </div>
                `;
            }).join('')}
        `;
    }
    
    // Enhanced recommendations
    if (recommendations) {
        recommendations.innerHTML = `
            <h4>Smart Recommendations</h4>
            ${results.suggestions.map(suggestion => `
                <div class="recommendation ${suggestion.type}">
                    <div class="recommendation-header">
                        <div class="recommendation-dot ${suggestion.type}"></div>
                        <div class="recommendation-meta">
                            <span class="station-name">${suggestion.station}</span>
                            <span class="impact-badge ${suggestion.impact.toLowerCase()}">${suggestion.impact} Impact</span>
                        </div>
                    </div>
                    <p class="recommendation-message">${suggestion.message}</p>
                </div>
            `).join('')}
        `;
    }
}

// Additional utility functions
function updateSliderValue(event) {
    const slider = event.target;
    const option = slider.dataset.option;
    const value = parseInt(slider.value);
    
    schedulingOptions[option] = value;
    
    const sliderGroup = slider.closest('.slider-group');
    const valueDisplay = sliderGroup ? sliderGroup.querySelector('.slider-value') : null;
    if (valueDisplay) {
        valueDisplay.textContent = `${value}%`;
    }
}

function handleSearch(event) {
    const query = event.target.value.toLowerCase();
    if (query.length > 0) {
        // Filter tasks based on search query
        const filteredProjects = projectsData.map(project => ({
            ...project,
            tasks: project.tasks.filter(task => 
                (task.name && task.name.toLowerCase().includes(query)) ||
                (task.soWS && task.soWS.toLowerCase().includes(query)) ||
                (task.khachHang && task.khachHang.toLowerCase().includes(query))
            )
        }));
        
        // Temporarily update display with filtered results
        const originalData = [...projectsData];
        projectsData = filteredProjects;
        renderTimeline();
        
        // Reset after 3 seconds if no further input
        clearTimeout(window.searchTimeout);
        window.searchTimeout = setTimeout(() => {
            if (event.target.value === query) {
                projectsData = originalData;
                renderTimeline();
            }
        }, 3000);
    } else {
        // Reset to original data
        projectsData = JSON.parse(JSON.stringify(initialProjectsData));
        renderTimeline();
    }
}

function retryScheduling() {
    resetSchedulerState();
}

function applySchedule() {
    // Apply the optimized schedule
    console.log('Applying optimized schedule...');
    
    // Show success feedback
    const applyBtn = document.getElementById('applyScheduleBtn');
    if (applyBtn) {
        const originalText = applyBtn.innerHTML;
        applyBtn.innerHTML = '<i class="fas fa-check"></i> Applied Successfully!';
        applyBtn.style.background = '#10b981';
        
        setTimeout(() => {
            closeModal('smartSchedulerModal');
            // Re-render timeline with optimized data
            renderTimeline();
            updateTimelineStats();
            generateSmartInsights();
        }, 1500);
    }
}

// Task and station management (keeping original functionality)
function editTask(taskId) {
    let task = null;
    for (const project of projectsData) {
        task = project.tasks.find(t => t.id === taskId);
        if (task) break;
    }
    
    if (!task) return;
    
    selectedTask = task;
    populateTaskForm(task);
    closeModal('daySummaryModal');
    openModal('taskModal');
}

function populateTaskForm(task) {
    document.getElementById('taskModalTitle').innerHTML = `
        <i class="fas fa-edit" style="color: #3b82f6; font-size: 1.25rem;"></i>
        Edit Task: ${task.name || task.soWS}
    `;
    document.getElementById('taskModalSubtitle').textContent = `Task ID: ${task.id}`;
    
    // Basic fields
    document.getElementById('taskWorkOrder').value = task.soWS || '';
    document.getElementById('taskName').value = task.name || '';
    document.getElementById('taskTGSX').value = task.tgSX || '';
    document.getElementById('taskDurationMinutes').value = task.durationInMinutes || 60;
    document.getElementById('taskDurationDays').value = task.duration || 1;
    document.getElementById('taskStartHour').value = task.startHour || 0;
    document.getElementById('taskColor').value = task.color || 'bg-indigo-500';
    document.getElementById('taskPriority').value = task.priority || 'Medium';
    
    if (task.startYear && task.startMonth && task.startDay) {
        const date = new Date(task.startYear, task.startMonth - 1, task.startDay);
        document.getElementById('taskStartDate').value = date.toISOString().split('T')[0];
    } else {
        document.getElementById('taskStartDate').value = new Date().toISOString().split('T')[0];
    }
    
    // Check for detailed information
    const hasDetailedInfo = task.khachHang || task.maSP || task.slDatHang;
    const customerProductSection = document.getElementById('customerProductSection');
    
    if (hasDetailedInfo) {
        customerProductSection.style.display = 'block';
        document.getElementById('taskCustomer').value = task.khachHang || '';
        document.getElementById('taskProductCode').value = task.maSP || '';
        document.getElementById('taskOrderQty').value = task.slDatHang || '';
        document.getElementById('taskPaperQty').value = task.slGiay || '';
        document.getElementById('taskSM').value = task.sm || '';
        document.getElementById('taskPaperType').value = task.loaiGiay || '';
    } else {
        customerProductSection.style.display = 'none';
    }
    
    document.getElementById('taskRawData').textContent = JSON.stringify(task, null, 2);
    updateTaskSummary();
    document.getElementById('modifiedTime').textContent = new Date().toLocaleTimeString();
}

function updateTaskSummary() {
    const workOrder = document.getElementById('taskWorkOrder').value;
    const customer = document.getElementById('taskCustomer').value;
    const tgSX = document.getElementById('taskTGSX').value;
    const color = document.getElementById('taskColor').value;
    
    document.getElementById('summaryWorkOrder').textContent = `Work Order: ${workOrder || 'Untitled'}`;
    document.getElementById('summaryCustomer').textContent = customer ? `Customer: ${customer}` : 'Basic Task';
    document.getElementById('summaryDuration').textContent = tgSX || '1h';
    
    const colorIndicator = document.getElementById('summaryColorIndicator');
    colorIndicator.className = `task-color-indicator ${color}`;
}

function saveTask() {
    if (!selectedTask) return;
    
    // Update task with form values
    selectedTask.soWS = document.getElementById('taskWorkOrder').value;
    selectedTask.name = document.getElementById('taskName').value || selectedTask.soWS;
    selectedTask.tgSX = document.getElementById('taskTGSX').value;
    selectedTask.durationInMinutes = parseInt(document.getElementById('taskDurationMinutes').value);
    selectedTask.duration = parseInt(document.getElementById('taskDurationDays').value);
    selectedTask.startHour = parseInt(document.getElementById('taskStartHour').value);
    selectedTask.color = document.getElementById('taskColor').value;
    selectedTask.priority = document.getElementById('taskPriority').value;
    
    // Update date
    const startDate = new Date(document.getElementById('taskStartDate').value);
    selectedTask.startYear = startDate.getFullYear();
    selectedTask.startMonth = startDate.getMonth() + 1;
    selectedTask.startDay = startDate.getDate();
    
    // Update detailed info if available
    const customerProductSection = document.getElementById('customerProductSection');
    if (customerProductSection.style.display !== 'none') {
        selectedTask.khachHang = document.getElementById('taskCustomer').value;
        selectedTask.maSP = document.getElementById('taskProductCode').value;
        selectedTask.slDatHang = document.getElementById('taskOrderQty').value;
        selectedTask.slGiay = document.getElementById('taskPaperQty').value;
        selectedTask.sm = document.getElementById('taskSM').value;
        selectedTask.loaiGiay = document.getElementById('taskPaperType').value;
    }
    
    // Update the name if soWS changed
    if (selectedTask.soWS && selectedTask.soWS !== selectedTask.name) {
        selectedTask.name = selectedTask.soWS;
    }
    
    // Re-render current view
    if (isWeeklyView && selectedStationId) {
        renderWeeklySchedule(selectedStationId);
    } else {
        renderTimeline();
    }
    renderStationsList();
    renderStationsConfig();
    updateTimelineStats();
    generateSmartInsights();
    
    closeModal('taskModal');
}

function saveNewStation() {
    const stationName = document.getElementById('newStationName').value.trim();
    if (stationName === '') return;
    
    const newId = projectsData.length > 0 ? Math.max(...projectsData.map(p => p.id)) + 1 : 1;
    const newStation = {
        id: newId,
        name: stationName,
        tasks: [],
        capacity: 8
    };
    
    projectsData.push(newStation);
    
    // Re-render
    renderStationsList();
    renderStationsConfig();
    updateStationsOverview();
    
    // Clear form
    document.getElementById('newStationName').value = '';
    
    closeModal('addStationModal');
}

// Global functions for onclick handlers
function editStation(stationId) {
    console.log('Edit station:', stationId);
    alert(`Edit functionality for station ${stationId} - Coming soon!`);
}

function viewStationAnalytics(stationId) {
    const station = projectsData.find(p => p.id === stationId);
    if (!station) return;
    
    const profile = stationProfiles[station.name] || {};
    const activeTasks = station.tasks.filter(t => t.status !== 'completed').length;
    const utilization = Math.round((activeTasks / profile.capacity) * 100);
    
    alert(`${station.name} Analytics:\n\nTotal Tasks: ${station.tasks.length}\nActive Tasks: ${activeTasks}\nUtilization: ${utilization}%\nEfficiency: ${Math.round(profile.efficiency * 100)}%\n\nFull analytics dashboard - Coming soon!`);
}

function deleteStation(stationId) {
    if (confirm('Are you sure you want to delete this station?')) {
        projectsData = projectsData.filter(p => p.id !== stationId);
        
        if (selectedStationId === stationId) {
            showTimelineView();
        }
        
        renderStationsList();
        renderTimeline();
        renderStationsConfig();
        updateTimelineStats();
        updateStationsOverview();
        generateSmartInsights();
        console.log('Station deleted:', stationId);
    }
}

// Weekly schedule rendering (keeping original functionality)
function renderWeeklySchedule(stationId) {
    const station = projectsData.find(p => p.id === stationId);
    if (!station) return;
    
    const profile = stationProfiles[station.name] || {};
    const workingHours = profile.workingHours || { start: 8, end: 17 };
    
    const scheduleGrid = document.getElementById('weeklyScheduleGrid');
    if (!scheduleGrid) return;
    
    scheduleGrid.innerHTML = '';
    
    // Create header row
    const headerRow = document.createElement('div');
    headerRow.className = 'schedule-header';
    
    const timeHeader = document.createElement('div');
    timeHeader.className = 'time-header';
    timeHeader.textContent = 'Time';
    headerRow.appendChild(timeHeader);
    
    // Day headers
    const weekDays = getWeekDays(currentWeek);
    weekDays.forEach((day, index) => {
        const dayHeader = document.createElement('div');
        dayHeader.className = 'day-header';
        dayHeader.innerHTML = `
            <div>${daysOfWeek[index]}</div>
            <div style="font-size: 0.75rem; font-weight: 400;">${day.getDate()}/${day.getMonth() + 1}</div>
        `;
        headerRow.appendChild(dayHeader);
    });
    
    scheduleGrid.appendChild(headerRow);
    
    // Create time slots
    for (let hour = workingHours.start; hour <= workingHours.end; hour++) {
        const timeSlot = document.createElement('div');
        timeSlot.className = 'time-slot';
        timeSlot.textContent = `${hour.toString().padStart(2, '0')}:00`;
        scheduleGrid.appendChild(timeSlot);
        
        // Create cells for each day
        weekDays.forEach(day => {
            const cell = document.createElement('div');
            cell.className = 'schedule-cell';
            
            // Find tasks for this day and hour
            const tasksForCell = station.tasks.filter(task => {
                const taskDate = new Date(task.startYear, task.startMonth - 1, task.startDay);
                const taskStartHour = task.startHour || 9;
                const taskEndHour = taskStartHour + Math.ceil(task.durationInMinutes / 60);
                
                return taskDate.toDateString() === day.toDateString() && 
                       hour >= taskStartHour && hour < taskEndHour;
            });
            
            // Add tasks to cell
            tasksForCell.forEach(task => {
                const taskBlock = document.createElement('div');
                taskBlock.className = `task-block ${task.color} ${task.priority === 'High' ? 'high-priority' : ''} ${task.customerPriority === 'VIP' ? 'vip' : ''}`;
                taskBlock.innerHTML = `
                    <div style="font-weight: 600; font-size: 0.75rem;">${task.soWS || task.name}</div>
                    <div style="font-size: 0.625rem; opacity: 0.9;">${task.tgSX || task.duration + 'h'}</div>
                `;
                taskBlock.title = `${task.name} - ${task.priority} Priority - ${task.tgSX || task.duration + 'h'}`;
                
                taskBlock.addEventListener('click', () => {
                    editTask(task.id);
                });
                
                cell.appendChild(taskBlock);
            });
            
            scheduleGrid.appendChild(cell);
        });
    }
    
    // Update station header
    updateStationHeader(station, profile);
}

function updateStationHeader(station, profile) {
    const stationTitle = document.getElementById('weeklyStationTitle');
    const stationInfo = document.getElementById('weeklyStationInfo');
    
    if (stationTitle) {
        stationTitle.innerHTML = `
            <div class="station-icon ${profile.color}">
                <i class="${profile.icon}"></i>
            </div>
            <span>Weekly Schedule - ${station.name}</span>
        `;
    }
    
    if (stationInfo) {
        stationInfo.textContent = `${profile.type} • ${station.tasks.length} active tasks • Working hours: ${profile.workingHours?.start || 8}:00-${profile.workingHours?.end || 17}:00`;
    }
}

function getWeekDays(date) {
    const startOfWeek = new Date(date);
    const day = startOfWeek.getDay();
    const diff = startOfWeek.getDate() - day + (day === 0 ? -6 : 1);
    startOfWeek.setDate(diff);
    
    const days = [];
    for (let i = 0; i < 7; i++) {
        const day = new Date(startOfWeek);
        day.setDate(startOfWeek.getDate() + i);
        days.push(day);
    }
    return days;
}

function updateWeekDisplay() {
    const weekDays = getWeekDays(currentWeek);
    const startDay = weekDays[0];
    const endDay = weekDays[6];
    
    const currentWeekEl = document.getElementById('currentWeekDisplay');
    if (currentWeekEl) {
        const formatter = new Intl.DateTimeFormat('en-US', { 
            month: 'short', 
            day: 'numeric' 
        });
        const startStr = formatter.format(startDay);
        const endStr = formatter.format(endDay);
        currentWeekEl.textContent = `Week of ${startStr} - ${endStr}, ${startDay.getFullYear()}`;
    }
}