const faker = require("faker");

class BrandsService {
  constructor() {
    this.brands = [];

    for (let i = 1; i <= 5; i++) {
      this.brands.push({
        id: i,
        brandName: faker.company.companyName(),
        description: faker.company.catchPhrase(),
        active: true
      });
    }
  }

  getAll() {
    return this.brands;
  }

  getById(id) {
    return this.brands.find(b => b.id == id);
  }

  create(data) {
    const newBrand = {
      id: this.brands.length > 0 ? this.brands[this.brands.length - 1].id + 1 : 1,
      ...data
    };
    this.brands.push(newBrand);
    return newBrand;
  }

  update(id, body) {
    const index = this.brands.findIndex(b => b.id == id);
    if (index === -1) throw new Error("Brand Not Found");

    this.brands[index] = { ...this.brands[index], ...body };
    return this.brands[index];
  }

  delete(id) {
    const index = this.brands.findIndex(b => b.id == id);
    if (index === -1) throw new Error("Brand Not Found");

    const deleted = this.brands.splice(index, 1);
    return deleted[0];
  }
}

module.exports = BrandsService;
