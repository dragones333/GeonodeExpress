const faker = require("faker");

class UsersService {
  constructor() {
    this.users = [];

    for (let i = 1; i <= 10; i++) {
      this.users.push({
        id: i,
        name: faker.name.findName(),
        username: faker.internet.userName(),
        password: faker.internet.password(),
        email: faker.internet.email(),
        active: true
      });
    }
  }

  getAll() {
    return this.users;
  }

  getById(id) {
    return this.users.find(u => u.id == id);
  }

  create(data) {
    const newUser = {
      id: this.users.length > 0 ? this.users[this.users.length - 1].id + 1 : 1,
      ...data
    };
    this.users.push(newUser);
    return newUser;
  }

  update(id, body) {
    const index = this.users.findIndex(u => u.id == id);
    if (index === -1) throw new Error("User Not Found");

    this.users[index] = { ...this.users[index], ...body };
    return this.users[index];
  }

  delete(id) {
    const index = this.users.findIndex(u => u.id == id);
    if (index === -1) throw new Error("User Not Found");

    const deleted = this.users.splice(index, 1);
    return deleted[0];
  }
}

module.exports = UsersService;
