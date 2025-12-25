//Step 1: Subject interface
interface Subject{
    attach(observer: Observer):void;
    detach(observer: Observer):void;
    notify():void;
}

//Step 2: Observer interface
interface Observer{
    update(subject: Subject):void;
}

//Step 3: Concrete Subject
class WeatherStation implements Subject{
    observers:Observer[] = [];
    attach(observer: Observer): void {
        if(!this.observers.includes(observer)){
            this.observers.push(observer);
            console.log("New observer added");
        }
    }
    detach(observer: Observer): void {
        const idx = this.observers.indexOf(observer);
        if(idx != -1){
            this.observers.splice(idx, 1);
            console.log("Observer removed");
        }
        else{
            console.log("Observer does not exist");
        }
    }
    notify(): void {
        for(const observer of this.observers){
            observer.update(this);
        }
    }
    listAllObservers(){
        console.log(this.observers);
    }
}

//Step 4: concrete observers
class SmartPhone implements Observer{
    update(subject: Subject): void {
        console.log("Update recieved from "+subject+" at smartphone");
    }
}
class Laptop implements Observer{
    update(subject: Subject): void {
        console.log("Update recieved from "+subject+" at Laptop");
    }
}
class Tablet implements Observer{
    update(subject: Subject): void {
        console.log("Update recieved from "+subject+" at Tablet");
    }
}

//Step 5: client code
const weatherStation = new WeatherStation();
const phone = new SmartPhone();
const laptop = new Laptop();
const tab = new Tablet();
weatherStation.attach(phone);
weatherStation.attach(laptop);
weatherStation.attach(tab);
weatherStation.notify();
weatherStation.listAllObservers();
weatherStation.detach(laptop);
weatherStation.notify();
weatherStation.listAllObservers();