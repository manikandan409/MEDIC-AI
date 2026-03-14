import toast from 'react-hot-toast';

export const ErrorHandler = {
  handle: (error: any) => {
    const message =
      error?.response?.data?.message ||
      error?.message ||
      'An error occurred';
    toast.error(message);
  },
};

export const SuccessHandler = {
  handle: (message: string) => {
    toast.success(message);
  },
};

export const ValidationUtils = {
  isValidEmail: (email: string): boolean => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  },

  isValidPhone: (phone: string): boolean => {
    const re = /^[\d\s\-\+\(\)]{10,}$/;
    return re.test(phone);
  },

  isValidPassword: (password: string): boolean => {
    return password.length >= 8;
  },
};

export const FormatUtils = {
  formatDate: (date: Date | string): string => {
    return new Date(date).toLocaleDateString();
  },

  formatTime: (date: Date | string): string => {
    return new Date(date).toLocaleTimeString();
  },

  formatCurrency: (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  },

  formatPercentage: (value: number): string => {
    return `${Math.round(value)}%`;
  },
};

export const MathUtils = {
  calculateBMI: (weight: number, height: number): number => {
    return weight / (height * height);
  },

  getWeightCategory: (bmi: number): string => {
    if (bmi < 18.5) return 'Underweight';
    if (bmi < 25) return 'Normal';
    if (bmi < 30) return 'Overweight';
    return 'Obese';
  },
};
