export interface Address {
  street: string
  city: string
  state: string
  postalCode: string
  country: string
}

export interface Contact {
  email: string
  phone: string
}

export interface Company {
  name: string
  address: Address
  contact: Contact
}

export interface Customer {
  name: string
  address: Address
}

export interface InvoiceItem {
  name: string
  description?: string
  quantity: number
  rate: number
  amount?: number // If not provided, will be calculated as quantity * rate
}

export interface InvoiceData {
  invoiceNumber: string
  invoiceDate: string | Date
  dueDate: string | Date
  company: Company
  customer: Customer
  items: InvoiceItem[]
  tax?: number
  amountPaid?: number
  thankYouMessage?: string
  currency?: string
}

export interface InvoiceActions {
  onDownload?: () => void
  onPrint?: () => void
  showActions?: boolean
}

