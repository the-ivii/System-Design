interface Notifier{
    send(message: string): void;
}

class Email implements Notifier{
    send(message: string): void{
        console.log(`Sending email: ${message}`);
    }
}

class SMS implements Notifier{
    send(message: string): void{
        console.log(`Sending SMS: ${message}`);
    }
}

class PushNotification implements Notifier{
    send(message: string): void{
        console.log(`Sending Push Notification: ${message}`);
    }
}

class NotificationServices{
    send(notifier: Notifier, message: string): void{
        notifier.send(message);
    }
}

const email = new Email();
const sms = new SMS();
const push = new PushNotification();
const notification = new NotificationServices();
notification.send(email, 'Heyy!');
notification.send(sms,'Hello SMS!');
notification.send(push,'Oh yes push!');