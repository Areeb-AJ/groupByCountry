function groupByCountry(people) {
  return people.reduce((acc, person) => {
    const { name, country } = person;
    if (!acc[country]) {
      acc[country] = [];
    }
    acc[country].push(name);
    return acc;
  }, {});
}

// Example usage
const people = [
  { name: "Alice", country: "USA" },
  { name: "Bob", country: "Canada" },
  { name: "Charlie", country: "USA" },
  { name: "David", country: "UK" },
  { name: "Eve", country: "Canada" }
];

console.log(groupByCountry(people));