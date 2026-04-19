const faker = require("faker");

class ProductsService {
  constructor() {
    this.products = [];

    for (let i = 1; i <= 20; i++) {
      this.products.push({
        id: i,
        image: faker.image.imageUrl(),
        productName: faker.commerce.productName(),
        description: faker.commerce.productDescription(),
        price: parseInt(faker.commerce.price(), 10),
        stock: faker.datatype.number({ min: 1, max: 100 }),
        categoryId: faker.datatype.number({ min: 1, max: 5 }),
        brandId: faker.datatype.number({ min: 1, max: 5 })
      });
    }
  }

  getAll() {
    return this.products;
  }

  getById(id) {
    return this.products.find(p => p.id == id);
  }

  getByCategory(categoryId) {
    return this.products.filter(p => p.categoryId == categoryId);
  }

  getByBrand(brandId) {
    return this.products.filter(p => p.brandId == brandId);
  }

  create(data) {
    const newProduct = {
      id: this.products.length > 0 ? this.products[this.products.length - 1].id + 1 : 1,
      ...data
    };
    this.products.push(newProduct);
    return newProduct;
  }

  update(id, body) {
    const index = this.products.findIndex(p => p.id == id);
    if (index === -1) throw new Error("Product Not Found");

    this.products[index] = { ...this.products[index], ...body };
    return this.products[index];
  }

  delete(id) {
    const index = this.products.findIndex(p => p.id == id);
    if (index === -1) throw new Error("Product Not Found");

    const deleted = this.products.splice(index, 1);
    return deleted[0];
  }
}

module.exports = ProductsService;
