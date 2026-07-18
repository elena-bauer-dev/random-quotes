function localStorageSetItem(key, value) {
  // Check if key is a string
  if (typeof key !== 'string') {
    console.error('Error: Key must be a string');
    return;
  }

  try {
    // Convert value to JSON string
    const jsonValue = JSON.stringify(value);
    // Set item in localStorage
    localStorage.setItem(key, jsonValue);
  } catch (error) {
    console.error('Error setting item in localStorage:', error);
  }
}

function localStorageGetItem(key) {
  const value = localStorage.getItem(key);
  try {
    return JSON.parse(value);
  } catch {
    return value;
  }
}

// Function to remove one item from localStorage
function localStorageRemoveItem(key) {
  localStorage.removeItem(key);
}

// function to clear all items from localStorage
function localStorageClear() {
  localStorage.clear();
}

export {
  localStorageSetItem,
  localStorageGetItem,
  localStorageRemoveItem,
  localStorageClear,
};
