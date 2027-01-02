// Info: Javascript SDK for NoPOS User Service.
"use-strict"

const enquiry = require("./lib/core_modules/enquiry")
const examManagement = require("./lib/core_modules/exam-management")

///////////////////////////// Module Exports START /////////////////////////////
module.exports = function (shared_libs, config) {
  // Run Loader
  let Lib = require("./lib/core/loader")(shared_libs, config)

  // Return Public Funtions of this module
  return EC_SDK(Lib)
} //////////////////////////// Module Exports END //////////////////////////////

///////////////////////////Public Functions START///////////////////////////////
const EC_SDK = function (lib) {
  return {
    Utils: lib.Utils,
    Customer: lib.Customer,
    Enquiry: lib.Enquiry,
    Feedback: lib.Feedback,
    TeacherComment: lib.TeacherComment,
    Authentication: lib.Authentication,
    MealCalendar: lib.MealCalendar,
    VirtualMeet: lib.VirtualMeet,
    Dropdown: lib.Dropdown,
    Attendance: lib.Attendance,
    Diary: lib.Diary,
    Insta: lib.Insta,
    Videos: lib.Videos,
    Payroll: lib.Payroll,
    Gallery: lib.Gallery,
    Homework: lib.Homework,
    Student: lib.Student,
    Elearning: lib.Elearning,
    Staff: lib.Staff,
    Event: lib.Event,
    Holiday: lib.Holiday,
    Configuration: lib.Configuration,
    Birthday: lib.Birthday,
    Daycare: lib.Daycare,
    Fee: lib.Fee,
    ProgressReport: lib.ProgressReport,
    OurProgram: lib.OurProgram,
    AboutusSection: lib.AboutusSection,
    Testimonial: lib.Testimonial,
    Seo: lib.Seo,
    SettingAccount: lib.SettingAccount,
    PageContent: lib.PageContent,
    SmsEmail: lib.SmsEmail,
    YearManagement: lib.YearManagement,
    TimeTable: lib.TimeTable,
    Public: lib.Public,
    TestReport: lib.TestReport,
    ProfileChangeRequest: lib.ProfileChangeRequest,
    Dashboard: lib.Dashboard,
    Offer: lib.Offer,
    WebsiteSetting: lib.WebsiteSetting,
    MobileSlider: lib.MobileSlider,
    Cctv: lib.Cctv,
    StudentTransfer: lib.StudentTransfer,
    Franchise: lib.Franchise,
    OnBoarding: lib.OnBoarding,
    VisitorRegister: lib.VisitorRegister,
    KitOrdering: lib.KitOrdering,
    Payment: lib.Payment,
    Curriculum: lib.Curriculum,
    CurriculumProvider: lib.CurriculumProvider,
    MeetingRoom: lib.MeetingRoom,
    TransferCertificate: lib.TransferCertificate,
    OurCenters: lib.OurCenters,
    Bustracking: lib.Bustracking,
    SchoolWebsite: lib.SchoolWebsite,
    Stats: lib.Stats,
    Superadmin: lib.Superadmin,
    WebsitePages: lib.WebsitePages,
    Certificate: lib.Certificate,
    Communication: lib.Communication,
    GuestFeePayment: lib.GuestFeePayment,
    Notification: lib.Notification,
    ActivityCenter: lib.ActivityCenter,
    SocialMedia: lib.SocialMedia,
    ExamManagement: lib.ExamManagement,
    GatePass: lib.GatePass,
    Billing: lib.Billing,
    Broadcast: lib.Broadcast,
    ReportCenter: lib.ReportCenter,
    Library: lib.Library,
    UserActivity: lib.UserActivity,
    FeeApproval: lib.FeeApproval,
    AttendanceLeaveApproval: lib.AttendanceLeaveApproval,
    PayrollSalary: lib.PayrollSalary,
    DynamicDesign: lib.DynamicDesign,
    ZohoDesk: lib.ZohoDesk,
    HouseManagement: lib.HouseManagement,
    SupportDesk: lib.SupportDesk,
    HostelManagement: lib.HostelManagement,
    FormBuilder: lib.FormBuilder,
    ExpenseManager: lib.ExpenseManager,
    AiText: lib.AiText,
    BranchPerformance: lib.BranchPerformance,
    StaffEvaluation: lib.StaffEvaluation
  }
}
///////////////////////////Public Functions ENDS////////////////////////////////
