import { describe, expect, it } from "vitest";
import type { Product } from "../../product/model/types";

import { addItem, cartReducer, clearCart, decrementItem, incrementItem, removeItem, selectCartItemCount, selectCartTotal, type CartState } from "./cartSlice";

const product: Product = {
  id: 1,
  title: "Laptop",
  description: "Test laptop",
  price: 1000,
  thumbnail: "/laptop.png",
};

const initialState: CartState = {
  items: [],
  hydrated: false,
};

describe("Cart reducer", () => {
  it("adds a product to an empty cart", () => {
    const state = cartReducer(initialState, addItem(product));

    expect(state.items).toHaveLength(1);
    expect(state.items[0].quantity).toBe(1);
    expect(state.items[0].product.id).toBe(1);
  });

  it("increases quantity for an existing product", () => {
    const once = cartReducer(initialState, addItem(product));

    const twice = cartReducer(once, addItem(product));

    expect(twice.items).toHaveLength(1);
    expect(twice.items[0].quantity).toBe(2);
  });

  it("increments and decrements quantity", () => {
    const state = cartReducer(initialState, addItem(product));

    const incremented = cartReducer(state, incrementItem(product.id));

    const decremented = cartReducer(incremented, decrementItem(product.id));

    expect(incremented.items[0].quantity).toBe(2);
    expect(decremented.items[0].quantity).toBe(1);
  });

  it("does not decrease quantity below one", () => {
    const state = cartReducer(initialState, addItem(product));

    const result = cartReducer(state, decrementItem(product.id));

    expect(result.items[0].quantity).toBe(1);
  });

  it("calculates cart total and item count", () => {
    const once = cartReducer(initialState, addItem(product));

    const state = cartReducer(once, addItem(product));

    const rootState = {
      cart: state,
    } as Parameters<typeof selectCartTotal>[0];

    expect(selectCartTotal(rootState)).toBe(2000);
    expect(selectCartItemCount(rootState)).toBe(2);
  });

  it("removes a product from cart", () => {
    const state = cartReducer(initialState, addItem(product));

    const result = cartReducer(state, removeItem(product.id));

    expect(result.items).toHaveLength(0);
  });

  it("clears the cart", () => {
    const state = cartReducer(initialState, addItem(product));

    const result = cartReducer(state, clearCart());

    expect(result.items).toEqual([]);
  });
});
