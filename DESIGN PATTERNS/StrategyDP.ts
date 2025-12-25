// Statement: create a code base that can handle multiple options for payment completion.
//Step 1: interface for all payment strategies
interface PaymentStrategy{
    performPayment(amount: number): void;
}

//Step 2: all concrete strategies
class UPIPayment implements PaymentStrategy{
    performPayment(amount: number): void {
        console.log(`UPI Payment of ${amount} done!`);
    }
}
class CardPayment implements PaymentStrategy{
    performPayment(amount: number): void {
        console.log(`Card Payment of ${amount} done!`);
    }
}

//Step 3: context class
class Payment{
    paymentStrategy: PaymentStrategy;
    constructor(paymentStrategy: PaymentStrategy){
        this.paymentStrategy = paymentStrategy;
    }
    setStrategy(paymentStrategy: PaymentStrategy): void{
        this.paymentStrategy = paymentStrategy;
    }
    process(amount: number): void{
        this.paymentStrategy.performPayment(amount);
    }
}

//Step 4: client code
const payment1 = new Payment(new UPIPayment());
payment1.process(5000);
payment1.setStrategy(new CardPayment());
payment1.process(2000);