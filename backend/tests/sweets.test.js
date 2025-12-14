const request = require("supertest");
const app = require("../src/app");

describe("Sweets API", () => {
  it("should add a sweet and list sweets", async () => {
    const createRes = await request(app)
      .post("/api/sweets")
      .send({
        name: "Ladoo",
        category: "Indian",
        price: 10,
        quantity: 5
      });

    expect(createRes.statusCode).toBe(201);

    const listRes = await request(app).get("/api/sweets");

    expect(listRes.statusCode).toBe(200);
    expect(listRes.body.length).toBe(1);
    expect(listRes.body[0]).toMatchObject({
      name: "Ladoo",
      category: "Indian",
      price: 10,
      quantity: 5
    });
  });
});
it("should decrement quantity on purchase", async () => {
  const purchaseRes = await request(app)
    .post("/api/sweets/1/purchase");

  expect(purchaseRes.statusCode).toBe(200);

  const listRes = await request(app).get("/api/sweets");
  expect(listRes.body[0].quantity).toBe(4);
});
it("should search sweets by name", async () => {
  const res = await request(app)
    .get("/api/sweets/search")
    .query({ name: "Ladoo" });

  expect(res.statusCode).toBe(200);
  expect(res.body.length).toBe(1);
  expect(res.body[0].name).toBe("Ladoo");
});
it("should delete a sweet", async () => {
  const res = await request(app)
    .delete("/api/sweets/1");

  expect(res.statusCode).toBe(200);

  const listRes = await request(app).get("/api/sweets");
  expect(listRes.body.length).toBe(0);
});
