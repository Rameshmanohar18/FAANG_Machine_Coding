import { useState } from "react";
import InfiniteScrollGrid from "./problems/P01_InfiniteScrollGrid";
import TrelloBoard from "./problems/P02_BoardWithDnD";
import ProductSearch from "./problems/P03_SearchWithFilters";
import FormBuilder from "./problems/P04_FormBuilder";
import RealTimeDashboard from "./problems/P05_RealTimeDashboard";
import AccessibleModal from "./problems/P06_AccessibleModal";
import FileUploader from "./problems/P07_FileUploader";
import EditableDataGrid from "./problems/P08_DataGridEditable";
import NotificationCenter from "./problems/P09_NotificationCenter";
import TimerStopwatch from "./problems/P10_TimerStopwatch";
import MemoryGame from "./problems/P11_MemoryGame";
import WorkflowBuilder from "./problems/P12_WorkflowBuilder";
import ExpenseTracker from "./problems/P13_ExpenseTracker";
import ApprovalWorkflow from "./problems/P14_ApprovalWorkflow";
import StockWatchlist from "./problems/P15_StockWatchlist";
import SupportTicketSystem from "./problems/P16_SupportTicketSystem";
import RichTextEditor from "./problems/P17_RichTextEditor";
import CalendarScheduler from "./problems/P18_CalendarScheduler";
import NetworkDiagram from "./problems/P19_NetworkDiagram";
import CodeReviewTool from "./problems/P20_CodeReviewTool";
import ProductListingMeesho from "./problems/P21_ProductListingMeesho";
import PaymentCheckout from "./problems/P22_PaymentCheckout";
import SocialFeed from "./problems/P23_SocialFeed";
import PortfolioTracker from "./problems/P24_PortfolioTracker";
import NetworkMonitor from "./problems/P25_NetworkMonitor";
import AgileBoard from "./problems/P26_AgileBoard";
import CustomerSupport from "./problems/P27_CustomerSupport";
import SocialMediaScheduler from "./problems/P28_SocialMediaScheduler";
import InvoiceGenerator from "./problems/P29_InvoiceGenerator";
import TransactionHistory from "./problems/P30_TransactionHistory";
import DeviceManager from "./problems/P31_DeviceManager";
import SurveyBuilder from "./problems/P32_SurveyBuilder";
import CRMPipeline from "./problems/P33_CRMPipeline";
import CodePlayground from "./problems/P34_CodePlayground";
import RideBooking from "./problems/P35_RideBooking";
import UPIPayment from "./problems/P36_UPIPayment";
import TradingDashboard from "./problems/P37_TradingDashboard";
import LinkedInProfile from "./problems/P38_LinkedInProfile";
import Fantasy11 from "./problems/P39_Fantasy11";
import BrowserDevTools from "./problems/P40_BrowserDevTools";
import DataBackupManager from "./problems/P41_DataBackupManager";
import LoanCalculator from "./problems/P42_LoanCalculator";
import JobBoard from "./problems/P43_JobBoard";
import MutualFundSIP from "./problems/P44_MutualFundSIP";
import APITester from "./problems/P45_APITester";
import VideoStreaming from "./problems/P46_VideoStreaming";
import CollaborativeDoc from "./problems/P47_CollaborativeDoc";
import FoodDelivery from "./problems/P48_FoodDelivery";
import JSON from "./problems/P49_JSON"
import ChangeManagementBoard from "./problems/P50_ChangeManagementBoard";
import SLADashboard from "./problems/P51_SLADashboard";
import ITAssetInventory from "./problems/P52_ITAssetInventory";
import IncidentTimeline from "./problems/P53_IncidentTimeline";
import StudentGradeBook from "./problems/P54_StudentGradeBook";
import CourseEnrollment from "./problems/P55_CourseEnrollment";
import QuizEngine from "./problems/P56_QuizEngine";
import FirewallRuleManager from "./problems/P57_FirewallRuleManager";
import PacketAnalyser from "./problems/P58_PacketAnalyser";
import VPNSessionManager from "./problems/P59_VPNSessionManager";
import PasswordVault from "./problems/P60_PasswordVault";
import EmployeeDirectory from "./problems/P61_EmployeeDirectory";
import LeaveRequestManager from "./problems/P62_LeaveRequestManager";
import PayslipGenerator from "./problems/P63_PayslipGenerator";
import RecruitmentPipeline from "./problems/P64_RecruitmentPipeline";
import AttendanceTracker from "./problems/P65_AttendanceTracker";
import ProductComparison from "./problems/P66_ProductComparison";
import FlashSaleCountdown from "./problems/P67_FlashSaleCountdown";
import WishlistSavedItems from "./problems/P68_WishlistSavedItems";
import ThemeSwitcher from "./problems/P69_ThemeSwitcher";
import DragDropFileOrganiser from "./problems/P70_DragDropFileOrganiser";
import OnboardingWizard from "./problems/P71_OnboardingWizard";
import WidgetDashboard from "./problems/P72_WidgetDashboard";
import LogViewer from "./problems/P73_LogViewer";
import NotificationPreferences from "./problems/P74_NotificationPreferences";
import CollaborativeNotes from "./problems/P75_CollaborativeNotes";
import KanbanSwimlanes from "./problems/P76_KanbanSwimlanes";
import SprintPlanner from "./problems/P77_SprintPlanner";
import CodeReviewDiff from "./problems/P78_CodeReviewDiff";
import CICDPipeline from "./problems/P79_CICDPipeline";
import MarkdownEditor from "./problems/P80_MarkdownEditor";
import FeatureFlagManager from "./problems/P81_FeatureFlagManager";
import ErrorMonitoring from "./problems/P82_ErrorMonitoring";
import ServerHealthMonitor from "./problems/P83_ServerHealthMonitor";
import CloudCostExplorer from "./problems/P84_CloudCostExplorer";
import DNSRecordManager from "./problems/P85_DNSRecordManager";
import SecurityAuditLog from "./problems/P86_SecurityAuditLog";
import TwoFactorAuth from "./problems/P87_TwoFactorAuth";
import RolePermissionManager from "./problems/P88_RolePermissionManager";
import APIKeyManager from "./problems/P89_APIKeyManager";
import OAuthConsentScreen from "./problems/P90_OAuthConsentScreen";
import SpreadsheetGrid from "./problems/P91_SpreadsheetGrid";
import HeatmapCalendar from "./problems/P92_HeatmapCalendar";
import RealtimeAnalyticsChart from "./problems/P93_RealtimeAnalyticsChart";
import OrderManagement from "./problems/P94_OrderManagement";
import ShoppingCart from "./problems/P95_ShoppingCart";
import GanttChart from "./problems/P96_GanttChart";
import RetrospectiveBoard from "./problems/P97_RetrospectiveBoard";
import OrgChartVisualiser from "./problems/P98_OrgChartVisualiser";
import TimeTracker from "./problems/P99_TimeTracker";
import ExpenseReportSubmitter from "./problems/P100_ExpenseReportSubmitter";
import RegexTester            from "./problems/P101_RegexTester";
import JSONFormatter          from "./problems/P102_JSONFormatter";
import ColorPaletteGenerator  from "./problems/P103_ColorPaletteGenerator";
import DesignTokenEditor      from "./problems/P104_DesignTokenEditor";
import AccessibilityChecker   from "./problems/P105_AccessibilityChecker";
import WebhookInspector       from "./problems/P106_WebhookInspector";
import EnvVariablesManager    from "./problems/P107_EnvVariablesManager";
import MeetingRoomBooking     from "./problems/P108_MeetingRoomBooking";
import TeamChatInterface      from "./problems/P109_TeamChatInterface";
import PollSurveyCreator      from "./problems/P110_PollSurveyCreator";
import DocumentVersionControl from "./problems/P111_DocumentVersionControl";
import VideoCallLobby         from "./problems/P112_VideoCallLobby";
import OKRTracker             from "./problems/P113_OKRTracker";
import PerformanceReview      from "./problems/P114_PerformanceReview";
import TrainingTracker        from "./problems/P115_TrainingTracker";
import ProductReviewRating    from "./problems/P116_ProductReviewRating";
import LoyaltyDashboard       from "./problems/P117_LoyaltyDashboard";
import DeploymentTracker      from "./problems/P118_DeploymentTracker";
import ABTestManager          from "./problems/P119_ABTestManager";
import KnowledgeBaseCMS       from "./problems/P120_KnowledgeBaseCMS";

const SECTIONS = [
  {
    label: "FAANG / General",
    problems: [
      { id: "p01", label: "Infinite Scroll Grid", tag: "Meta · Google", component: InfiniteScrollGrid },
      { id: "p02", label: "Trello Board (DnD)", tag: "Atlassian · ServiceNow", component: TrelloBoard },
      { id: "p03", label: "Search + Filters", tag: "Amazon · Flipkart", component: ProductSearch },
      { id: "p04", label: "Form Builder", tag: "ServiceNow · Intuit", component: FormBuilder },
      { id: "p05", label: "Real-Time Dashboard", tag: "ServiceNow · Datadog", component: RealTimeDashboard },
      { id: "p06", label: "Accessible Modal", tag: "Google · Meta · WCAG", component: AccessibleModal },
      { id: "p07", label: "File Uploader", tag: "Dropbox · Google", component: FileUploader },
      { id: "p08", label: "Editable Data Grid", tag: "ServiceNow · Salesforce", component: EditableDataGrid },
      { id: "p09", label: "Notification Center", tag: "Meta · Slack", component: NotificationCenter },
      { id: "p10", label: "Timer + Stopwatch", tag: "Google · Amazon", component: TimerStopwatch },
      { id: "p11", label: "Memory Card Game", tag: "Google · Meta", component: MemoryGame },
      { id: "p12", label: "Workflow Builder", tag: "ServiceNow · Zapier", component: WorkflowBuilder },
    ]
  },
  {
    label: "Finance / Payments",
    problems: [
      { id: "p13", label: "Expense Tracker", tag: "Intuit · JP Morgan · WF", component: ExpenseTracker },
      { id: "p14", label: "Approval Workflow", tag: "ServiceNow · VMware · JPM", component: ApprovalWorkflow },
      { id: "p15", label: "Stock Watchlist", tag: "JP Morgan · Wells Fargo", component: StockWatchlist },
      { id: "p22", label: "Payment Checkout", tag: "PayPal · Visa · Mastercard", component: PaymentCheckout },
      { id: "p24", label: "Portfolio Tracker", tag: "Fidelity · JP Morgan", component: PortfolioTracker },
      { id: "p29", label: "Invoice Generator", tag: "Intuit · Zoho · Walmart", component: InvoiceGenerator },
      { id: "p30", label: "Transaction History", tag: "Visa · Mastercard · PayPal", component: TransactionHistory },
    ]
  },
  {
    label: "ServiceNow / VMware / Broadcom",
    problems: [
      { id: "p16", label: "Support Ticket System", tag: "ServiceNow · VMware", component: SupportTicketSystem },
      { id: "p17", label: "Rich Text Editor", tag: "Intuit · ServiceNow", component: RichTextEditor },
      { id: "p18", label: "Calendar Scheduler", tag: "ServiceNow · VMware", component: CalendarScheduler },
      { id: "p19", label: "Network Diagram", tag: "VMware · Broadcom", component: NetworkDiagram },
      { id: "p20", label: "Code Review / Diff", tag: "VMware · Broadcom", component: CodeReviewTool },
      { id: "p25", label: "Network Monitor", tag: "Cisco · Intel · VMware", component: NetworkMonitor },
      { id: "p31", label: "IoT Device Manager", tag: "Cisco · Intel · Broadcom", component: DeviceManager },
      { id: "p49", label: "JSON Schema Renderer", tag: "Google · BrowserStack", component: JSON },
    ]
  },
  {
    label: "Enterprise / ITSM",
    problems: [
      { id: "p50", label: "Change Management Board", tag: "ServiceNow · Altimetrik", component: ChangeManagementBoard },
      { id: "p51", label: "SLA Dashboard", tag: "ServiceNow · Servion", component: SLADashboard },
      { id: "p52", label: "IT Asset Inventory", tag: "HP · ServiceNow", component: ITAssetInventory },
      { id: "p53", label: "Incident Timeline", tag: "ServiceNow · Palo Alto", component: IncidentTimeline },
    ]
  },
  {
    label: "EdTech / Learning",
    problems: [
      { id: "p54", label: "Student Grade Book", tag: "PowerSchool · Google", component: StudentGradeBook },
      { id: "p55", label: "Course Enrollment System", tag: "PowerSchool · Altimetrik", component: CourseEnrollment },
      { id: "p56", label: "Quiz / Assessment Engine", tag: "Google · PowerSchool", component: QuizEngine },
    ]
  },
  {
    label: "Security / Networking",
    problems: [
      { id: "p57", label: "Firewall Rule Manager", tag: "Palo Alto Networks", component: FirewallRuleManager },
      { id: "p58", label: "Network Packet Analyser", tag: "Palo Alto · HP", component: PacketAnalyser },
      { id: "p59", label: "VPN Session Manager", tag: "Palo Alto · HP", component: VPNSessionManager },
      { id: "p60", label: "Password Vault", tag: "Palo Alto · Google", component: PasswordVault },
    ]
  },
  {
    label: "HR / Workforce",
    problems: [
      { id: "p61", label: "Employee Directory", tag: "Servion · Altimetrik · HP", component: EmployeeDirectory },
      { id: "p62", label: "Leave Request Manager", tag: "Servion · Workday", component: LeaveRequestManager },
      { id: "p63", label: "Payslip Generator", tag: "Intuit · Servion · HP", component: PayslipGenerator },
      { id: "p64", label: "Recruitment Pipeline", tag: "Servion · Altimetrik", component: RecruitmentPipeline },
      { id: "p65", label: "Attendance Tracker", tag: "PowerSchool · Servion", component: AttendanceTracker },
      { id: "p98", label: "Org Chart Visualiser", tag: "Workday · Google · Servion", component: OrgChartVisualiser },
      { id: "p99", label: "Time Tracking Tool", tag: "Intuit · Workday · Atlassian", component: TimeTracker },
      { id: "p100", label: "Expense Report Submitter", tag: "Intuit · Workday · ServiceNow", component: ExpenseReportSubmitter },
      { id:"p113",label:"OKR Tracker",               tag:"Google · Workday · Atlassian",   component:OKRTracker             },
      { id:"p114",label:"Performance Review Tool",   tag:"Workday · Google · ServiceNow",  component:PerformanceReview      },
      { id:"p115",label:"Training & Cert Tracker",   tag:"PowerSchool · Workday · Servion",component:TrainingTracker        },
    ]
  },
  {
    label: "E-Commerce / Retail",
    problems: [
      { id: "p21", label: "Product Listing", tag: "Meesho · Flipkart", component: ProductListingMeesho },
      { id: "p66", label: "Product Comparison Tool", tag: "HP · Google Shopping", component: ProductComparison },
      { id: "p67", label: "Flash Sale Countdown", tag: "Intuit · E-Commerce", component: FlashSaleCountdown },
      { id: "p68", label: "Wishlist & Saved Items", tag: "Intuit · HP", component: WishlistSavedItems },
      { id: "p94", label: "Order Management System", tag: "Intuit · Shopify · HP", component: OrderManagement },
      { id: "p95", label: "Shopping Cart + Promos", tag: "Intuit · Google · Shopify", component: ShoppingCart },
      { id:"p116",label:"Product Review & Rating",  tag:"Google · HP · Amazon",          component:ProductReviewRating    },
      { id:"p117",label:"Loyalty Points Dashboard", tag:"Google · Intuit · Shopify",     component:LoyaltyDashboard       },
    ]
  },
  {
    label: "Social / CRM / SaaS",
    problems: [
      { id: "p23", label: "Social Media Feed", tag: "Sprinklr · Freshworks", component: SocialFeed },
      { id: "p26", label: "Agile Sprint Board", tag: "Atlassian · Thoughtworks", component: AgileBoard },
      { id: "p27", label: "Customer Support Chat", tag: "Freshworks · Zoho", component: CustomerSupport },
      { id: "p28", label: "Social Media Scheduler", tag: "Sprinklr · Hootsuite", component: SocialMediaScheduler },
      { id: "p32", label: "Survey Builder", tag: "Zoho · Freshworks", component: SurveyBuilder },
      { id: "p33", label: "CRM Sales Pipeline", tag: "Freshworks · Zoho CRM", component: CRMPipeline },
    ]
  },
  {
    label: "Collaboration",
    problems: [
      { id: "p75", label: "Collaborative Notes", tag: "Google · Atlassian · Notion", component: CollaborativeNotes },
      { id: "p76", label: "Kanban with Swimlanes", tag: "Atlassian · Jira · ServiceNow", component: KanbanSwimlanes },
      { id: "p77", label: "Sprint Planner", tag: "Atlassian · Google · Microsoft", component: SprintPlanner },
      { id: "p96", label: "Gantt Chart / Timeline", tag: "Atlassian · Microsoft · Google", component: GanttChart },
      { id: "p97", label: "Retrospective Board", tag: "Atlassian · Google · ServiceNow", component: RetrospectiveBoard },
      { id:"p108",label:"Meeting Room Booking",      tag:"Google · Microsoft · ServiceNow",component:MeetingRoomBooking },
      { id:"p109",label:"Team Chat Interface",       tag:"Google · Atlassian · Slack",     component:TeamChatInterface  },
      { id:"p110",label:"Poll / Survey Creator",     tag:"Google · Atlassian · SurveyMonkey",component:PollSurveyCreator},
      { id:"p111",label:"Document Version Control",  tag:"Google · Atlassian · GitHub",      component:DocumentVersionControl },
      { id:"p112",label:"Video Call Lobby",          tag:"Google · Microsoft · Zoom",        component:VideoCallLobby         },
    ]
  },
  {
    label: "Dev Tools",
    problems: [
      { id: "p34", label: "Live Code Playground", tag: "Thoughtworks · Atlassian", component: CodePlayground },
      { id: "p40", label: "Browser DevTools Clone", tag: "BrowserStack · Atlassian", component: BrowserDevTools },
      { id: "p45", label: "API Tester (Postman)", tag: "BrowserStack · Thoughtworks", component: APITester },
      { id: "p47", label: "Collaborative Doc Editor", tag: "Atlassian · Notion", component: CollaborativeDoc },
      { id: "p69", label: "Dark/Light Theme Switcher", tag: "Google · Intuit", component: ThemeSwitcher },
      { id: "p70", label: "Drag-Drop File Organiser", tag: "Google Drive · HP", component: DragDropFileOrganiser },
      { id: "p71", label: "Onboarding Wizard", tag: "Intuit · ServiceNow", component: OnboardingWizard },
      { id: "p72", label: "Configurable Dashboard", tag: "ServiceNow · Google", component: WidgetDashboard },
      { id: "p73", label: "Log Viewer", tag: "Palo Alto · Google · HP", component: LogViewer },
      { id: "p74", label: "Notification Preferences", tag: "ServiceNow · Intuit", component: NotificationPreferences },
      { id: "p78", label: "Code Review Diff Viewer", tag: "GitHub · Atlassian · Google", component: CodeReviewDiff },
      { id: "p79", label: "CI/CD Pipeline Visualiser", tag: "Google · Atlassian · GitHub", component: CICDPipeline },
      { id: "p80", label: "Markdown Editor", tag: "GitHub · Atlassian · Notion", component: MarkdownEditor },
      { id: "p81", label: "Feature Flag Manager", tag: "Google · LaunchDarkly", component: FeatureFlagManager },
      { id: "p82", label: "Error Monitoring Dashboard", tag: "Google · Sentry · Palo Alto", component: ErrorMonitoring },
      { id:"p101",label:"Regex Tester",              tag:"Google · Atlassian · GitHub",  component:RegexTester           },
      { id:"p102",label:"JSON Formatter & Validator", tag:"Google · Atlassian · Postman", component:JSONFormatter         },
      { id:"p103",label:"Color Palette Generator",   tag:"Google · Figma · Atlassian",   component:ColorPaletteGenerator },
      { id:"p104",label:"Design Token Editor",       tag:"Google · Atlassian · Figma",   component:DesignTokenEditor     },
      { id:"p105",label:"Accessibility Checker",     tag:"Google · Atlassian · HP",      component:AccessibilityChecker  },
      { id:"p106",label:"Webhook Event Inspector",   tag:"Atlassian · Stripe · Twilio",  component:WebhookInspector      },
      { id:"p107",label:"Env Variables Manager",     tag:"Vercel · Netlify · Google",    component:EnvVariablesManager   },
      { id:"p118",label:"Deployment Tracker",        tag:"Google · Atlassian · GitHub",  component:DeploymentTracker      },
      { id:"p119",label:"A/B Test Manager",          tag:"Google · Intuit · Atlassian",  component:ABTestManager          },
      { id:"p120",label:"Knowledge Base CMS",        tag:"ServiceNow · Google · Atlassian",component:KnowledgeBaseCMS     },
    ]
  },
  {
    label: "Infrastructure / DevOps",
    problems: [
      { id: "p83", label: "Server Health Monitor", tag: "Google · HP · Palo Alto", component: ServerHealthMonitor },
      { id: "p84", label: "Cloud Cost Explorer", tag: "AWS · Google · HP", component: CloudCostExplorer },
      { id: "p85", label: "DNS Record Manager", tag: "Palo Alto · HP · Cloudflare", component: DNSRecordManager },
    ]
  },
  {
    label: "Security / Auth",
    problems: [
      { id: "p86", label: "Security Audit Log", tag: "Palo Alto · Google · ServiceNow", component: SecurityAuditLog },
      { id: "p87", label: "2FA Setup Wizard", tag: "Google · Palo Alto · Intuit", component: TwoFactorAuth },
      { id: "p88", label: "Role & Permission Manager", tag: "Google · ServiceNow · Okta", component: RolePermissionManager },
      { id: "p89", label: "API Key Manager", tag: "Google · Palo Alto · Atlassian", component: APIKeyManager },
      { id: "p90", label: "OAuth Consent Screen", tag: "Google · Intuit · Atlassian", component: OAuthConsentScreen },
    ]
  },
  {
    label: "Data / Analytics",
    problems: [
      { id: "p91", label: "Spreadsheet Data Grid", tag: "Google · Intuit · Microsoft", component: SpreadsheetGrid },
      { id: "p92", label: "Heatmap Calendar", tag: "GitHub · Google · Atlassian", component: HeatmapCalendar },
      { id: "p93", label: "Real-time Analytics Chart", tag: "Google · Intuit · Salesforce", component: RealtimeAnalyticsChart },
    ]
  },
  {
    label: "Mobility / Delivery",
    problems: [
      { id: "p35", label: "Ride Booking App", tag: "Uber · Gojek · Ola", component: RideBooking },
      { id: "p48", label: "Food Delivery App", tag: "Swiggy · Zomato · Gojek", component: FoodDelivery },
    ]
  },
  {
    label: "Fintech / Payments",
    problems: [
      { id: "p36", label: "UPI Payment Interface", tag: "Paytm · PhonePe · Razorpay", component: UPIPayment },
      { id: "p37", label: "Trading Dashboard", tag: "Groww · DE Shaw · Arcesium", component: TradingDashboard },
      { id: "p41", label: "Data Backup Manager", tag: "Rubrik · Cohesity", component: DataBackupManager },
      { id: "p42", label: "Loan / EMI Calculator", tag: "Citibank · Paytm Money", component: LoanCalculator },
      { id: "p44", label: "Mutual Fund SIP", tag: "Groww · Zerodha · Fidelity", component: MutualFundSIP },
    ]
  },
  {
    label: "Social / Career",
    problems: [
      { id: "p38", label: "LinkedIn Profile", tag: "LinkedIn · Sprinklr", component: LinkedInProfile },
      { id: "p39", label: "Fantasy Team Builder", tag: "Dream11 · MPL", component: Fantasy11 },
      { id: "p43", label: "Job Board", tag: "LinkedIn · Codenation", component: JobBoard },
      { id: "p46", label: "Video Streaming", tag: "Hotstar · Netflix India", component: VideoStreaming },
    ]
  },
];

const ALL_PROBLEMS = SECTIONS.flatMap(s => s.problems);

export default function App() {
  const [active, setActive] = useState("p01");
  const [collapsed, setCollapsed] = useState({});

  const current = ALL_PROBLEMS.find(p => p.id === active);
  const Component = current.component;

  const toggleSection = (label) => setCollapsed(c => ({ ...c, [label]: !c[label] }));

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>

      {/* Sidebar */}
      <nav style={{
        width: 270, flexShrink: 0,
        background: "rgba(13,16,37,0.97)",
        backdropFilter: "blur(20px)",
        borderRight: "1px solid var(--gb)",
        padding: "var(--s5) var(--s3)",
        position: "sticky", top: 0, height: "100vh",
        overflowY: "auto", display: "flex", flexDirection: "column", gap: "var(--s1)"
      }}>
        <div style={{ marginBottom: "var(--s5)", padding: "0 var(--s2)" }}>
          <div style={{
            fontSize: "var(--xs)", fontWeight: 800, letterSpacing: ".12em",
            textTransform: "uppercase", color: "var(--a2)", marginBottom: "var(--s1)"
          }}>
            Machine Coding
          </div>
          <div style={{ fontSize: "var(--xs)", color: "var(--t3)" }}>
            120 problems · FAANG + Product Companies
          </div>
        </div>

        {SECTIONS.map(section => (
          <div key={section.label}>
            {/* Section header */}
            <button
              onClick={() => toggleSection(section.label)}
              style={{
                width: "100%", textAlign: "left", padding: "var(--s2) var(--s3)",
                background: "none", border: "none", cursor: "pointer", fontFamily: "var(--font)",
                display: "flex", justifyContent: "space-between", alignItems: "center",
                borderRadius: "var(--r1)", marginBottom: "var(--s1)"
              }}
              onMouseEnter={e => e.currentTarget.style.background = "var(--glass2)"}
              onMouseLeave={e => e.currentTarget.style.background = "none"}
            >
              <span style={{
                fontSize: "var(--xs)", fontWeight: 800, letterSpacing: ".08em",
                textTransform: "uppercase", color: "var(--a2)"
              }}>
                {section.label}
              </span>
              <span style={{ color: "var(--t3)", fontSize: 10 }}>
                {collapsed[section.label] ? "▶" : "▼"}
              </span>
            </button>

            {/* Problems */}
            {!collapsed[section.label] && section.problems.map((p, i) => {
              const globalIdx = ALL_PROBLEMS.findIndex(x => x.id === p.id);
              return (
                <button
                  key={p.id}
                  onClick={() => setActive(p.id)}
                  style={{
                    width: "100%", textAlign: "left",
                    padding: "var(--s2) var(--s3) var(--s2) var(--s5)",
                    borderRadius: "var(--r2)",
                    border: `1px solid ${active === p.id ? "var(--a)" : "transparent"}`,
                    background: active === p.id ? "var(--abg)" : "transparent",
                    cursor: "pointer", fontFamily: "var(--font)",
                    transition: "all var(--tr)", marginBottom: 2
                  }}
                  onMouseEnter={e => { if (active !== p.id) e.currentTarget.style.background = "var(--glass2)"; }}
                  onMouseLeave={e => { if (active !== p.id) e.currentTarget.style.background = "transparent"; }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "var(--s2)", marginBottom: 1 }}>
                    <span style={{
                      fontSize: "var(--xs)", color: "var(--t3)", fontFamily: "var(--mono)",
                      minWidth: 22, flexShrink: 0
                    }}>
                      {String(globalIdx + 1).padStart(2, "0")}
                    </span>
                    <span style={{
                      fontWeight: active === p.id ? 700 : 500,
                      color: active === p.id ? "var(--a2)" : "var(--t1)",
                      fontSize: "var(--sm)", lineHeight: 1.3
                    }}>
                      {p.label}
                    </span>
                  </div>
                  <div style={{ fontSize: "var(--xs)", color: "var(--t3)", paddingLeft: 30 }}>
                    {p.tag}
                  </div>
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Main */}
      <main style={{ flex: 1, padding: "var(--s8) var(--s6)", overflowY: "auto", minWidth: 0 }}>
        <Component />
      </main>
    </div>
  );
}
