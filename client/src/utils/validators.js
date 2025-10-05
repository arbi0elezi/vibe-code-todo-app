// Input validation utilities

export const validateTodoForm = (formData) => {
  const errors = {};

  // Title validation
  if (!formData.title || formData.title.trim() === '') {
    errors.title = 'Title is required';
  } else if (formData.title.length > 200) {
    errors.title = 'Title must not exceed 200 characters';
  }

  // Date validation
  if (!formData.date) {
    errors.date = 'Date is required';
  }

  // Description validation
  if (formData.description && formData.description.length > 1000) {
    errors.description = 'Description must not exceed 1000 characters';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

export const sanitizeInput = (input) => {
  if (typeof input !== 'string') return input;
  return input.trim();
};
