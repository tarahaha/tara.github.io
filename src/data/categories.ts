import { Category } from '../types';

export const categories: Category[] = [
  {
    id: 'life',
    name: '生活场景',
    subCategories: [
      {
        id: 'food',
        emoji: '🍎',
        english: 'Fruit',
        chinese: '水果',
        words: [
          { id: 'apple', emoji: '🍎', english: 'Apple', chinese: '苹果' },
          { id: 'banana', emoji: '🍌', english: 'Banana', chinese: '香蕉' },
          { id: 'grape', emoji: '🍇', english: 'Grape', chinese: '葡萄' },
          { id: 'watermelon', emoji: '🍉', english: 'Watermelon', chinese: '西瓜' },
          { id: 'pear', emoji: '🍐', english: 'Pear', chinese: '梨' },
          { id: 'strawberry', emoji: '🍓', english: 'Strawberry', chinese: '草莓' },
        ],
      },
      {
        id: 'family',
        emoji: '🏠',
        english: 'Family',
        chinese: '家庭',
        words: [
          { id: 'dad', emoji: '👨', english: 'Dad', chinese: '爸爸' },
          { id: 'mom', emoji: '👩', english: 'Mom', chinese: '妈妈' },
          { id: 'baby', emoji: '👶', english: 'Baby', chinese: '宝宝' },
          { id: 'grandpa', emoji: '👴', english: 'Grandpa', chinese: '爷爷' },
          { id: 'grandma', emoji: '👵', english: 'Grandma', chinese: '奶奶' },
          { id: 'home', emoji: '🏡', english: 'Home', chinese: '家' },
        ],
      },
    ],
  },
  {
    id: 'nature',
    name: '自然世界',
    subCategories: [
      {
        id: 'animals',
        emoji: '🐶',
        english: 'Animals',
        chinese: '动物',
        words: [
          { id: 'dog', emoji: '🐶', english: 'Dog', chinese: '小狗' },
          { id: 'cat', emoji: '🐱', english: 'Cat', chinese: '小猫' },
          { id: 'lion', emoji: '🦁', english: 'Lion', chinese: '狮子' },
          { id: 'elephant', emoji: '🐘', english: 'Elephant', chinese: '大象' },
          { id: 'bird', emoji: '🐦', english: 'Bird', chinese: '小鸟' },
          { id: 'fish', emoji: '🐟', english: 'Fish', chinese: '小鱼' },
        ],
      },
      {
        id: 'weather',
        emoji: '☀️',
        english: 'Weather',
        chinese: '天气',
        words: [
          { id: 'sun', emoji: '☀️', english: 'Sun', chinese: '太阳' },
          { id: 'cloud', emoji: '☁️', english: 'Cloud', chinese: '云' },
          { id: 'rain', emoji: '🌧️', english: 'Rain', chinese: '下雨' },
          { id: 'snow', emoji: '❄️', english: 'Snow', chinese: '下雪' },
          { id: 'wind', emoji: '💨', english: 'Wind', chinese: '风' },
          { id: 'rainbow', emoji: '🌈', english: 'Rainbow', chinese: '彩虹' },
        ],
      },
    ],
  },
  {
    id: 'basic',
    name: '基础认知',
    subCategories: [
      {
        id: 'colors',
        emoji: '🎨',
        english: 'Colors',
        chinese: '颜色',
        words: [
          { id: 'red', emoji: '🔴', english: 'Red', chinese: '红色' },
          { id: 'blue', emoji: '🔵', english: 'Blue', chinese: '蓝色' },
          { id: 'green', emoji: '🟢', english: 'Green', chinese: '绿色' },
          { id: 'yellow', emoji: '🟡', english: 'Yellow', chinese: '黄色' },
          { id: 'purple', emoji: '🟣', english: 'Purple', chinese: '紫色' },
          { id: 'orange', emoji: '🟠', english: 'Orange', chinese: '橙色' },
        ],
      },
      {
        id: 'numbers',
        emoji: '🔢',
        english: 'Numbers',
        chinese: '数字',
        words: [
          { id: 'one', emoji: '1️⃣', english: 'One', chinese: '一' },
          { id: 'two', emoji: '2️⃣', english: 'Two', chinese: '二' },
          { id: 'three', emoji: '3️⃣', english: 'Three', chinese: '三' },
          { id: 'four', emoji: '4️⃣', english: 'Four', chinese: '四' },
          { id: 'five', emoji: '5️⃣', english: 'Five', chinese: '五' },
          { id: 'six', emoji: '6️⃣', english: 'Six', chinese: '六' },
        ],
      },
    ],
  },
  {
    id: 'social',
    name: '社会与动作',
    subCategories: [
      {
        id: 'actions',
        emoji: '🏃',
        english: 'Actions',
        chinese: '动作',
        words: [
          { id: 'run', emoji: '🏃', english: 'Run', chinese: '跑' },
          { id: 'jump', emoji: '🤸', english: 'Jump', chinese: '跳' },
          { id: 'dance', emoji: '💃', english: 'Dance', chinese: '跳舞' },
          { id: 'eat', emoji: '🍽️', english: 'Eat', chinese: '吃' },
          { id: 'sleep', emoji: '😴', english: 'Sleep', chinese: '睡觉' },
          { id: 'read', emoji: '📚', english: 'Read', chinese: '阅读' },
        ],
      },
      {
        id: 'transport',
        emoji: '🚗',
        english: 'Transport',
        chinese: '交通',
        words: [
          { id: 'car', emoji: '🚗', english: 'Car', chinese: '汽车' },
          { id: 'bus', emoji: '🚌', english: 'Bus', chinese: '公交车' },
          { id: 'train', emoji: '🚆', english: 'Train', chinese: '火车' },
          { id: 'plane', emoji: '✈️', english: 'Plane', chinese: '飞机' },
          { id: 'bike', emoji: '🚲', english: 'Bike', chinese: '自行车' },
          { id: 'boat', emoji: '🚤', english: 'Boat', chinese: '船' },
        ],
      },
    ],
  },
];
