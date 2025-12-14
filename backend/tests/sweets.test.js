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
