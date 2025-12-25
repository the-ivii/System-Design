class Report {
    generate():string{
        return "report Content Generated";
    }
    print(report : string):void{
        console.log(`${report} printed`);
    }
    saveToFile(report : string):void{
        console.log(`${report} saved to file`);
    }
}

const report = new Report();
console.log(report.generate());
report.print(report.generate());
report.saveToFile(report.generate());