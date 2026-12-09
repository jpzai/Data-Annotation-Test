using AmeriForce.Data;

namespace AmeriForce.Models.Clients
{
    public class ClientMailMergeViewModel
    {
        public Client client { get; set; }
        public Contact contact { get; set; }
        public Company company { get; set; }
        public Contact referringContact { get; set; }
        public Company referringCompany { get; set; }
        public ApplicationUser owner { get; set; }
        public string TemplateFileName { get; set; }
    }
}

