/**
 * Utility functions for generating invoice data for shooting range management
 */

/**
 * Generate invoice data for a shooting range reservation
 * @param {Object} reservation - Reservation data
 * @param {Object} customer - Customer data
 * @param {Object} company - Company data
 * @returns {Object} Invoice data object
 */
export function generateReservationInvoice(reservation, customer, company) {
  const items = []
  
  // Add range time
  if (reservation.duration && reservation.hourlyRate) {
    items.push({
      name: `Range Time - ${reservation.duration} Hour${reservation.duration > 1 ? 's' : ''}`,
      description: `${reservation.rangeType || 'Indoor'} shooting range access`,
      quantity: reservation.duration,
      rate: reservation.hourlyRate
    })
  }
  
  // Add equipment rental
  if (reservation.equipment && reservation.equipment.length > 0) {
    reservation.equipment.forEach(equipment => {
      items.push({
        name: equipment.name,
        description: equipment.description || 'Equipment rental',
        quantity: equipment.quantity || 1,
        rate: equipment.rate
      })
    })
  }
  
  // Add ammunition
  if (reservation.ammunition && reservation.ammunition.length > 0) {
    reservation.ammunition.forEach(ammo => {
      items.push({
        name: `${ammo.caliber} Ammunition`,
        description: `${ammo.count} rounds`,
        quantity: 1,
        rate: ammo.price
      })
    })
  }
  
  // Add instruction services
  if (reservation.instruction && reservation.instruction.length > 0) {
    reservation.instruction.forEach(instruction => {
      items.push({
        name: instruction.type,
        description: instruction.description || 'Professional instruction',
        quantity: instruction.duration || 1,
        rate: instruction.rate
      })
    })
  }
  
  // Calculate dates
  const invoiceDate = new Date()
  const dueDate = new Date()
  dueDate.setDate(dueDate.getDate() + 30) // 30 days from invoice date
  
  return {
    invoiceNumber: generateInvoiceNumber(),
    invoiceDate: invoiceDate,
    dueDate: dueDate,
    company: company,
    customer: {
      name: `${customer.firstName} ${customer.lastName}`,
      address: customer.address
    },
    items: items,
    tax: calculateTax(items),
    amountPaid: 0,
    thankYouMessage: 'Thank you for choosing our shooting range! We look forward to seeing you again.',
    currency: 'USD'
  }
}

/**
 * Generate a unique invoice number
 * @returns {string} Invoice number
 */
export function generateInvoiceNumber() {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0')
  
  return `INV-${year}${month}${day}-${random}`
}

/**
 * Calculate tax for invoice items
 * @param {Array} items - Invoice items
 * @param {number} taxRate - Tax rate (default 8.5%)
 * @returns {number} Tax amount
 */
export function calculateTax(items, taxRate = 0.085) {
  const subtotal = items.reduce((sum, item) => {
    return sum + (item.amount || item.quantity * item.rate)
  }, 0)
  
  return Math.round(subtotal * taxRate * 100) / 100
}

/**
 * Default company data for shooting range
 * @returns {Object} Default company information
 */
export function getDefaultCompanyData() {
  return {
    name: 'Elite Shooting Range',
    address: {
      street: '123 Range Boulevard',
      city: 'Sports City',
      state: 'SC',
      postalCode: '12345',
      country: 'United States'
    },
    contact: {
      email: 'billing@eliteshootingrange.com',
      phone: '+1 (555) 123-4567'
    }
  }
}

/**
 * Format currency for display
 * @param {number} amount - Amount to format
 * @param {string} currency - Currency code (default USD)
 * @returns {string} Formatted currency string
 */
export function formatCurrency(amount, currency = 'USD') {
  if (typeof amount !== 'number') return '$0.00'
  
  const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency
  })
  
  return formatter.format(amount)
}

/**
 * Sample reservation data for testing
 * @returns {Object} Sample reservation data
 */
export function getSampleReservationData() {
  return {
    id: 'RES-001',
    customerId: 'CUST-001',
    date: new Date('2024-01-15'),
    duration: 2,
    hourlyRate: 25.00,
    rangeType: 'Indoor',
    equipment: [
      {
        name: 'Safety Gear Package',
        description: 'Ear protection, eye protection, and safety vest',
        quantity: 1,
        rate: 10.00
      },
      {
        name: 'Target Package',
        description: 'Paper targets and mounting supplies',
        quantity: 1,
        rate: 5.00
      }
    ],
    ammunition: [
      {
        caliber: '9mm',
        count: 50,
        price: 20.00
      }
    ],
    instruction: [
      {
        type: 'Basic Firearm Safety',
        description: 'One-on-one safety instruction',
        duration: 1,
        rate: 50.00
      }
    ]
  }
}

/**
 * Sample customer data for testing
 * @returns {Object} Sample customer data
 */
export function getSampleCustomerData() {
  return {
    id: 'CUST-001',
    firstName: 'John',
    lastName: 'Smith',
    email: 'john.smith@email.com',
    phone: '+1 (555) 987-6543',
    address: {
      street: '456 Customer Street',
      city: 'Customer City',
      state: 'CC',
      postalCode: '54321',
      country: 'United States'
    }
  }
}

