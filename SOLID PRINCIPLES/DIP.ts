interface Database{
    save(data: string): void;
}
class MySQLDb implements Database{
    save(data: string): void {
        console.log("Saving to MySQL DB "+data);
    }
}
class MongoDB implements Database{
    save(data: string): void {
        console.log(`Saving to Mongo DB ${data}`);
    }
}

class UserService{
    private db: Database;
    constructor(db: Database){
        this.db = db;
    }
    saveToDB(data: string){
        this.db.save(data);
    }
}

const user1 = new UserService(new MySQLDb);
user1.saveToDB("John Doe");
const user2 = new UserService(new MongoDB);
user2.saveToDB("Jannet");