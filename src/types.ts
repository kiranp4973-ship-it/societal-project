export type UserRole = 'vendor' | 'customer' | 'admin';

export interface UserProfile {
  userId: string;
  email: string;
  role: UserRole;
  displayName: string;
  mobile: string;
  createdAt: string;
}

export interface Vendor {
  id: string;
  userId: string;
  fullName: string;
  mobile: string;
  email: string;
  businessName: string;
  category: string;
  location: string;
  city: string;
  state: string;
  pinCode: string;
  description: string;
  operatingHours: string;
  shopPhotoUrl: string;
  municipalLicenseNo?: string;
  documentUrl?: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  createdAt: string;
  updatedAt?: string;
}

export interface Product {
  id: string;
  vendorId: string;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
  category: string;
  isAvailable: boolean;
  createdAt: string;
}

export interface SupportTicket {
  id: string;
  userId: string;
  userName: string;
  category: 'Municipal License' | 'Loan & Credit' | 'Technical Support' | 'General Enquiry';
  subject: string;
  description: string;
  status: 'Open' | 'In Progress' | 'Resolved';
  adminResponse?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Enquiry {
  id: string;
  vendorId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  message: string;
  status: 'New' | 'Replied';
  createdAt: string;
}
