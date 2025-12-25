interface Machine{
    print(): void;
    fax(): void;
}
class OldPrinter implements Machine{
    print(): void {
        console.log("Print");
    }
    fax(): void {
        throw new Error("Old printer cannot fax");
    }
}
class NewPrinter implements Machine{
    print(): void {
        console.log("Print");
    }
    fax(): void {
        console.log("Fax");
    }
}
const oldPrinter = new OldPrinter();
const newPrinter = new NewPrinter();
oldPrinter.print();
newPrinter.fax();
newPrinter.print();
oldPrinter.fax();