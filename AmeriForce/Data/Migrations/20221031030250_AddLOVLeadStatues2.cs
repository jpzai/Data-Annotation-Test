using Microsoft.EntityFrameworkCore.Migrations;

namespace AmeriForce.Data.Migrations
{
    public partial class AddLOVLeadStatues2 : Migration
    {
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "ClientStatus",
                table: "LOV_LeadStatuses");

            migrationBuilder.AddColumn<string>(
                name: "LeadStatus",
                table: "LOV_LeadStatuses",
                nullable: true);
        }

        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "LeadStatus",
                table: "LOV_LeadStatuses");

            migrationBuilder.AddColumn<string>(
                name: "ClientStatus",
                table: "LOV_LeadStatuses",
                type: "nvarchar(max)",
                nullable: true);
        }
    }
}
