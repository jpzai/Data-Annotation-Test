using System;

namespace AmeriForce.Models.Audit
{
    public class AuditEntryViewModel
    {
        public int ID { get; set; }
        public string EntityID { get; set; }
        public string EntityName { get; set; }
        public string FieldName { get; set; }
        public string OriginalValue { get; set; }
        public string CurrentValue { get; set; }
        public string EnteredBy { get; set; }
        public DateTime UpdateDate { get; set; }
    }
}
