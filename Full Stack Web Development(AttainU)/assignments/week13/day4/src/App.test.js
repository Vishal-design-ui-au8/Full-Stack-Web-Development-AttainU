import React from "react";
import { render } from "@testing-library/react";
import App from "./App";

test("renders App Component", () => {
    const { getByText } = render(<App />); //React.createElemnt()
    const linkElement = getByText("Hello world");
    expect(linkElement).toBeInTheDocument();
}); 