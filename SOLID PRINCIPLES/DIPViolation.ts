class MySQLDb{
    save(data: string): void{
        console.log(`Saving data to MySQL: ${data}`);
    }
}
class UserService {
    db = new MySQLDb();
    saveUser(user: string): void{
        this.db.save(user);
    }
}
const userService = new UserService();
userService.saveUser("John Doe");
userService.saveUser("Jane Doe");
userService.saveUser("John Smith");
