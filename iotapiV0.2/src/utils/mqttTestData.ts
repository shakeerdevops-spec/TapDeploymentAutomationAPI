// import { ITagHistory } from '@src/interfaces';

const tags = [
  {
    address: 40001,
    name: 'Level',
  },
  {
    address: 40002,
    name: 'Speed',
  },
  {
    address: 40003,
    name: 'Vibration',
  },
  {
    address: 40004,
    name: 'Temperature',
  },
];

export const getPublishData = () => {
  const date = new Date();
  const value = tags.map((tag) => {
    return {
      address: tag.address,
      tagName: tag.name,
      value: randomIntFromInterval(1, 50),
      high: 30,
      low: 10,
      createdAt: date,
    };
  });
  const data = {
    status: 'active',
    data: value,
  };
  return data;
};

export const getSingleReadData = () => {
  return {
    registers: [2],
    operation: 'single',
    functionCode: 3, // read holding registers,
    unitId: 1,
  };
};

export const getSingleWriteData = () => {
  return {
    registers: 5,
    operation: 'single',
    functionCode: 6, // write single holding registers,
    unitId: 1,
    value: randomIntFromInterval(50, 100),
  };
};

export const getMultiReadData = () => {
  const data = tags.map((tag) => {
    return {
      address: tag.address,
      tagName: tag.name,
      // operation: 'multi',
      functionCode: 3, // read holding registers,
      unitId: 1,
      low: randomIntFromInterval(10, 20),
      high: randomIntFromInterval(80, 100),
    };
    // return randomIntFromInterval(1, 50);
  });
  return data;
};

export const getMultiWriteData = () => {
  const registers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const values = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
  return {
    registers: registers,
    values: values,
    operation: 'multi',
    functionCode: 6, // write single holding registers,
    unitId: 1,
  };
};

export const getRangeData = () => {
  const registers = [6, 7, 8, 9, 10];
  return {
    registers: registers,
    operation: 'multi',
    functionCode: 3, // read holding registers,
    unitId: 1,
  };
};

export const getRangeOfRegistersData = () => {
  const register = randomIntFromInterval(4001, 4010);

  const value = randomIntFromInterval(1, 50);
  return {
    singleRegister: register,
    singleValue: value,
    operation: 'single',
  };
};

function randomIntFromInterval(min: number, max: number) {
  // min and max included
  return Math.floor(Math.random() * (max - min + 1) + min);
}
