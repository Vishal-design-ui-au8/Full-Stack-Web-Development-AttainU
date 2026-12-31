import React from "react";
import Users from "./Users";
import { render } from "@testing-library/react";
import App from "./App";

it("Api testng", async function () {
  const response = new Users();
  const data = await response.api();
  expect(data.data[0].id).toEqual("7");
});
