const ingredientImageIds = [
  'apple', 'avocado', 'banana', 'beef', 'blueberry', 'bokchoy', 'broccoli', 'butter',
  'cabbage', 'carrot', 'cauliflower', 'celery', 'cheese', 'cherry', 'chicken', 'chili',
  'corn', 'cucumber', 'dragonfruit', 'drumstick', 'eggs', 'garlic', 'ginger', 'grape',
  'greenbeans', 'kiwi', 'lemon', 'lettuce', 'lotus', 'mango', 'milk', 'mushroom',
  'napa', 'okra', 'onion', 'orange', 'peach', 'pear', 'pepper', 'pineapple',
  'plum', 'pomegranate', 'pomelo', 'pork', 'potato', 'pumpkin', 'radish', 'salmon',
  'scallion', 'shrimp', 'spinach', 'strawberry', 'sweetpotato', 'tofu', 'tomato', 'watermelon',
  'durian', 'yogurt', 'zucchini',
];
const ingredientImagePaths = Object.fromEntries(ingredientImageIds.map(id => [
  id, `assets/produce-${id}.${id === 'tomato' ? 'png' : 'jpg'}`
]));
