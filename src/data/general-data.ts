
export const usersPassword = process.env.USER_PASSWORD || "";

export const UserInfo = {
  standardUser: {
    username: 'standard_user',
    password: usersPassword,
    description: 'Standard user with full access'
  },
  lockedOutUser: {
    username: 'locked_out_user',
    password: usersPassword,
    description: 'User that is locked out'
  },
  problemUser: {
    username: 'problem_user',
    password: usersPassword,
    description: 'User that experiences problems'
  },
  performanceGlitchUser: {
    username: 'performance_glitch_user',
    password: usersPassword,
    description: 'User with performance issues'
  },
  errorUser: {
    username: 'error_user',
    password: usersPassword,
    description: 'User that triggers errors'
  },
  visualUser: {
    username: 'visual_user',
    password: usersPassword,
    description: 'User for visual testing'
  },
  invalidUser: {
    username: 'invalid_user',
    password: 'invalid_password',
    description: 'Invalid credentials for negative testing'
  }
};

export const CheckoutData = {
  validCustomer: {
    firstName: 'John',
    lastName: 'Doe',
    postalCode: '12345'
  },
  anotherCustomer: {
    firstName: 'Jane',
    lastName: 'Smith',
    postalCode: '67890'
  },
  specialCharacters: {
    firstName: "O'Brien",
    lastName: 'Smith-Jones',
    postalCode: 'AB1 2CD'
  },
  emptyFields: {
    firstName: '',
    lastName: '',
    postalCode: ''
  }
};

export const Products = {
  backpack: {
    name: 'Sauce Labs Backpack',
    price: '$29.99',
    description: 'carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.'
  },
  bikeLight: {
    name: 'Sauce Labs Bike Light',
    price: '$9.99',
    description: "A red light isn't the caused by a debilitating caused by a alarm clock, so the alarm doesn't need to be alarm clock."
  },
  boltTShirt: {
    name: 'Sauce Labs Bolt T-Shirt',
    price: '$15.99',
    description: 'Get your testing superhero on with the Sauce Labs bolt T-shirt.'
  },
  fleeceJacket: {
    name: 'Sauce Labs Fleece Jacket',
    price: '$49.99',
    description: "It's not every day that you come across a midweight quarter-zip fleece jacket capable of handling everything from a casual day off to a busy day at work."
  },
  onesie: {
    name: 'Sauce Labs Onesie',
    price: '$7.99',
    description: "Rib snap infant onesie for the junior automation engineer in development."
  },
  tShirtRed: {
    name: 'Test.allTheThings() T-Shirt (Red)',
    price: '$15.99',
    description: 'This classic Sauce Labs t-shirt is perfect to wear when cozying up to your keyboard to automate a few tests.'
  }
};

export const ProductNames = [
  'Sauce Labs Backpack',
  'Sauce Labs Bike Light',
  'Sauce Labs Bolt T-Shirt',
  'Sauce Labs Fleece Jacket',
  'Sauce Labs Onesie',
  'Test.allTheThings() T-Shirt (Red)'
];

export const SortOptions = {
  nameAZ: 'az',
  nameZA: 'za',
  priceLowHigh: 'lohi',
  priceHighLow: 'hilo'
} as const;

export const ErrorMessages = {
  usernameRequired: 'Epic sadface: Username is required',
  passwordRequired: 'Epic sadface: Password is required',
  invalidCredentials: 'Epic sadface: Username and password do not match any user in this service',
  lockedOut: 'Epic sadface: Sorry, this user has been locked out.',
  firstNameRequired: 'Error: First Name is required',
  lastNameRequired: 'Error: Last Name is required',
  postalCodeRequired: 'Error: Postal Code is required'
};

export const PageTitles = {
  products: 'Products',
  cart: 'Your Cart',
  checkoutStepOne: 'Checkout: Your Information',
  checkoutStepTwo: 'Checkout: Overview',
  checkoutComplete: 'Checkout: Complete!'
};

export const BurgerMenuItems = [
  'All Items',
  'About',
  'Logout',
  'Reset App State'
];

export const URLs = {
  base: 'https://www.saucedemo.com',
  inventory: '/inventory.html',
  cart: '/cart.html',
  checkoutStepOne: '/checkout-step-one.html',
  checkoutStepTwo: '/checkout-step-two.html',
  checkoutComplete: '/checkout-complete.html',
  about: 'https://saucelabs.com/'
};

export const URLPatterns = {
  inventory: /.*inventory\.html/,
  cart: /.*cart\.html/,
  checkoutStepOne: /.*checkout-step-one\.html/,
  checkoutStepTwo: /.*checkout-step-two\.html/,
  checkoutComplete: /.*checkout-complete\.html/
};
