const faker = require("faker");

class SuppliersService {
  constructor() {
    this.suppliers = [];

    for (let i = 1; i <= 5; i++) {
      this.suppliers.push({
        id: i,
        supplierName: faker.company.companyName(),
        contactName: faker.name.findName(),
        phone: faker.phone.phoneNumber(),
        email: faker.internet.email(),
        address: faker.address.streetAddress(),
        active: true
      });
    }
  }

  getAll() {
    return this.suppliers;
  }

  getById(id) {
    return this.suppliers.find(s => s.id == id);
  }

  create(data) {
    const newSupplier = {
      id: this.suppliers.length > 0
        ? this.suppliers[this.suppliers.length - 1].id + 1
        : 1,
      ...data
    };

    this.suppliers.push(newSupplier);
    return newSupplier;
  }

  update(id, changes) {
    const index = this.suppliers.findIndex(s => s.id == id);
    if (index === -1) throw new Error("Supplier Not Found");

    this.suppliers[index] = {
      ...this.suppliers[index],
      ...changes
    };

    return this.suppliers[index];
  }

  delete(id) {
    const index = this.suppliers.findIndex(s => s.id == id);
    if (index === -1) throw new Error("Supplier Not Found");

    const deleted = this.suppliers.splice(index, 1);
    return deleted[0];
  }
}

module.exports = SuppliersService;
