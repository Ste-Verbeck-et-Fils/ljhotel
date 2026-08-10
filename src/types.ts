export interface Room {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  amenities: string[];
}

export interface Booking {
  fullName: string;
  email: string;
  checkIn: string;
  checkOut: string;
  roomType: string;
  guests: number;
}

export interface Inquiry {
  name: string;
  email: string;
  subject: string;
  message: string;
}
