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
    addQuantity: (state, action: PayloadAction<{ cardId: number }>) => {
      const item = state.find((item) => item.id === action.payload.cardId);
      if (item) {
        item.quantity += 1;
      }
    },
    remove: (state, action: PayloadAction<{ cardId: number }>) => {
      const item = state.find((item) => item.id === action.payload.cardId);

      if (item) {
        if (item.quantity > 1) {
          item.quantity -= 1;
        } else {
          return state.filter((item) => item.id !== action.payload.cardId);
        }
      }
    },
    removeAll: () => {
      return initialState;
    },
  },
});

export const { add, addQuantity, remove, removeAll } = cartSlice.actions;
export default cartSlice.reducer;
