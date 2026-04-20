import React, { createContext, useContext, useReducer, useEffect } from "react";

const BookingContext = createContext();

const initialState = {
  selectedShow: null,
  selectedSeats: [],
  totalAmount: 0,
};

const reducer = (state, action) => {
  switch (action.type) {
    case "ADD_SEAT":
      return {
        ...state,
        selectedSeats: [...state.selectedSeats, action.payload],
      };

    case "REMOVE_SEAT":
      return {
        ...state,
        selectedSeats: state.selectedSeats.filter(
          (s) => s.id !== action.payload.id
        ),
      };

    case "CALCULATE":
      return {
        ...state,
        totalAmount: state.selectedSeats.length * (state.selectedShow?.price || 0),
      };

    case "RESET":
      return initialState;

    default:
      return state;
  }
};

export const BookingProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const addSeat = (seat) => {
    dispatch({ type: "ADD_SEAT", payload: seat });
  };

  const removeSeat = (seat) => {
    dispatch({ type: "REMOVE_SEAT", payload: seat });
  };

  useEffect(() => {
    dispatch({ type: "CALCULATE" });
  }, [state.selectedSeats]);

  return (
    <BookingContext.Provider
      value={{
        ...state,
        addSeat,
        removeSeat,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => useContext(BookingContext);