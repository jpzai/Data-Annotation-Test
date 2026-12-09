using System;
using Microsoft.EntityFrameworkCore.Migrations;

namespace AmeriForce.Data.Migrations
{
    public partial class AddClientProfileInfoToClients : Migration
    {
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<DateTime>(
                name: "Client_Profile_Issued",
                table: "Clients",
                nullable: true);

            migrationBuilder.AddColumn<DateTime>(
                name: "Client_Profile_Received",
                table: "Clients",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "LeadStatus",
                table: "Clients",
                nullable: true);
        }

        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Client_Profile_Issued",
                table: "Clients");

            migrationBuilder.DropColumn(
                name: "Client_Profile_Received",
                table: "Clients");

            migrationBuilder.DropColumn(
                name: "LeadStatus",
                table: "Clients");
        }
    }
}
