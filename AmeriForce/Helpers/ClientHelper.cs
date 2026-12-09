using AmeriForce.Data;
using System.Linq;

namespace AmeriForce.Helpers
{
    public class ClientHelper
    {
        private readonly ApplicationDbContext _context;

        public ClientHelper(ApplicationDbContext context)
        {
            _context = context;
        }

        public string GetClientName(string id)
        {
            string clientName = "";
            if (id != "")
            {
                var clientNameTemp = _context.Clients.Where(c => c.Id == id).FirstOrDefault();
                if (clientNameTemp != null)
                {
                    clientName = _context.Clients.Where(c => c.Id == id).FirstOrDefault().Name;
                }
            }
            return clientName;
        }
    }
}
