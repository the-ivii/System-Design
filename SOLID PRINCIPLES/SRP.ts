class Report {
    generate():string{
        return "Report content generated";
    }
}
class ReportPrinter{
    printReport(report: Report):void{
    console.log("Printing report");
    }
}
class ReportSaver{
    savereport(report: Report):void{
        console.log("Saving report");
    }
}

const report = new Report();
console.log(report.generate());
const reportPrinter = new ReportPrinter();
reportPrinter.printReport(report);
const reportSaver = new ReportSaver();
reportSaver.savereport(report);