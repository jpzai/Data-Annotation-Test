using Microsoft.AspNetCore.Mvc;

namespace AmeriForce.Controllers
{
    public class AdminController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}
