using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.EntityFrameworkCore;
using AmeriForce.Models.Companies;
using AmeriForce.Data;
using AmeriForce.Helpers;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Hosting;
using AmeriForce.Models;
using System.IO;
using System.Web;

namespace AmeriForce.Controllers
{
    [Authorize]
    public class CompaniesController : Controller
    {
        private readonly ApplicationDbContext _context;
        private GuidHelper _guidHelper = new GuidHelper();
        private CompanyHelper _companyHelper;
        private UserHelper _userHelper;
        private LOVHelper _lovHelper;
        private UploadHelper _uploadHelper;
        private readonly IWebHostEnvironment _webHostEnvironment;

        public CompaniesController(ApplicationDbContext context, IWebHostEnvironment webHostEnvironment)
        {
            _context = context;
            _lovHelper = new LOVHelper(_context);
            _companyHelper = new CompanyHelper(_context);
            _userHelper = new UserHelper(_context);
            _webHostEnvironment = webHostEnvironment;
            _uploadHelper = new UploadHelper(_context, _webHostEnvironment);
        }

        // GET: Companies
        public async Task<IActionResult> Index(string? id)
        {
            var currentLetterOfAlphabet = (String.IsNullOrEmpty(id)) ? "A" : id.ToUpper();
            return View(await _context.Companies.Where(c=>c.Name.StartsWith(id)).OrderByDescending(c=>c.CreatedDate).ToListAsync());
        }

        // GET: Companies/Details/5
        public async Task<IActionResult> Details(string id)
        {
            var companyDetailsVM = new CompanyDetailsViewModel();
            if (id == null)
            {
                return NotFound();
            }

            var company = await _context.Companies
                .FirstOrDefaultAsync(m => m.ID == id);
            if (company != null)
            {
                var contacts = await _context.Contacts.Where(c => c.AccountId == company.ID).ToListAsync();
                var clients = await _context.Clients.Where(c => c.CompanyId == company.ID).OrderByDescending(c=>c.CreatedDate).ToListAsync();
                var referredClients = await _context.Clients.Where(c => c.Referring_Company == company.ID).OrderByDescending(c => c.CreatedDate).ToListAsync();
                var referredContacts = await _context.Contacts.Where(c => c.Referring_Company == company.ID).OrderByDescending(c => c.CreatedDate).ToListAsync();

                string companyFiles = GetCompanyFiles(id);
                ViewBag.CompanyFiles = companyFiles;

                companyDetailsVM.company = company;
                companyDetailsVM.contacts = contacts;
                companyDetailsVM.clients = clients;
                companyDetailsVM.referredClients = referredClients;
                companyDetailsVM.referredContacts = referredContacts;
            }

            if (company == null)
            {
                return NotFound();
            }

            return View(companyDetailsVM);
        }

        // GET: Companies/Create
        public IActionResult Create()
        {
            CompanyCreateViewModel createCompanyVM = new CompanyCreateViewModel();

            createCompanyVM.CompanyTypeList = _lovHelper.GetCompanyTypes();
            createCompanyVM.StateList = _lovHelper.GetStateList();
            createCompanyVM.SICCodesList = _lovHelper.GetSICCodesList();

            return View(createCompanyVM);
        }

        // POST: Companies/Create
        // To protect from overposting attacks, enable the specific properties you want to bind to, for 
        // more details, see http://go.microsoft.com/fwlink/?LinkId=317598.
        [HttpPost]
        [ValidateAntiForgeryToken]
        //public async Task<IActionResult> Create([Bind("ID,Name,Description,SICCode,CharterState,CreatedDate,LastModifiedDate,MailingAddress,MailingCity,MailingState,MailingPostalCode")] Company company)
        public async Task<IActionResult> Create(CompanyCreateViewModel companyCreateVM)
        {
            if (ModelState.IsValid)
            {
                var convertCompany = CreateCompany_ConvertToDataLayer(companyCreateVM.companyVM);
                if (companyCreateVM.companyVM.SICCodeManual != null)
                {
                    _companyHelper.AddNewSICCodeToList(companyCreateVM.companyVM.SICCodeManual);
                }
                string companyIDGenerated = _guidHelper.GetGUIDString("company");
                convertCompany.ID = companyIDGenerated;

                _context.Add(convertCompany);
                await _context.SaveChangesAsync();
                return RedirectToAction(nameof(Index));
            }
            return View(companyCreateVM);
        }

       

        // GET: Companies/Edit/5
        public async Task<IActionResult> Edit(string id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var company = await _context.Companies.FindAsync(id);
            if (company == null)
            {
                return NotFound();
            }

            CompanyEditViewModel editCompanyVM = new CompanyEditViewModel();

            var convertedCompany = EditCompany_ConvertToViewModel(company);
            editCompanyVM.companyVM = convertedCompany;

            editCompanyVM.CompanyTypeList = _lovHelper.GetCompanyTypes();
            editCompanyVM.StateList = _lovHelper.GetStateList();
            editCompanyVM.SICCodesList = _lovHelper.GetSICCodesList();


            return View(editCompanyVM);
        }

        // POST: Companies/Edit/5
        // To protect from overposting attacks, enable the specific properties you want to bind to, for 
        // more details, see http://go.microsoft.com/fwlink/?LinkId=317598.
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Edit(string? id, CompanyEditViewModel company)
        {
            if (id != company.companyVM.ID)
            {
                return NotFound();
            }

            if (ModelState.IsValid)
            {
                try
                {
                    var existingCompany = await _context.Companies.Where(c=>c.ID == id).FirstOrDefaultAsync();
                    if (existingCompany != null)
                    {
                        existingCompany.ID = company.companyVM.ID;
                        existingCompany.Name = company.companyVM.Name;
                        existingCompany.Description = company.companyVM.Description;
                        existingCompany.CompanyType = company.companyVM.CompanyType;
                        existingCompany.SICCode = (company.companyVM.SICCode == null) ? company.companyVM.SICCodeManual : company.companyVM.SICCode;
                        existingCompany.CharterState = company.companyVM.CharterState;
                        existingCompany.MailingAddress = company.companyVM.MailingAddress;
                        existingCompany.MailingCity = company.companyVM.MailingCity;
                        existingCompany.MailingState = company.companyVM.MailingState;
                        existingCompany.MailingPostalCode = company.companyVM.MailingPostalCode;
                        existingCompany.LastModifiedDate = DateTime.Now;
                        existingCompany.LastUpdatedBy = _userHelper.GetIDFromName(User.Identity.Name);
                    }
                    
                    if (company.companyVM.SICCodeManual != null)
                    {
                        _companyHelper.AddNewSICCodeToList(company.companyVM.SICCodeManual);    
                    }
                    await _context.SaveChangesAsync();
                }
                catch (DbUpdateConcurrencyException)
                {
                    if (!CompanyExists(company.companyVM.ID))
                    {
                        return NotFound();
                    }
                    else
                    {
                        throw;
                    }
                }
                return RedirectToAction(nameof(Index));
            }
            return View(company);
        }

        // GET: Companies/Delete/5
        public async Task<IActionResult> Delete(string id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var company = await _context.Companies
                .FirstOrDefaultAsync(m => m.ID == id);
            if (company == null)
            {
                return NotFound();
            }

            return View(company);
        }

        // POST: Companies/Delete/5
        [HttpPost, ActionName("Delete")]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> DeleteConfirmed(string id)
        {
            var company = await _context.Companies.FindAsync(id);
            _context.Companies.Remove(company);
            await _context.SaveChangesAsync();
            return RedirectToAction(nameof(Index));
        }


        //public async Task<IActionResult> MailMergeWordDoc(string id)
        //{
        //    var x = new MailMergeHelper(_context, _webHostEnvironment, id, "Contacts", "Form-Opp - Term Sheet - Standard.doc");
        //    x.WordDocumentMailMerge();

        //    return Content(x.ToString());
        //}


        public async Task<IActionResult> MergeContacts(string id)
        {
            ViewBag.CompanyName = _companyHelper.GetCompanyName(id);
            var contactsForMerge = GetContactsForMerge(id);
            if (contactsForMerge != null)
            {
                return View(contactsForMerge);
            }
            return View();
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> MergeContacts(IFormCollection collection)
        {
            string contactString = "";
            string x = "";
            foreach (string key in collection.Keys)
            {
                if (key == "IsChecked")
                {
                    contactString = collection[key];
                    List<string> contactList = new List<string>();
                    contactList = contactString.Split(',').ToList();
                }
            }
            return RedirectToAction("MergeChosenContacts", new { chosenContacts = contactString});
        }


        public ActionResult MergeChosenContacts(string chosenContacts)
        {
            List<string> contactList = new List<string>();
            List<Contact> mergeableContacts = new List<Contact>();
            var companyMergeContactsVM = new CompanyMergeContactsViewModel
            {
                ContactIDList = new List<string>(),
                FirstNameList = new List<string>(),
                LastNameList = new List<string>(),
                PhoneList = new List<string>(),
                MobilePhoneList = new List<string>(),
                EmailList = new List<string>(),
                OwnerList = new List<OwnerInfo>()
            };

            if (chosenContacts != null)
            {
                contactList = chosenContacts.Split(',').ToList();
            }

            foreach (string contact in contactList)
            {
                var newContact = _context.Contacts.Where(c => c.Id == contact).FirstOrDefault();
                mergeableContacts.Add(newContact);
            }

            for (int i = 0; i < mergeableContacts.Count(); i++)
            {
                companyMergeContactsVM.ContactIDList.Add(mergeableContacts[i].Id.ToString());
                companyMergeContactsVM.FirstNameList.Add(mergeableContacts[i].FirstName.ToString());
                companyMergeContactsVM.LastNameList.Add(mergeableContacts[i].LastName);
                companyMergeContactsVM.PhoneList.Add(mergeableContacts[i].Phone);
                companyMergeContactsVM.MobilePhoneList.Add(mergeableContacts[i].MobilePhone);
                companyMergeContactsVM.EmailList.Add(mergeableContacts[i].Email);
                var ownerInfo = new OwnerInfo()
                {
                    OwnerID = mergeableContacts[i].OwnerId,
                    OwnerName = _userHelper.GetNameFromID(mergeableContacts[i].OwnerId),
                };
                companyMergeContactsVM.OwnerList.Add(ownerInfo);
            }

            ViewBag.CompanyName = _companyHelper.GetCompanyName(mergeableContacts.FirstOrDefault().AccountId);

            return View(companyMergeContactsVM);
        }


        [HttpPost]
        [ValidateAntiForgeryToken]
        public ActionResult MergeChosenContacts(CompanyMergeContactsViewModel companyMergeContactsViewModel, IFormCollection collection)
        {
            var contactid = collection["cbContactID"].ToString();
            var fname = collection["cbFirstName"];
            var lname = collection["cbLastName"];
            var phone = collection["cbPhone"];
            var mobile = collection["cbMobilePhone"];
            var email = collection["cbEmail"];
            var ownerid = collection["cbOwner"];

            var contactOption0 = collection["cbContact0"].ToString();
            var contactOption1 = collection["cbContact1"].ToString();
            var contactOption2 = collection["cbContact2"].ToString();

            var listPossibleContactOptions = new List<string>();
            if (contactOption0 != null) { listPossibleContactOptions.Add(contactOption0); }
            if (contactOption1 != null) { listPossibleContactOptions.Add(contactOption1); }
            if (contactOption2 != null) { listPossibleContactOptions.Add(contactOption2); }

            var contact = _context.Contacts.Where(c => c.Id == contactid).FirstOrDefault();
            var contactsNotChosen = listPossibleContactOptions.Where(l => l.Equals(contactid) == false);


            if (contact != null)
            {
                contact.FirstName = fname;
                contact.LastName = lname;
                contact.Phone = phone;
                contact.MobilePhone = mobile;
                contact.Email = email;
                contact.OwnerId = ownerid;


                _context.AuditTrails.Add(new AuditTrail
                {
                    OriginalValue = "--",
                    CurrentValue = "Data updated via Contact Merge",
                    EnteredBy = _userHelper.GetIDFromName(User.Identity.Name),
                    EntityID = contact.Id,
                    EnteredByName = _userHelper.GetNameFromUserName(User.Identity.Name),
                    EntityName = "Contact",
                    FieldName = "Relationship Status (via Merge Contacts)",
                    UpdateDate = DateTime.Now,
                });

            }

            if (contactsNotChosen.Count() > 0)
            {
                foreach(var contactNotChosen in contactsNotChosen)
                {
                    var contactInfo = _context.Contacts.Where(c => c.Id == contactNotChosen).FirstOrDefault();
                    if (contactInfo != null)
                    {
                        _context.AuditTrails.Add(new AuditTrail { 
                            OriginalValue = contactInfo.Relationship_Status,
                            CurrentValue = $"Merged with contact {fname} {lname} and is now dead and has been deleted.",
                            EnteredBy = _userHelper.GetIDFromName(User.Identity.Name),
                            EntityID = contactInfo.Id,
                            EnteredByName = _userHelper.GetNameFromUserName(User.Identity.Name),
                            EntityName = "Contact",
                            FieldName = "Relationship Status (via Merge Contacts)",
                            UpdateDate = DateTime.Now,  
                        });
                        //contactInfo.Relationship_Status = "Dead";
                        //contactInfo.Rating_Sort = "D";
                        _context.Remove(contactInfo);
                    }
                }
            }


            _context.SaveChanges();

            return RedirectToAction("Details", "Companies", new { id = contact.AccountId, uploadStatus = "SUCCESS" });
        }



        [HttpPost, ActionName("Upload")]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Upload(IFormCollection collection)
        {
            var fileUploadModel = new FileUploadViewModel();
            //var fileDescription = collection["upload_FileName"];
            var companyID = Convert.ToString(collection["uploadCompanyID"]);
            var fileUser = User.Identity.Name;
            var userFullName = User.Identity.Name;

            _uploadHelper.CreatedocumentDirectory(companyID, "Companies");
            string webRootPath = _webHostEnvironment.WebRootPath;
            var fileLocation = $"Documents/Companies/{companyID}";
            var uploadedFiles = HttpContext.Request.Form.Files;

            var user = _context.Users.SingleOrDefault(u => u.UserName == userFullName);

            try
            {
                List<string> fileUploads = new List<string>();
                foreach (IFormFile uploadedFile in uploadedFiles)
                {
                    string fileName = Path.GetFileName(uploadedFile.FileName);
                    fileName = fileName.Replace("'", "\\'");
                    using (FileStream stream = new FileStream(Path.Combine(webRootPath, fileLocation, fileName), FileMode.Create))
                    {
                        uploadedFile.CopyTo(stream);

                        fileUploads.Add(fileName);
                        ViewBag.UploadStatus += string.Format("<b>{0}</b> uploaded.<br />", fileName);
                    }
                }

                return RedirectToAction("Details", "Companies", new { id = companyID, uploadStatus = "SUCCESS" });
            }
            catch
            {
                ViewBag.FileUploadSuccess = "Fail";
                return View();
            }
        }




        #region JSON Calls
        [HttpPost]
        public JsonResult GetCompanyChartInfo()
        {
            var companies = new List<CompanyIndexViewModel>();
            try
            {
                var currentCompanies = _context.Companies.OrderByDescending(c=>c.LastModifiedDate).ToList();
                if (currentCompanies.Count > 0)
                {
                    foreach (var currentCompany in currentCompanies)
                    {
                        var currentDescription = (currentCompany.Description != null) ? currentCompany.Description.Replace("<br>", "\n") : "";
                        companies.Add(new CompanyIndexViewModel
                        {
                            ID = currentCompany.ID,
                            name = currentCompany.Name,
                            companytype = currentCompany.CompanyType,
                            description = $"{currentDescription}",
                            mailingcity = currentCompany.MailingCity,
                            state = currentCompany.CharterState,
                            lastmodifieddate = currentCompany.LastModifiedDate
                        });
                    }
                }
            }
            catch (Exception ex)
            {

            }

            return Json(companies);
        }

        #endregion



        private bool CompanyExists(string id)
        {
            return _context.Companies.Any(e => e.ID == id);
        }


        // GET UPLOADED FILES
        internal string GetCompanyFiles(string id)
        {
            var returnString = "";

            string webRootPath = _webHostEnvironment.WebRootPath;
            var fileLocation = $"Documents/Companies/{id}";
            var fileTypeFontAwesome = "file";
            var colorFontAwesome = "80a7d8";

            try
            {
                returnString += "<div class='container'><div class='row'><table class='table table-condensed table-hover table-striped' style='width:100%;padding:0px;'>";

                var files = new DirectoryInfo(Path.Combine(webRootPath, fileLocation)).GetFiles().OrderByDescending(f => f.CreationTime);

                foreach (var f in files)
                {
                    var fileInfo = new FileInfo(f.ToString());
                    string scrubbedF = f.ToString().Replace("'", "\\'");

                    if (fileInfo.Extension.ToUpper().Contains("PDF"))
                    {
                        fileTypeFontAwesome = "file-pdf";
                        colorFontAwesome = "ff0000";
                    }

                    if (fileInfo.Extension.ToUpper().Contains("DOC"))
                    {
                        fileTypeFontAwesome = "file-word";
                        colorFontAwesome = "0078d7 ";
                    }

                    if (fileInfo.Extension.ToUpper().Contains("XLS") || fileInfo.Extension.ToUpper().Contains("CSV"))
                    {
                        fileTypeFontAwesome = "file-excel";
                        colorFontAwesome = "1D6F42";
                    }

                    if (fileInfo.Extension.ToUpper().Contains("PNG") || fileInfo.Extension.ToUpper().Contains("JPG") || fileInfo.Extension.ToUpper().Contains("JPEG")
                                || fileInfo.Extension.ToUpper().Contains("GIF") || fileInfo.Extension.ToUpper().Contains("TIFF"))
                    {
                        fileTypeFontAwesome = "file-image";
                        colorFontAwesome = "999";
                    }

                    //returnString += "<a href='../../Images/DecisionLogicReports/" + Path.GetFileName(f) + "' target='_blank'><span class='glyphicon glyphicon-file' data-toggle='tooltip' title='" + Path.GetFileName(f) + "' style='color:#80a7d8;'></span></a>";
                    //returnString += String.Format("<a href='../../Uploads/CBR/{0}/{1}' target='_blank'><span class='glyphicon glyphicon-file' data-toggle='tooltip' title='{1}' style='color:#80a7d8;'></span></a><br>", id, Path.GetFileName(f));

                    returnString += $@"<tr><td style='width:5%;padding:3px;' class='leftTextAlign'>
                                            <i class='fa fa-{fileTypeFontAwesome}' data-toggle='tooltip' title='{1}' style='color:#{colorFontAwesome};font-size:14px;padding:3px;'></i></td>
                                                <td class='leftTextAlign' style='width:60%;padding:3px;'><a href='../../Documents/Contacts/{id}/{Path.GetFileName(f.ToString()).Replace("'", HttpUtility.UrlEncode("'"))}' target='_blank'><span style='font-size:12px;'>{Path.GetFileName(f.ToString())}</span>
                                                </a></td>
                                                <td style='width:35%;padding:3px;'>Uploaded: {fileInfo.LastWriteTime.ToString()}</td>
                                                </tr>";

                    //fileInfo.LastWriteTime.ToString() + "</tr></table></div></div>", id, Path.GetFileName(f), "<b>" + Path.GetFileName(f) + "</b><br>Uploaded: " +
                    //fileInfo.LastWriteTime.ToString() + "<br>Last Opened: " + fileInfo.LastAccessTime.ToString(), fileTypeFontAwesome, colorFontAwesome);
                }
                returnString += "</table></div></div>";
            }
            catch
            {
                return "<div class='well well-sm' style='margin:2px;'>No Files Yet</div>";
            }
            return returnString;

        }




        #region Company Validation
        private Company CreateCompany_ConvertToDataLayer(CompanyCreateIndividualCompanyViewModel company)
        {
            var returnCompany = new Company()
            {
                Name = company.Name,
                Description = company.Description,
                CompanyType = company.CompanyType,
                SICCode = (company.SICCode == null) ? company.SICCodeManual : company.SICCode,
                CharterState = company.CharterState,
                MailingAddress = company.MailingAddress,
                MailingCity = company.MailingCity,
                MailingState = company.MailingState,
                MailingPostalCode = company.MailingPostalCode,
                CreatedBy = _userHelper.GetIDFromName(User.Identity.Name),
                CreatedDate = DateTime.Now
            };
            return returnCompany;
        }

        private CompanyEditIndividualCompanyViewModel EditCompany_ConvertToViewModel(Company company)
        {
            var returnCompanyVM = new CompanyEditIndividualCompanyViewModel()
            {
                ID = company.ID,
                Name = company.Name,
                Description = company.Description,
                CompanyType = company.CompanyType,
                SICCode = company.SICCode,
                CharterState = company.CharterState,
                MailingAddress = company.MailingAddress,
                MailingCity = company.MailingCity,
                MailingState = company.MailingState,
                MailingPostalCode = (company.MailingPostalCode==null)?"": company.MailingPostalCode.ToString(),
                CreatedDate = company.CreatedDate,
                CreatedBy = company.CreatedBy,
                LastModifiedDate = company.LastModifiedDate,
                LastUpdatedBy = _userHelper.GetIDFromName(User.Identity.Name),
            };
            return returnCompanyVM;
        }


        private List<Contact> GetContactsForMerge(string companyID)
        {
            List<Contact> activeContacts;
            activeContacts = _context.Contacts.Where(c => c.AccountId == companyID && c.Relationship_Status != "Dead").ToList();
            return activeContacts;
        }




        [AcceptVerbs("Get", "Post")]
        public async Task<IActionResult> DoesCompanyExist([Bind(Prefix = "companyVM.name")] string name)
        {
            using (_context)
            {
                var company = await _context.Companies.FirstOrDefaultAsync(t => t.Name == name);
                if (company == null)
                {
                    return Json(true);
                }
                return Json($"{name} is already in use...");
            }
        }
        #endregion





    }
}
