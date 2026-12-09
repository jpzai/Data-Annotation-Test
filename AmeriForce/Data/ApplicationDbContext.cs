using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Text;
using AmeriForce.Models.Test;
using AmeriForce.Data;
using System.Linq;
using AmeriForce.Models.Audit;
using Microsoft.AspNetCore.Http;
using System.Web;
using AmeriForce.Helpers;
using Microsoft.EntityFrameworkCore.Infrastructure;
using System.Security.Claims;
using System.Threading.Tasks;
using System.Threading;

namespace AmeriForce.Data
{
    public class ApplicationDbContext : IdentityDbContext<ApplicationUser>
    {
        private UserHelper _userHelper;
      
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
            _userHelper = new UserHelper(this);
        }

        public override int SaveChanges()
        {
           
            var auditAllModifications = new List<AuditTrail>();

            var modifiedEntities = ChangeTracker.Entries()
                .Where(p => p.State == EntityState.Modified).ToList();

            var addedEntities = ChangeTracker.Entries()
                .Where(p => p.State == EntityState.Added).ToList();

            var now = DateTime.UtcNow;

            var httpContextAccessor = this.GetService<IHttpContextAccessor>();
            var userId = httpContextAccessor.HttpContext?.User
                                   .FindFirst(ClaimTypes.NameIdentifier).Value;

            foreach (var change in modifiedEntities)
            {
                var entityName = change.Entity.GetType().Name;
                var entityID = "";
                //var primaryKey = GetPrimaryKeyValue(change);

                foreach (var prop in change.OriginalValues.Properties)
                {
                    if (prop.GetColumnName() == "Id")
                    {
                        entityID = change.OriginalValues[prop]?.ToString();
                    }


                    var originalValue = change.OriginalValues[prop]?.ToString();
                    var currentValue = change.CurrentValues[prop]?.ToString();
                    var x = 1;
                    if (originalValue != currentValue) //Only create a log if the value changes
                    {
                        var originalValueHumanReadable = MakeAuditHumanReadable(prop.GetColumnName(), originalValue);
                        var currentValueHumanReadable = MakeAuditHumanReadable(prop.GetColumnName(), currentValue);
                        //Create the Change Log
                        var xk = 1;
                        var status = $"{prop.GetColumnName()} was {originalValueHumanReadable} changed to {currentValueHumanReadable}";
                        var auditEntry = new AuditTrail
                        {
                            EntityID = entityID,
                            EntityName = entityName,
                            FieldName = prop.GetColumnName(),
                            OriginalValue = originalValueHumanReadable,
                            CurrentValue = currentValueHumanReadable,
                            EnteredBy = userId,
                            EnteredByName = _userHelper.GetNameFromID(userId)

                        };
                        auditAllModifications.Add(auditEntry);
                    }
                }
            }
            this.AuditTrails.AddRange(auditAllModifications);
            return base.SaveChanges();
        }

        private string MakeAuditHumanReadable(string columnName, string value)
        {
            if (value == "")
            {
                value = "---";
            }


            switch (columnName)
            {
                case "OwnerId": case "LastModifiedById":
                    return _userHelper.GetNameFromID(value);
                default:
                    return value;
            }
            return "";
        }

        public override Task<int> SaveChangesAsync(bool acceptAllChangesOnSuccess,
            CancellationToken cancellationToken = new CancellationToken())
        {

            var auditAllModifications = new List<AuditTrail>();

            var modifiedEntities = ChangeTracker.Entries()
                .Where(p => p.State == EntityState.Modified).ToList();

            var addedEntities = ChangeTracker.Entries()
                .Where(p => p.State == EntityState.Added).ToList();

            var now = DateTime.UtcNow;

            var httpContextAccessor = this.GetService<IHttpContextAccessor>();
            var userId = httpContextAccessor.HttpContext?.User
                                   .FindFirst(ClaimTypes.NameIdentifier).Value;

            foreach (var change in modifiedEntities)
            {
                var entityName = change.Entity.GetType().Name;
                var entityID = "";
                //var primaryKey = GetPrimaryKeyValue(change);

                foreach (var prop in change.OriginalValues.Properties)
                {
                    if (prop.GetColumnName().ToUpper() == "ID")
                    {
                        entityID = change.OriginalValues[prop]?.ToString();
                    }


                    var originalValue = change.OriginalValues[prop]?.ToString();
                    var currentValue = change.CurrentValues[prop]?.ToString();
                    var x = 1;
                    if (originalValue != currentValue) //Only create a log if the value changes
                    {
                        //Create the Change Log
                        var xk = 1;
                        var status = $"{prop.GetColumnName()} was {originalValue} changed to {currentValue}";
                        var auditEntry = new AuditTrail
                        {
                            EntityID = entityID,
                            EntityName = entityName,
                            FieldName = prop.GetColumnName(),
                            OriginalValue = originalValue,
                            CurrentValue = currentValue,
                            EnteredBy = userId,
                            EnteredByName = _userHelper.GetNameFromID(userId)

                        };
                        auditAllModifications.Add(auditEntry);
                    }
                }
            }
            this.AuditTrails.AddRange(auditAllModifications);
            return base.SaveChangesAsync(acceptAllChangesOnSuccess, cancellationToken);
        }



        public DbSet<TestCompany> TestCompany { get; set; }
        public DbSet<Client> Clients { get; set; }
        public DbSet<ClientContactRole> ClientContactRoles { get; set; }
        public DbSet<ClientStage> ClientStages { get; set; }
        public DbSet<Company> Companies { get; set; }
        public DbSet<Contact> Contacts { get; set; }
        public DbSet<CRMTask> CRMTasks { get; set; }
        public DbSet<EmailMessage> EmailMessages { get; set; }
        public DbSet<Facility> Facilities { get; set; }
        public DbSet<LOV_ClientStatus> LOV_ClientStatus { get; set; }
        public DbSet<LOV_ReferralType> LOV_ReferralType { get; set; }
        public DbSet<LOV_State> LOV_State { get; set; }
        public DbSet<LOV_TaskType> LOV_TaskType { get; set; }
        public DbSet<LOV_TemplateType> LOV_TemplateType { get; set; }
        public DbSet<NewInitialDeal> NewInitialDeals { get; set; }
        public DbSet<SICCode> SICCodes { get; set; }
        public DbSet<LOV_RelationshipStatus> LOV_RelationshipStatuses { get; set; }
        public DbSet<LOV_TagGradeSort> LOV_TagGradeSorts { get; set; }
        public DbSet<LOV_UpdateNeeded> LOV_UpdateNeededs { get; set; }
        public DbSet<LOV_MailingList> LOV_MailingLists { get; set; }
        public DbSet<LOV_CompanyType> LOV_CompanyTypes { get; set; }
        public DbSet<ClientType> LOV_ClientTypes { get; set; }
        public DbSet<AuditTrail> AuditTrails { get; set; }
        public DbSet<LOV_LeadStatus> LOV_LeadStatuses { get; set; }

    }
}
