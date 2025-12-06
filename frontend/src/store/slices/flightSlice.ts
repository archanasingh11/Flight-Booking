import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

interface Flight {
  id: string;
  airline: string;
  flightNumber: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  price: number;
  from: string;
  to: string;
}

interface FlightState {
  flights: Flight[];
  loading: boolean;
  error: string | null;
  searchParams: {
    from: string;
    to: string;
    date: string;
    passengers: number;
  } | null;
}

const initialState: FlightState = {
  flights: [],
  loading: false,
  error: null,
  searchParams: null,
};

const flightSlice = createSlice({
  name: 'flights',
  initialState,
  reducers: {
    setFlights: (state, action: PayloadAction<Flight[]>) => {
      state.flights = action.payload;
    },
    setSearchParams: (state, action: PayloadAction<FlightState['searchParams']>) => {
      state.searchParams = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const { setFlights, setSearchParams, setLoading, setError } = flightSlice.actions;
export default flightSlice.reducer;
