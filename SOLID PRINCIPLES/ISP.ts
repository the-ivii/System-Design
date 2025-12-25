interface Printer{
    print(): void;
}

interface FaxMachine{
    fax(): void;
}
class OldPrinter implements Printer{
    print(): void {
        console.log("Old printer is printing...");
    }
}
class NewPrinter implements Printer, FaxMachine{
    print(): void {
        console.log("New printer is printing...");
    }
    fax(): void {
        console.log("New printer is faxing...");
    }
}

const old = new OldPrinter();
const newP = new NewPrinter();
old.print();
newP.print();
newP.fax();