namespace AmeriForce.Models.Home
{
    public class GetChartInfoViewModel
    {
        public string bdo { get; set; }
        public int valueCount { get; set; }
    }

    public class GetChartInfoDoubleViewModel
    {
        public string label { get; set; }
        public double value { get; set; }
    }

    public class GetChartInfoUpdateNeededViewModel
    {
        public string label { get; set; }
        public string value { get; set; }
    }

    public class GetChartInfoUnderwritingClientTypesViewModel
    {
        public string Quarter { get; set; }
        public double ABL { get; set; }
        public double RealEstate { get; set; }
        public double Factoring { get; set; }
    }
}
