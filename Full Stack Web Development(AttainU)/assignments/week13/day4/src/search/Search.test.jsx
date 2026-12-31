import React from "react";
import Search from "./Search";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Axios from "axios";
//getBy
//queryBy
//findBy
//describe("Search component tests", () => {
 //   let fn = jest.fn();
  //  let component = null;
//beforeAll(() => {
  //  component = render(<Search doSomething={fn} />);
// });
jest.mock("axios");
 test("Render the search component", async () => {
     const { queryByText, findByText, queyByRole } = render(<Search />);
     expect(queryByText("Rendering complete ")).toBeNull();
     // fireEvent.change(queryByRole("textbox"), {
     //   target: { value: "Hi there" }
     // });    
     await userEvent.type(queryByRole("textbox"), "Hi there");
     screen.debug();
     expect(await findByText("Rendering complete")).toBeInTheDocument();
 });

 test("Trigger a prop call by clicking", async () => {
     const Function = jest.fn();
    const { getByTestId } = render(
        <Search doSomething={Function} />
    );
   fireEvent.click(getByTestId("clicker"));
   fireEvent.click(getByTestId("clicker"));
   expect(Function).toHaveBeenCalledTimes(1);
});

test("Fetch users", async () => {
    const { queryByTestId, findAllByTestId } = render(
        <Search />
    );
    expect(queryByTestId("list-element")).toBeNull();
    const listElements = await findAllByTestId("list-element");
    expect(listElements.length).toBe(2)
});    
