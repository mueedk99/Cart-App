import { createSlice } from "@reduxjs/toolkit";

const productSlice = createSlice({
  name: "products",

  initialState: {
    list: [
      { id: 1, name: "Laptop" },
      { id: 2, name: "Mobile" }
    ]
  },

  reducers: {

    addProduct: (state, action) => {
      state.list.push({
        id: Date.now(),
        name: action.payload
      });
    }

  }
});

export const { addProduct } = productSlice.actions;
export default productSlice.reducer;