// project imports
import { Gender } from 'config';
import mockData, { range } from 'utils/mock-data';

const newPerson = (index: number) => {
  const tempData = mockData(index);

  const firstName = tempData.name.first;
  const lastName = tempData.name.last;

  return {
    id: index,
    firstName,
    lastName,
    fullName: firstName + ' ' + lastName,
    email: tempData.email,
    age: tempData.number.age,
    gender: tempData.number.status(0, 1) === 1 ? Gender.FEMALE : Gender.MALE,
    role: tempData.role,
    visits: tempData.number.amount,
    progress: tempData.number.percentage,
    contact: tempData.contact,
    country: tempData.address.country,
    address: tempData.address.full,
    fatherName: tempData.name.full,
    about: tempData.text.sentence,
    avatar: tempData.number.status(1, 10),
    skills: tempData.skill,
    time: tempData.time,
    amount: tempData.number.amount
  };
};

export default function makeData(...lens: any[]) {
  const makeDataLevel: any = (depth: number = 0) => {
    const len = lens[depth];
    return range(len).map((d, index) => ({
      ...newPerson(index + 1),
      subRows: lens[depth + 1] ? makeDataLevel(depth + 1) : undefined
    }));
  };

  return makeDataLevel();
}
