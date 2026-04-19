const usersRouter = require("./usersRoutes");
const categoriesRouter = require("./categoriesRoutes");
const brandsRouter = require("./brandsRoutes");
const productsRouter = require("./productsRoutes");
const suppliersRouter = require("./suppliersRoutes");
const inventoryRouter = require("./inventoryMovements");

function routerApi(app){
  app.use("/users", usersRouter);
  app.use("/categories", categoriesRouter);
  app.use("/brands", brandsRouter);
  app.use("/products", productsRouter);
  app.use("/suppliers", suppliersRouter);
  app.use("/inventory", inventoryRouter);
}

module.exports = routerApi;
