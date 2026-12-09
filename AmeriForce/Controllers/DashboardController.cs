using AmeriForce.Data;
using AmeriForce.Helpers;
using AmeriForce.Models.Clients.Reports;
using AmeriForce.Models.Email;
using AmeriForce.Models.Home;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using System;
using System.Collections.Generic;
using System.Linq;

namespace AmeriForce.Controllers
{
    public class DashboardController : Controller
    {
        private readonly ApplicationDbContext _context;
        private readonly ILogger<HomeController> _logger;
        private readonly EmailConfigurationViewModel _emailConfig = new EmailConfigurationViewModel();
        private readonly IHttpContextAccessor _httpContextAccessor;
        private readonly IWebHostEnvironment _webHostEnvironment;
        private UserHelper _userHelper;
        private UploadHelper _uploadHelper;
        private ContactHelper _contactHelper;
        private ClientHelper _clientHelper;
        private CompanyHelper _companyHelper;

        public DashboardController(ILogger<HomeController> logger, IConfiguration configuration, ApplicationDbContext context, IHttpContextAccessor httpContextAccessor, IWebHostEnvironment webHostEnvironment)
        {
            _logger = logger;
            _context = context;
            _httpContextAccessor = httpContextAccessor;
            _webHostEnvironment = webHostEnvironment;
            _userHelper = new UserHelper(_context);
            _uploadHelper = new UploadHelper(_context, _webHostEnvironment);
            _contactHelper = new ContactHelper(_context);
            _clientHelper = new ClientHelper(_context);
            _companyHelper = new CompanyHelper(_context);
            configuration.GetSection("EmailConfiguration").Bind(_emailConfig);
        }
        public IActionResult Index()
        {
            return View();
        }


        #region BDO Dashboard

        public IActionResult BDODashboard()
        {
            ViewBag.UserName = _userHelper.GetNameFromUserName(User.Identity.Name);
            return View();
        }


        [HttpPost]
        public JsonResult GetMyTermSheetsPending()
        {
            //var clients = from cl in _context.Clients
            //              join com in _context.Companies on cl.CompanyId equals com.ID
            //              where cl.StageName == "20 - Pending TS, Dep, or Exp Docs"
            //              select new { cl, com };


            var termSheetInfos = new List<GetChartInfoViewModel>();
            var ownerIdFromUserName = _userHelper.GetIDFromName(User.Identity.Name);
            try
            {
                DateTime firstDayOfCurrentYear = new DateTime(DateTime.Now.Year, 1, 1);
                //var currentClientTermsheetsData = _context.Clients
                //                                    .Where(c => c.StageName.ToUpper() == "20 - Pending TS, Dep, or Exp Docs")
                //                                    .GroupBy(c => c.OwnerId)
                //                                    .OrderByDescending(c => c.Sum(x => x.Amount))
                //                                    .Select(c => new { c.Key, Count = c.Count(), Amounts = c.Sum(x => x.Amount) })
                //                                    .ToList();
                var currentClientTermsheetsData = _context.Clients
                                                    .Where(c => c.StageName.ToUpper() == "20 - Pending TS, Dep, or Exp Docs" && c.OwnerId == ownerIdFromUserName)
                                                    .OrderByDescending(c => c.Amount)
                                                    .Select(c => new { c.Name, Amounts = c.Amount })
                                                    .ToList();
                //.Select(c => new { c.Key, Count = c.Count(), Amounts = c. });
                if (currentClientTermsheetsData.Count > 0)
                {
                    foreach (var currentClientTermsheetData in currentClientTermsheetsData)
                    {
                        termSheetInfos.Add(new GetChartInfoViewModel
                        {
                            bdo = $"{currentClientTermsheetData.Name}",
                            valueCount = Convert.ToInt32(currentClientTermsheetData.Amounts)
                        });
                    }
                }
                else
                {
                    termSheetInfos.Add(new GetChartInfoViewModel
                    {
                        bdo = $"No Term Sheets Available",
                        valueCount = Convert.ToInt32(0)
                    });
                }
            }
            catch (Exception ex)
            {

            }

            return Json(termSheetInfos.OrderBy(u => u.valueCount));
        }





        [HttpPost]
        public JsonResult GetContactsByRelationshipStatus()
        {
            //var clients = from cl in _context.Clients
            //              join com in _context.Companies on cl.CompanyId equals com.ID
            //              where cl.StageName == "20 - Pending TS, Dep, or Exp Docs"
            //              select new { cl, com };


            var contactsByRelationshipStatusInfos = new List<GetChartInfoViewModel>();
            var ownerIdFromUserName = _userHelper.GetIDFromName(User.Identity.Name);
            try
            {
                //DateTime firstDayOfCurrentYear = new DateTime(DateTime.Now.Year, 1, 1);
                var currentContacts = _context.Contacts
                                                    .Where(c => c.OwnerId == ownerIdFromUserName)
                                                    .GroupBy(c => c.Relationship_Status)
                                                    .Select(c => new { c.Key, Count = c.Count() })
                                                    .ToList();

                //.Select(c => new { c.Key, Count = c.Count(), Amounts = c. });
                if (currentContacts.Count > 0)
                {
                    foreach (var currentContact in currentContacts)
                    {
                        contactsByRelationshipStatusInfos.Add(new GetChartInfoViewModel
                        {
                            bdo = $"{currentContact.Key}",
                            valueCount = Convert.ToInt32(currentContact.Count)
                        });
                    }
                }
                else
                {
                    contactsByRelationshipStatusInfos.Add(new GetChartInfoViewModel
                    {
                        bdo = $"No Contacts Available",
                        valueCount = Convert.ToInt32(0)
                    });
                }
            }
            catch (Exception ex)
            {

            }

            return Json(contactsByRelationshipStatusInfos.OrderBy(u => u.valueCount));
        }








        [HttpPost]
        public JsonResult GetContactsNeedingUpdate()
        {
            //var clients = from cl in _context.Clients
            //              join com in _context.Companies on cl.CompanyId equals com.ID
            //              where cl.StageName == "20 - Pending TS, Dep, or Exp Docs"
            //              select new { cl, com };


            var contactsNeedingUpdateInfos = new List<GetChartInfoUpdateNeededViewModel>();
            var ownerIdFromUserName = _userHelper.GetIDFromName(User.Identity.Name);
            try
            {
                //DateTime firstDayOfCurrentYear = new DateTime(DateTime.Now.Year, 1, 1);
                var currentContactsNeedingUpdate = _context.Contacts
                                                    .Where(c => c.OwnerId == ownerIdFromUserName && c.Update_Needed != "")
                                                    //.GroupBy(c => c.Relationship_Status)
                                                    .Select(c => new { c.FirstName, c.LastName, c.Update_Needed })
                                                    .ToList();

                //.Select(c => new { c.Key, Count = c.Count(), Amounts = c. });
                if (currentContactsNeedingUpdate.Count > 0)
                {
                    foreach (var currentContactNeedingUpdate in currentContactsNeedingUpdate)
                    {
                        contactsNeedingUpdateInfos.Add(new GetChartInfoUpdateNeededViewModel
                        {
                            label = $"{currentContactNeedingUpdate.FirstName} {currentContactNeedingUpdate.LastName}",
                            value = currentContactNeedingUpdate.Update_Needed
                        });
                    }
                }
                else
                {
                    contactsNeedingUpdateInfos.Add(new GetChartInfoUpdateNeededViewModel
                    {
                        label = $"No Updates Needed",
                        value = "-"
                    });
                }
            }
            catch (Exception ex)
            {

            }

            return Json(contactsNeedingUpdateInfos.OrderByDescending(u => u.label));
        }








        [HttpPost]
        public JsonResult PiplelineMyClientsInUnderwriting()
        {
            var pipelineClients = new List<GetChartInfoViewModel>();
            var ownerIdFromUserName = _userHelper.GetIDFromName(User.Identity.Name);
            try
            {
                //DateTime firstDayOfCurrentYear = new DateTime(DateTime.Now.Year, 1, 1);
                var currentMyPipeline = _context.Clients.Where(c => c.StageName != "80-Hold" && c.StageName != "90-Lost" && c.StageName != "95-Declined By ASF"
                                                            && c.StageName != "50-Funded" && c.StageName != "00-Initial Review" && c.StageName != "" && c.OwnerId == ownerIdFromUserName)
                                                            .GroupBy(c => c.StageName)
                                                            .Select(c => new { c.Key, Sum = c.Sum(s => s.Amount)})
                                                            .OrderByDescending(c => c.Key)
                                                            .ToList();

                //.Select(c => new { c.Key, Count = c.Count(), Amounts = c. });
                if (currentMyPipeline.Count > 0)
                {
                    foreach (var currentyPipelineEntry in currentMyPipeline)
                    {
                        pipelineClients.Add(new GetChartInfoViewModel
                        {
                            bdo = $"{currentyPipelineEntry.Key}",
                            valueCount = Convert.ToInt32(currentyPipelineEntry.Sum)
                        });
                    }
                }
                else
                {
                    pipelineClients.Add(new GetChartInfoViewModel
                    {
                        bdo = $"No Pipeline Clients",
                        valueCount = Convert.ToInt32(0)
                    });
                }
            }
            catch (Exception ex)
            {

            }

            return Json(pipelineClients.OrderBy(u => u.bdo));
        }








        [HttpPost]
        public JsonResult ClientsFundedThisYear()
        {
            var clientsFundedThisYear = new List<GetChartInfoViewModel>();
            var ownerIdFromUserName = _userHelper.GetIDFromName(User.Identity.Name);
            DateTime firstDayOfCurrentYear = new DateTime(DateTime.Now.Year, 1, 1);
            try
            {
                //DateTime firstDayOfCurrentYear = new DateTime(DateTime.Now.Year, 1, 1);
                var clientsFunded = _context.Clients.Where(c => c.StageName == "50-Funded" && c.Initial_Funding >= firstDayOfCurrentYear && c.OwnerId == ownerIdFromUserName)
                                                            .GroupBy(c => c.Id)
                                                            .Select(c => new { c.Key, Sum = c.Sum(s => s.Amount) })
                                                            .OrderByDescending(c => c.Key)
                                                            .ToList();

                //.Select(c => new { c.Key, Count = c.Count(), Amounts = c. });
                if (clientsFunded.Count > 0)
                {
                    foreach (var clientFunded in clientsFunded)
                    {
                        clientsFundedThisYear.Add(new GetChartInfoViewModel
                        {
                            bdo = $"{_clientHelper.GetClientName(clientFunded.Key)}",
                            valueCount = Convert.ToInt32(clientFunded.Sum)
                        });
                    }
                }
                else
                {
                    clientsFundedThisYear.Add(new GetChartInfoViewModel
                    {
                        bdo = $"No Pipeline Clients",
                        valueCount = Convert.ToInt32(0)
                    });
                }
            }
            catch (Exception ex)
            {

            }

            return Json(clientsFundedThisYear.OrderBy(u => u.bdo));
        }








        [HttpPost]
        public JsonResult ClientsFundedLastYear()
        {
            var clientsFundedLastYear = new List<GetChartInfoViewModel>();
            var ownerIdFromUserName = _userHelper.GetIDFromName(User.Identity.Name);
            DateTime firstDayOfLastYear = new DateTime(DateTime.Now.Year-1, 1, 1);
            DateTime lastDayOfLastYear = new DateTime(DateTime.Now.Year - 1, 12, 31);
            try
            {
                var clientsFunded = _context.Clients.Where(c => c.StageName == "50-Funded" && c.Initial_Funding >= firstDayOfLastYear && c.Initial_Funding <= lastDayOfLastYear 
                                                            && c.OwnerId == ownerIdFromUserName)
                                                            .GroupBy(c => c.Id)
                                                            .Select(c => new { c.Key, Sum = c.Sum(s => s.Amount) })
                                                            .OrderByDescending(c => c.Key)
                                                            .ToList();

                //.Select(c => new { c.Key, Count = c.Count(), Amounts = c. });
                if (clientsFunded.Count > 0)
                {
                    foreach (var clientFunded in clientsFunded)
                    {
                        clientsFundedLastYear.Add(new GetChartInfoViewModel
                        {
                            bdo = $"{_clientHelper.GetClientName(clientFunded.Key)}",
                            valueCount = Convert.ToInt32(clientFunded.Sum)
                        });
                    }
                }
                else
                {
                    clientsFundedLastYear.Add(new GetChartInfoViewModel
                    {
                        bdo = $"No Pipeline Clients",
                        valueCount = Convert.ToInt32(0)
                    });
                }
            }
            catch (Exception ex)
            {

            }

            return Json(clientsFundedLastYear.OrderByDescending(u => u.bdo));
        }








        [HttpPost]
        public JsonResult Top20ReferralSourcesPeople()
        {
            var clientsFundedByReferralSourcesInLast730Days = new List<GetChartInfoViewModel>();
            var ownerIdFromUserName = _userHelper.GetIDFromName(User.Identity.Name);
            DateTime daysinPast730Days = DateTime.Now.AddDays(-730);
            try
            {
                var clientsFunded = _context.Clients.Where(c => c.StageName == "50-Funded" && c.Initial_Funding >= daysinPast730Days && c.Referring_Contact != ""
                                                            && c.OwnerId == ownerIdFromUserName)
                                                            .GroupBy(c => c.Referring_Contact)
                                                            .Select(c => new { c.Key, Count = c.Count() })
                                                            .OrderByDescending(c => c.Key)
                                                            .ToList();

                //.Select(c => new { c.Key, Count = c.Count(), Amounts = c. });
                if (clientsFunded.Count > 0)
                {
                    foreach (var clientFunded in clientsFunded)
                    {
                        clientsFundedByReferralSourcesInLast730Days.Add(new GetChartInfoViewModel
                        {
                            bdo = $"{_contactHelper.GetName(clientFunded.Key)}",
                            valueCount = Convert.ToInt32(clientFunded.Count)
                        });
                    }
                }
                else
                {
                    clientsFundedByReferralSourcesInLast730Days.Add(new GetChartInfoViewModel
                    {
                        bdo = $"No Deals Referred by People",
                        valueCount = Convert.ToInt32(0)
                    });
                }
            }
            catch (Exception ex)
            {

            }

            return Json(clientsFundedByReferralSourcesInLast730Days.OrderByDescending(u => u.bdo));
        }








        [HttpPost]
        public JsonResult Top20ReferralSourcesCompanies()
        {
            var clientsFundedByReferralSourcesInLast730Days = new List<GetChartInfoViewModel>();
            var ownerIdFromUserName = _userHelper.GetIDFromName(User.Identity.Name);
            DateTime daysinPast730Days = DateTime.Now.AddDays(-730);
            try
            {
                var clientsFunded = _context.Clients.Where(c => c.StageName == "50-Funded" && c.Initial_Funding >= daysinPast730Days && c.Referring_Contact != ""
                                                            && c.OwnerId == ownerIdFromUserName)
                                                            .GroupBy(c => c.Referring_Company)
                                                            .Select(c => new { c.Key, Count = c.Count() })
                                                            .OrderByDescending(c => c.Key)
                                                            .ToList();

                //.Select(c => new { c.Key, Count = c.Count(), Amounts = c. });
                if (clientsFunded.Count > 0)
                {
                    foreach (var clientFunded in clientsFunded)
                    {
                        clientsFundedByReferralSourcesInLast730Days.Add(new GetChartInfoViewModel
                        {
                            bdo = $"{_companyHelper.GetCompanyName(clientFunded.Key)}",
                            valueCount = Convert.ToInt32(clientFunded.Count)
                        });
                    }
                }
                else
                {
                    clientsFundedByReferralSourcesInLast730Days.Add(new GetChartInfoViewModel
                    {
                        bdo = $"No Deals Referred by Companies",
                        valueCount = Convert.ToInt32(0)
                    });
                }
            }
            catch (Exception ex)
            {

            }

            return Json(clientsFundedByReferralSourcesInLast730Days.OrderBy(u => u.valueCount));
        }








        [HttpPost]
        public JsonResult Leaderboard_ClientsPreApprovedCurrentYTD()
        {
            var clientsPreApprovedCurrentYTD = new List<GetChartInfoViewModel>();
            var ownerIdFromUserName = _userHelper.GetIDFromName(User.Identity.Name);
            DateTime firstDayOfCurrentYear = new DateTime(DateTime.Now.Year, 1, 1);
            try
            {
                var clientsPreApproved = _context.Clients.Where(c => c.StageName != "00-Initial Review" && c.CreatedDate >= firstDayOfCurrentYear)
                                                            .GroupBy(c => c.OwnerId)
                                                            .Select(c => new { c.Key, Count = c.Count() })
                                                            .OrderByDescending(c => c.Key)
                                                            .ToList();

                //.Select(c => new { c.Key, Count = c.Count(), Amounts = c. });
                if (clientsPreApproved.Count > 0)
                {
                    foreach (var clientPreApproved in clientsPreApproved)
                    {
                        clientsPreApprovedCurrentYTD.Add(new GetChartInfoViewModel
                        {
                            bdo = $"{_userHelper.GetNameFromID(clientPreApproved.Key)}",
                            valueCount = Convert.ToInt32(clientPreApproved.Count)
                        });
                    }
                }
                else
                {
                    clientsPreApprovedCurrentYTD.Add(new GetChartInfoViewModel
                    {
                        bdo = $"No Clients Pre-Approved YTD",
                        valueCount = Convert.ToInt32(0)
                    });
                }
            }
            catch (Exception ex)
            {

            }

            return Json(clientsPreApprovedCurrentYTD.OrderBy(u => u.valueCount));
        }








        [HttpPost]
        public JsonResult Leaderboard_TotalClientsSubmittedToUWYTD()
        {
            var clientsSubmittedToUWTotal = new List<GetChartInfoViewModel>();
            var ownerIdFromUserName = _userHelper.GetIDFromName(User.Identity.Name);
            DateTime firstDayOfCurrentYear = new DateTime(DateTime.Now.Year, 1, 1);
            try
            {
                var clientsSubmittedToUW = _context.Clients.Where(c => c.StageName != "00-Initial Review" && c.File_Received_by_UW >= firstDayOfCurrentYear)
                                                            .GroupBy(c => c.OwnerId)
                                                            .Select(c => new { c.Key, Count = c.Count() })
                                                            .OrderByDescending(c => c.Key)
                                                            .ToList();

                //.Select(c => new { c.Key, Count = c.Count(), Amounts = c. });
                if (clientsSubmittedToUW.Count > 0)
                {
                    foreach (var clientSubmittedToUW in clientsSubmittedToUW)
                    {
                        clientsSubmittedToUWTotal.Add(new GetChartInfoViewModel
                        {
                            bdo = $"{_userHelper.GetNameFromID(clientSubmittedToUW.Key)}",
                            valueCount = Convert.ToInt32(clientSubmittedToUW.Count)
                        });
                    }
                }
                else
                {
                    clientsSubmittedToUWTotal.Add(new GetChartInfoViewModel
                    {
                        bdo = $"No Clients submitted to UW",
                        valueCount = Convert.ToInt32(0)
                    });
                }
            }
            catch (Exception ex)
            {

            }

            return Json(clientsSubmittedToUWTotal.OrderBy(u => u.valueCount));
        }








        [HttpPost]
        public JsonResult Leaderboard_TotalClientsFundedYTDQty()
        {
            var clientsTotalFundedYTDQty = new List<GetChartInfoViewModel>();
            var ownerIdFromUserName = _userHelper.GetIDFromName(User.Identity.Name);
            DateTime firstDayOfCurrentYear = new DateTime(DateTime.Now.Year, 1, 1);
            try
            {
                var clientsFundedYTDQty = _context.Clients.Where(c => c.StageName == "50-Funded" && c.Initial_Funding >= firstDayOfCurrentYear)
                                                            .GroupBy(c => c.OwnerId)
                                                            .Select(c => new { c.Key, Count = c.Count() })
                                                            .OrderByDescending(c => c.Key)
                                                            .ToList();

                //.Select(c => new { c.Key, Count = c.Count(), Amounts = c. });
                if (clientsFundedYTDQty.Count > 0)
                {
                    foreach (var clientFundedYTDQty in clientsFundedYTDQty)
                    {
                        clientsTotalFundedYTDQty.Add(new GetChartInfoViewModel
                        {
                            bdo = $"{_userHelper.GetNameFromID(clientFundedYTDQty.Key)}",
                            valueCount = Convert.ToInt32(clientFundedYTDQty.Count)
                        });
                    }
                }
                else
                {
                    clientsTotalFundedYTDQty.Add(new GetChartInfoViewModel
                    {
                        bdo = $"No Clients Funded YTD",
                        valueCount = Convert.ToInt32(0)
                    });
                }
            }
            catch (Exception ex)
            {

            }

            return Json(clientsTotalFundedYTDQty.OrderBy(u => u.valueCount));
        }








        [HttpPost]
        public JsonResult Leaderboard_TotalClientsFundedYTDAmount()
        {
            var clientsTotalFundedYTDAmount = new List<GetChartInfoViewModel>();
            var ownerIdFromUserName = _userHelper.GetIDFromName(User.Identity.Name);
            DateTime firstDayOfCurrentYear = new DateTime(DateTime.Now.Year, 1, 1);
            try
            {
                var clientsFundedYTDAmount = _context.Clients.Where(c => c.StageName == "50-Funded" && c.Initial_Funding >= firstDayOfCurrentYear)
                                                            .GroupBy(c => c.OwnerId)
                                                            .Select(c => new { c.Key, Sum = c.Sum(s => s.Amount) })
                                                            .OrderByDescending(c => c.Key)
                                                            .ToList();

                //.Select(c => new { c.Key, Count = c.Count(), Amounts = c. });
                if (clientsFundedYTDAmount.Count > 0)
                {
                    foreach (var clientFundedYTDAmount in clientsFundedYTDAmount)
                    {
                        clientsTotalFundedYTDAmount.Add(new GetChartInfoViewModel
                        {
                            bdo = $"{_userHelper.GetNameFromID(clientFundedYTDAmount.Key)}",
                            valueCount = Convert.ToInt32(clientFundedYTDAmount.Sum)
                        });
                    }
                }
                else
                {
                    clientsTotalFundedYTDAmount.Add(new GetChartInfoViewModel
                    {
                        bdo = $"No Clients Funded YTD",
                        valueCount = Convert.ToInt32(0)
                    });
                }
            }
            catch (Exception ex)
            {

            }

            return Json(clientsTotalFundedYTDAmount.OrderBy(u => u.valueCount));
        }


        #endregion



        #region Researcher Dashboard

        public IActionResult ResearcherDashboard()
        {
            ViewBag.UserName = _userHelper.GetNameFromUserName(User.Identity.Name);
            return View();
        }


        [HttpPost]
        public JsonResult GetContactsNeedingUpdateAllBDOs()
        {
            //var clients = from cl in _context.Clients
            //              join com in _context.Companies on cl.CompanyId equals com.ID
            //              where cl.StageName == "20 - Pending TS, Dep, or Exp Docs"
            //              select new { cl, com };


            var contactsNeedingUpdateInfos = new List<GetChartInfoViewModel>();
            var ownerIdFromUserName = _userHelper.GetIDFromName(User.Identity.Name);
            try
            {
                //DateTime firstDayOfCurrentYear = new DateTime(DateTime.Now.Year, 1, 1);
                var currentContactsNeedingUpdate = _context.Contacts
                                                    .Where(c => c.Update_Needed != "")
                                                    .GroupBy(c => c.OwnerId)
                                                    .Select(c => new { c.Key, Count = c.Count() })
                                                    .ToList();
                                                    //.GroupBy(c => c.OwnerId)
                                                    //.Select(c => new { c.FirstName, c.LastName, c.Update_Needed })
                                                    //.ToList();

                //.Select(c => new { c.Key, Count = c.Count(), Amounts = c. });
                if (currentContactsNeedingUpdate.Count > 0)
                {
                    foreach (var currentContactNeedingUpdate in currentContactsNeedingUpdate)
                    {
                        contactsNeedingUpdateInfos.Add(new GetChartInfoViewModel
                        {
                            bdo = $"{_userHelper.GetNameFromID(currentContactNeedingUpdate.Key)}",
                            valueCount = currentContactNeedingUpdate.Count
                        });
                    }
                }
                else
                {
                    contactsNeedingUpdateInfos.Add(new GetChartInfoViewModel
                    {
                        bdo = $"No Updates Needed",
                        valueCount = Convert.ToInt32(0)
                    });
                }
            }
            catch (Exception ex)
            {

            }

            return Json(contactsNeedingUpdateInfos.OrderByDescending(u => u.bdo));
        }





        [HttpPost]
        public JsonResult GetReferralPartnersNeedingEmail()
        {
            //var clients = from cl in _context.Clients
            //              join com in _context.Companies on cl.CompanyId equals com.ID
            //              where cl.StageName == "20 - Pending TS, Dep, or Exp Docs"
            //              select new { cl, com };


            var referralSourcesNeedingEmail = new List<GetChartInfoViewModel>();
            var ownerIdFromUserName = _userHelper.GetIDFromName(User.Identity.Name);
            try
            {
                var referralSourcesWithoutEmail = from con in _context.Contacts
                                                  join com in _context.Companies on con.AccountId equals com.ID
                                                  where (com.CompanyType.ToUpper() == "REFERRAL SOURCE" && con.Relationship_Status != "DEAD" && (con.Update_Needed.Contains("Email") || con.Email == ""))
                                                  group con by con.OwnerId into conWithoutEmail
                                                  select new { conKey = conWithoutEmail.Key, conCount = conWithoutEmail.Count() };
                                                                                      

                //DateTime firstDayOfCurrentYear = new DateTime(DateTime.Now.Year, 1, 1);
                //var currentContactsNeedingUpdate = _context.Contacts
                //                                    .Where(c => c.Relationship_Status != "Dead" && c. (c.Update_Needed.Contains("Email") || c.Email == ""))
                //                                    .GroupBy(c => c.OwnerId)
                //                                    .Select(c => new { c.Key, Count = c.Count() })
                //                                    .ToList();
                //.GroupBy(c => c.OwnerId)
                //.Select(c => new { c.FirstName, c.LastName, c.Update_Needed })
                //.ToList();

                //.Select(c => new { c.Key, Count = c.Count(), Amounts = c. });
                if (referralSourcesWithoutEmail != null)
                {
                    foreach (var referralSourceWithoutEmail in referralSourcesWithoutEmail)
                    {
                        referralSourcesNeedingEmail.Add(new GetChartInfoViewModel
                        {
                            bdo = $"{_userHelper.GetNameFromID(referralSourceWithoutEmail.conKey)}",
                            valueCount = referralSourceWithoutEmail.conCount
                        });
                    }
                }
                else
                {
                    referralSourcesNeedingEmail.Add(new GetChartInfoViewModel
                    {
                        bdo = $"No Updates Needed",
                        valueCount = Convert.ToInt32(0)
                    });
                }
            }
            catch (Exception ex)
            {

            }

            return Json(referralSourcesNeedingEmail.OrderByDescending(u => u.bdo));
        }





        [HttpPost]
        public JsonResult GetContactsNeedingAMailingList()
        {
            //var clients = from cl in _context.Clients
            //              join com in _context.Companies on cl.CompanyId equals com.ID
            //              where cl.StageName == "20 - Pending TS, Dep, or Exp Docs"
            //              select new { cl, com };


            var contactsNeedingAMailingList = new List<GetChartInfoViewModel>();
            var ownerIdFromUserName = _userHelper.GetIDFromName(User.Identity.Name);
            try
            {
                var contactsWithoutAMailingList = from con in _context.Contacts
                                                  join com in _context.Companies on con.AccountId equals com.ID
                                                  where ((con.Mailing_Lists == "" || con.Mailing_Lists == null) && (con.Email != "" || con.Email != null))
                                                  group con by con.OwnerId into conWithoutEmail
                                                  select new { conKey = conWithoutEmail.Key, conCount = conWithoutEmail.Count() };


                //.Select(c => new { c.Key, Count = c.Count(), Amounts = c. });
                if (contactsWithoutAMailingList != null)
                {
                    foreach (var contactWithoutAMailingList in contactsWithoutAMailingList)
                    {
                        contactsNeedingAMailingList.Add(new GetChartInfoViewModel
                        {
                            bdo = $"{_userHelper.GetNameFromID(contactWithoutAMailingList.conKey)}",
                            valueCount = contactWithoutAMailingList.conCount
                        });
                    }
                }
                else
                {
                    contactsNeedingAMailingList.Add(new GetChartInfoViewModel
                    {
                        bdo = $"No Updates Needed",
                        valueCount = Convert.ToInt32(0)
                    });
                }
            }
            catch (Exception ex)
            {

            }

            return Json(contactsNeedingAMailingList.OrderByDescending(u => u.bdo));
        }



        [HttpPost]
        public JsonResult GetContactsMissingRelationshipStatus()
        {


            var contactsMissingRelationshipStatus = new List<GetChartInfoViewModel>();
            var ownerIdFromUserName = _userHelper.GetIDFromName(User.Identity.Name);
            try
            {
                var contactsWithoutRelationshipStatus = from con in _context.Contacts
                                                  join com in _context.Companies on con.AccountId equals com.ID
                                                  where (con.Relationship_Status =="" || con.Relationship_Status == null)
                                                  group con by con.OwnerId into conWithoutEmail
                                                  select new { conKey = conWithoutEmail.Key, conCount = conWithoutEmail.Count() };


                //.Select(c => new { c.Key, Count = c.Count(), Amounts = c. });
                if (contactsWithoutRelationshipStatus != null)
                {
                    foreach (var contactWithoutRelationshipStatus in contactsWithoutRelationshipStatus)
                    {
                        contactsMissingRelationshipStatus.Add(new GetChartInfoViewModel
                        {
                            bdo = $"{_userHelper.GetNameFromID(contactWithoutRelationshipStatus.conKey)}",
                            valueCount = contactWithoutRelationshipStatus.conCount
                        });
                    }
                }
                else
                {
                    contactsMissingRelationshipStatus.Add(new GetChartInfoViewModel
                    {
                        bdo = $"No Updates Needed",
                        valueCount = Convert.ToInt32(0)
                    });
                }
            }
            catch (Exception ex)
            {

            }

            return Json(contactsMissingRelationshipStatus.OrderByDescending(u => u.bdo));
        }



        [HttpPost]
        public JsonResult GetNewContacts()
        {

            var newContacts = new List<GetChartInfoViewModel>();
            var ownerIdFromUserName = _userHelper.GetIDFromName(User.Identity.Name);
            try
            {
                var contactswithNewstatus = from con in _context.Contacts
                                                        join com in _context.Companies on con.AccountId equals com.ID
                                                        where (con.Relationship_Status == "NEW")
                                                        group con by con.OwnerId into conWithoutEmail
                                                        select new { conKey = conWithoutEmail.Key, conCount = conWithoutEmail.Count() };


                //.Select(c => new { c.Key, Count = c.Count(), Amounts = c. });
                if (contactswithNewstatus != null)
                {
                    foreach (var contactwithNewstatus in contactswithNewstatus)
                    {
                        newContacts.Add(new GetChartInfoViewModel
                        {
                            bdo = $"{_userHelper.GetNameFromID(contactwithNewstatus.conKey)}",
                            valueCount = contactwithNewstatus.conCount
                        });
                    }
                }
                else
                {
                    newContacts.Add(new GetChartInfoViewModel
                    {
                        bdo = $"No Updates Needed",
                        valueCount = Convert.ToInt32(0)
                    });
                }
            }
            catch (Exception ex)
            {

            }

            return Json(newContacts.OrderByDescending(u => u.bdo));
        }
        



        [HttpPost]
        public JsonResult GetCompaniesWithoutCompanyType()
        {

            var companiesWithoutType = new List<GetChartInfoViewModel>();
            var ownerIdFromUserName = _userHelper.GetIDFromName(User.Identity.Name);
            try
            {
                //var contactswithNewstatus = from con in _context.Contacts
                //                            join com in _context.Companies on con.AccountId equals com.ID
                //                            where (con.Relationship_Status == "NEW")
                //                            group con by con.OwnerId into conWithoutEmail
                //                            select new { conKey = conWithoutEmail.Key, conCount = conWithoutEmail.Count() };

                var companiesNeedingType = _context.Companies
                                                    .Where(c => c.CreatedBy != null && (c.CompanyType == "" || c.CompanyType == null))
                                                    .GroupBy(c => c.CreatedBy)
                                                    .Select(c => new { c.Key, Count = c.Count() })
                                                    .ToList();
                //.GroupBy(c => c.OwnerId)
                //.Select(c => new { c.FirstName, c.LastName, c.Update_Needed })
                //.ToList();


                //.Select(c => new { c.Key, Count = c.Count(), Amounts = c. });
                if (companiesNeedingType != null)
                {
                    foreach (var companyNeedingType in companiesNeedingType)
                    {
                        companiesWithoutType.Add(new GetChartInfoViewModel
                        {
                            bdo = $"{_userHelper.GetNameFromID(companyNeedingType.Key)}",
                            valueCount = companyNeedingType.Count
                        });
                    }
                }
                else
                {
                    companiesWithoutType.Add(new GetChartInfoViewModel
                    {
                        bdo = $"No Compaies Without Type",
                        valueCount = Convert.ToInt32(0)
                    });
                }
            }
            catch (Exception ex)
            {

            }

            return Json(companiesWithoutType.OrderByDescending(u => u.bdo));
        }




        [HttpPost]
        public JsonResult GetReferralPartnersAddedByResearcherCurrentYear()
        {
            //var clients = from cl in _context.Clients
            //              join com in _context.Companies on cl.CompanyId equals com.ID
            //              where cl.StageName == "20 - Pending TS, Dep, or Exp Docs"
            //              select new { cl, com };


            var referralPartnersAdded = new List<GetChartInfoViewModel>();
            var ownerIdFromUserName = _userHelper.GetIDFromName(User.Identity.Name);
            DateTime firstDayOfCurrentYear = new DateTime(DateTime.Now.Year, 1, 1);
            try
            {

                var referralPartnersAddedCurrentYear = from con in _context.Contacts
                                            join com in _context.Companies on con.AccountId equals com.ID
                                            where (com.CompanyType.ToUpper() == "REFERRAL PARTNER" 
                                                && con.CreatedById== "0054W00000C3cWHQAZ" && con.CreatedDate >= firstDayOfCurrentYear)
                                            group con by new { theDate = con.CreatedDate } into refPartnersAdded
                                            select new { Key = refPartnersAdded.Key, Count = refPartnersAdded.Count(), Month = refPartnersAdded.Key.theDate.ToString("MMM") };


                if (referralPartnersAddedCurrentYear != null)
                {
                    foreach (var referralPartnerAddedCurrentYear in referralPartnersAddedCurrentYear)
                    {
                        //var x = referralPartnerAddedCurrentYear.Key.ToShortDateString();
                        var x = referralPartnerAddedCurrentYear.Month;
                        referralPartnersAdded.Add(new GetChartInfoViewModel
                        {
                            bdo = x, //$"{_userHelper.GetNameFromID(currentContactUpdatedByResearcher.Key.ToString())}",
                            valueCount = referralPartnerAddedCurrentYear.Count
                        });
                    }
                }
                else
                {
                    referralPartnersAdded.Add(new GetChartInfoViewModel
                    {
                        bdo = $"No Updates Needed",
                        valueCount = Convert.ToInt32(0)
                    });
                }
            }
            catch (Exception ex)
            {

            }

            return Json(referralPartnersAdded.OrderByDescending(u => u.bdo));
        }




        [HttpPost]
        public JsonResult GetCompaniesAddedByResearcherCurrentYear()
        {
            //var clients = from cl in _context.Clients
            //              join com in _context.Companies on cl.CompanyId equals com.ID
            //              where cl.StageName == "20 - Pending TS, Dep, or Exp Docs"
            //              select new { cl, com };


            var companiesAdded = new List<GetChartInfoViewModel>();
            var ownerIdFromUserName = _userHelper.GetIDFromName(User.Identity.Name);
            DateTime firstDayOfCurrentYear = new DateTime(DateTime.Now.Year, 1, 1);
            try
            {

                //var companiesAddedCurrentYear = from com in _context.Companies
                //                                       join con in _context.Contacts on com.ID equals con.AccountId
                //                                       where (com.CompanyType.ToUpper() == "REFERRAL PARTNER"
                //                                           && com.CreatedBy == "0054W00000C3cWHQAZ" && com.CreatedDate >= firstDayOfCurrentYear)
                //                                       group com by com.CreatedDate into refPartnersAdded
                //                                       select new { Key = refPartnersAdded.Key, Count = refPartnersAdded.Count() };

                var companiesAddedCurrentYear = _context.Companies
                                                    .Where(c => c.CreatedBy == "0054W00000C3cWHQAZ" 
                                                                    && c.CreatedDate >= firstDayOfCurrentYear
                                                                    && c.CompanyType.ToUpper() == "REFERRAL PARTNER")
                                                    .GroupBy(c => new { theDate = c.CreatedDate })
                                                    .Select(c => new { c.Key, Count = c.Count(), Month = c.Key.theDate.ToString("MMM") })
                                                    .ToList();


                if (companiesAddedCurrentYear.Count() > 0)
                {
                    foreach (var companyAddedCurrentYear in companiesAddedCurrentYear)
                    {
                        //var x = companyAddedCurrentYear.Key.ToShortDateString();
                        var x = companyAddedCurrentYear.Month;
                        companiesAdded.Add(new GetChartInfoViewModel
                        {
                            bdo = x.ToString(), //$"{_userHelper.GetNameFromID(currentContactUpdatedByResearcher.Key.ToString())}",
                            valueCount = companyAddedCurrentYear.Count
                        });
                    }
                }
                else
                {
                    companiesAdded.Add(new GetChartInfoViewModel
                    {
                        bdo = $"No Updates Needed",
                        valueCount = Convert.ToInt32(0)
                    });
                }
            }
            catch (Exception ex)
            {

            }

            return Json(companiesAdded.OrderByDescending(u => u.bdo));
        }




        [HttpPost]
        public JsonResult GetContactsUpdatedDaily()
        {
            //var clients = from cl in _context.Clients
            //              join com in _context.Companies on cl.CompanyId equals com.ID
            //              where cl.StageName == "20 - Pending TS, Dep, or Exp Docs"
            //              select new { cl, com };


            var contactsUpdatedDailyInfos = new List<GetChartInfoViewModel>();
            var ownerIdFromUserName = _userHelper.GetIDFromName(User.Identity.Name);
            try
            {
                //DateTime firstDayOfCurrentYear = new DateTime(DateTime.Now.Year, 1, 1);
                var currentContactsUpdatedByResearcher = _context.Contacts
                                                    .Where(c => c.Update_Needed == "" && c.LastModifiedById == "0054W00000C3cWHQAZ" 
                                                            && c.LastModifiedDate >= DateTime.Now.AddDays(-7))
                                                    .GroupBy(c => c.LastModifiedDate)
                                                    .Select(c => new { c.Key, Count = c.Count() })
                                                    .ToList();
                //.GroupBy(c => c.OwnerId)
                //.Select(c => new { c.FirstName, c.LastName, c.Update_Needed })
                //.ToList();

                //.Select(c => new { c.Key, Count = c.Count(), Amounts = c. });
                if (currentContactsUpdatedByResearcher.Count > 0)
                {
                    foreach (var currentContactUpdatedByResearcher in currentContactsUpdatedByResearcher)
                    {
                        var x = currentContactUpdatedByResearcher.Key.ToShortDateString();
                        contactsUpdatedDailyInfos.Add(new GetChartInfoViewModel
                        {
                            bdo = x, //$"{_userHelper.GetNameFromID(currentContactUpdatedByResearcher.Key.ToString())}",
                            valueCount = currentContactUpdatedByResearcher.Count
                        });
                    }
                }
                else
                {
                    contactsUpdatedDailyInfos.Add(new GetChartInfoViewModel
                    {
                        bdo = $"No Updates Needed",
                        valueCount = Convert.ToInt32(0)
                    });
                }
            }
            catch (Exception ex)
            {

            }

            return Json(contactsUpdatedDailyInfos.OrderByDescending(u => u.bdo));
        }




        [HttpPost]
        public JsonResult GetContactsUpdatedWeekly()
        {
            //var clients = from cl in _context.Clients
            //              join com in _context.Companies on cl.CompanyId equals com.ID
            //              where cl.StageName == "20 - Pending TS, Dep, or Exp Docs"
            //              select new { cl, com };


            var contactsUpdatedDailyInfos = new List<GetChartInfoViewModel>();
            var ownerIdFromUserName = _userHelper.GetIDFromName(User.Identity.Name);
            try
            {
                //DateTime firstDayOfCurrentYear = new DateTime(DateTime.Now.Year, 1, 1);
                var currentContactsUpdatedByResearcher = _context.Contacts
                                                    .Where(c => c.Update_Needed == "" && c.LastModifiedById == "0054W00000C3cWHQAZ"
                                                            && c.LastModifiedDate >= DateTime.Now.AddDays(-7))
                                                    .GroupBy(c => c.LastModifiedById)
                                                    .Select(c => new { c.Key, Count = c.Count() })
                                                    .ToList();
                //.GroupBy(c => c.OwnerId)
                //.Select(c => new { c.FirstName, c.LastName, c.Update_Needed })
                //.ToList();

                //.Select(c => new { c.Key, Count = c.Count(), Amounts = c. });
                if (currentContactsUpdatedByResearcher.Count > 0)
                {
                    foreach (var currentContactUpdatedByResearcher in currentContactsUpdatedByResearcher)
                    {
                        contactsUpdatedDailyInfos.Add(new GetChartInfoViewModel
                        {
                            bdo = "Starting " + DateTime.Now.AddDays(-7).ToShortDateString(), //$"{_userHelper.GetNameFromID(currentContactUpdatedByResearcher.Key.ToString())}",
                            valueCount = currentContactUpdatedByResearcher.Count
                        });
                    }
                }
                else
                {
                    contactsUpdatedDailyInfos.Add(new GetChartInfoViewModel
                    {
                        bdo = $"No Updates Needed",
                        valueCount = Convert.ToInt32(0)
                    });
                }
            }
            catch (Exception ex)
            {

            }

            return Json(contactsUpdatedDailyInfos.OrderByDescending(u => u.bdo));
        }


        #endregion



        #region

        public IActionResult UnderwritingMetricsDashboard()
        {
            ViewBag.UserName = _userHelper.GetNameFromUserName(User.Identity.Name);
            return View();
        }




        [HttpPost]
        public JsonResult PreApprovalTurnaroundTime()
        {
            //var clients = from cl in _context.Clients
            //              join com in _context.Companies on cl.CompanyId equals com.ID
            //              where cl.StageName == "20 - Pending TS, Dep, or Exp Docs"
            //              select new { cl, com };


            var contactsUpdatedDailyInfos = new List<GetChartInfoViewModel>();
            var ownerIdFromUserName = _userHelper.GetIDFromName(User.Identity.Name);
            try
            {
                //DateTime firstDayOfCurrentYear = new DateTime(DateTime.Now.Year, 1, 1);
                var currentContactsUpdatedByResearcher = _context.Contacts
                                                    .Where(c => c.Update_Needed == "" && c.LastModifiedById == "0054W00000C3cWHQAZ"
                                                            && c.LastModifiedDate >= DateTime.Now.AddDays(-7))
                                                    .GroupBy(c => c.LastModifiedById)
                                                    .Select(c => new { c.Key, Count = c.Count() })
                                                    .ToList();
                //.GroupBy(c => c.OwnerId)
                //.Select(c => new { c.FirstName, c.LastName, c.Update_Needed })
                //.ToList();

                //.Select(c => new { c.Key, Count = c.Count(), Amounts = c. });
                if (currentContactsUpdatedByResearcher.Count > 0)
                {
                    foreach (var currentContactUpdatedByResearcher in currentContactsUpdatedByResearcher)
                    {
                        contactsUpdatedDailyInfos.Add(new GetChartInfoViewModel
                        {
                            bdo = "Starting " + DateTime.Now.AddDays(-7).ToShortDateString(), //$"{_userHelper.GetNameFromID(currentContactUpdatedByResearcher.Key.ToString())}",
                            valueCount = currentContactUpdatedByResearcher.Count
                        });
                    }
                }
                else
                {
                    contactsUpdatedDailyInfos.Add(new GetChartInfoViewModel
                    {
                        bdo = $"No Updates Needed",
                        valueCount = Convert.ToInt32(0)
                    });
                }
            }
            catch (Exception ex)
            {

            }

            return Json(contactsUpdatedDailyInfos.OrderByDescending(u => u.bdo));
        }





        [HttpPost]
        public JsonResult GetLegalDocsReceiptTime()
        {

            DateTime firstDayOfLastYear = new DateTime(DateTime.Now.Year - 1, 1, 1);

            var legalDocsAverageReceiptTime = new List<GetChartInfoUnderwritingClientTypesViewModel>();
            var ownerIdFromUserName = _userHelper.GetIDFromName(User.Identity.Name);
            try
            {

                var clientsFundedCurrentAndPreviousFiscalYear = _context.Clients
                                                    .Where(c => c.StageName.ToUpper() == "50-FUNDED"
                                                            && c.Initial_Funding >= firstDayOfLastYear
                                                            && c.Legal_Docs_Issued != null && c.Legal_Docs_Received != null)
                                                    .Select(c => new {
                                                        docsReceivedDate = c.Legal_Docs_Received,
                                                        docTimeOut = (c.Legal_Docs_Received - c.Legal_Docs_Issued).Value.TotalDays,
                                                        quarter = QuarterHelper(c.Legal_Docs_Received.Value.Month, c.Legal_Docs_Received.Value.Year),
                                                        hourCount = (c.Legal_Docs_Received - c.Legal_Docs_Issued).Value.TotalDays,
                                                        clientType = c.Type
                                                }).ToList();

                var clientListIntermediate = clientsFundedCurrentAndPreviousFiscalYear.GroupBy(c => new { 
                                                                                    Quarter = c.quarter, clientType = c.clientType, clientHours = c.hourCount })
                                                                            .Select(c => new { c.Key, c.Key.clientType, c.Key.clientHours }).ToList();

                
                var clientsListFinal = clientListIntermediate.GroupBy(c => c.Key.Quarter)
                            .Select(g => new { 
                                                g.Key, 
                                                ABL = g.Where(c => c.clientType == "ABL").Sum(c => c.clientHours),
                                                RealEstate = g.Where(c => c.clientType == "Real Estate").Sum(c=> c.clientHours),
                                                Factoring = g.Where(c => c.clientType == "Factoring (Standard)").Sum(c => c.clientHours)
                            });
                           


                if (clientsFundedCurrentAndPreviousFiscalYear != null)
                {
                    foreach (var clientList in clientsListFinal)
                    {
                        legalDocsAverageReceiptTime.Add(new GetChartInfoUnderwritingClientTypesViewModel
                        {
                            Quarter = clientList.Key, //"Starting " + DateTime.Now.AddDays(-7).ToShortDateString(), //$"{_userHelper.GetNameFromID(currentContactUpdatedByResearcher.Key.ToString())}",
                            ABL = clientList.ABL,
                            RealEstate = clientList.RealEstate,
                            Factoring = clientList.Factoring
                        });
                    }
                }
                else
                {
                    legalDocsAverageReceiptTime.Add(new GetChartInfoUnderwritingClientTypesViewModel
                    {
                        Quarter = $"No Quarters Available",
                        ABL = Convert.ToInt32(0),
                        RealEstate = Convert.ToInt32(0),
                        Factoring = Convert.ToInt32(0),
                    });
                }
            }
            catch (Exception ex)
            {

            }

            return Json(legalDocsAverageReceiptTime.OrderByDescending(u => u.Quarter));
        }
        



        [HttpPost]
        public JsonResult GetUnderwritingProcessTime()
        {

            DateTime firstDayOfLastYear = new DateTime(DateTime.Now.Year - 1, 1, 1);

            var legalDocsAverageReceiptTime = new List<GetChartInfoUnderwritingClientTypesViewModel>();
            var ownerIdFromUserName = _userHelper.GetIDFromName(User.Identity.Name);
            try
            {

                var clientsFundedCurrentAndPreviousFiscalYear = _context.Clients
                                                    .Where(c => c.StageName.ToUpper() == "50-FUNDED"
                                                            && c.Initial_Funding >= firstDayOfLastYear
                                                            && c.File_Received_by_UW != null && c.UW_Hands_over_for_First_Review != null)
                                                    .Select(c => new {
                                                        handoverDate = c.UW_Hands_over_for_First_Review,
                                                        docTimeOut = (c.UW_Hands_over_for_First_Review - c.File_Received_by_UW).Value.TotalDays,
                                                        quarter = QuarterHelper(c.Initial_Funding.Value.Month, c.Initial_Funding.Value.Year),
                                                        hourCount = (c.UW_Hands_over_for_First_Review - c.File_Received_by_UW).Value.TotalDays,
                                                        clientType = c.Type
                                                    }).ToList();

                var clientListIntermediate = clientsFundedCurrentAndPreviousFiscalYear.GroupBy(c => new {
                    Quarter = c.quarter,
                    clientType = c.clientType,
                    clientHours = c.hourCount
                })
               .Select(c => new { c.Key, c.Key.clientType, c.Key.clientHours }).ToList();


                var clientsListFinal = clientListIntermediate.GroupBy(c => c.Key.Quarter)
                            .Select(g => new {
                                g.Key,
                                ABL = g.Where(c => c.clientType == "ABL").Sum(c => c.clientHours),
                                RealEstate = g.Where(c => c.clientType == "Real Estate").Sum(c => c.clientHours),
                                Factoring = g.Where(c => c.clientType == "Factoring (Standard)").Sum(c => c.clientHours)
                            });



                if (clientsFundedCurrentAndPreviousFiscalYear != null)
                {
                    foreach (var clientList in clientsListFinal)
                    {
                        legalDocsAverageReceiptTime.Add(new GetChartInfoUnderwritingClientTypesViewModel
                        {
                            Quarter = clientList.Key, //"Starting " + DateTime.Now.AddDays(-7).ToShortDateString(), //$"{_userHelper.GetNameFromID(currentContactUpdatedByResearcher.Key.ToString())}",
                            ABL = clientList.ABL,
                            RealEstate = clientList.RealEstate,
                            Factoring = clientList.Factoring
                        });
                    }
                }
                else
                {
                    legalDocsAverageReceiptTime.Add(new GetChartInfoUnderwritingClientTypesViewModel
                    {
                        Quarter = $"No Quarters Available",
                        ABL = Convert.ToInt32(0),
                        RealEstate = Convert.ToInt32(0),
                        Factoring = Convert.ToInt32(0),
                    });
                }
            }
            catch (Exception ex)
            {

            }

            return Json(legalDocsAverageReceiptTime.OrderByDescending(u => u.Quarter));
        }




        [HttpPost]
        public JsonResult GetPortfolioProcessTime()
        {

            DateTime firstDayOfLastYear = new DateTime(DateTime.Now.Year - 1, 1, 1);

            var legalDocsAverageReceiptTime = new List<GetChartInfoUnderwritingClientTypesViewModel>();
            var ownerIdFromUserName = _userHelper.GetIDFromName(User.Identity.Name);
            try
            {

                var clientsFundedCurrentAndPreviousFiscalYear = _context.Clients
                                                    .Where(c => c.StageName.ToUpper() == "50-FUNDED"
                                                            && c.Initial_Funding >= firstDayOfLastYear
                                                            && c.Initial_Funding != null && c.Invoices_Rcd_Ready_to_Move_Fwd != null)
                                                    .Select(c => new
                                                    {
                                                        handoverDate = c.Initial_Funding,
                                                        docTimeOut = (c.Initial_Funding - c.Invoices_Rcd_Ready_to_Move_Fwd).Value.TotalDays,
                                                        quarter = QuarterHelper(c.Initial_Funding.Value.Month, c.Initial_Funding.Value.Year),
                                                        hourCount = (c.Initial_Funding - c.Invoices_Rcd_Ready_to_Move_Fwd).Value.TotalDays,
                                                        clientType = c.Type
                                                    }).ToList();

                var clientListIntermediate = clientsFundedCurrentAndPreviousFiscalYear.GroupBy(c => new
                {
                    Quarter = c.quarter,
                    clientType = c.clientType,
                    clientHours = c.hourCount
                })
               .Select(c => new { c.Key, c.Key.clientType, c.Key.clientHours }).ToList();


                var clientsListFinal = clientListIntermediate.GroupBy(c => c.Key.Quarter)
                            .Select(g => new
                            {
                                g.Key,
                                ABL = g.Where(c => c.clientType == "ABL").Sum(c => c.clientHours),
                                RealEstate = g.Where(c => c.clientType == "Real Estate").Sum(c => c.clientHours),
                                Factoring = g.Where(c => c.clientType == "Factoring (Standard)").Sum(c => c.clientHours)
                            });



                if (clientsFundedCurrentAndPreviousFiscalYear != null)
                {
                    foreach (var clientList in clientsListFinal)
                    {
                        legalDocsAverageReceiptTime.Add(new GetChartInfoUnderwritingClientTypesViewModel
                        {
                            Quarter = clientList.Key, //"Starting " + DateTime.Now.AddDays(-7).ToShortDateString(), //$"{_userHelper.GetNameFromID(currentContactUpdatedByResearcher.Key.ToString())}",
                            ABL = clientList.ABL,
                            RealEstate = clientList.RealEstate,
                            Factoring = clientList.Factoring
                        });
                    }
                }
                else
                {
                    legalDocsAverageReceiptTime.Add(new GetChartInfoUnderwritingClientTypesViewModel
                    {
                        Quarter = $"No Quarters Available",
                        ABL = Convert.ToInt32(0),
                        RealEstate = Convert.ToInt32(0),
                        Factoring = Convert.ToInt32(0),
                    });
                }
            }
            catch (Exception ex)
            {

            }

            return Json(legalDocsAverageReceiptTime.OrderByDescending(u => u.Quarter));
        }




        [HttpPost]
        public JsonResult GetApprovalDecisionProcessTime()
        {

            DateTime firstDayOfLastYear = new DateTime(DateTime.Now.Year - 1, 1, 1);

            var legalDocsAverageReceiptTime = new List<GetChartInfoUnderwritingClientTypesViewModel>();
            var ownerIdFromUserName = _userHelper.GetIDFromName(User.Identity.Name);
            try
            {

                var clientsFundedCurrentAndPreviousFiscalYear = _context.Clients
                                                    .Where(c => c.StageName.ToUpper() == "50-FUNDED"
                                                            && c.Initial_Funding >= firstDayOfLastYear
                                                            && c.UW_Hands_over_for_First_Review != null && c.First_Response != null)
                                                    .Select(c => new
                                                    {
                                                        handoverDate = c.Initial_Funding,
                                                        docTimeOut = (c.First_Response - c.UW_Hands_over_for_First_Review).Value.TotalDays,
                                                        quarter = QuarterHelper(c.Initial_Funding.Value.Month, c.Initial_Funding.Value.Year),
                                                        hourCount = (c.First_Response - c.UW_Hands_over_for_First_Review).Value.TotalDays,
                                                        clientType = c.Type
                                                    }).ToList();

                var clientListIntermediate = clientsFundedCurrentAndPreviousFiscalYear.GroupBy(c => new
                {
                    Quarter = c.quarter,
                    clientType = c.clientType,
                    clientHours = c.hourCount
                })
               .Select(c => new { c.Key, c.Key.clientType, c.Key.clientHours }).ToList();


                var clientsListFinal = clientListIntermediate.GroupBy(c => c.Key.Quarter)
                            .Select(g => new
                            {
                                g.Key,
                                ABL = g.Where(c => c.clientType == "ABL").Sum(c => c.clientHours),
                                RealEstate = g.Where(c => c.clientType == "Real Estate").Sum(c => c.clientHours),
                                Factoring = g.Where(c => c.clientType == "Factoring (Standard)").Sum(c => c.clientHours)
                            });



                if (clientsFundedCurrentAndPreviousFiscalYear != null)
                {
                    foreach (var clientList in clientsListFinal)
                    {
                        legalDocsAverageReceiptTime.Add(new GetChartInfoUnderwritingClientTypesViewModel
                        {
                            Quarter = clientList.Key, //"Starting " + DateTime.Now.AddDays(-7).ToShortDateString(), //$"{_userHelper.GetNameFromID(currentContactUpdatedByResearcher.Key.ToString())}",
                            ABL = clientList.ABL,
                            RealEstate = clientList.RealEstate,
                            Factoring = clientList.Factoring
                        });
                    }
                }
                else
                {
                    legalDocsAverageReceiptTime.Add(new GetChartInfoUnderwritingClientTypesViewModel
                    {
                        Quarter = $"No Quarters Available",
                        ABL = Convert.ToInt32(0),
                        RealEstate = Convert.ToInt32(0),
                        Factoring = Convert.ToInt32(0),
                    });
                }
            }
            catch (Exception ex)
            {

            }

            return Json(legalDocsAverageReceiptTime.OrderByDescending(u => u.Quarter));
        }





        [HttpPost]
        public JsonResult TotalASFTurnaroundTime()
        {

            DateTime firstDayOfLastYear = new DateTime(DateTime.Now.Year - 1, 1, 1);

            var legalDocsAverageReceiptTime = new List<GetChartInfoUnderwritingClientTypesViewModel>();
            var ownerIdFromUserName = _userHelper.GetIDFromName(User.Identity.Name);
            try
            {

                var clientsFundedCurrentAndPreviousFiscalYear = _context.Clients
                                                    .Where(c => c.StageName.ToUpper() == "50-FUNDED"
                                                            && c.Initial_Funding >= firstDayOfLastYear
                                                            && c.File_Received_by_UW != null && c.UW_Hands_over_for_First_Review != null)
                                                    .Select(c => new {
                                                        handoverDate = c.Initial_Funding,
                                                        docTimeOut = (c.UW_Hands_over_for_First_Review - c.File_Received_by_UW).Value.TotalDays,
                                                        quarter = QuarterHelper(c.Initial_Funding.Value.Month, c.Initial_Funding.Value.Year),
                                                        hourCount = (c.First_Response - c.UW_Hands_over_for_First_Review).Value.TotalDays,
                                                        clientType = c.Type
                                                    }).ToList();
                 
                var clientListIntermediate = clientsFundedCurrentAndPreviousFiscalYear.GroupBy(c => new {
                    Quarter = c.quarter,
                    clientType = c.clientType,
                    clientHours = c.hourCount
                })
               .Select(c => new { c.Key, c.Key.clientType, c.Key.clientHours }).ToList();


                var clientsListFinal = clientListIntermediate.GroupBy(c => c.Key.Quarter)
                            .Select(g => new {
                                g.Key,
                                ABL = g.Where(c => c.clientType == "ABL").Sum(c => c.clientHours),
                                RealEstate = g.Where(c => c.clientType == "Real Estate").Sum(c => c.clientHours),
                                Factoring = g.Where(c => c.clientType == "Factoring (Standard)").Sum(c => c.clientHours)
                            });



                if (clientsFundedCurrentAndPreviousFiscalYear != null)
                {
                    foreach (var clientList in clientsListFinal)
                    {
                        legalDocsAverageReceiptTime.Add(new GetChartInfoUnderwritingClientTypesViewModel
                        {
                            Quarter = clientList.Key, //"Starting " + DateTime.Now.AddDays(-7).ToShortDateString(), //$"{_userHelper.GetNameFromID(currentContactUpdatedByResearcher.Key.ToString())}",
                            ABL = clientList.ABL,
                            RealEstate = clientList.RealEstate,
                            Factoring = clientList.Factoring
                        });
                    }
                }
                else
                {
                    legalDocsAverageReceiptTime.Add(new GetChartInfoUnderwritingClientTypesViewModel
                    {
                        Quarter = $"No Quarters Available",
                        ABL = Convert.ToInt32(0),
                        RealEstate = Convert.ToInt32(0),
                        Factoring = Convert.ToInt32(0),
                    });
                }
            }
            catch (Exception ex)
            {

            }

            return Json(legalDocsAverageReceiptTime.OrderByDescending(u => u.Quarter));
        }






        [HttpPost]
        public JsonResult GetPostFundingProcessingUW()
        {

            DateTime firstDayOfLastYear = new DateTime(DateTime.Now.Year - 1, 1, 1);

            var postFundingTimeUW = new List<GetChartInfoDoubleViewModel>();
            var ownerIdFromUserName = _userHelper.GetIDFromName(User.Identity.Name);
            try
            {

                var clientsFundedCurrentAndPreviousFiscalYear = _context.Clients
                                                    .Where(c => c.StageName.ToUpper() == "50-FUNDED"
                                                            && c.Initial_Funding >= firstDayOfLastYear
                                                            && c.File_to_Client_Services != null
                                                            && (!(c.Initial_Funding.Equals("1900-01-01 00:00:00.0000000"))
                                                                    && !(c.File_to_Client_Services.Equals("1900-01-01 00:00:00.0000000"))
                                                                    )
                                                           )
                                                    .Select(c => new
                                                    {
                                                        quarter = QuarterHelper(c.Initial_Funding.Value.Month, c.Initial_Funding.Value.Year),
                                                        dayCount = (c.Initial_Funding - c.File_to_Client_Services).Value.TotalDays
                                                    }).ToList();

                var clientsListFinal = clientsFundedCurrentAndPreviousFiscalYear.GroupBy(c => c.quarter)
                            .Select(c => new { Quarter = c.Key, Hours = c.Average(c=>c.dayCount) }).OrderBy(c => c.Quarter).ToList();




                if (clientsFundedCurrentAndPreviousFiscalYear != null)
                {
                    foreach (var clientList in clientsListFinal)
                    {
                        postFundingTimeUW.Add(new GetChartInfoDoubleViewModel
                        {
                            label = clientList.Quarter, 
                            value = Convert.ToDouble(clientList.Hours)
                        });
                    }
                }
                else
                {
                    postFundingTimeUW.Add(new GetChartInfoDoubleViewModel
                    {
                        label = $"No Quarters Available",
                        value = Convert.ToDouble(0)
                    });
                }
            }
            catch (Exception ex)
            {

            }

            return Json(postFundingTimeUW.OrderByDescending(u => u.label));
        }








        [HttpPost]
        public JsonResult GetPostFundingProcessingClientServices()
        {

            DateTime firstDayOfLastYear = new DateTime(DateTime.Now.Year - 1, 1, 1);

            var postFundingTimeClientServices = new List<GetChartInfoDoubleViewModel>();
            var ownerIdFromUserName = _userHelper.GetIDFromName(User.Identity.Name);
            try
            {

                var clientsFundedCurrentAndPreviousFiscalYear = _context.Clients
                                                    .Where(c => c.StageName.ToUpper() == "50-FUNDED"
                                                            && c.Initial_Funding >= firstDayOfLastYear
                                                            && c.File_to_Client_Services != null
                                                            && c.File_to_Mgmt_for_Review != null
                                                            && (!(c.File_to_Client_Services.Equals("1900-01-01 00:00:00.0000000"))
                                                                    && !(c.File_to_Mgmt_for_Review.Equals("1900-01-01 00:00:00.0000000"))
                                                                    )
                                                           )
                                                    .Select(c => new
                                                    {
                                                        quarter = QuarterHelper(c.Initial_Funding.Value.Month, c.Initial_Funding.Value.Year),
                                                        dayCount = (c.File_to_Mgmt_for_Review - c.File_to_Client_Services).Value.TotalDays
                                                    }).ToList();

                var clientsListFinal = clientsFundedCurrentAndPreviousFiscalYear.GroupBy(c => c.quarter)
                            .Select(c => new { Quarter = c.Key, Hours = c.Average(c => c.dayCount) }).OrderBy(c => c.Quarter).ToList();




                if (clientsFundedCurrentAndPreviousFiscalYear != null)
                {
                    foreach (var clientList in clientsListFinal)
                    {
                        postFundingTimeClientServices.Add(new GetChartInfoDoubleViewModel
                        {
                            label = clientList.Quarter,
                            value = Convert.ToDouble(clientList.Hours)
                        });
                    }
                }
                else
                {
                    postFundingTimeClientServices.Add(new GetChartInfoDoubleViewModel
                    {
                        label = $"No Quarters Available",
                        value = Convert.ToDouble(0)
                    });
                }
            }
            catch (Exception ex)
            {

            }

            return Json(postFundingTimeClientServices.OrderByDescending(u => u.label));
        }








        [HttpPost]
        public JsonResult GetPostFundingProcessingManagementReview()
        {

            DateTime firstDayOfLastYear = new DateTime(DateTime.Now.Year - 1, 1, 1);

            var postFundingTimeManagementReview = new List<GetChartInfoDoubleViewModel>();
            var ownerIdFromUserName = _userHelper.GetIDFromName(User.Identity.Name);
            try
            {

                var clientsFundedCurrentAndPreviousFiscalYear = _context.Clients
                                                    .Where(c => c.StageName.ToUpper() == "50-FUNDED"
                                                            && c.Initial_Funding >= firstDayOfLastYear
                                                            && c.Mgmt_Completes_Post_Funding_File_Review != null
                                                            && c.File_to_Mgmt_for_Review != null
                                                            && (!(c.Mgmt_Completes_Post_Funding_File_Review.Equals("1900-01-01 00:00:00.0000000"))
                                                                    && !(c.File_to_Mgmt_for_Review.Equals("1900-01-01 00:00:00.0000000"))
                                                                    )
                                                           )
                                                    .Select(c => new
                                                    {
                                                        quarter = QuarterHelper(c.Initial_Funding.Value.Month, c.Initial_Funding.Value.Year),
                                                        dayCount = (c.Mgmt_Completes_Post_Funding_File_Review - c.File_to_Mgmt_for_Review).Value.TotalDays
                                                    }).ToList();

                var clientsListFinal = clientsFundedCurrentAndPreviousFiscalYear.GroupBy(c => c.quarter)
                            .Select(c => new { Quarter = c.Key, Hours = c.Average(c => c.dayCount) }).OrderBy(c => c.Quarter).ToList();




                if (clientsFundedCurrentAndPreviousFiscalYear != null)
                {
                    foreach (var clientList in clientsListFinal)
                    {
                        postFundingTimeManagementReview.Add(new GetChartInfoDoubleViewModel
                        {
                            label = clientList.Quarter,
                            value = Convert.ToDouble(clientList.Hours)
                        });
                    }
                }
                else
                {
                    postFundingTimeManagementReview.Add(new GetChartInfoDoubleViewModel
                    {
                        label = $"No Quarters Available",
                        value = Convert.ToDouble(0)
                    });
                }
            }
            catch (Exception ex)
            {

            }

            return Json(postFundingTimeManagementReview.OrderByDescending(u => u.label));
        }








        [HttpPost]
        public JsonResult GetPostFundingTasksAllComplete()
        {

            DateTime firstDayOfLastYear = new DateTime(DateTime.Now.Year - 1, 1, 1);

            var postFundingTimeAllComplete = new List<GetChartInfoDoubleViewModel>();
            var ownerIdFromUserName = _userHelper.GetIDFromName(User.Identity.Name);
            try
            {

                var clientsFundedCurrentAndPreviousFiscalYear = _context.Clients
                                                    .Where(c => c.StageName.ToUpper() == "50-FUNDED"
                                                            && c.Initial_Funding >= firstDayOfLastYear
                                                            && c.All_Post_Funding_Tasks_Completed != null
                                                            && c.Initial_Funding != null
                                                            && (!(c.All_Post_Funding_Tasks_Completed.Equals("1900-01-01 00:00:00.0000000"))
                                                                    && !(c.Initial_Funding.Equals("1900-01-01 00:00:00.0000000"))
                                                                    )
                                                           )
                                                    .Select(c => new
                                                    {
                                                        quarter = QuarterHelper(c.Initial_Funding.Value.Month, c.Initial_Funding.Value.Year),
                                                        dayCount = (c.All_Post_Funding_Tasks_Completed - c.Initial_Funding).Value.TotalDays
                                                    }).ToList();

                var clientsListFinal = clientsFundedCurrentAndPreviousFiscalYear.GroupBy(c => c.quarter)
                            .Select(c => new { Quarter = c.Key, Hours = c.Average(c => c.dayCount) }).OrderBy(c => c.Quarter).ToList();




                if (clientsFundedCurrentAndPreviousFiscalYear != null)
                {
                    foreach (var clientList in clientsListFinal)
                    {
                        postFundingTimeAllComplete.Add(new GetChartInfoDoubleViewModel
                        {
                            label = clientList.Quarter,
                            value = Convert.ToDouble(clientList.Hours)
                        });
                    }
                }
                else
                {
                    postFundingTimeAllComplete.Add(new GetChartInfoDoubleViewModel
                    {
                        label = $"No Quarters Available",
                        value = Convert.ToDouble(0)
                    });
                }
            }
            catch (Exception ex)
            {

            }

            return Json(postFundingTimeAllComplete.OrderByDescending(u => u.label));
        }





        #endregion




        private static string QuarterHelper(int theMonth, int theYear)
        {
            if (theMonth <= 3)
                return $"{theYear} Q1";
            else if (theMonth <= 6)
                return $"{theYear} Q2";
            else if (theMonth <= 9)
                return $"{theYear} Q3";
            else if (theMonth <= 12)
                return $"{theYear} Q4";
            return "";
        }
    }
}
