class NotificationServices{
    send(type: string, message:string): void{
        if(type === 'email'){
            console.log(`Sending email: ${message}`);
        }else if(type === 'sms'){
            console.log(`Sending SMS: ${message}`);
        }else if(type === 'push'){
            console.log(`Sending Push Notification: ${message}`);
        }
    }
}

const notify = new NotificationServices();
notify.send('email', 'Hello, how are you?: email');
notify.send('sms', 'Hello, how are you?: sms');
notify.send('push', 'Hello, how are you?: push');

// This is a violation of the Open/Closed Principle because we are adding new types of notifications without modifying the existing code.
// We should add a new class for each new type of notification and extend the NotificationServices class.