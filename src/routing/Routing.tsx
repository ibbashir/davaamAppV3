import type { ReactNode } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from '@/layouts/layout'
import PrivateRouting from './PrivateRouting'
import Tracker from '@/screens/tracker/Tracker'
import SuperAdminCardUsers from '@/screens/superAdmin/cardUsers/CardUsers'
import { useAuth } from '@/contexts/AuthContext'

import Login from '@/screens/login/Login'
import ForgetPassword from '@/screens/forgetPassword/ForgetPassword'
import CompanyInfo from '@/screens/company-info/Company-info'
import PrivacyPolicy from '@/screens/privacypolicy/PrivacyPolicy'

//superAdmin Screens
import Dashboard from '@/screens/superAdmin/dashboard/Dashboard'
import { PointShare } from '@/screens/superAdmin/pointsshare/PointShare'
import Roles from '@/screens/superAdmin/roles/Roles'
import Machines from '@/screens/superAdmin/machines/Machines'
import Locations from '@/screens/superAdmin/locations/Locations'
import { Topup } from '@/screens/superAdmin/topup/Topup'
import Notifications from '@/screens/superAdmin/notification/Notifications'
import Feedback from '@/screens/superAdmin/feedback/Feedback'
import Corporate from '@/screens/superAdmin/corporate/Corporate'
import SuperAdminMachineVisit from '@/screens/superAdmin/machines/MachineVisit'
import SuperAdminCashCollectionPage from '@/screens/superAdmin/cashCollections/cashCollection'
import SuperAdminAddEmployees from '@/Corporate/superadmin/addEmployees/AddEmployees'
import SuperAdminBulkDelete from '@/Corporate/superadmin/deleteEmployees/BulkDelete'
import SuperAdminMachineMap from '@/screens/superAdmin/MachinesMap/MachineMap'
import SuperAdminRiderLocation from '@/screens/superAdmin/RiderLocation/SuperAdminRiderLocation'
import KnowledgeBase from '@/screens/superAdmin/knowledgeBase/KnowledgeBase'
import CorporateTopup from '@/screens/superAdmin/corporateTopup'
import {SuperAdminUserAnalysis} from '@/screens/superAdmin/usersAnalysis/UserAnalysis'
import SurveyForm from '@/screens/superAdmin/SurveyForm/SurveyForm'
import SuperAdminAskChatbot from '@/screens/superAdmin/AskChatbot/askChatbot'
import SuperAdminTeamMembers from '@/screens/superAdmin/TeamMembers/teamMembers'
import SuperAdminOutreach from '@/screens/superAdmin/Outreach/outreach'
import AdminOutreach from '@/screens/admin/Outreach/outreach'
import CorporateOutreach from '@/screens/corporate/Outreach/outreach'
import CorporateComplaint from '@/screens/corporate/complaint/complaint'

//admin screens
import AdminDashboard from '@/screens/admin/dashboard/Dashboard'
import { AdminPointShare } from '@/screens/admin/pointsshare/PointShare'
import AdminMachines from '@/screens/admin/machines/Machines'
import AdminLocations from '@/screens/admin/locations/Locations'
import { AdminTopup } from '@/screens/admin/topup/Topup'
import AdminNotifications from '@/screens/admin/notification/Notifications'
import AdminFeedback from '@/screens/admin/feedback/Feedback'
import AdminMachineVisit from '@/screens/admin/machines/MachineVisit'
import AdminCashCollectionPage from '@/screens/admin/cashCollections/cashCollection'
import AdminMachineMap from '@/screens/admin/MachinesMap/MachineMap'
import AdminCorporateTopup from '@/screens/admin/corporateTopup'

//ops screens
import OpsDashboard from '@/screens/ops/dashboard/Dashboard'
import { OpsPointShare } from '@/screens/ops/pointsshare/PointShare'
import OpsMachines from '@/screens/ops/machines/Machines'
import OpsLocations from '@/screens/ops/locations/Locations'
import { OpsTopup } from '@/screens/ops/topup/Topup'
import OpsFeedback from '@/screens/ops/feedback/Feedback'
import OpsMachineVisit from '@/screens/ops/machines/MachineVisit'
import OpsCashCollectionPage from '@/screens/ops/cashCollections/cashCollection'
import OpsMachineMap from '@/screens/ops/MachinesMap/MachineMap'

// FulFillMENT Screens
import FulfillDashboard from "@/screens/fulfillment/dashboard/Dashboard";
import FulfillMachines from "@/screens/fulfillment/machines/Machines";
import FulfillLocations from "@/screens/fulfillment/locations/Locations";
import FulfillMachineVisit from '../screens/fulfillment/machines/MachineVisit'
import FulfillMachineMap from '@/screens/fulfillment/MachinesMap/MachineMap'
import CashCollectionPage from '@/screens/fulfillment/cashCollections/cashCollection'
import { FulfillmentTopup } from '@/screens/fulfillment/topup/Topup'
import AddMaintenanceSchedule from '@/screens/fulfillment/maintaince/AddMaintainceSchedule'
import AdminMaintenanceRequests from '@/screens/fulfillment/maintaince/getMaintainceRequests'

// Finance Screens
import FinanceDashboard from "@/screens/finance/dashboard/Dashboard"
import FinanceMachines from "@/screens/finance/machines/Machines";
import FinanceMachineVisit from "@/screens/finance/machines/MachineVisit"
import UserWalletActivity from '@/screens/finance/UserWalletActivity/UserWalletActivity'
import FinanceCashCollectionPage from '@/screens/finance/cashCollections/cashCollection'
import FinanceMachineMap from '@/screens/finance/MachinesMap/MachineMap'
import FinanceReport from '@/screens/finance/Reports/Reports'
import FinanceMachineStocks from '@/screens/finance/stocks/MachineStocks'
import FinanceLocations from '@/screens/finance/locations/Locations'
import { FinanceTopup } from '@/screens/finance/topup/Topup'

// HR Management (HCM / HRM) screens
import HrDashboard from '@/screens/hr/dashboard/Dashboard'
import HrEmployees from '@/screens/hr/employees/Employees'
import HrAttendance from '@/screens/hr/attendance/Attendance'
import HrMonthlySheet from '@/screens/hr/attendance/MonthlySheet'
import HrEmployeeAttendance from '@/screens/hr/attendance/EmployeeAttendance'
import HrCheckoutRequests from '@/screens/hr/attendance/CheckoutRequests'
import HrMissedPunchRequests from '@/screens/hr/attendance/MissedPunchRequests'
import SuperAdminAttendanceApprovals from '@/screens/superAdmin/attendanceApprovals/AttendanceApprovals'
import HrLeave from '@/screens/hr/leave/Leave'
import HrHolidays from '@/screens/hr/holidays/Holidays'
import HrRecruitment from '@/screens/hr/recruitment/Recruitment'
import HrOnboarding from '@/screens/hr/onboarding/Onboarding'
import HrLetters from '@/screens/hr/letters/Letters'
import HrReports from '@/screens/hr/reports/Reports'
import HrAssets from '@/screens/hr/assets/Assets'
import HrPieceWork from '@/screens/hr/piecework/PieceWork'
import HrAnalytics from '@/screens/hr/analytics/Analytics'
import HrOrgSetup from '@/screens/hr/orgSetup/OrgSetup'

// Self service (ESS + MSS) — shared by every internal role
import EssHub from '@/screens/ess/EssHub'
import EssInstructions from '@/screens/ess/Instructions'
import EssAttendance from '@/screens/ess/MyAttendance'
import EssLeave from '@/screens/ess/MyLeave'
import EssRequests from '@/screens/ess/MyRequests'
import EssProfile from '@/screens/ess/MyProfile'
import MssTeam from '@/screens/ess/MyTeam'

//corporate (company) screens
import CorporateDashboard from '@/screens/corporate/dashboard/Dashboard'
import CorporateMachines from '@/screens/corporate/machines/Machines'
import CorporateMachineVisit from '@/screens/corporate/machines/MachineVisit'
import CorporateMachineStats from '@/screens/corporate/MachineStats/machine_stats'
import Reports from '@/screens/corporate/reports/reports'
import PayrollReport from '@/screens/corporate/payrollReport/payrollReport'

//404 not found
import NotFound from '@/screens/NotFound/NotFound'

import {
  ADD_EMPLOYEES,
  ADMIN_CASH_COLLECTION,
  ADMIN_CORPORATE_TOPUP,
  ADMIN_DASHBOARD,
  ADMIN_FEEDBACK,
  ADMIN_LOCATIONS,
  ADMIN_MACHINE_MAP,
  ADMIN_MACHINE_VISIT,
  ADMIN_MACHINES,
  ADMIN_NOTIFICATIONS,
  ADMIN_POINTS,
  ADMIN_TOPUP,
  CASH_COLLECTIONS,
  COMPANY_INFO,
  COMPANY_MACHINE_VISIT,
  COMPANY_SALES_REPORT,
  CORPORATE_CASH_COLLECTION,
  DELETE_EMPLOYEES,
  FINANCE_CASH_COLLECTIONS,
  FINANCE_DASHBOARD,
  FINANCE_MACHINE_MAP,
  FINANCE_MACHINE_STOCKS,
  FINANCE_MACHINE_VISIT,
  FINANCE_MACHINES,
  FINANCE_REPORT,
  FINANCE_TOPUP,
  FORGET_PASSWORD,
  FULFill_DASHBOARD,
  FULFill_LOCATIONS,
  FULFill_MACHINE_MAP,
  FULFill_MACHINE_VISIT,
  FULFill_MACHINES,
  FULFill_TOPUP,
  FULLFiLL_MAINTAINCE,
  LOGIN,
  MACHINE_DASHBOARD,
  MACHINE_MACHINES,
  MAINTAINCE_REQUESTS,
  OPS_DASHBOARD,
  OPS_FEEDBACK,
  OPS_LOCATIONS,
  OPS_MACHINE_MAP,
  OPS_MACHINE_VISIT,
  OPS_MACHINES,
  OPS_POINTS,
  OPS_TOPUP,
  PRIVACY_POLICY,
  REPORT,
  RESET_PASSWORD,
  SUPERADMIN_ADD_EMPLOYEES,
  SUPERADMIN_CASH_COLLECTION,
  SUPERADMIN_CORPORATE,
  SUPERADMIN_CORPORATE_TOPUP,
  SUPERADMIN_DASHBOARD,
  SUPERADMIN_DELETE_EMPLOYEES,
  SUPERADMIN_FEEDBACK,
  SUPERADMIN_LOCATIONS,
  SUPERADMIN_MACHINE_MAP,
  SUPERADMIN_MACHINE_VISIT,
  SUPERADMIN_MACHINES,
  SUPERADMIN_NOTIFICATIONS,
  SUPERADMIN_POINTS,
  SUPERADMIN_RIDER_LOCATION,
  SUPERADMIN_KNOWLEDGE_BASE,
  SUPERADMIN_ROLES,
  SUPERADMIN_TOPUP,
  USERS,
  FINANCE_LOCATIONS,
  OPS_CASH_COLLECTION,
  FINANCE_USER_WALLET_ACTIVITY,
  SUPERADMIN_USER_ANALYSIS,
  ADMIN_RIDER_LOCATION,
  OPS_RIDER_LOCATION,
  Fulfill_RIDER_LOCATION,
  SUPERADMIN_SURVEY_FORM,
  SUPERADMIN_ALERT_MACHINE_DETAIL,
  ADMIN_BUTTERFLY_PRODUCTS,
  ADMIN_ALERT_SYSTEM,
  ADMIN_ALERT_MACHINE_DETAIL,
  OPS_ALERT_SYSTEM,
  OPS_ALERT_MACHINE_DETAIL,
  SUPERADMIN_ALERT_SYSTEM,
  SUPERADMIN_LEAD_RADAR,
  SUPERADMIN_ASK_CHATBOT,
  SUPERADMIN_OUTREACH,
  SUPERADMIN_CARD_USERS,
  HR_DASHBOARD,
  HR_EMPLOYEES,
  HR_ATTENDANCE,
  TRACKER,
  HR_MONTHLY_SHEET,
  HR_EMPLOYEE_ATTENDANCE,
  HR_CHECKOUT_REQUESTS,
  HR_MISSED_PUNCH_REQUESTS,
  SUPERADMIN_ATTENDANCE_APPROVALS,
  HR_LEAVE,
  HR_HOLIDAYS,
  HR_RECRUITMENT,
  HR_ONBOARDING,
  HR_LETTERS,
  HR_REPORTS,
  HR_ASSETS,
  HR_PIECE_WORK,
  HR_ANALYTICS,
  HR_ORG_SETUP,
  ESS_HUB,
  ESS_INSTRUCTIONS,
  ESS_ATTENDANCE,
  ESS_LEAVE,
  ESS_REQUESTS,
  ESS_PROFILE,
  MSS_TEAM,
  OTHERS_DASHBOARD,
  SUPERADMIN_TEAM_MEMBERS,
  ADMIN_USER_ANALYSIS,
  COMPANY_USER_ANALYSIS,
  ADMIN_OUTREACH,
  COMPANY_OUTREACH,
  COMPANY_COMPLAINT,
  COMPANY_PAYROLL_REPORT,
} from '@/constants/Constant'

import ResetPassword from '@/screens/forgetPassword/ResetPassword'
import AllUsers from '@/Corporate/Mobilink/allUsers/allUsers'
import AddEmployees from '@/Corporate/Mobilink/addEmployees/AddEmployees'
import BulkDelete from '@/Corporate/Mobilink/deleteEmployees/BulkDelete'
import AdminRiderLocation from '@/screens/admin/RiderLocation/AdminRiderLocation'
import ButterflyProducts from '@/screens/admin/butterflyProducts/butterflyProducts'
import OpsRiderLocation from '@/screens/ops/RiderLocation/OpsRiderLocation'
import FulfillmentRiderLocation from '@/screens/fulfillment/RiderLocation/FulfilmentRiderLocation'
import { AlertSystem } from '@/screens/superAdmin/AlertSystem/AlertSystem'
import LeadRadar from '@/screens/superAdmin/LeadRadar/LeadRadar'
import { MachineAlertDetail } from '@/screens/superAdmin/AlertSystem/MachineAlertDetail'
import { AdminUserAnalysis } from '@/screens/admin/usersAnalysis/UserAnalysis'
import { CompanyUserAnalysis } from '@/screens/corporate/usersAnalysis/UserAnalysis'
import CorporateCashCollectionPage from '@/screens/corporate/cashCollections/cashCollection'

/** Gates a company route to Mobilink-branded accounts only; other companies are bounced to their dashboard. */
const MobilinkOnly = ({ children }: { children: ReactNode }) => {
  const { state } = useAuth()
  if (state.user?.first_name !== "Mobilink") {
    return <Navigate to={MACHINE_DASHBOARD} replace />
  }
  return <>{children}</>
}

const DiamondFabricsOnly=({children}:{children:ReactNode})=>{
  const {state}=useAuth();
  if (state.user?.first_name !== "Diamond"){
    return <Navigate to={MACHINE_DASHBOARD} replace />
  }
  return <>{children}</>
}
const ButterflyOnly = ({ children }: { children: ReactNode }) => {
  const { state } = useAuth()
  if (state.user?.first_name !== "Butterfly") {
    return <Navigate to={MACHINE_DASHBOARD} replace />
  }
  return <>{children}</>
}

const Routing = () => {
  return (
    <Routes>
      {/* Public routes */}
      <Route path='/' element={<Navigate to={LOGIN} replace />} />
      <Route path={LOGIN} element={<Login />} />
      <Route path={FORGET_PASSWORD} element={<ForgetPassword />} />
      <Route path={RESET_PASSWORD} element={<ResetPassword />} />
      <Route path={COMPANY_INFO} element={<CompanyInfo />} />
      <Route path={PRIVACY_POLICY} element={<PrivacyPolicy />} />

      {/* Protected routes wrapped with Layout */}
      <Route element={<PrivateRouting allowedRoles={["superadmin"]} />}>
        <Route element={<Layout />}>
          <Route path={SUPERADMIN_DASHBOARD} element={<Dashboard />} />
          <Route path={SUPERADMIN_ATTENDANCE_APPROVALS} element={<SuperAdminAttendanceApprovals />} />
          <Route path={SUPERADMIN_MACHINES} element={<Machines />} />
          <Route path={SUPERADMIN_ROLES} element={<Roles />} />
          <Route path={SUPERADMIN_POINTS} element={<PointShare />} />
          <Route path={SUPERADMIN_LOCATIONS} element={<Locations />} />
          <Route path={SUPERADMIN_TOPUP} element={<Topup />} />
          {/* <Route path={SUPERADMIN_USERS} element={<UsersManagement />} /> */}
          <Route path={SUPERADMIN_NOTIFICATIONS} element={<Notifications />} />
          <Route path={SUPERADMIN_FEEDBACK} element={<Feedback />} />
          <Route path={SUPERADMIN_CORPORATE} element={<Corporate />} />
          <Route path={SUPERADMIN_MACHINE_VISIT} element={<SuperAdminMachineVisit />} />
          <Route path={SUPERADMIN_CORPORATE_TOPUP} element={<CorporateTopup />} />
          <Route path={SUPERADMIN_MACHINE_MAP} element={<SuperAdminMachineMap />} />
          <Route path={SUPERADMIN_RIDER_LOCATION} element={<SuperAdminRiderLocation />}/>
          {/* this one */}
          <Route path={SUPERADMIN_CASH_COLLECTION} element={<SuperAdminCashCollectionPage />} />
          <Route path={SUPERADMIN_ADD_EMPLOYEES} element={<SuperAdminAddEmployees />} />
          <Route path={SUPERADMIN_DELETE_EMPLOYEES} element={<SuperAdminBulkDelete />} />
          <Route path={SUPERADMIN_KNOWLEDGE_BASE} element={<KnowledgeBase />} />
          <Route path={SUPERADMIN_USER_ANALYSIS} element={<SuperAdminUserAnalysis />} />
          <Route path={SUPERADMIN_SURVEY_FORM} element={<SurveyForm />} />
          <Route path={SUPERADMIN_ALERT_SYSTEM} element={<AlertSystem />} />
          <Route path={SUPERADMIN_LEAD_RADAR} element={<LeadRadar />} />
          <Route path={SUPERADMIN_ALERT_MACHINE_DETAIL} element={<MachineAlertDetail />} />
          <Route path={SUPERADMIN_ASK_CHATBOT} element={<SuperAdminAskChatbot />} />
          <Route path={SUPERADMIN_CARD_USERS} element={<SuperAdminCardUsers />} />
          <Route path={SUPERADMIN_TEAM_MEMBERS} element={<SuperAdminTeamMembers />} />
          <Route path={SUPERADMIN_OUTREACH} element={<SuperAdminOutreach />} />
        </Route>
      </Route>

      <Route element={<PrivateRouting allowedRoles={["admin"]} />}>
        <Route element={<Layout />}>
          <Route path={ADMIN_DASHBOARD} element={<AdminDashboard />} />
          <Route path={ADMIN_MACHINES} element={<AdminMachines />} />
          <Route path={ADMIN_POINTS} element={<AdminPointShare />} />
          <Route path={ADMIN_LOCATIONS} element={<AdminLocations />} />
          <Route path={ADMIN_TOPUP} element={<AdminTopup />} />
          {/* <Route path={ADMIN_USERS} element={<AdminUsersManagement />} /> */}
          <Route path={ADMIN_NOTIFICATIONS} element={<AdminNotifications />} />
          <Route path={ADMIN_FEEDBACK} element={<AdminFeedback />} />
          {/* <Route path={ADMIN_CORPORATE} element={<AdminCorporate />} /> */}
          <Route path={ADMIN_MACHINE_VISIT} element={<AdminMachineVisit />} />
          <Route path={ADMIN_CORPORATE_TOPUP} element={<AdminCorporateTopup />} />
          <Route path={ADMIN_MACHINE_MAP} element={<AdminMachineMap />} />
          <Route path={ADMIN_CASH_COLLECTION} element={<AdminCashCollectionPage />} />
          <Route path={ADMIN_RIDER_LOCATION} element={<AdminRiderLocation />}/> 
          <Route path={ADMIN_BUTTERFLY_PRODUCTS} element={<ButterflyProducts />}/>
          <Route path={ADMIN_ALERT_SYSTEM} element={<AlertSystem />} />
          <Route path={ADMIN_ALERT_MACHINE_DETAIL} element={<MachineAlertDetail />} />
          <Route path={ADMIN_USER_ANALYSIS} element={<AdminUserAnalysis />} />
          <Route path={ADMIN_OUTREACH} element={<AdminOutreach />} />
        </Route>
      </Route>

      <Route element={<PrivateRouting allowedRoles={["ops"]} />}>
        <Route element={<Layout />}>
          <Route path={OPS_DASHBOARD} element={<OpsDashboard />} />
          <Route path={OPS_MACHINES} element={<OpsMachines />} />
          <Route path={OPS_POINTS} element={<OpsPointShare />} />
          <Route path={OPS_LOCATIONS} element={<OpsLocations />} />
          <Route path={OPS_TOPUP} element={<OpsTopup />} />
          {/* <Route path={OPS_USERS} element={<OpsUsersManagement />} /> */}
          <Route path={OPS_FEEDBACK} element={<OpsFeedback />} />
          {/* <Route path={OPS_CORPORATE} element={<OpsCorporate />} /> */}
          <Route path={OPS_MACHINE_VISIT} element={<OpsMachineVisit />} />
          <Route path={OPS_MACHINE_MAP} element={<OpsMachineMap />} />
          <Route path={OPS_CASH_COLLECTION} element={<OpsCashCollectionPage />} />
          <Route path={OPS_RIDER_LOCATION} element={<OpsRiderLocation />}/>
          <Route path={OPS_ALERT_SYSTEM} element={<AlertSystem />} />
          <Route path={OPS_ALERT_MACHINE_DETAIL} element={<MachineAlertDetail />} />
        </Route>
      </Route>

      <Route element={<PrivateRouting allowedRoles={["fulfill"]} />}>
        <Route element={<Layout />}>
          <Route path={FULFill_DASHBOARD} element={< FulfillDashboard />} />
          <Route path={FULFill_MACHINES} element={<FulfillMachines />} />
          <Route path={FULFill_LOCATIONS} element={<FulfillLocations />} />
          <Route path={FULFill_TOPUP} element={<FulfillmentTopup />} />
          <Route path={FULFill_MACHINE_VISIT} element={<FulfillMachineVisit />} />
          <Route path={CASH_COLLECTIONS} element={<CashCollectionPage />} />
          <Route path={FULFill_MACHINE_MAP} element={<FulfillMachineMap />} />
          <Route path={Fulfill_RIDER_LOCATION} element={<FulfillmentRiderLocation />}/>
        </Route>
      </Route>

      {/*
        Maintenance screens are also on the superadmin sidebar ("Fulfillment"
        group), so they carry both roles rather than living in the
        fulfill-only block above.
      */}
      <Route element={<PrivateRouting allowedRoles={["fulfill", "superadmin"]} />}>
        <Route element={<Layout />}>
          <Route path={FULLFiLL_MAINTAINCE} element={<AddMaintenanceSchedule />} />
          <Route path={MAINTAINCE_REQUESTS} element={<AdminMaintenanceRequests />} />
        </Route>
      </Route>

      <Route element={<PrivateRouting allowedRoles={["finance"]} />}>
        <Route element={<Layout />}>
          <Route path={FINANCE_DASHBOARD} element={< FinanceDashboard />} />
          <Route path={FINANCE_MACHINES} element={<FinanceMachines />} />
          <Route path={FINANCE_LOCATIONS} element={<FinanceLocations />} />
          <Route path={FINANCE_TOPUP} element={<FinanceTopup />} />
          <Route path={FINANCE_MACHINE_VISIT} element={<FinanceMachineVisit />} />
          <Route path={FINANCE_CASH_COLLECTIONS} element={<FinanceCashCollectionPage />} />
          <Route path={FINANCE_MACHINE_MAP} element={<FinanceMachineMap />} />
        </Route>
      </Route>

      {/*
        These three finance report screens are also on the superadmin sidebar
        ("Finance" group), so they carry both roles rather than living in the
        finance-only block above.
      */}
      <Route element={<PrivateRouting allowedRoles={["finance", "superadmin"]} />}>
        <Route element={<Layout />}>
          <Route path={FINANCE_USER_WALLET_ACTIVITY} element={<UserWalletActivity />} />
          <Route path={FINANCE_REPORT} element={<FinanceReport />} />
          <Route path={FINANCE_MACHINE_STOCKS} element={<FinanceMachineStocks />} />
        </Route>
      </Route>

      {/*
        Attendance is the one HR module superadmin also reaches, so it sits in
        its own guard rather than inside the HR block below. Declaring the path
        once keeps the two roles from racing to match it — the screen itself
        decides what each role sees, and superadmin gets the Daily Roster only.
      */}
      <Route element={<PrivateRouting allowedRoles={["hr", "superadmin"]} />}>
        <Route element={<Layout />}>
          <Route path={HR_ATTENDANCE} element={<HrAttendance />} />
          <Route path={HR_MONTHLY_SHEET} element={<HrMonthlySheet />} />
          <Route path={HR_EMPLOYEE_ATTENDANCE} element={<HrEmployeeAttendance />} />
        </Route>
      </Route>

      {/* HR Management (HCM / HRM) — the 20 modules */}
      <Route element={<PrivateRouting allowedRoles={["hr"]} />}>
        <Route element={<Layout />}>
          <Route path={HR_DASHBOARD} element={<HrDashboard />} />
          <Route path={HR_EMPLOYEES} element={<HrEmployees />} />
          <Route path={HR_CHECKOUT_REQUESTS} element={<HrCheckoutRequests />} />
          <Route path={HR_MISSED_PUNCH_REQUESTS} element={<HrMissedPunchRequests />} />
          <Route path={HR_LEAVE} element={<HrLeave />} />
          <Route path={HR_HOLIDAYS} element={<HrHolidays />} />
          <Route path={HR_RECRUITMENT} element={<HrRecruitment />} />
          <Route path={HR_ONBOARDING} element={<HrOnboarding />} />
          <Route path={HR_LETTERS} element={<HrLetters />} />
          <Route path={HR_REPORTS} element={<HrReports />} />
          <Route path={HR_ASSETS} element={<HrAssets />} />
          <Route path={HR_PIECE_WORK} element={<HrPieceWork />} />
          <Route path={HR_ANALYTICS} element={<HrAnalytics />} />
          <Route path={HR_ORG_SETUP} element={<HrOrgSetup />} />
        </Route>
      </Route>

      {/*
        Self Service (ESS + MSS) — open to every internal role, not just HR.
        This is what lets ops, finance, admin and fulfillment staff mark their
        own attendance and apply for leave. The backend scopes each request to
        the caller's own employee record, so the shared route list is safe.
      */}
      <Route
        element={
          <PrivateRouting
            allowedRoles={["superadmin", "admin", "ops", "fulfill", "finance", "hr", "others"]}
          />
        }
      >
        {/* "others" is the employee role — self-service is all it has, so its
            dashboard is the self-service hub. */}
        <Route path={OTHERS_DASHBOARD} element={<Navigate to={ESS_HUB} replace />} />
        <Route element={<Layout />}>
          <Route path={ESS_HUB} element={<EssHub />} />
          <Route path={ESS_INSTRUCTIONS} element={<EssInstructions />} />
          <Route path={ESS_ATTENDANCE} element={<EssAttendance />} />
          <Route path={ESS_LEAVE} element={<EssLeave />} />
          <Route path={ESS_REQUESTS} element={<EssRequests />} />
          <Route path={ESS_PROFILE} element={<EssProfile />} />
          <Route path={MSS_TEAM} element={<MssTeam />} />
        </Route>
      </Route>

      {/*
        Internal issue tracker. One path shared by the three roles that run
        delivery work, matching the `operations` guard on the backend
        (role_code 0, 1, 2) so the UI and the API agree on who may see it.
      */}
      <Route element={<PrivateRouting allowedRoles={["superadmin", "admin", "ops"]} />}>
        <Route element={<Layout />}>
          <Route path={TRACKER} element={<Tracker />} />
        </Route>
      </Route>

      {/* ✅ Updated company (corporate) routes to /company/... */}
      <Route element={<PrivateRouting allowedRoles={["company"]} />}>
        <Route element={<Layout />}>
          <Route path={MACHINE_DASHBOARD} element={<CorporateDashboard />} />
          <Route path={MACHINE_MACHINES} element={<CorporateMachines />} />
          <Route path={COMPANY_MACHINE_VISIT} element={<CorporateMachineVisit />} />
          <Route path={COMPANY_SALES_REPORT} element={<CorporateMachineStats />} />
          <Route path={REPORT} element={<Reports />} />
          <Route path={COMPANY_PAYROLL_REPORT} element={<DiamondFabricsOnly><PayrollReport /></DiamondFabricsOnly>} />
          <Route path={USERS} element={<AllUsers />} />
          <Route path={ADD_EMPLOYEES} element={<MobilinkOnly><AddEmployees /></MobilinkOnly>} />
          <Route path={DELETE_EMPLOYEES} element={<MobilinkOnly><BulkDelete /></MobilinkOnly>} />
          <Route path={CORPORATE_CASH_COLLECTION} element={<ButterflyOnly><CorporateCashCollectionPage /></ButterflyOnly>} />
          <Route path={COMPANY_USER_ANALYSIS} element={<ButterflyOnly><CompanyUserAnalysis /></ButterflyOnly>} />
          <Route path={COMPANY_OUTREACH} element={<ButterflyOnly><CorporateOutreach /></ButterflyOnly>} />
          <Route path={COMPANY_COMPLAINT} element={<CorporateComplaint />} />
        </Route>
      </Route>

      <Route path='*' element={<NotFound />} />
    </Routes>
  )
}

export default Routing
