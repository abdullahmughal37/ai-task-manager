const request = require("supertest");
const express = require("express");
const mongoose = require("mongoose");

const app = require("../server"); // make sure server exports app

describe("Task API Tests", () => {

  // 1. Create Task (Normal case)
  test("POST /tasks - create task", async () => {
    const res = await request(app)
      .post("/tasks")
      .send({ title: "Test Task" });

    expect(res.statusCode).toBe(201);
    expect(res.body.title).toBe("Test Task");
  });

  // 2. Get Tasks
  test("GET /tasks - get all tasks", async () => {
    const res = await request(app).get("/tasks");

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  // 3. Delete Task
  test("DELETE /tasks/:id - delete task", async () => {
    const newTask = await request(app)
      .post("/tasks")
      .send({ title: "Delete Me" });

    const res = await request(app)
      .delete(`/tasks/${newTask.body._id}`);

    expect(res.statusCode).toBe(200);
  });

  // 4. Edge Case: Empty title
  test("POST /tasks - empty title", async () => {
    const res = await request(app)
      .post("/tasks")
      .send({ title: "" });

    expect(res.statusCode).toBe(400);
  });

  // 5. Invalid ID
  test("DELETE invalid ID", async () => {
    const res = await request(app)
      .delete("/tasks/123");

    expect(res.statusCode).toBe(400);
  });

});