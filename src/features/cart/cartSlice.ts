import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface Card {
  id: number;
  img: string;
  name: string;
  price: number;
  quantity: number;
}

const initialState: Card[] = [];

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    add: (state, action: PayloadAction<Card>) => {
      const item = state.find((item) => item.id === action.payload.id);

      if (item) {
        item.quantity += action.payload.quantity;
      } else {
        state.push(action.payload);
      }
    },
    removeAll: () => {
      return initialState;
    },
  },
});

export const { add, removeAll } = cartSlice.actions;
export default cartSlice.reducer;
