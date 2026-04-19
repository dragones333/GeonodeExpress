const faker = require("faker");

class CategoriesService {
  constructor() {
    this.categories = [];

    for (let i = 1; i <= 5; i++) {
      this.categories.push({
        id: i,
        categoryName: faker.commerce.department(),
        description: faker.commerce.productDescription(),
        active: true
      });
    }
  }

  getAll() {
    return this.categories;
  }

  getById(id) {
    return this.categories.find(c => c.id == id);
  }

  create(data) {
    const newCategory = {
      id: this.categories.length > 0 ? this.categories[this.categories.length - 1].id + 1 : 1,
      ...data
    };
    this.categories.push(newCategory);
    return newCategory;
  }

  update(id, body) {
    const index = this.categories.findIndex(c => c.id == id);
    if (index === -1) throw new Error("Category Not Found");

    this.categories[index] = { ...this.categories[index], ...body };
    return this.categories[index];
  }

  delete(id) {
    const index = this.categories.findIndex(c => c.id == id);
    if (index === -1) throw new Error("Category Not Found");

    const deleted = this.categories.splice(index, 1);
    return deleted[0];
  }
}

module.exports = CategoriesService;
