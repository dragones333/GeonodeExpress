const faker = require("faker");

class InventoryService {
  constructor() {
    this.movements = [];

    for (let i = 1; i <= 30; i++) {
      this.movements.push({
        id: i,
        productId: faker.datatype.number({ min: 1, max: 20 }),
        movementType: faker.random.arrayElement(["IN", "OUT"]),
        quantity: faker.datatype.number({ min: 1, max: 20 }),
        date: faker.date.recent(),
        description: faker.lorem.sentence()
      });
    }
  }

  getAll() {
    return this.movements;
  }

  getById(id) {
    return this.movements.find(m => m.id == id);
  }

  getByProduct(productId) {
    return this.movements.filter(m => m.productId == productId);
  }

  create(data) {
    if (data.productId < 1 || data.productId > 20) {
      throw new Error("Invalid Product ID");
    }

    const newMovement = {
      id: this.movements.length > 0 ? this.movements[this.movements.length - 1].id + 1 : 1,
      date: new Date(),
      ...data
    };

    this.movements.push(newMovement);
    return newMovement;
  }

  update(id, body) {
    const index = this.movements.findIndex(m => m.id == id);
    if (index === -1) throw new Error("Movement Not Found");

    this.movements[index] = { ...this.movements[index], ...body };
    return this.movements[index];
  }

  delete(id) {
    const index = this.movements.findIndex(m => m.id == id);
    if (index === -1) throw new Error("Movement Not Found");

    const deleted = this.movements.splice(index, 1);
    return deleted[0];
  }
}

module.exports = InventoryService;
