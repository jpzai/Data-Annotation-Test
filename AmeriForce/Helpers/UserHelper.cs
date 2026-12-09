using AmeriForce.Data;
using Microsoft.AspNetCore.Http;
using System;
using System.Linq;

namespace AmeriForce.Helpers
{
    public class UserHelper
    {
        private readonly ApplicationDbContext _context;
        private readonly IHttpContextAccessor _httpContextAcessor;
        private readonly string _username;

        public UserHelper(ApplicationDbContext context)
        {
            _context = context;
        }
        public UserHelper()
        {

        }

        public string GetNameFromID(string id)
        {
            string userName = "";

            var user = _context.Users.Where(u => u.Id == id).FirstOrDefault();
            if (user != null)
            {
                userName = $"{user.FirstName} {user.LastName}";
            }

            return userName;
        }


        public string GetIDFromName(string name)
        {
            string userID = "";
            
                var user = _context.Users.Where(u => u.UserName == name).FirstOrDefault();
                if (user != null)
                {
                    userID = $"{user.Id}";
                }
            
            return userID;
        }


        public string GetNameFromEmail(string userName)
        {
            string userFLName = "";
            
                var user = _context.Users.Where(u => u.UserName == userName).FirstOrDefault();
                if (user != null)
                {
                    userFLName = $"{user.FirstName} {user.LastName}";
                }
            
            return userFLName;
        }


        public string GetEmailFromUserName(string userName)
        {
            string userEmail = "";
            
                var user = _context.Users.Where(u => u.UserName == userName).FirstOrDefault();
                if (user != null)
                {
                    userEmail = $"{user.Email}";
                }
            
            return userEmail;
        }


        public string GetNameFromUserName(string userName)
        {
            string userFullName = "";

            var user = _context.Users.Where(u => u.UserName == userName).FirstOrDefault();
            if (user != null)
            {
                userFullName = $"{user.FirstName} {user.LastName}";
            }

            return userFullName;
        }

        public UserEmailSignature GetUserInfoForEmailSignature(string userName)
        {
            var userEmailSignature = new UserEmailSignature();

            var user = _context.Users.Where(u => u.UserName == userName).FirstOrDefault();
            if (user != null)
            {
                userEmailSignature.FirstName = $"{user.FirstName}";
                userEmailSignature.LastName = $"{user.LastName}";
                userEmailSignature.Title = $"{user.Title}";
                userEmailSignature.Phone = $"{user.Phone}";
                userEmailSignature.Email = userName;
                userEmailSignature.Ext = (user.Phone == "(713) 863-8300") ? $" Ext. {user.Extension}" : "";
            }

            return userEmailSignature;

        }

        public string GetDepartmentFromUserName(string userName)
        {
            string userDepartment = "";

            var user = _context.Users.Where(u => u.UserName == userName).FirstOrDefault();
            if (user != null)
            {
                userDepartment = $"{user.Department}";
            }

            return userDepartment;
        }


        //public string GetNameForAudit(IHttpContextAccessor httpContextAccessor)
        //{
        //    string userFullName = "";

        //    var user = _context.Users.Where(u => u.UserName == User.Identity.Name).FirstOrDefault();
        //    if (user != null)
        //    {
        //        userFullName = $"{user.FirstName} {user.LastName}";
        //    }

        //    return userFullName;
        //}


    }

    public class UserEmailSignature
    {
        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string Title { get; set; }
        public string Phone { get; set; }
        public string Ext { get; set; }
        public string Email { get; set; }
    }
}
